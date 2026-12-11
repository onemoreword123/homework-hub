-- 🎞 Teacher-only slide library
create table if not exists public.slides (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  topic_id text,
  kind text not null check (kind in ('file','link')),
  path text,
  url text,
  created_at timestamptz not null default now()
);
alter table public.slides enable row level security;
drop policy if exists "slides: teacher only" on public.slides;
create policy "slides: teacher only" on public.slides for all to authenticated using (public.is_teacher()) with check (public.is_teacher());

insert into storage.buckets (id, name, public) values ('slides', 'slides', false) on conflict (id) do nothing;
drop policy if exists "slides bucket: teacher read" on storage.objects;
drop policy if exists "slides bucket: teacher write" on storage.objects;
drop policy if exists "slides bucket: teacher update" on storage.objects;
drop policy if exists "slides bucket: teacher delete" on storage.objects;
create policy "slides bucket: teacher read" on storage.objects for select to authenticated using (bucket_id = 'slides' and public.is_teacher());
create policy "slides bucket: teacher write" on storage.objects for insert to authenticated with check (bucket_id = 'slides' and public.is_teacher());
create policy "slides bucket: teacher update" on storage.objects for update to authenticated using (bucket_id = 'slides' and public.is_teacher());
create policy "slides bucket: teacher delete" on storage.objects for delete to authenticated using (bucket_id = 'slides' and public.is_teacher());
