// Small visual effects + Word of the day. No libraries; respects "reduce motion".
import { esc, signSay } from "./db.js?v=202612231605";
import { md } from "./topic.js?v=202612231605";

export const reduceMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/* ---------- confetti ---------- */
export function confetti(ms = 2200) {
  if (reduceMotion()) return;
  const c = document.createElement("canvas");
  c.className = "fx-confetti";
  document.body.appendChild(c);
  const ctx = c.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  const resize = () => { c.width = innerWidth * dpr; c.height = innerHeight * dpr; };
  resize();
  const colors = ["#2F3E2C", "#E9D8A6", "#c2410c", "#fde047", "#6b7f4f", "#8aa0b5", "#f97316"];
  const parts = Array.from({ length: 140 }, () => ({
    x: innerWidth * (0.2 + Math.random() * 0.6) * dpr, y: innerHeight * 0.35 * dpr,
    vx: (Math.random() - 0.5) * 14 * dpr, vy: (-6 - Math.random() * 10) * dpr,
    w: (6 + Math.random() * 6) * dpr, h: (8 + Math.random() * 8) * dpr,
    r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3, col: colors[(Math.random() * colors.length) | 0],
  }));
  const start = performance.now();
  (function frame(now) {
    const t = now - start;
    ctx.clearRect(0, 0, c.width, c.height);
    parts.forEach((p) => {
      p.vy += 0.35 * dpr; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save(); ctx.globalAlpha = Math.max(0, 1 - t / ms); ctx.translate(p.x, p.y); ctx.rotate(p.r);
      ctx.fillStyle = p.col; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
    });
    if (t < ms) requestAnimationFrame(frame); else c.remove();
  })(start);
}

/* ---------- celebration after submitting ---------- */
export function celebrate(score, max) {
  const perfect = score === max;
  confetti(perfect ? 3000 : 2000);
  const box = document.createElement("div");
  box.className = "fx-pop";
  box.innerHTML = perfect
    ? `<div class="fx-trophy">🏆</div><div class="fx-big">Perfect score!</div><div>${score} / ${max}. Amazing work 👏</div>`
    : `<div class="fx-trophy">🎉</div><div class="fx-big">Submitted!</div><div>Your score: ${score} / ${max}</div>`;
  document.body.appendChild(box);
  setTimeout(() => box.classList.add("out"), 2600);
  setTimeout(() => box.remove(), 3200);
  box.onclick = () => box.remove();
}

/* ---------- Word of the day ---------- */
const VN_DATE = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Ho_Chi_Minh" }); // YYYY-MM-DD
function hash(s) { let h = 2166136261; for (const ch of s) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }

/** Picks today's word for a class from the lessons it has open. */
export async function wordOfTheDay(classId, topicIds, index) {
  if (!topicIds.length) return null;
  let all;
  try { all = await (await fetch("topics/words.json")).json(); } catch { return null; }
  const seen = new Set(), pool = [];
  topicIds.forEach((id) => (all[id] || []).forEach((w) => {
    const k = w[0].replace(/\*/g, "").toLowerCase();
    if (seen.has(k)) return; seen.add(k);
    pool.push({ w, topic: index.find((t) => t.id === id) });
  }));
  if (!pool.length) return null;
  const today = VN_DATE();
  const pick = pool[hash(today + "|" + classId) % pool.length];
  // A wrong meaning for the quick quiz: another word of the same kind (phrase/noun/verb…) when possible.
  const grp = (w) => { const p = String(w[2] || "").split(",")[0].trim(); return p === "phrasal verb" ? "pv" : ["noun", "verb", "adjective", "adverb"].includes(p) ? p : "phr"; };
  const others = pool.filter((p) => p.w[3] && p.w[3] !== pick.w[3]);
  const same = others.filter((p) => grp(p.w) === grp(pick.w));
  const from = same.length ? same : others;
  const alt = from.length ? from[hash(today + "#" + classId) % from.length].w[3] : null;
  return { ...pick, alt, date: today, first: hash(today + "!" + classId) % 2 === 0 };
}

export function wordCard(pick, { popup = false } = {}) {
  const [term, ipa, pos, vi, audio, example] = pick.w;
  const art = popup ? `<div class="pop-art"><svg class="scene" viewBox="0 0 420 110" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g stroke="#2E5A44" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g class="sw" style="transform-origin:50% 100%"><path d="M70 110C70 84 80 56 100 38" fill="none"/><path d="M84 80c-18-4-26-18-20-28c12 4 20 14 20 28zM92 58c4-16 18-24 28-18c-4 12-14 18-28 18zM98 44c-14-6-18-20-10-28c10 6 14 16 10 28z" fill="#B9D7A8"/></g><g class="sw" style="transform-origin:50% 100%;animation-delay:1s"><path d="M350 110c0-24-6-46-22-62" fill="none"/><path d="M340 80c16-6 22-20 16-30c-12 4-18 16-16 30zM332 60c-6-14-20-20-28-14c6 12 16 16 28 14z" fill="#CFE5D3"/></g><path class="fl" d="M210 20l3.5 10.5L224 34l-10.5 3.5L210 48l-3.5-10.5L196 34l10.5-3.5z" fill="#F2C6A0" stroke="none"/><path class="fl" style="animation-delay:1.2s" d="M250 58l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#fff" stroke="none"/><path class="fl" style="animation-delay:.6s" d="M168 62l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#fff" stroke="none"/></g></svg></div><div class="pop-body">` : "";
  return `<div class="wotd ${popup ? "pop" : ""}">${art}
    <div class="wotd-head"><span class="sparkle">✨</span> Word of the day</div>
    <div class="wotd-term">${audio ? `<button type="button" class="say" data-say="${esc(audio)}" aria-label="Listen">🔊</button>` : ""}${md(term.includes("**") ? term : `**${term}**`)}</div>
    <div class="wotd-ipa">${esc(ipa)}${pos ? ` <span class="pos">(${esc(pos)})</span>` : ""}</div>
    <div class="wotd-vi">${esc(vi)}</div>
    ${example ? `<div class="wotd-ex">“${md(example)}”</div>` : ""}
    ${pick.topic ? `<div class="wotd-from">from <b>${esc(pick.topic.title)}</b></div>` : ""}
    ${popup ? `<button class="accent" data-close style="margin-top:14px;width:100%;justify-content:center">Got it!</button></div>` : ""}
  </div>`;
}

/** Pop-up quiz version: the word, then two meanings to choose from. */
function quizCard(pick) {
  const [term, ipa, pos, vi, audio, example] = pick.w;
  const opts = pick.first ? [vi, pick.alt] : [pick.alt, vi];
  const card = wordCard(pick, { popup: true });
  return card
    .replace('<span class="sparkle">✨</span> Word of the day', '<span class="sparkle">✨</span> Word of the day · quick quiz')
    .replace(/<div class="wotd-vi">[\s\S]*?(?=<button class="accent" data-close)/, () => `<div class="wotd-q">What does it mean?</div>
      <div class="wotd-opts">${opts.map((o) => `<button type="button" class="wotd-opt" data-ok="${o === vi ? 1 : 0}">${esc(o)}</button>`).join("")}</div>
      <div class="wotd-res"></div>
      <div class="wotd-more" hidden>${example ? `<div class="wotd-ex">“${md(example)}”</div>` : ""}${pick.topic ? `<div class="wotd-from">from <b>${esc(pick.topic.title)}</b></div>` : ""}`)
    .replace('<button class="accent" data-close', '</div><button class="accent" data-close hidden');
}

/** Shows the pop-up once a day per student. With onAnswer(correct) it's a quick 2-option quiz. */
export function maybeWordPopup(pick, userId, onAnswer, onClose) {
  const key = `hh.wotd.${userId}`;
  let last = null;
  try { last = localStorage.getItem(key); } catch {}
  if (last === pick.date) return false;
  const ov = document.createElement("div");
  ov.className = "fx-overlay";
  const quiz = !!(onAnswer && pick.alt && pick.w[3]);
  ov.innerHTML = quiz ? quizCard(pick) : wordCard(pick, { popup: true });
  document.body.appendChild(ov);
  bindSay(ov);
  if (quiz) ov.querySelectorAll(".wotd-opt").forEach((b) => (b.onclick = () => {
    const ok = b.dataset.ok === "1";
    ov.querySelectorAll(".wotd-opt").forEach((x) => { x.disabled = true; if (x.dataset.ok === "1") x.classList.add("right"); });
    if (!ok) b.classList.add("wrong");
    ov.querySelector(".wotd-res").innerHTML = ok ? `<div class="g-ok">Correct! ✓ Well done 🎉</div>` : `<div class="g-no">Not quite, but now you know it 😊</div>`;
    ov.querySelector(".wotd-more").hidden = false;
    const done = ov.querySelector("[data-close]"); done.hidden = false; done.focus({ preventScroll: true });
    try { localStorage.setItem(key, pick.date); } catch {}
    if (ok && !reduceMotion()) confetti(1400);
    try { onAnswer(ok); } catch {}
  }));
  let closed = false;
  const close = () => { if (closed) return; closed = true; try { localStorage.setItem(key, pick.date); } catch {} ov.classList.add("out"); setTimeout(() => ov.remove(), 250); onClose?.(); };
  ov.querySelector("[data-close]").onclick = close;
  let downOn = false; ov.addEventListener("mousedown", (e) => { downOn = e.target === ov; });
  ov.addEventListener("click", (e) => { if (e.target === ov && downOn) close(); downOn = false; });
  window.addEventListener("hashchange", close, { once: true }); // leaving the page closes it too
  return true;
}

let player;
export function bindSay(root) {
  signSay(root);
  root.addEventListener("click", (e) => {
    const b = e.target.closest("[data-say]"); if (!b) return;
    player = player || new Audio();
    player.src = b.dataset.say; b.classList.add("on");
    player.onended = player.onerror = () => b.classList.remove("on");
    player.play().catch(() => b.classList.remove("on"));
  });
}
