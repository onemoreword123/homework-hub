// Renders a topic's lesson notes and homework from its JSON file.
import { esc, signSay, mediaUrls, mediaPath } from "./db.js?v=202701022019";
import { guardAudio } from "./protect.js?v=202701022019";

const norm = (s) => String(s ?? "").toLowerCase().replace(/[’‘`]/g, "'").replace(/[“”]/g, '"')
  .replace(/[.,!?;:"…]/g, "").replace(/-/g, " ")
  // contractions count the same as the full form (I've = I have, can't = cannot), so typed sentences aren't marked wrong for style
  .replace(/\bcan't\b|\bcannot\b/g, "can not").replace(/\bwon't\b/g, "will not").replace(/n't\b/g, " not")
  .replace(/'re\b/g, " are").replace(/'ve\b/g, " have").replace(/'m\b/g, " am").replace(/'ll\b/g, " will").replace(/'d\b/g, " would")
  .replace(/\bokay\b/g, "ok").replace(/\bany more\b/g, "anymore")
  .replace(/\s+/g, " ").trim();

const BLANK = /\{([^}]+)\}/g;

/* ---------------- Lesson ---------------- */
// **bold**, *italic* inside lesson text
export const md = (t) => esc(t).replace(/\*\*\*(.+?)\*\*\*/g, "<b><i>$1</i></b>").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*(.+?)\*/g, "<i>$1</i>");

// a fun-fact line: drop flag emoji (Windows shows them as letters), use a cute icon instead, and bold the "Country:" part
const factSplit = (en, icon) => {
  let t = String(en).replace(/^(?:[\u{1F1E6}-\u{1F1FF}]{2}|\u{1F3F4}[\u{E0060}-\u{E007F}]+)\s*(?:&\s*(?:[\u{1F1E6}-\u{1F1FF}]{2})\s*)?/u, (f) => f.includes("&") ? "& " : "").trim();
  const lead = t.match(/^(\p{Extended_Pictographic}\uFE0F?)\s*/u);
  if (lead) { icon = icon || lead[1]; t = t.slice(lead[0].length); }
  t = t.replace(/\s*&\s*(?:[\u{1F1E6}-\u{1F1FF}]{2})\s*/gu, " & ");
  const c = t.match(/^([^:]{2,40}):\s+/);
  return { icon: icon || "✨", tag: c ? c[1] + ":" : "", text: c ? t.slice(c[0].length) : t };
};
export function renderLesson(el, topic) {
  if (!topic.lesson?.length) { el.innerHTML = `<div class="card"><p class="muted">No lesson notes for this topic.</p></div>`; return; }
  el.innerHTML = topic.lesson.map((b, bi) => {
    if (b.type === "banner") return `<img class="lesson-banner${b.fit === "contain" ? " contain" : ""}" src="${esc(b.src)}" alt="" loading="lazy"${b.bg ? ` style="background:${esc(b.bg)}"` : ""}>`;
    if (b.type === "heading") return `<h2 class="lesson-h">${md(b.text)}</h2>`;
    if (b.type === "questions") return `<section class="card">${b.label ? `<div class="hl-label">${md(b.label)}</div>` : `<h2>${md(b.title)}</h2>`}${b.note ? `<p class="muted small">${md(b.note)}</p>` : ""}<ul>${b.items.map((q) => `<li>${md(q)}</li>`).join("")}</ul></section>`;
    if (b.type === "vocab") return `<section class="card">${b.label ? `<div class="hl-label">${md(b.label)}</div>` : ""}<h2>${md(b.title)}</h2><table class="t"><tr><th>Word</th><th>Meaning</th></tr>${b.rows.map((r) => `<tr><td>${r[3] ? `<button type="button" class="say" data-say="${esc(r[3])}" aria-label="Listen">🔊</button>` : ""}<span class="v-term" data-ex2="${esc(exKey(r[0]))}"><b>${md(r[0])}</b></span><br><span class="ipa">${esc(r[1])}</span></td><td>${md(r[2])}</td></tr>`).join("")}</table></section>`;
    if (b.type === "grammar") return `<section class="card">${b.label ? `<div class="hl-label">${md(b.label)}</div>` : ""}${b.title ? `<h2>${md(b.title)}</h2>` : ""}<table class="t"><tr><th>Structure</th><th>Example</th><th>Lưu ý</th></tr>${b.rows.map((r) => `<tr><td><b>${md(r.structure)}</b></td><td>${r.examples.map(md).join("<br>")}</td><td>${md(r.note)}</td></tr>`).join("")}</table></section>`;
    const links = (b.links || []).filter((l) => /^https:\/\//.test(l.url)).map((l) => `<a class="btn ${/youtu/.test(l.url) ? "video-btn" : "ghost"}" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join(" ");
    const linkRow = links ? `<p class="link-row">${links}</p>` : "";
    if (b.type === "table") {
      // structure / phrase columns are shown in red, like the grammar tables in the Word files
      const structCols = new Set(b.head.map((h, i) => (/^(useful expressions?|structures?|phrases?|you say!?)$/i.test(String(h).trim()) ? i : -1)).filter((i) => i >= 0));
      const cell = (t, au) => (au ? `<button type="button" class="say" data-say="${esc(au)}" aria-label="Listen">🔊</button>` : "") + md(t).replace(/\n/g, "<br>").replace(/(^|[\s(>])(\/[^\/\s<][^\/<]*\/)/g, '$1<span class="ipa">$2</span>');
      return `<section class="card">${b.label ? `<div class="hl-label">${md(b.label)}</div>` : ""}${b.title ? `<h2>${md(b.title)}</h2>` : ""}${b.note ? `<p class="muted small">${md(b.note)}</p>` : ""}<div class="grid-wrap"><table class="t gen"><tr>${b.head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr>${b.rows.map((r, ri) => `<tr>${r.map((c, ci) => `<td${structCols.has(ci) ? ' class="struct"' : ""}>${cell(c, b.say?.[ri]?.[ci])}</td>`).join("")}</tr>`).join("")}</table></div>${linkRow}</section>`;
    }
    if (b.type === "grammar2") return `<section class="card">${b.label ? `<div class="hl-label">${md(b.label)}</div>` : ""}${b.title ? `<h2>${md(b.title)}</h2>` : ""}<div class="grid-wrap"><table class="g2"><tr><th>Mục đích</th><th>Structure</th><th>Example</th></tr>${b.groups.map((g) => g.items.map((it, i) => `<tr>${i === 0 ? `<td class="purpose" rowspan="${g.items.length}" style="background:${esc(g.color || "#eef")}">${md(g.purpose)}</td>` : ""}<td class="struct">${md(it[0])}</td><td class="ex">${md(it[1] || "")}</td></tr>`).join("")).join("")}</table></div></section>`;
    if (b.type === "dialogue") return `<section class="card">${b.label ? `<div class="hl-label">${md(b.label)}</div>` : ""}<h2 class="dlg-title">${md(b.title)}</h2><p class="context">${md(b.context)}</p><button type="button" class="dlg-play" hidden>▶ Play the whole dialogue</button><div class="dialogue" data-dlg="${bi}">${b.lines.map(([w, t], li) => `<p data-li="${li}">${w ? `<b class="who">${esc(w)}:</b>` : ""}${md(t)}</p>`).join("")}</div>${b.vocab?.length ? `<div class="vocab-head"><h3>Từ vựng cần nhớ</h3>${b.vocab.some((v) => v[6] || v[5]) ? `<button type="button" class="ghost sm vtoggle" aria-pressed="false">👁 Hiện nghĩa</button>` : ""}</div><div class="vocab-list">${b.vocab.map(([w, ipa, pos, m, au, ex, vi]) => `<div>${au ? `<button type="button" class="say" data-say="${esc(au)}" aria-label="Listen">🔊</button>` : ""}<span class="v-term" data-ex2="${esc(exKey(w))}">${w.includes("**") ? md(w) : `<b>${esc(w)}</b>`}</span> <span class="ipa">${esc(ipa)}</span> <span class="pos">(${esc(pos)})</span>${m ? `: ${md(m)}` : ""}${vi || ex ? `<div class="v-more">${vi ? `<span class="v-vi">${esc(vi)}</span>` : ""}${ex ? `<span class="v-ex">${md(ex)}</span>` : ""}</div>` : ""}</div>`).join("")}</div>` : ""}${b.image ? `<a href="${esc(b.image)}" target="_blank" rel="noopener"><img class="lesson-fig" src="${esc(b.image)}" alt="" loading="lazy"></a>` : ""}</section>`;
    // 🌏 fun facts: tap a line to see it in Vietnamese
    if (b.type === "facts") return `<section class="card facts">${b.label ? `<div class="hl-label">${md(b.label)}</div>` : ""}<h2>${md(b.title)}</h2><ul class="fact-list">${b.items.map(([en, vi, icon]) => { const m = factSplit(en, icon); return `<li class="fact" tabindex="0" role="button" aria-expanded="false"><span class="fact-ic" aria-hidden="true">${esc(m.icon)}</span><div class="fact-body"><span class="fact-en">${m.tag ? `<b class="fact-tag">${md(m.tag)}</b> ` : ""}${md(m.text)}</span>${vi ? `<span class="fact-vi">${esc(vi)}</span>` : ""}</div></li>`; }).join("")}</ul><p class="small muted fact-tip">👆 Chạm vào một dòng để xem nghĩa tiếng Việt.</p></section>`;
    // 🎯 quick vote: agree / disagree on each statement (remembered on this device)
    if (b.type === "vote") return `<section class="card vote" data-vote="${esc(topic.id + ":" + bi)}"><h2>${md(b.title)}</h2>${b.note ? `<p class="muted small">${md(b.note)}</p>` : ""}${b.items.map((q, i) => `<div class="vote-item" data-i="${i}"><p class="vote-q"><b>${i + 1}.</b> ${md(q)}</p><div class="vote-btns"><button type="button" class="vote-b agree" data-c="agree">👍 Agree</button><button type="button" class="vote-b disagree" data-c="disagree">👎 Disagree</button></div></div>`).join("")}</section>`;
    return "";
  }).join("");
  el.querySelectorAll(".vote[data-vote]").forEach((v) => { let saved = {}; try { saved = JSON.parse(localStorage.getItem("vote:" + v.dataset.vote) || "{}"); } catch (e) {} v.querySelectorAll(".vote-item").forEach((it) => { const c = saved[it.dataset.i]; if (c) it.querySelector(`.vote-b[data-c="${c}"]`)?.classList.add("on"); }); });
  signSay(el);
  enhanceLesson(el, topic);
  // 🔊 pronunciation: one shared player, clips load only when tapped
  if (!el.dataset.sayBound) {
    el.dataset.sayBound = "1";
    el.addEventListener("click", (e) => {
      const fact = e.target.closest(".fact");
      if (fact) { const on = fact.classList.toggle("open"); fact.setAttribute("aria-expanded", on); return; }
      const vb = e.target.closest(".vote-b");
      if (vb) {
        const it = vb.closest(".vote-item"), box = vb.closest(".vote"), was = vb.classList.contains("on");
        it.querySelectorAll(".vote-b").forEach((x) => x.classList.remove("on")); if (!was) vb.classList.add("on");
        try { const k = "vote:" + box.dataset.vote, saved = JSON.parse(localStorage.getItem(k) || "{}"); if (was) delete saved[it.dataset.i]; else saved[it.dataset.i] = vb.dataset.c; localStorage.setItem(k, JSON.stringify(saved)); } catch (e) {}
        return;
      }
      const tg = e.target.closest(".vtoggle");
      if (tg) { const card = tg.closest("section"); const on = card.classList.toggle("show-vocab"); tg.setAttribute("aria-pressed", on); tg.textContent = on ? "🙈 Ẩn nghĩa" : "👁 Hiện nghĩa"; return; }
      const term = e.target.closest(".v-term.has-ex2");
      if (term && !e.target.closest("[data-say]")) { const box = term.closest("div,td").querySelector(".v-ex2"); if (box) { const on = box.hidden; box.hidden = !on; term.classList.toggle("open", on); } return; }
      const btn = e.target.closest("[data-say]"); if (!btn) return;
      const a = sayPlayer || (sayPlayer = new Audio());
      el.querySelectorAll(".say.on").forEach((x) => x.classList.remove("on"));
      btn.classList.add("on");
      a.onended = a.onerror = () => btn.classList.remove("on");
      const play = (src) => { a.src = src; a.play().catch(() => btn.classList.remove("on")); };
      const src = btn.dataset.say;
      if (mediaPath(src)) mediaUrls([src]).then((m) => { btn.dataset.say = m[src]; play(m[src]); }); // not signed yet (slow network): sign now, then play
      else play(src);
    });
  }
}
let sayPlayer;

/* ---------- extra example for each word + whole-dialogue player ---------- */
const exKey = (w) => String(w || "").replace(/\*/g, "").replace(/[’‘]/g, "'").trim().toLowerCase();
let ex2Promise;
const loadEx2 = () => (ex2Promise ||= fetch("topics/examples2.json", { cache: "no-cache" }).then((r) => (r.ok ? r.json() : {})).catch(() => ({})));
// a dialogue line's clip is named from its text: audio/v/<first 10 of sha1("line:" + text)>.mp3
const lineClip = async (t) => { const h = await crypto.subtle.digest("SHA-1", new TextEncoder().encode("line:" + t)); return "audio/v/" + [...new Uint8Array(h)].map((x) => x.toString(16).padStart(2, "0")).join("").slice(0, 10) + ".mp3"; };

async function enhanceLesson(el, topic) {
  // 1) tap a word → one more natural example, with 🔊
  const ex2 = await loadEx2();
  el.querySelectorAll(".v-term[data-ex2]").forEach((t) => {
    const hit = ex2[t.dataset.ex2]; if (!hit) return;
    t.classList.add("has-ex2"); t.title = "Tap for another example";
    const box = document.createElement("div"); box.className = "v-ex2"; box.hidden = true;
    box.innerHTML = `<button type="button" class="say" data-say="${esc(hit[1])}" aria-label="Listen">🔊</button><span>${md(hit[0])}</span>`;
    const host = t.closest("div,td"); host.appendChild(box);
  });
  signSay(el);
  // 2) ▶ play the whole dialogue, line by line, highlighting each line
  if (!crypto?.subtle) return;
  for (const box of el.querySelectorAll(".dialogue[data-dlg]")) {
    const b = topic.lesson[+box.dataset.dlg]; if (!b?.lines?.length) continue;
    const paths = await Promise.all(b.lines.map(([, t]) => lineClip(t)));
    const urls = await mediaUrls(paths);
    const ps = [...box.querySelectorAll("p[data-li]")];
    ps.forEach((p, i) => { p.dataset.src = urls[paths[i]]; p.classList.add("dlg-line"); p.title = "Tap to hear this line"; });
    const btn = box.parentElement.querySelector(".dlg-play"); btn.hidden = false;
    let i = -1, stop = true;
    const a = new Audio();
    const clear = () => ps.forEach((p) => p.classList.remove("speaking"));
    const end = () => { stop = true; i = -1; clear(); btn.textContent = "▶ Play the whole dialogue"; btn.classList.remove("on"); };
    const playAt = (n, one) => {
      clear(); if (n >= ps.length) return end();
      i = n; const p = ps[n]; p.classList.add("speaking");
      if (!one) { const r = p.getBoundingClientRect(); if (r.top < 70 || r.bottom > innerHeight - 40) p.scrollIntoView({ behavior: "smooth", block: "center" }); }
      a.src = p.dataset.src; a.play().catch(() => (one ? end() : playAt(n + 1)));
      a.onended = () => (stop ? (clear(), (i = -1)) : setTimeout(() => !stop && playAt(i + 1), 250));
      a.onerror = () => (stop ? end() : playAt(n + 1));
    };
    btn.onclick = () => { if (!stop) { a.pause(); return end(); } stop = false; btn.textContent = "⏸ Stop"; btn.classList.add("on"); playAt(0); };
    box.addEventListener("click", (e) => { const p = e.target.closest("p.dlg-line"); if (!p || window.getSelection()?.toString()) return; const n = ps.indexOf(p); if (!stop) return playAt(n); a.pause(); playAt(n, true); });
    window.addEventListener("hashchange", () => { a.pause(); end(); }, { once: true });
  }
}

/* ---------------- Homework ---------------- */
// opts: { answers, locked, showScript, onSubmit(answers, score, max) }
export function renderHomework(el, topic, opts = {}) {
  const answers = opts.answers || {};
  const graded = !!opts.locked;
  const sections = topic.homework.map((s, i) => ({ ...s, key: "s" + i }));
  const exercises = sections.filter((s) => ["gapselect", "gaptype", "mcq"].includes(s.type));

  el.innerHTML = "";
  for (const s of sections) {
    if (s.type === "recording" || s.type === "writing" || s.type === "shadowing") continue;
    const card = document.createElement("section");
    card.className = "card";
    card.dataset.key = s.key;
    card.innerHTML = `<h2>${esc(s.title)}</h2>${s.instructions ? `<p class="muted small">${esc(s.instructions)}</p>` : ""}${s.video && /^https:\/\/(www\.)?(youtube\.com|youtu\.be)\//.test(s.video) ? `<p><a class="btn video-btn" href="${esc(s.video)}" target="_blank" rel="noopener">▶ ${esc(s.videoLabel || "Watch and listen on YouTube")}</a></p>` : ""}`;
    if (s.type === "gapselect" || s.type === "gaptype") card.appendChild(gapBlock(s, answers[s.key], graded));
    if (s.type === "mcq") card.appendChild(mcqBlock(s, answers[s.key], graded));
    if (s.type === "listening") card.appendChild(listeningBlock(s, opts.showScript));
    el.appendChild(card);
  }

  const result = graded ? grade(topic, answers) : null;
  if (graded) {
    const bar = document.createElement("div");
    bar.className = "scorebar";
    bar.innerHTML = `<span class="big">${result.score} / ${result.max}</span><span>Corrections are shown in each part. Wrong answers show the correct one in green.</span>`;
    el.prepend(bar);
  } else if (opts.onSubmit && exercises.length) {
    const box = document.createElement("section");
    box.className = "card";
    box.innerHTML = `<h2>Submit your answers</h2><p class="muted small">You can submit <b>once</b>. After that you'll see your score, the corrections and the listening script.</p><div class="submitbar"><button class="accent" data-submit>Submit answers</button><span class="small muted" data-msg></span></div>`;
    el.appendChild(box);
    box.querySelector("[data-submit]").onclick = async (e) => {
      const ans = collect(el, topic);
      const blanks = countEmpty(topic, ans);
      const msg = blanks ? `You have ${blanks} unanswered question${blanks > 1 ? "s" : ""}. Submit anyway? You can't change your answers afterwards.` : "Submit your answers? You can't change them afterwards.";
      if (!confirm(msg)) return;
      e.target.disabled = true; e.target.textContent = "Submitting…";
      const g = grade(topic, ans);
      try { await opts.onSubmit(ans, g.score, g.max); }
      catch (err) { e.target.disabled = false; e.target.textContent = "Submit answers"; box.querySelector("[data-msg]").textContent = "Couldn't submit: " + (err.message || err); }
    };
  }
  return { recording: sections.find((s) => s.type === "recording"), writing: sections.find((s) => s.type === "writing"), shadowing: sections.find((s) => s.type === "shadowing"), result };
}

function gapBlock(s, saved = [], graded) {
  const wrap = document.createElement("div");
  let html = "";
  if (s.context) html += `<p class="context">${esc(s.context)}</p>`;
  if (s.bank) html += `<div class="bank">${s.bank.map((w) => `<span>${esc(w)}</span>`).join("")}</div>`;
  let n = 0;
  const lines = s.lines || [["", s.text]];
  const blank = (raw) => {
    const accepted = raw.split("|");
    const idx = n++;
    const val = saved[idx] ?? "";
    const ok = graded && accepted.some((a) => norm(a) === norm(val));
    const field = s.type === "gapselect"
      ? `<select aria-label="Blank ${idx + 1}" ${graded ? "disabled" : ""}><option value="">choose…</option>${s.bank.map((w) => `<option ${w === val ? "selected" : ""}>${esc(w)}</option>`).join("")}</select>`
      : `<input class="gap" aria-label="Blank ${idx + 1}" autocomplete="off" value="${esc(val)}" ${graded ? "disabled" : ""}>`;
    return `<span class="blank ${graded ? (ok ? "ok" : "bad") : ""}"><span class="num">${idx + 1}</span>${field}<span class="key">${esc(accepted[0])}</span></span>`;
  };
  // optional 3rd item on a line: a short explanation shown once the answers are marked (**bold** allowed)
  const why = (w) => graded && w ? `<span class="gap-why">💡 ${esc(w).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")}</span>` : "";
  html += `<div class="dialogue ${s.type === "gaptype" ? "summary" : ""}${s.flow ? " flow" : ""}${s.rewrite ? " rewrite" : ""}">` + lines.map(([who, text, w]) => {
    // escape text but keep {…} markers
    const parts = text.split(BLANK);
    let out = "";
    parts.forEach((p, i) => { out += i % 2 ? blank(p) : esc(p).replace(/\n/g, "<br>"); });
    if (s.flow) {
      // one point per line: lines starting with "•" become a bullet list
      const rows = out.split("<br>").map((l) => l.trim()).filter(Boolean);
      const body = rows.map((l) => /^•/.test(l) ? `<li>${l.replace(/^•\s*/, "")}</li>` : `<p>${l}</p>`).join("")
        .replace(/(<li>.*?<\/li>)+/g, (m) => `<ul>${m}</ul>`);
      return `<div class="flow-step">${who ? `<div class="flow-head">${esc(who)}</div>` : ""}${body}</div>`;
    }
    return `<p>${who ? `<b class="who">${esc(who)}:</b>` : ""}${out}${why(w)}</p>`;
  }).join(s.flow ? `<div class="flow-arrow">▼</div>` : "") + `</div>`;
  wrap.innerHTML = html;
  return wrap;
}

function mcqBlock(s, saved = [], graded) {
  const ol = document.createElement("ol");
  ol.className = "mcq";
  ol.innerHTML = s.questions.map((q, i) => {
    const pick = saved[i];
    return `<li><div class="q">${i + 1}. ${esc(q.q)}</div>${q.options.map((o, j) => {
      const cls = graded ? (j === q.answer ? "right" : j === pick ? "wrong" : "") : "";
      return `<label class="${cls}"><input type="radio" name="${s.key}-q${i}" value="${j}" ${pick === j ? "checked" : ""} ${graded ? "disabled" : ""}><span><b>${"ABCD"[j]}.</b> ${esc(o)}</span></label>`;
    }).join("")}${graded ? `<div class="why">✔ ${"ABCD"[q.answer]}: ${esc(q.why || "")}</div>` : ""}</li>`;
  }).join("");
  return ol;
}

export function audioPlayer(src, title, onTime) {
  const box = document.createElement("div");
  box.innerHTML = `<div class="player">
    <button class="play" aria-label="Play"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></button>
    <div class="track"><div class="title">${esc(title)}</div><div class="bar"><i></i></div><div class="time"><span class="cur">0:00</span> / <span class="dur">–:––</span></div></div>
    <div class="speeds"><button data-s="0.75">0.75×</button><button data-s="0.9">0.9×</button><button data-s="1" class="on">1×</button><button data-s="1.15">1.15×</button></div>
  </div><audio preload="metadata" class="hidden"></audio>`;
  const audio = box.querySelector("audio");
  guardAudio(audio, src);
  const btn = box.querySelector(".play"), svg = btn.querySelector("svg");
  const fill = box.querySelector(".bar i"), cur = box.querySelector(".cur"), dur = box.querySelector(".dur"), bar = box.querySelector(".bar");
  const fmt = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
  btn.onclick = () => (audio.paused ? audio.play() : audio.pause());
  audio.onplay = () => (svg.innerHTML = '<path d="M6 5h4v14H6zM14 5h4v14h-4z"/>');
  audio.onpause = () => (svg.innerHTML = '<path d="M8 5v14l11-7z"/>');
  audio.onloadedmetadata = () => (dur.textContent = fmt(audio.duration));
  audio.ontimeupdate = () => { cur.textContent = fmt(audio.currentTime); fill.style.width = (audio.currentTime / audio.duration * 100 || 0) + "%"; onTime?.(audio.currentTime, audio.paused); };
  audio.onended = () => onTime?.(-1, true);
  bar.onclick = (e) => { const r = bar.getBoundingClientRect(); audio.currentTime = (e.clientX - r.left) / r.width * audio.duration; };
  box.querySelector(".speeds").onclick = (e) => { const s = e.target.dataset.s; if (!s) return; audio.playbackRate = +s; box.querySelectorAll(".speeds button").forEach((b) => b.classList.toggle("on", b === e.target)); };
  box.audio = audio;
  return box;
}

function listeningBlock(s, showScript) {
  const wrap = document.createElement("div");
  if (s.intro) wrap.insertAdjacentHTML("beforeend", `<p class="context">${esc(s.intro)}</p>`);
  let paras = [];
  const player = audioPlayer(s.audio, s.podcast || "Listening", (t, paused) => {
    let idx = -1; paras.forEach((p, i) => { if (t >= +p.dataset.t) idx = i; });
    paras.forEach((p, i) => p.classList.toggle("now", i === idx && !paused));
  });
  wrap.appendChild(player);
  if (!showScript) {
    wrap.insertAdjacentHTML("beforeend", `<div class="notice small">🔒 The script unlocks after you submit your answers.</div>`);
    return wrap;
  }
  const scr = document.createElement("div");
  scr.innerHTML = `<div class="submitbar"><button class="ghost sm" data-toggle>Show script</button><label class="small muted hidden" data-evw><input type="checkbox" checked data-ev> Highlight answer evidence</label></div>
    <div class="script hidden">${s.script.map((p) => `<p data-t="${p.t}">${p.who ? `<span class="spk">${esc(p.who)}:</span>` : ""}${esc(p.text).replace(/==(.+?)==/g, '<mark class="ev">$1</mark>')}</p>`).join("")}<div class="small muted">Tip: click a paragraph to play from there.</div></div>`;
  wrap.appendChild(scr);
  const box = scr.querySelector(".script"), tg = scr.querySelector("[data-toggle]"), evw = scr.querySelector("[data-evw]");
  tg.onclick = () => { const open = box.classList.toggle("hidden") === false; tg.textContent = open ? "Hide script" : "Show script"; evw.classList.toggle("hidden", !open); };
  scr.querySelector("[data-ev]").onchange = (e) => box.classList.toggle("no-ev", !e.target.checked);
  paras = [...box.querySelectorAll("p[data-t]")];
  paras.forEach((p) => (p.onclick = () => { player.audio.currentTime = +p.dataset.t; player.audio.play(); }));
  return wrap;
}

/* ---------------- Answers & scoring ---------------- */
export function collect(el, topic) {
  const out = {};
  topic.homework.forEach((s, i) => {
    const key = "s" + i;
    const card = el.querySelector(`[data-key="${key}"]`);
    if (!card) return;
    if (s.type === "gapselect" || s.type === "gaptype") out[key] = [...card.querySelectorAll(".blank select, .blank input")].map((f) => f.value.trim());
    if (s.type === "mcq") out[key] = s.questions.map((_, qi) => { const c = card.querySelector(`input[name="${key}-q${qi}"]:checked`); return c ? +c.value : null; });
  });
  return out;
}

export function answerKey(s) {
  if (s.type === "mcq") return s.questions.map((q) => [q.answer]);
  const text = (s.lines || [["", s.text]]).map((l) => l[1]).join(" ");
  return [...text.matchAll(BLANK)].map((m) => m[1].split("|"));
}

export function grade(topic, answers) {
  let score = 0, max = 0;
  topic.homework.forEach((s, i) => {
    if (!["gapselect", "gaptype", "mcq"].includes(s.type)) return;
    const key = answerKey(s), given = answers["s" + i] || [];
    key.forEach((acc, j) => {
      max++;
      if (s.type === "mcq" ? given[j] === acc[0] : acc.some((a) => norm(a) === norm(given[j]))) score++;
    });
  });
  return { score, max };
}

function countEmpty(topic, answers) {
  let n = 0;
  Object.values(answers).forEach((arr) => arr.forEach((v) => { if (v === null || v === "") n++; }));
  return n;
}

/* ---------------- Writing (sentences the teacher marks) ---------------- */
/* ---------------- Rich corrections (teacher's bold / strike / colour / bullets) ---------------- */
// Rebuilds pasted or typed HTML from scratch, keeping only bold, italic, underline, strike-through, a text colour
// (not black or grey) and bullet / numbered lists. Everything else (scripts, links, styles, Word junk) is dropped.
const COLOR_OK = /^(#[0-9a-f]{3}|#[0-9a-f]{6}|rgba?\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*(,\s*[\d.]+\s*)?\)|[a-z]{3,20})$/i;
function keepColor(c) {
  c = String(c || "").trim().toLowerCase();
  if (!COLOR_OK.test(c) || /^(black|windowtext|inherit|initial|currentcolor|auto|transparent|white)$/.test(c)) return "";
  let rgb = null;
  if (c[0] === "#") { const h = c.length === 4 ? c.slice(1).split("").map((x) => x + x).join("") : c.slice(1); rgb = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); }
  else if (c.startsWith("rgb")) rgb = c.match(/\d+/g).slice(0, 3).map(Number);
  if (rgb && Math.max(...rgb) - Math.min(...rgb) < 40) return ""; // black / grey / white: the normal text colour
  return c;
}
function keepBg(c) { // highlight colour: anything but white / transparent
  c = String(c || "").trim().toLowerCase();
  if (!COLOR_OK.test(c) || /^(white|transparent|inherit|initial|auto|window)$/.test(c) || /rgba\(.*,\s*0\s*\)$/.test(c)) return "";
  let rgb = null;
  if (c[0] === "#") { const h = c.length === 4 ? c.slice(1).split("").map((x) => x + x).join("") : c.slice(1); rgb = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); }
  else if (c.startsWith("rgb")) rgb = c.match(/\d+/g).slice(0, 3).map(Number);
  if (rgb && Math.min(...rgb) > 235) return "";
  return c;
}
export function richClean(html) {
  const src = document.createElement("template"); src.innerHTML = String(html || "");
  const out = document.createElement("div");
  const walk = (node, into) => {
    for (const n of node.childNodes) {
      if (n.nodeType === 3) { into.appendChild(document.createTextNode(n.nodeValue.replace(/\s+/g, " "))); continue; }
      if (n.nodeType !== 1) continue;
      const tag = n.tagName.toLowerCase();
      if (/^(script|style|meta|link|title|head|xml|o:p)$/.test(tag)) continue;
      if (tag === "br") { into.appendChild(document.createElement("br")); continue; }
      const st = n.style || {};
      const fw = st.fontWeight || "", deco = (st.textDecoration || "") + " " + (st.textDecorationLine || "");
      const bold = (/^(b|strong)$/.test(tag) && !/^(normal|[1-4]00)$/.test(fw)) || /^(bold|bolder|[6-9]00)$/.test(fw);
      const ital = /^(i|em)$/.test(tag) || st.fontStyle === "italic";
      const under = tag === "u" || / underline/.test(" " + deco);
      const strike = /^(s|strike|del)$/.test(tag) || /line-through/.test(deco);
      const color = keepColor(st.color || n.getAttribute("color"));
      const bg = tag === "mark" ? (keepBg(st.backgroundColor) || "#FFE066") : keepBg(st.backgroundColor) || (/mso-highlight:\s*yellow/i.test(n.getAttribute("style") || "") ? "#FFE066" : "");
      let box = into;
      if (/^(ul|ol)$/.test(tag)) { const l = document.createElement(tag); into.appendChild(l); box = l; }
      else if (tag === "li") { const li = document.createElement("li"); (into.tagName === "UL" || into.tagName === "OL" ? into : into.appendChild(document.createElement("ul"))).appendChild(li); box = li; }
      else if (/^(p|div|h[1-6]|tr)$/.test(tag) && into.childNodes.length && into.lastChild.nodeName !== "BR" && into.lastChild.nodeName !== "UL" && into.lastChild.nodeName !== "OL") into.appendChild(document.createElement("br"));
      for (const [on, t] of [[bold, "b"], [ital, "i"], [under, "u"], [strike, "s"]]) if (on) { const w = document.createElement(t); box.appendChild(w); box = w; }
      if (color || bg) { const w = document.createElement("span"); if (color) w.style.color = color; if (bg) w.style.backgroundColor = bg; box.appendChild(w); box = w; }
      walk(n, box);
    }
  };
  walk(src.content, out);
  out.querySelectorAll("b,i,u,s,span").forEach((e) => { if (!e.textContent) e.remove(); });
  let h = out.innerHTML.replace(/(<br>\s*)+(<[uo]l>)/g, "$2").replace(/(<\/[uo]l>)\s*<br>/g, "$1").replace(/^(\s|<br>)+|(\s|<br>)+$/g, "");
  return h;
}
export const richText = (html) => { const d = document.createElement("div"); d.innerHTML = richClean(html).replace(/<br>|<\/li>|<[uo]l>/g, "\n"); return d.textContent.replace(/[ \t]+/g, " ").trim(); };
export const isRich = (html) => /<(b|i|u|s|span|ul|ol)[\s>]/.test(richClean(html));

// data: { sentences: [], feedback: {items:[{fix,note}], comment, mark}, submittedAt, reviewedAt }
export const writingItems = (s) => (s.groups || [{ items: s.items || [] }]).flatMap((g) => g.items);
const RICHBAR = `<div class="w-bar" role="toolbar" aria-label="Formatting"><button type="button" data-cmd="bold" title="Bold"><b>B</b></button><button type="button" data-cmd="italic" title="Italic"><i>I</i></button><button type="button" data-cmd="red" title="Red" style="color:#D93025">A</button><button type="button" data-cmd="blue" title="Blue" style="color:#1A5FD0">A</button><button type="button" data-cmd="black" title="Black" style="color:#1F2A24">A</button><button type="button" data-cmd="hilite" title="Highlight"><span style="background:#FFE066;padding:0 4px">ab</span></button><button type="button" data-cmd="clear" title="Clear formatting">⌫</button></div>`;
export function renderWriting(el, s, opts = {}) {
  const sent = opts.sentences || [];
  const fb = opts.reviewedAt ? opts.feedback || {} : null;
  const locked = !!fb;
  let n = 0;
  const done = !!(opts.submittedAt || fb || opts.showSamples);
  // per-group extras (translation tasks): 🔑 keywords students can open, and a sample answer shown once they've sent theirs
  const keysOf = (g) => g.keys?.length ? `<details class="w-keys"><summary>🔑 Key</summary><ul>${g.keys.map(([k, m]) => `<li><b>${esc(k)}</b>${m ? `: ${esc(m)}` : ""}</li>`).join("")}</ul></details>` : "";
  const sampleOf = (g) => g.sample && done ? `<div class="w-sample"><div class="w-sample-h">Sample answer</div><p>${esc(g.sample)}</p></div>` : "";
  const groups = (s.groups || [{ title: "", items: s.items || [] }]).map((g) => `${g.title ? `<h3 class="w-group">${esc(g.title)}</h3>` : ""}` + g.items.map(([form, ex], k) => {
    const i = n++, mine = sent[i] || "", f = fb?.items?.[i] || {};
    const mineHtml = s.rich ? richClean(mine) : esc(mine);
    const rich = fb && f.html && isRich(f.html); // teacher's formatted correction: show it exactly as marked up
    const changed = fb && f.fix && f.fix.trim() !== (s.rich ? richText(mine) : mine).trim();
    const result = !fb ? "" : `<div class="w-fb">${rich ? `<div class="w-rich">${richClean(f.html)}</div>` : changed ? `<div class="w-was">${mineHtml || "<i>(empty)</i>"}</div><div class="w-fix">✓ ${esc(f.fix)}</div>` : mine ? (s.rich ? `<div class="w-rich">${mineHtml}</div>` : `<div class="w-ok">✓ ${mineHtml}</div>`) : `<div class="w-was"><i>(empty)</i></div>`}${f.note ? `<div class="w-note">💬 ${esc(f.note)}</div>` : ""}</div>`;
    return `<div class="w-item"><div class="w-form">${s.passage ? `<p class="w-passage">${esc(form)}</p>` : `<b>${esc(form)}</b>`}${ex ? `<span class="w-ex">e.g. ${esc(ex)}</span>` : ""}</div>${k === 0 ? keysOf(g) : ""}${locked ? result : s.rich ? `${RICHBAR}<div class="rich-box w-rich-in" contenteditable="true" data-w="${i}" role="textbox" aria-multiline="true" aria-label="${esc(s.placeholder || "Your answer")}" data-ph="${esc(s.placeholder || "")}" style="min-height:${(s.rows || 2) * 1.7}em">${richClean(mine)}</div>` : `<textarea rows="${s.rows || 2}" data-w="${i}" placeholder="${esc(s.placeholder || "Write your sentence…")}">${esc(mine)}</textarea>`}</div>`;
  }).join("") + sampleOf(g)).join("");
  const status = fb ? `<div class="feedback" style="margin-top:12px">${fb.mark ? `<div class="mark">${esc(fb.mark)}</div>` : ""}${fb.comment ? `<p style="margin:0;white-space:pre-line">${esc(fb.comment)}</p>` : "<p style='margin:0'>Your teacher has checked your sentences.</p>"}</div>`
    : opts.submittedAt ? `<p class="small muted">✅ Sent to your teacher. You can still change your ${s.translate ? "translations" : "sentences"} until they're marked.${s.translate ? " Compare yours with the sample answers below." : ""}</p>` : "";
  el.innerHTML = `<section class="card writing"><h2>${esc(s.title || "Write your own sentences")}</h2>${s.instructions ? `<p class="muted small">${esc(s.instructions)}</p>` : ""}${status}${groups}
    ${locked || !opts.onSubmit ? "" : `<div class="submitbar"><button class="accent" data-wsubmit>${opts.submittedAt ? (s.updateLabel || "Update my sentences") : (s.submitLabel || "Submit sentences")}</button><span class="small muted" data-wmsg></span></div>`}</section>`;
  // formatting toolbar for rich answers (translation): bold, italic, red, blue, black, highlight, clear
  el.querySelectorAll(".w-bar").forEach((bar) => bar.addEventListener("mousedown", (e) => {
    const b = e.target.closest("[data-cmd]"); if (!b) return;
    e.preventDefault();
    const ed = bar.nextElementSibling; if (document.activeElement !== ed) ed.focus();
    const cmd = b.dataset.cmd;
    document.execCommand("styleWithCSS", false, true);
    if (cmd === "red") document.execCommand("foreColor", false, "#D93025");
    else if (cmd === "blue") document.execCommand("foreColor", false, "#1A5FD0");
    else if (cmd === "black") document.execCommand("foreColor", false, "#1F2A24");
    else if (cmd === "hilite") document.execCommand("hiliteColor", false, "#FFE066");
    else if (cmd === "clear") { document.execCommand("removeFormat"); document.execCommand("foreColor", false, "#1F2A24"); document.execCommand("hiliteColor", false, "transparent"); }
    else document.execCommand(cmd);
  }));
  el.querySelectorAll(".w-rich-in").forEach((ed) => ed.addEventListener("paste", (e) => {
    e.preventDefault();
    const html = e.clipboardData.getData("text/html"), txt = e.clipboardData.getData("text/plain");
    document.execCommand("insertHTML", false, html ? richClean(html) : esc(txt).replace(/\n/g, "<br>"));
  }));
  const btn = el.querySelector("[data-wsubmit]");
  if (btn) btn.onclick = async () => {
    const vals = [...el.querySelectorAll("[data-w]")].map((t) => (t.tagName === "TEXTAREA" ? t.value.trim() : richText(t.innerHTML) ? richClean(t.innerHTML) : ""));
    const empty = vals.filter((v) => !v).length;
    if (empty && !confirm(`${s.rich ? "Your answer is" : `${empty} sentence${empty > 1 ? "s are" : " is"}`} empty. Send anyway?`)) return;
    btn.disabled = true; btn.textContent = "Sending…";
    try { await opts.onSubmit(vals); }
    catch (err) { btn.disabled = false; btn.textContent = "Submit sentences"; el.querySelector("[data-wmsg]").textContent = "Couldn't send: " + (err.message || err); }
  };
}
