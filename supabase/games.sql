-- 🎮 Word games: one row per finished round (and one per Word of the day quiz).
-- Students add and read their own rows; teachers read everything. Nobody can edit a score.
create table if not exists public.game_scores (
  id          bigint generated always as identity primary key,
  student_id  uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  game        text not null check (game in ('meaning','listen','gap','wotd')),
  correct     int  not null check (correct >= 0),
  total       int  not null check (total between 1 and 50 and correct <= total),
  points      int  not null default 0 check (points between 0 and total * 15),
  missed      jsonb not null default '[]'::jsonb check (jsonb_typeof(missed) = 'array' and jsonb_array_length(missed) <= 50),
  created_at  timestamptz not null default now()
);
create index if not exists game_scores_student_time on public.game_scores (student_id, created_at desc);

alter table public.game_scores enable row level security;

drop policy if exists "game_scores: read own or teacher" on public.game_scores;
create policy "game_scores: read own or teacher" on public.game_scores
  for select to authenticated using (student_id = (select auth.uid()) or public.is_teacher());

drop policy if exists "game_scores: student adds own" on public.game_scores;
create policy "game_scores: student adds own" on public.game_scores
  for insert to authenticated with check (student_id = (select auth.uid()) and created_at > now() - interval '1 minute');

drop policy if exists "game_scores: teacher deletes" on public.game_scores;
create policy "game_scores: teacher deletes" on public.game_scores
  for delete to authenticated using (public.is_teacher());

grant select, insert, delete on public.game_scores to authenticated;
revoke truncate, references, trigger on public.game_scores from anon, authenticated;
