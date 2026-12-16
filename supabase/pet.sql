-- 🐣 Feed your pet: one row per student with their pet, name, outfit, stars, best score and mistake bag.
-- Students read and write only their own row; teachers can read all.
create table if not exists public.pet_state (
  student_id uuid primary key default auth.uid() references public.profiles(id) on delete cascade,
  data       jsonb not null default '{}'::jsonb check (jsonb_typeof(data) = 'object' and pg_column_size(data) < 60000),
  updated_at timestamptz not null default now()
);
alter table public.pet_state enable row level security;
drop policy if exists "pet_state: read own or teacher" on public.pet_state;
create policy "pet_state: read own or teacher" on public.pet_state
  for select to authenticated using (student_id = (select auth.uid()) or public.is_teacher());
drop policy if exists "pet_state: student adds own" on public.pet_state;
create policy "pet_state: student adds own" on public.pet_state
  for insert to authenticated with check (student_id = (select auth.uid()));
drop policy if exists "pet_state: student updates own" on public.pet_state;
create policy "pet_state: student updates own" on public.pet_state
  for update to authenticated using (student_id = (select auth.uid())) with check (student_id = (select auth.uid()));
grant select, insert, update on public.pet_state to authenticated;
revoke truncate, references, trigger on public.pet_state from anon, authenticated;

-- finished pet levels also count as game rounds
alter table public.game_scores drop constraint if exists game_scores_game_check;
alter table public.game_scores add constraint game_scores_game_check check (game in ('meaning','listen','gap','wotd','pet'));
