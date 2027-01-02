import { SUPABASE_URL, SUPABASE_KEY, EMAIL_DOMAIN } from "./config.js?v=202701022019";

let client;
export async function sb() {
  if (client) return client;
  if (window.__mockSupabase) return (client = window.__mockSupabase);
  // bundled locally (one file from our own site, cached by the browser) instead of many small files from a CDN
  const { createClient } = await import("./vendor/supabase.min.js");
  client = createClient(SUPABASE_URL, SUPABASE_KEY);
  return client;
}

export const toEmail = (u) => (u.includes("@") ? u.trim() : `${u.trim().toLowerCase()}@${EMAIL_DOMAIN}`);

export async function signIn(username, password) {
  const c = await sb();
  const { data, error } = await c.auth.signInWithPassword({ email: toEmail(username), password });
  if (error) throw error;
  return data;
}

export async function signOut() {
  const c = await sb();
  // only this device: logging out on a phone must not cut off the same account on a laptop mid-homework
  try { await c.auth.signOut({ scope: "local" }); } catch (e) {}
  location.href = "index.html";
}

/** Returns {user, profile} or redirects to login. */
export async function requireUser(role) {
  const c = await sb();
  const { data } = await c.auth.getSession();
  const user = data.session?.user;
  if (!user) { location.href = "index.html"; throw new Error("not signed in"); }
  // Use the profile saved on this device straight away (saves a round trip to the database),
  // then refresh it in the background. The database's own rules still protect all data.
  const PK = "hh.profile." + user.id;
  let cached = null;
  try { cached = JSON.parse(localStorage.getItem(PK) || "null"); } catch (e) {}
  const fresh = Promise.resolve(c.from("profiles").select("*").eq("id", user.id).maybeSingle()).then(({ data: p }) => {
    try { p ? localStorage.setItem(PK, JSON.stringify(p)) : localStorage.removeItem(PK); } catch (e) {}
    if (cached && (!p || p.role !== cached.role || p.class_id !== cached.class_id)) location.reload();
    return p;
  });
  const profile = cached || (await fresh);
  if (!profile) {
    document.body.innerHTML = `<div class="wrap"><div class="card"><h2>Account not set up</h2><p>Your login works, but it has no profile yet. Ask your teacher to check your account.</p><button onclick="history.back()">Back</button></div></div>`;
    throw new Error("no profile");
  }
  if (role && profile.role !== role) {
    location.href = profile.role === "teacher" ? "teacher.html" : "student.html";
    throw new Error("wrong role");
  }
  return { user, profile, session: data.session };
}

const topicCache = {};
export async function loadTopicIndex() {
  const r = await fetch("topics/index.json", { cache: "no-cache" });
  return r.json();
}
/* Lesson files and audio live in the private Supabase bucket "media":
   t/<topic>.json (lesson), a/<topic>.mp3 (listening), v/<id>.mp3 (word audio).
   Students can only read lessons that are open for their class. */
export const MEDIA = "media";
export async function loadTopic(id) {
  if (!topicCache[id]) topicCache[id] = (async () => {
    const c = await sb();
    const { data, error } = await c.storage.from(MEDIA).download(`t/${id}.json`);
    if (error || !data) { delete topicCache[id]; throw new Error("Topic not found"); }
    return JSON.parse(await data.text());
  })();
  return topicCache[id];
}
/* Lesson JSON still refers to audio as "audio/<topic>.mp3" and "audio/v/<id>.mp3". */
export const mediaPath = (p) => (!p ? null : p.startsWith("audio/v/") ? "v/" + p.slice(8) : p.startsWith("audio/") ? "a/" + p.slice(6) : /^[atv]\//.test(p) ? p : null);
const urlCache = {}, pending = {};
/* Signs private files in one request; paths already being signed wait for that request instead of asking again. */
export async function mediaUrls(paths) {
  const uniq = [...new Set(paths)].filter((p) => mediaPath(p) && !urlCache[p]);
  const need = uniq.filter((p) => !pending[p]);
  if (need.length) {
    const job = (async () => {
      try {
        const c = await sb();
        for (let i = 0; i < need.length; i += 200) {
          const part = need.slice(i, i + 200);
          const { data } = await c.storage.from(MEDIA).createSignedUrls(part.map(mediaPath), 6 * 3600);
          (data || []).forEach((d, j) => { if (d?.signedUrl) urlCache[part[j]] = d.signedUrl; });
        }
      } catch (e) { console.warn("could not sign media links", e); }
    })();
    need.forEach((p) => (pending[p] = job));
    job.finally(() => need.forEach((p) => delete pending[p]));
  }
  await Promise.all([...new Set(uniq.map((p) => pending[p]).filter(Boolean))]);
  return Object.fromEntries(paths.map((p) => [p, urlCache[p] || p]));
}
/* Swap every 🔊 button's file path for a short-lived private link (done before the tap so phones play straight away). */
export async function signSay(root) {
  const btns = [...root.querySelectorAll("[data-say]")].filter((b) => mediaPath(b.dataset.say));
  if (!btns.length) return;
  const map = await mediaUrls(btns.map((b) => b.dataset.say));
  btns.forEach((b) => (b.dataset.say = map[b.dataset.say]));
}

export function toast(msg, ms = 2600) {
  const t = document.createElement("div");
  t.className = "toast"; t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), ms);
}

export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export function fmtDate(d) {
  if (!d) return "";
  return new Date(d).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
}

export async function signedUrl(path) {
  if (!path || path.startsWith("deleted/")) return null; // old recordings removed to save space
  const c = await sb();
  const { data, error } = await c.storage.from("recordings").createSignedUrl(path, 3600);
  if (error) return null;
  return data.signedUrl;
}

/* Course order for one class: topics the teacher has arranged (position) come first in that order;
   the rest follow the default order of topics/index.json. */
export function courseOrder(index, rows) {
  const pos = (id) => { const i = index.findIndex((t) => t.id === id); return i < 0 ? 999 : i; };
  const key = (r) => (r.position ?? null) !== null ? r.position : 1000 + pos(r.topic_id);
  return [...(rows || [])].sort((a, b) => key(a) - key(b));
}
