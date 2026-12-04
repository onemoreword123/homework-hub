-- Lesson order per class (run once in Supabase → SQL Editor)
alter table public.class_topics add column if not exists position int;
