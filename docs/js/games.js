// 🎮 Word games: Meaning Match, Listen & Pick, Fill the Gap.
// Loaded only when a student opens the games page. Uses the same word list as Word of the day
// (topics/words.json), so nothing new is downloaded. One small database row is saved per round.
import { esc, mediaUrls, toast } from "./db.js?v=202612221106";
import { md } from "./topic.js?v=202612221106";
import { confetti } from "./fx.js?v=202612221106";

export const GAMES = {
  meaning: { icon: "🧩", name: "Meaning Match", desc: "See a phrase, pick its meaning." },
  listen: { icon: "🎧", name: "Listen & Pick", desc: "Hear it, then choose what it means." },
  gap: { icon: "✏️", name: "Fill the Gap", desc: "Use the meaning clue to complete a sentence." },
};
const ROUND = 10, PTS = 10, BONUS = 5; // 10 points a word, +5 from the 3rd right answer in a row

/* ---------- levels ---------- */
export const LEVELS = [
  { min: 0, icon: "🌱", name: "Starter" },
  { min: 50, icon: "🌿", name: "Growing" },
  { min: 70, icon: "🌳", name: "Strong" },
  { min: 85, icon: "⭐", name: "Word Master" },
];
/** Level from the last 10 game rounds (Word of the day doesn't count). Needs 3 rounds. */
export function levelOf(rows) {
  const r = rows.filter((x) => x.game !== "wotd").slice(0, 10);
  if (r.length < 3) return { ...LEVELS[0], pct: null, rounds: r.length };
  const pct = Math.round((100 * r.reduce((a, x) => a + x.correct, 0)) / r.reduce((a, x) => a + x.total, 0));
  const i = LEVELS.findLastIndex((l) => pct >= l.min);
  return { ...LEVELS[i], pct, rounds: r.length, next: LEVELS[i + 1] };
}
const vnDay = (d) => new Date(d).toLocaleDateString("en-CA", { timeZone: "Asia/Ho_Chi_Minh" });
/** Days in a row with any practice (today, or up to yesterday if not played yet today). */
export function dayStreak(rows) {
  const days = new Set(rows.map((r) => vnDay(r.created_at)));
  let n = 0, d = new Date();
  if (!days.has(vnDay(d))) d = new Date(d - 864e5);
  while (days.has(vnDay(d))) { n++; d = new Date(d - 864e5); }
  return n;
}

/* ---------- words ---------- */
const plain = (s) => String(s || "").replace(/\*/g, "").trim();
const groupOf = (pos) => { const p = String(pos || "").split(",")[0].trim(); return p === "phrasal verb" ? "pv" : ["noun", "verb", "adjective", "adverb"].includes(p) ? p : "phr"; };
const toks = (s) => plain(s).toLowerCase().replace(/\b(sth|sb|n|v-ing|v|someone|something)\b|\+/g, " ").match(/[a-z']+/g) || [];
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

const IRR = { got: "get", gotten: "get", went: "go", gone: "go", made: "make", took: "take", taken: "take", came: "come", gave: "give", given: "give", felt: "feel", found: "find", bought: "buy", thought: "think", brought: "bring", kept: "keep", left: "leave", ran: "run", said: "say", saw: "see", seen: "see", told: "tell", was: "be", were: "be", is: "be", are: "be", been: "be", did: "do", done: "do", had: "have", has: "have", knew: "know", known: "know", met: "meet", paid: "pay", sold: "sell", spent: "spend", stood: "stand", wore: "wear", worn: "wear", grew: "grow", grown: "grow", fell: "fall", fallen: "fall", held: "hold", heard: "hear", lost: "lose", let: "let", set: "set", brought: "bring", caught: "catch", taught: "teach", broke: "break", broken: "break", chose: "choose", spoke: "speak", wrote: "write", written: "write", ate: "eat", drank: "drink", began: "begin", begun: "begin", led: "lead", meant: "mean", sent: "send", built: "build", hung: "hang" };
/** The part of the example sentence to blank out for Fill the Gap (or null). */
export function gapOf(term, ex) {
  if (!ex) return null;
  const want = toks(term); if (!want.length) return null;
  const stem = (w) => { w = IRR[w] || w; return w.slice(0, 4); };
  let best = null, bestScore = 0, bestFit = 0;
  for (const m of ex.matchAll(/\*\*(.+?)\*\*/g)) {
    const segT = toks(m[1]), have = new Set(segT.map(stem));
    const hit = want.filter((w) => have.has(stem(w))).length;
    const score = hit / want.length, fit = hit / Math.max(segT.length, 1);
    if (score > bestScore || (score === bestScore && fit > bestFit)) { best = m[1]; bestScore = score; bestFit = fit; }
  }
  let sentence = plain(ex);
  if (bestScore < 0.5) { // not bolded: look for the phrase itself
    const t = plain(term).replace(/\s*\+.*$/, "").replace(/[.…!?]+$/, "");
    const i = sentence.toLowerCase().indexOf(t.toLowerCase());
    if (i < 0 || t.length < 2) return null;
    best = sentence.slice(i, i + t.length);
  }
  if (bestScore >= 0.5 && toks(best).length - want.length >= 2) { // bold part holds more than this phrase: blank only the phrase
    const ws = new Set(want.map(stem));
    const hits = [...best.matchAll(/[a-z']+/gi)].filter((m) => ws.has(stem(m[0].toLowerCase())));
    if (hits.length) best = best.slice(hits[0].index, hits.at(-1).index + hits.at(-1)[0].length);
  }
  const answer = best.replace(/[\s.,!?…:;]+$/, "").trim();
  const at = sentence.indexOf(answer);
  if (at < 0 || !answer) return null;
  const before = sentence.slice(0, at), after = sentence.slice(at + answer.length);
  if ((before + " " + after).split(/\s+/).filter((w) => /[a-z]/i.test(w)).length < 3) return null; // too little context
  return { before, after, answer };
}

/** All words from the given lessons, one entry per phrase. */
export async function loadWords(topicIds, index) {
  let all;
  try { all = await (await fetch("topics/words.json")).json(); } catch { return []; }
  const seen = new Set(), out = [];
  topicIds.forEach((id) => (all[id] || []).forEach(([term, ipa, pos, vi, audio, example, exAudio]) => {
    const k = plain(term).toLowerCase();
    if (!k || seen.has(k)) return; seen.add(k);
    out.push({ term, show: plain(term), ipa, pos, vi, audio, example, exAudio, group: groupOf(pos), tier: tierOf(term), topic: id, gap: gapOf(term, example), lesson: index.find((t) => t.id === id)?.title || "" });
  }));
  return out;
}

/** Builds the questions for one round. */
/** 0 = word (1–2 words), 1 = phrase, 2 = sentence. Notes like "sth", "+ N", "(for sth)" don't count. */
export function tierOf(term) {
  const t = plain(term);
  const core = t.replace(/\([^)]*\)/g, " ").replace(/\+.*$/, " ").replace(/\b(sth|sb|someone|something)\b/gi, " ").replace(/[.,!?…:;'’]/g, " ").trim().split(/\s+/).filter(Boolean);
  if (/^[A-Z]/.test(t) && (/[.?!…]$/.test(t) || core.length >= 3) && !/^[A-Z][a-z]*$/.test(t)) return 2;
  return core.length <= 2 ? 0 : 1;
}
const MIX = [4, 3, 3]; // a round: 4 short words, then 3 phrases, then 3 sentences

/** Builds the questions for one round: short words first, then phrases, then sentences (each short → long). */
function makeRound(game, words, focus = []) {
  const usable = game === "gap" ? words.filter((w) => w.gap && w.vi) : game === "listen" ? words.filter((w) => w.audio && w.vi) : words.filter((w) => w.vi);
  if (usable.length < 4) return [];
  const keys = new Set(focus), n = Math.min(ROUND, usable.length);
  const byTier = [0, 1, 2].map((t) => { const a = usable.filter((w) => w.tier === t); return [...shuffle(a.filter((w) => keys.has(w.show))), ...shuffle(a.filter((w) => !keys.has(w.show)))]; });
  const picks = [];
  const want = MIX.map((m) => Math.round((m * n) / ROUND));
  // practise-my-mistakes words come first, in their own tier
  usable.filter((w) => keys.has(w.show)).slice(0, n).forEach((w) => { picks.push(w); want[w.tier] = Math.max(0, want[w.tier] - 1); byTier[w.tier] = byTier[w.tier].filter((x) => x !== w); });
  for (let t = 0; t < 3; t++) picks.push(...byTier[t].splice(0, Math.min(want[t], n - picks.length)));
  for (const t of [1, 0, 2]) if (picks.length < n) picks.push(...byTier[t].splice(0, n - picks.length)); // a tier ran short: fill from the others
  const val = (w) => (game === "gap" ? w.gap.answer : w.vi); // Meaning Match and Listen & Pick: Vietnamese meanings
  const len = (w) => val(w).length;
  picks.sort((a, b) => a.tier - b.tier || plain(a.show).length - plain(b.show).length);
  return picks.map((w) => {
    const right = val(w), seen = new Set([right.toLowerCase()]), wrong = [];
    // wrong options: same size (word/phrase/sentence) and kind first, so the answer doesn't stand out
    const others = usable.filter((x) => x !== w && plain(x.vi).toLowerCase() !== plain(w.vi).toLowerCase()); // never two options with the same meaning
    const rank = (x) => (x.tier === w.tier ? 0 : 2) + (x.group === w.group ? 0 : 1);
    const pool = shuffle(others).sort((a, b) => rank(a) - rank(b) || Math.abs(len(a) - len(w)) / 15 - Math.abs(len(b) - len(w)) / 15 | 0);
    for (const x of pool) {
      const v = val(x); if (seen.has(v.toLowerCase())) continue;
      seen.add(v.toLowerCase()); wrong.push(v); if (wrong.length === 2) break;
    }
    return { w, right, options: shuffle([right, ...wrong]) };
  });
}

/* ---------- encouragement ---------- */
const pick1 = (a) => a[(Math.random() * a.length) | 0];
function cheer(correct, total) {
  const p = correct / total;
  if (p === 1) return pick1(["Perfect! These words are yours now 🌟", "10 out of 10 brain power! Amazing 🏆", "Flawless! Your teacher would be proud 👏"]);
  if (p >= 0.8) return pick1(["Great work! Just a couple to review 💪", "So close to perfect, brilliant job! ✨", "Excellent! You really know these words 🎉"]);
  if (p >= 0.6) return pick1(["Good job! A bit more practice and you'll nail it 👍", "Nice! You're getting stronger every round 🌿", "Well done! Review the missed words and try again 🔁"]);
  if (p >= 0.4) return pick1(["Good effort! Try again, you'll beat this score 😊", "You're learning! Every round makes these words stick 🧠", "Not bad at all. Look at the words below, then go again 🔁"]);
  return pick1(["Every round helps. Let's look at these words together 💪", "Tricky ones today! Check the words below and have another go 🌱", "Don't give up! Mistakes are how new words stick 😊"]);
}
const stars = (c, t) => { const p = c / t; return p >= 0.9 ? 3 : p >= 0.6 ? 2 : p >= 0.3 ? 1 : 0; };

/* ---------- audio ---------- */
let player;
async function say(path) {
  if (!path) return;
  const url = (await mediaUrls([path]))[path];
  player = player || new Audio();
  player.src = url;
  return player.play().catch(() => {});
}

/* ---------- pages ---------- */
/** Games home: level, streak, the three games. */
export async function gamesHome(el, ctx) {
  const { c, user } = ctx;
  el.innerHTML = `<div style="padding-top:18px"><a href="#/" class="back-btn"><span aria-hidden="true">←</span> All homework</a></div><p class="muted">Loading…</p>`;
  const [words, rows] = await Promise.all([ctx.words(), myRows(c, user.id)]);
  const lv = levelOf(rows), streak = dayStreak(rows);
  saveLevel(user.id, lv);
  const best = (g) => Math.max(0, ...rows.filter((r) => r.game === g).map((r) => r.points));
  const played = (g) => rows.some((r) => r.game === g);
  const lessons = [...new Map(words.map((w) => [w.topic, w.lesson])).entries()];
  const sel = sessionStorage.getItem("hh.g.lesson") || "";
  const toNext = lv.next ? lv.next.min - (lv.pct ?? 0) : 0;
  el.innerHTML = `<div style="padding-top:18px"><a href="#/" class="back-btn"><span aria-hidden="true">←</span> All homework</a></div>
    <section class="card g-hero">
      <div class="g-level"><div class="g-badge">${lv.icon}</div><div style="flex:1;min-width:0">
        <div class="small muted">Your level</div><h2 style="margin:0">${lv.name}</h2>
        ${lv.pct === null ? `<div class="small muted">Play ${3 - lv.rounds} more round${3 - lv.rounds === 1 ? "" : "s"} to get your level.</div>`
          : `<div class="g-bar"><i style="width:${lv.pct}%"></i></div><div class="small muted">${lv.pct}% right in your last ${lv.rounds} rounds${lv.next ? ` · ${toNext}% more for ${lv.next.icon} ${lv.next.name}` : " · top level!"}</div>`}
      </div></div>
      <div class="g-stats"><div><b>${streak ? `🔥 ${streak}` : "–"}</b><span>day${streak === 1 ? "" : "s"} in a row</span></div><div><b>${rows.filter((r) => r.game !== "wotd").length}</b><span>rounds played</span></div><div><b>${words.length}</b><span>words to learn</span></div></div>
    </section>
    <div class="g-pickrow"><label class="small" for="g-lesson"><b>Words from</b></label>
      <select id="g-lesson"><option value="">All my lessons</option>${lessons.map(([id, t]) => `<option value="${esc(id)}"${id === sel ? " selected" : ""}>${esc(t)}</option>`).join("")}</select></div>
    <div class="g-list">${Object.entries(GAMES).map(([k, g]) => `<a class="g-tile" href="#/games/${k}"><span class="g-ic">${g.icon}</span><span class="g-txt"><b>${g.name}</b><span class="small muted">${g.desc}</span></span><span class="g-best">${played(k) ? `<span class="small muted">Best</span><b>${best(k)}</b>` : `<span class="pill new">New</span>`}</span></a>`).join("")}</div>
    ${words.length ? "" : `<div class="card"><p>No words yet. Your teacher will open lessons for your class soon.</p></div>`}`;
  el.querySelector("#g-lesson").onchange = (e) => sessionStorage.setItem("hh.g.lesson", e.target.value);
}

async function myRows(c, uid) {
  const { data } = await c.from("game_scores").select("game,correct,total,points,created_at").eq("student_id", uid).order("created_at", { ascending: false }).limit(300);
  return data || [];
}
function saveLevel(uid, lv) { try { localStorage.setItem("hh.lvl." + uid, JSON.stringify({ icon: lv.icon, name: lv.name, pct: lv.pct })); } catch {} }

/** One round of a game. */
export async function playGame(el, game, ctx, focus = []) {
  const { c, user } = ctx;
  const G = GAMES[game]; if (!G) { location.hash = "#/games"; return; }
  const lesson = sessionStorage.getItem("hh.g.lesson") || "";
  const all = await ctx.words();
  const words = lesson && all.some((w) => w.topic === lesson) ? all.filter((w) => w.topic === lesson) : all;
  let qs = makeRound(game, words, focus);
  if (qs.length < 4 && words !== all) qs = makeRound(game, all, focus); // one lesson too small: use all lessons
  const back = `<div style="padding-top:18px"><a href="#/games" class="small">← Games</a></div>`;
  if (!qs.length) { el.innerHTML = `${back}<div class="card"><h2>${G.icon} ${G.name}</h2><p>There aren't enough words for this game yet. Try another game, or come back after your next lesson!</p></div>`; return; }
  if (game === "listen") mediaUrls(qs.map((q) => q.w.audio)); // get the audio links ready

  let i = 0, correct = 0, points = 0, streak = 0, bestStreak = 0; const missed = [];
  el.innerHTML = `${back}<section class="card game" aria-live="polite"><div class="g-top"><span>${G.icon} <b>${G.name}</b></span><span class="g-prog"></span><span class="g-pts"></span></div><div class="g-track"><i></i></div><div class="g-body"></div></section>`;
  const body = el.querySelector(".g-body");
  const top = () => {
    el.querySelector(".g-prog").textContent = `${Math.min(i + 1, qs.length)} / ${qs.length}`;
    el.querySelector(".g-pts").innerHTML = `${streak >= 2 ? `<span class="g-fire">🔥${streak}</span> ` : ""}<b>${points}</b> pts`;
    el.querySelector(".g-track i").style.width = `${(100 * i) / qs.length}%`;
  };

  function ask() {
    const q = qs[i]; top();
    const prompt = game === "meaning"
      ? `<div class="g-q">What does this mean?</div><div class="g-term">${q.w.audio ? `<button type="button" class="say" data-play aria-label="Listen">🔊</button>` : ""}${esc(q.w.show)}</div><div class="g-ipa">${esc(q.w.ipa || "")}</div>`
      : game === "listen"
        ? `<div class="g-q">Listen. What does it mean?</div><button type="button" class="g-big-say" data-play aria-label="Play again">🔊</button><div class="small muted">Tap to hear it again</div>`
        : `<div class="g-q">Choose the missing words.</div><div class="g-sent">${esc(q.w.gap.before)}<span class="g-blank">______</span>${esc(q.w.gap.after)}</div><div class="g-clue">💡 Nghĩa: <b>${esc(q.w.vi)}</b></div>`;
    body.innerHTML = `<div class="g-prompt">${prompt}</div><div class="g-opts">${q.options.map((o, k) => `<button type="button" class="g-opt" data-k="${k}">${esc(o)}</button>`).join("")}</div><div class="g-fb"></div>`;
    body.querySelector("[data-play]")?.addEventListener("click", () => say(q.w.audio));
    if (game === "listen") say(q.w.audio);
    body.querySelectorAll(".g-opt").forEach((b) => (b.onclick = () => answer(q, q.options[+b.dataset.k], b)));
  }

  function answer(q, choice, btn) {
    const ok = choice === q.right;
    body.querySelectorAll(".g-opt").forEach((b) => { b.disabled = true; if (q.options[+b.dataset.k] === q.right) b.classList.add("right"); });
    if (ok) { correct++; streak++; bestStreak = Math.max(bestStreak, streak); points += PTS + (streak >= 3 ? BONUS : 0); }
    else { btn.classList.add("wrong"); streak = 0; missed.push(q.w); }
    i++; top(); el.querySelector(".g-prog").textContent = `${i} / ${qs.length}`;
    if (game === "gap") body.querySelector(".g-blank").outerHTML = `<b class="g-filled ${ok ? "ok" : ""}">${esc(q.right)}</b>`;
    const extra = `<div class="g-word">${q.w.audio && game !== "meaning" ? `<button type="button" class="say" data-play2 aria-label="Listen">🔊</button>` : ""}<b>${esc(q.w.show)}</b>${game !== "meaning" ? ` · ${esc(q.w.vi)}` : ""}${q.w.example && game !== "gap" ? `<div class="g-ex">“${md(q.w.example)}”</div>` : ""}</div>`;
    const fb = body.querySelector(".g-fb");
    if (ok) {
      fb.innerHTML = `<div class="g-ok">${pick1(["Correct! ✓", "Yes! ✓", "Nice one! ✓", "Spot on! ✓"])}${streak >= 3 ? ` <span class="g-fire">🔥 ${streak} in a row +${BONUS}</span>` : ""}</div>${game === "listen" ? `<div class="g-heard">You heard: <b>${esc(q.w.show)}</b></div>` : ""}`;
      setTimeout(next, (streak >= 3 ? 1100 : 850) + (game === "listen" ? 600 : 0));
    } else {
      fb.innerHTML = `<div class="g-no">Not quite. Here's the answer:</div>${extra}<button class="accent g-next">${i < qs.length ? "Next →" : "See my score"}</button>`;
      fb.querySelector("[data-play2]")?.addEventListener("click", () => say(q.w.audio));
      fb.querySelector(".g-next").onclick = next;
      fb.querySelector(".g-next").focus({ preventScroll: true });
    }
  }
  function next() { if (i < qs.length) ask(); else finish(); }

  async function finish() {
    const before = await myRows(c, user.id);
    const prevBest = Math.max(0, ...before.filter((r) => r.game === game).map((r) => r.points));
    const firstTime = !before.some((r) => r.game === game);
    const row = { student_id: user.id, game, correct, total: qs.length, points, missed: missed.map((w) => w.show) };
    const { error } = await c.from("game_scores").insert(row);
    if (error) toast("Couldn't save your score (check your internet). Your practice still counts!", 4000);
    const after = error ? before : [{ ...row, created_at: new Date().toISOString() }, ...before];
    const lvA = levelOf(before), lvB = levelOf(after);
    saveLevel(user.id, lvB);
    const up = lvA.pct !== null && LEVELS.indexOf(LEVELS.find((l) => l.name === lvB.name)) > LEVELS.indexOf(LEVELS.find((l) => l.name === lvA.name));
    const pb = !firstTime && points > prevBest;
    const s = stars(correct, qs.length);
    if (correct / qs.length >= 0.8 || pb || up) confetti(correct === qs.length ? 3000 : 2000);
    el.querySelector(".g-track i").style.width = "100%";
    body.innerHTML = `<div class="g-result">
      <div class="g-stars">${[0, 1, 2].map((k) => `<span class="${k < s ? "on" : ""}" style="animation-delay:${0.15 * k}s">★</span>`).join("")}</div>
      <div class="g-score">${correct} / ${qs.length}</div>
      <div class="g-sub">${points} points${bestStreak >= 3 ? ` · best streak 🔥${bestStreak}` : ""}</div>
      ${pb ? `<div class="g-badge2">🏅 New personal best! (was ${prevBest})</div>` : ""}
      ${up ? `<div class="g-badge2">${lvB.icon} Level up! You're now <b>${lvB.name}</b></div>` : ""}
      ${lvA.pct === null && lvB.pct !== null ? `<div class="g-badge2">${lvB.icon} Your level: <b>${lvB.name}</b></div>` : ""}
      <p class="g-cheer">${cheer(correct, qs.length)}</p>
      <div class="g-actions">${missed.length ? `<button class="accent" data-again="miss">🔁 Practise my mistakes</button>` : ""}<button ${missed.length ? 'class="ghost"' : 'class="accent"'} data-again="new">Play again</button><a class="btn ghost" href="#/games">Other games</a></div>
      ${missed.length ? `<h3 style="margin:22px 0 6px;text-align:left">Words to review</h3><div class="g-review">${missed.map((w) => `<div class="g-word">${w.audio ? `<button type="button" class="say" data-say2="${esc(w.audio)}" aria-label="Listen">🔊</button>` : ""}<b>${esc(w.show)}</b> <span class="small muted">${esc(w.ipa || "")}</span><div>${esc(w.vi)}</div>${w.example ? `<div class="g-ex">“${md(w.example)}”</div>` : ""}</div>`).join("")}</div>` : ""}
    </div>`;
    body.querySelectorAll("[data-say2]").forEach((b) => (b.onclick = () => say(b.dataset.say2)));
    body.querySelector('[data-again="new"]').onclick = () => playGame(el, game, ctx);
    body.querySelector('[data-again="miss"]')?.addEventListener("click", () => playGame(el, game, ctx, missed.map((w) => w.show)));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  ask();
}
