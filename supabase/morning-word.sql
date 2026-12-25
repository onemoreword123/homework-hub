-- The Morning Word: keys (earned from homework, recordings, writing, game rounds) and stories unlocked with them.
-- Keys live in a ledger (one row per key earned or spent), so new ways to spend them can be added later.

-- 1. a finished pet-game round is marked by the game itself
alter table public.game_scores add column if not exists complete boolean not null default false;

-- 2. the ledger: +1 per thing earned, -cost per unlock. Students can read their own rows, never write them.
create table if not exists public.key_events (
  id bigint generated always as identity primary key,
  student_id uuid not null references public.profiles(id) on delete cascade,
  kind text not null check (kind in ('welcome', 'homework', 'recording', 'writing', 'game', 'unlock', 'teacher')),
  ref text not null default '',
  delta int not null,
  seen boolean not null default false,
  created_at timestamptz not null default now(),
  unique (student_id, kind, ref)
);
create index if not exists key_events_student on public.key_events (student_id, created_at desc);
alter table public.key_events enable row level security;
drop policy if exists "key_events: read own or teacher" on public.key_events;
create policy "key_events: read own or teacher" on public.key_events for select to authenticated
  using (student_id = (select auth.uid()) or public.is_teacher());

-- 3. stories: the card (title, teaser…) is visible once approved and out; the text only after unlocking
create table if not exists public.mw_stories (
  id text primary key,
  level text not null check (level in ('A2', 'B1', 'IELTS')),
  pub_date date not null,
  kicker text not null default '',
  title text not null,
  teaser text not null default '',
  art text not null default '',
  bg text not null default '#E4F1F8',
  minutes int not null default 3,
  approved boolean not null default false,
  created_at timestamptz not null default now()
);
create table if not exists public.mw_bodies (
  story_id text primary key references public.mw_stories(id) on delete cascade,
  body jsonb not null
);
create table if not exists public.mw_reads (
  student_id uuid not null references public.profiles(id) on delete cascade,
  story_id text not null references public.mw_stories(id) on delete cascade,
  notes jsonb not null default '[]',
  fact text,
  done_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (student_id, story_id)
);
alter table public.mw_stories enable row level security;
alter table public.mw_bodies enable row level security;
alter table public.mw_reads enable row level security;

create or replace function public.mw_today() returns date language sql stable
  as $$ select (now() at time zone 'Asia/Bangkok')::date $$;

drop policy if exists "mw_stories: out and approved, or teacher" on public.mw_stories;
create policy "mw_stories: out and approved, or teacher" on public.mw_stories for select to authenticated
  using (public.is_teacher() or (approved and pub_date <= public.mw_today()));
drop policy if exists "mw_stories: teacher writes" on public.mw_stories;
create policy "mw_stories: teacher writes" on public.mw_stories for all to authenticated
  using (public.is_teacher()) with check (public.is_teacher());

drop policy if exists "mw_bodies: unlocked or teacher" on public.mw_bodies;
create policy "mw_bodies: unlocked or teacher" on public.mw_bodies for select to authenticated
  using (public.is_teacher() or exists (select 1 from public.key_events k
    where k.student_id = (select auth.uid()) and k.kind = 'unlock' and k.ref = mw_bodies.story_id));
drop policy if exists "mw_bodies: teacher writes" on public.mw_bodies;
create policy "mw_bodies: teacher writes" on public.mw_bodies for all to authenticated
  using (public.is_teacher()) with check (public.is_teacher());

drop policy if exists "mw_reads: own or teacher" on public.mw_reads;
create policy "mw_reads: own or teacher" on public.mw_reads for select to authenticated
  using (student_id = (select auth.uid()) or public.is_teacher());
drop policy if exists "mw_reads: student writes own unlocked" on public.mw_reads;
create policy "mw_reads: student writes own unlocked" on public.mw_reads for insert to authenticated
  with check (student_id = (select auth.uid()) and exists (select 1 from public.key_events k
    where k.student_id = (select auth.uid()) and k.kind = 'unlock' and k.ref = mw_reads.story_id));
drop policy if exists "mw_reads: student updates own" on public.mw_reads;
create policy "mw_reads: student updates own" on public.mw_reads for update to authenticated
  using (student_id = (select auth.uid())) with check (student_id = (select auth.uid()));

-- 4. earning: written by triggers, so keys can't be made up from the browser
create or replace function public.mw_earn() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if (select role from profiles where id = new.student_id) is distinct from 'student' then return new; end if;
  if tg_table_name = 'submissions' then
    if new.exercises_submitted_at is not null then
      insert into key_events (student_id, kind, ref, delta) values (new.student_id, 'homework', new.topic_id, 1) on conflict do nothing;
    end if;
    if new.recording_path is not null then
      insert into key_events (student_id, kind, ref, delta) values (new.student_id, 'recording', new.topic_id, 1) on conflict do nothing;
    end if;
    if new.writing_submitted_at is not null then
      insert into key_events (student_id, kind, ref, delta) values (new.student_id, 'writing', new.topic_id, 1) on conflict do nothing;
    end if;
  elsif tg_table_name = 'game_scores' and new.game = 'pet' and new.complete then
    -- at most 2 game keys a day (Vietnam time)
    if (select count(*) from key_events where student_id = new.student_id and kind = 'game'
        and (created_at at time zone 'Asia/Bangkok')::date = mw_today()) < 2 then
      insert into key_events (student_id, kind, ref, delta) values (new.student_id, 'game', new.id::text, 1) on conflict do nothing;
    end if;
  end if;
  return new;
end $$;
drop trigger if exists mw_earn_sub on public.submissions;
create trigger mw_earn_sub after insert or update of exercises_submitted_at, recording_path, writing_submitted_at on public.submissions
  for each row execute function public.mw_earn();
drop trigger if exists mw_earn_game on public.game_scores;
create trigger mw_earn_game after insert on public.game_scores
  for each row execute function public.mw_earn();

-- 5. the student's level for story prices: A2 < B1 (B1, B1+) < IELTS
create or replace function public.mw_level(uid uuid) returns int language sql stable security definer set search_path = public as $$
  select case when c.level ilike 'A%' then 0 when c.level ilike 'B%' then 1 else 2 end
  from profiles p left join classes c on c.id = p.class_id where p.id = uid
$$;

-- 6. the wallet: gives the welcome key once, returns the balance and keys not yet shown in a pop-up
create or replace function public.mw_keys() returns json language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); fresh json; bal int;
begin
  if uid is null then return null; end if;
  if (select role from profiles where id = uid) = 'student' then
    insert into key_events (student_id, kind, ref, delta) values (uid, 'welcome', '', 1) on conflict do nothing;
  end if;
  select coalesce(json_agg(json_build_object('kind', kind, 'ref', ref, 'delta', delta) order by created_at), '[]') into fresh
    from key_events where student_id = uid and not seen and delta > 0;
  update key_events set seen = true where student_id = uid and not seen;
  select coalesce(sum(delta), 0) into bal from key_events where student_id = uid;
  return json_build_object('keys', bal, 'fresh', fresh, 'level', mw_level(uid),
    'gameToday', (select count(*) from key_events where student_id = uid and kind = 'game' and (created_at at time zone 'Asia/Bangkok')::date = mw_today()));
end $$;

-- 7. unlock a story: 1 key at your level or easier, 3 keys for a higher level
create or replace function public.mw_unlock(p_story text) returns json language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); s mw_stories; cost int; bal int;
begin
  select * into s from mw_stories where id = p_story and approved and pub_date <= mw_today();
  if s.id is null then raise exception 'Story not found'; end if;
  if exists (select 1 from key_events where student_id = uid and kind = 'unlock' and ref = p_story) then
    return json_build_object('ok', true, 'keys', (select coalesce(sum(delta), 0) from key_events where student_id = uid));
  end if;
  cost := case when (case s.level when 'A2' then 0 when 'B1' then 1 else 2 end) > mw_level(uid) then 3 else 1 end;
  perform pg_advisory_xact_lock(hashtext(uid::text));
  select coalesce(sum(delta), 0) into bal from key_events where student_id = uid;
  if bal < cost then return json_build_object('ok', false, 'keys', bal, 'cost', cost); end if;
  insert into key_events (student_id, kind, ref, delta, seen) values (uid, 'unlock', p_story, -cost, true);
  return json_build_object('ok', true, 'keys', bal - cost, 'cost', cost);
end $$;

revoke all on function public.mw_keys() from public, anon;
revoke all on function public.mw_unlock(text) from public, anon;
revoke all on function public.mw_level(uuid) from public, anon;
revoke all on function public.mw_earn() from public, anon, authenticated;
grant execute on function public.mw_keys() to authenticated;
grant execute on function public.mw_unlock(text) to authenticated;

-- table rights for signed-in users (row-level security above decides which rows)
grant select on public.key_events, public.mw_stories, public.mw_bodies, public.mw_reads to authenticated;
grant insert, update on public.mw_reads to authenticated;
grant insert, update, delete on public.mw_stories, public.mw_bodies to authenticated;
grant execute on function public.mw_today() to authenticated;

-- B2 edition: A2 < B1 (B1, B1+) < B2 < IELTS
alter table public.mw_stories drop constraint if exists mw_stories_level_check;
alter table public.mw_stories add constraint mw_stories_level_check check (level in ('A2', 'B1', 'B2', 'IELTS'));
create or replace function public.mw_level(uid uuid) returns int language sql stable security definer set search_path = public as $$
  select case when c.level ilike 'A%' then 0 when c.level ilike 'B2%' then 2 when c.level ilike 'B%' then 1 else 3 end
  from profiles p left join classes c on c.id = p.class_id where p.id = uid
$$;
create or replace function public.mw_unlock(p_story text) returns json language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); s mw_stories; cost int; bal int;
begin
  select * into s from mw_stories where id = p_story and approved and pub_date <= mw_today();
  if s.id is null then raise exception 'Story not found'; end if;
  if exists (select 1 from key_events where student_id = uid and kind = 'unlock' and ref = p_story) then
    return json_build_object('ok', true, 'keys', (select coalesce(sum(delta), 0) from key_events where student_id = uid));
  end if;
  cost := case when (case s.level when 'A2' then 0 when 'B1' then 1 when 'B2' then 2 else 3 end) > mw_level(uid) then 3 else 1 end;
  perform pg_advisory_xact_lock(hashtext(uid::text));
  select coalesce(sum(delta), 0) into bal from key_events where student_id = uid;
  if bal < cost then return json_build_object('ok', false, 'keys', bal, 'cost', cost); end if;
  insert into key_events (student_id, kind, ref, delta, seen) values (uid, 'unlock', p_story, -cost, true);
  return json_build_object('ok', true, 'keys', bal - cost, 'cost', cost);
end $$;
revoke all on function public.mw_level(uuid) from public, anon;
