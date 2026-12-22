# OneMoreWord Homework Hub

Homework site for OneMoreWord classes.

- `docs/` – the website (published by GitHub Pages)
- `docs/topics/index.json` – the list of lessons (titles only) · `docs/topics/words.json` – word-of-the-day list
- Lesson files (`<topic>.json`) and audio (`<topic>.mp3`, word audio `v/<id>.mp3`) are **private**: they live in the Supabase storage bucket `media` (`t/`, `a/`, `v/` folders), never in this public repo. Students can only open lessons that are switched on for their class.
- To add a lesson: add its entry to `docs/topics/index.json` here, then upload the lesson `.json` and `.mp3` files in the teacher dashboard (Topics → ⬆ Upload lesson files). `.gitignore` stops them being committed by mistake.
- Student pages block copying, right-click, saving and printing (`docs/js/protect.js`); only the teacher's full corrected version can be copied.
- `supabase/setup.sql` – database setup
- `supabase/functions/admin/` – teacher account tools (Supabase Edge Function)

Student logins, answers and recordings are stored in Supabase, not in this repository.
- Teacher notes (`docs/js/notes.js`, table `teacher_notes`, teachers only): in the teacher dashboard's lesson preview, phrases with a note are highlighted; click one for its meaning, collocations, speaking questions and optional sample answers. Select words in the lesson to add a note, or paste notes as text.
- `game_scores` table (setup in `supabase/games.sql`): one row per finished round of 🐣 Feed your pet, and per Word of the day quiz answer (quiz switch `WOTD_QUIZ_ON` in `docs/js/config.js`). Lesson words for the pet come from `docs/js/words.js`.
