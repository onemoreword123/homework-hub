// Fill these two values from Supabase → Project Settings → API.
// Both are safe to be public (security is enforced by the database rules).
export const SUPABASE_URL = "https://fnropmievaezmflbrftw.supabase.co";
export const SUPABASE_KEY = "sb_publishable_eYskwBWxr9qm2zb_GGRDAg_7r2wsmjE";

// Students log in with a username; behind the scenes it becomes username@this-domain.
// No emails are ever sent to it. Must match STUDENT_EMAIL_DOMAIN in the Netlify function.
export const EMAIL_DOMAIN = "students.homework-hub.app";

export const MAX_RECORDING_SECONDS = 180;

// On/off switches. true = on, false = off (the code stays, so it can be switched back on any time).
export const GAMES_ON = false;      // 🎮 Word games (students' button + page, teacher's Games tab)
export const PET_ON = true;        // 🐣 Feed your pet typing game (students' button + page)
export const WOTD_QUIZ_ON = false;  // ✨ Word of the day as a 2-option quiz (off = the normal word card)
