-- Class end dates: student accounts close automatically (data is kept).
alter table public.classes add column if not exists end_date date, add column if not exists close_date date;
alter table public.profiles add column if not exists access_until date;  -- extra time for one student

-- The day a student's account closes (null = open). Extra time only counts when the class has a closing date.
create or replace function public.close_date_for(uid uuid) returns date language sql stable security definer set search_path = public as $$
  select case when c.close_date is null then null else greatest(c.close_date, p.access_until) end
  from public.profiles p left join public.classes c on c.id = p.class_id where p.id = uid
$$;

-- true for teachers and for students whose account has not closed yet
create or replace function public.is_active() returns boolean language sql stable security definer set search_path = public as $$
  select public.is_teacher() or coalesce(public.close_date_for(auth.uid()) > public.mw_today(), true)
$$;

-- what the student page needs: closing date, days left, and a small summary for the thank-you page
create or replace function public.my_access() returns jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'close', d, 'active', d is null or d > public.mw_today(), 'days', case when d is null then null else d - public.mw_today() end,
    'lessons', (select count(*) from public.submissions s where s.student_id = auth.uid() and s.exercises_submitted_at is not null),
    'stories', (select count(*) from public.mw_reads r where r.student_id = auth.uid() and r.done_at is not null))
  from (select public.close_date_for(auth.uid()) d) x
$$;

-- closed accounts can't read or write lesson data (teachers always can)
do $$ declare t text; begin
  foreach t in array array['class_topics','submissions','pet_state','game_scores','key_events','mw_stories','mw_bodies','mw_reads'] loop
    execute format('drop policy if exists "%1$s: account open" on public.%1$I', t);
    execute format('create policy "%1$s: account open" on public.%1$I as restrictive for all to authenticated using ((select public.is_active())) with check ((select public.is_active()))', t);
  end loop;
end $$;
drop policy if exists "objects: account open" on storage.objects;
create policy "objects: account open" on storage.objects as restrictive for all to authenticated using ((select public.is_active())) with check ((select public.is_active()));

revoke execute on function public.close_date_for(uuid) from public, anon, authenticated;
grant execute on function public.is_active(), public.my_access() to authenticated;

update public.classes set close_date = '2027-01-31' where name = 'OS04';
update public.classes set close_date = '2027-02-28' where lower(name) = 'oi08';
