-- Several speaking options per lesson (applied 2027-01-01).
-- classes.rec_max: how many options a student may record per lesson (1–3, default 1; set in Class settings).
-- submissions.recordings: one recording per option {"<option>": {"path", "at"}}; recording_path/option = the latest one.
-- guard_submission(): after feedback, sent options stay locked but a NEW option can still be added
-- (recording_submitted_at moves on, so it shows up again as "to mark"); more keys than rec_max are refused.
alter table public.classes add column if not exists rec_max smallint not null default 1;
alter table public.classes add constraint classes_rec_max_check check (rec_max between 1 and 3);
alter table public.submissions add column if not exists recordings jsonb;
update public.classes set rec_max = 3 where name = 'OE002';
-- (guard_submission body: see the live function; recording branch and rec_max check added)
