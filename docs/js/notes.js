// Teacher-only phrase notes: highlight phrases in a lesson, click to see meaning, collocations,
// speaking questions and (optional) sample answers. Stored in the "teacher_notes" table (teachers only).
import { sb, esc, toast } from "./db.js?v=202612112229";

const css = `
mark.tnote{background:#FFF1B8;border-bottom:2px dotted #C98A00;border-radius:3px;padding:0 1px;cursor:pointer;color:inherit}
mark.tnote:hover{background:#FFE07A}
.tn-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:14px 0 4px;padding:10px 14px;border-radius:12px;background:#FFF8DC;border:1px solid #F0D98A;font-size:14px}
.tn-add{position:fixed;z-index:80;font:inherit;font-size:13px;font-weight:700;padding:5px 12px;border-radius:999px;border:0;background:#1F2A44;color:#fff;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.2)}
.tn-ov{position:fixed;inset:0;z-index:70;background:rgba(20,24,40,.45);display:flex;align-items:flex-start;justify-content:center;padding:4vh 12px;overflow:auto}
.tn-card{background:#fff;color:#1d2433;width:min(680px,100%);border-radius:18px;padding:24px 26px 22px;box-shadow:0 18px 50px rgba(0,0,0,.25);position:relative}
.tn-card h2{margin:0 0 8px;font-size:22px;letter-spacing:.2px;text-transform:uppercase}
.tn-tags{display:flex;gap:6px;margin-bottom:12px}.tn-tags span{font-size:12px;font-weight:700;padding:3px 10px;border-radius:999px;background:#EEF2FF;color:#3949AB}
.tn-tags span.lv{background:#E7F6EC;color:#1E7F4F}
.tn-card h3{margin:18px 0 8px;font-size:15px}
.tn-card ul{margin:0;padding-left:20px}.tn-card li{margin:4px 0}
.tn-q{margin:10px 0;padding:10px 12px;border-radius:10px;background:#F6F7FB}
.tn-q b{display:block;margin-bottom:4px}
.tn-ans{margin-top:8px;padding:10px 12px;border-left:3px solid #1E7F4F;background:#fff;border-radius:6px;white-space:pre-wrap}
.tn-x{position:absolute;top:12px;right:14px;border:0;background:none;font-size:22px;cursor:pointer;color:#777}
.tn-actions{display:flex;gap:8px;justify-content:flex-end;margin-top:18px;flex-wrap:wrap}
.tn-form label{display:block;font-size:13px;font-weight:700;margin:12px 0 4px}
.tn-form input,.tn-form textarea{width:100%;box-sizing:border-box;font:inherit;font-size:14px;padding:8px 10px;border:1.5px solid #D5D9E4;border-radius:8px}
.tn-form textarea{min-height:60px;resize:vertical}
.tn-row2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.tn-qrow{border:1px dashed #D5D9E4;border-radius:10px;padding:8px 10px;margin:8px 0}
.tn-muted{font-size:12px;color:#6b7280;font-weight:400}
`;
let styled = false;
const style = () => { if (styled) return; styled = true; const s = document.createElement("style"); s.textContent = css; document.head.appendChild(s); };

/* ---------- parse notes pasted as text (the format teachers already write) ---------- */
export function parseNotes(text) {
  const blocks = text.replace(/\r/g, "").split(/\n(?=\s*\d+[.)]\s+\S)/).map((b) => b.trim()).filter(Boolean);
  return blocks.map(parseOne).filter((n) => n.title);
}
function parseOne(block) {
  const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
  const n = { title: "", matches: [], level: "", kind: "", meaning: "", usage: "", collocations: [], questions: [] };
  let mode = "head", q = null;
  for (const raw of lines) {
    const l = raw.replace(/^[💬🗣️📌✅⭐️]+\s*/u, "");
    if (!n.title) { n.title = l.replace(/^\d+[.)]\s*/, ""); continue; }
    if (/^useful collocations|^collocations|extensions$/i.test(l)) { mode = "col"; continue; }
    if (/speaking questions|^questions\b/i.test(l)) { mode = "q"; continue; }
    if (mode === "head") {
      if (!n.level && /^(A1|A2|B1|B2|C1|C2)$/i.test(l)) { n.level = l.toUpperCase(); continue; }
      const m = l.match(/^meaning\s*[:：]\s*(.*)$/i);
      if (m) { n.meaning = m[1]; continue; }
      if (!n.kind && !n.meaning && l.length <= 30) { n.kind = l; continue; }
      n.usage += (n.usage ? "\n" : "") + l.replace(/^(usage|when to use)\s*[:：]\s*/i, "");
      continue;
    }
    if (mode === "col") {
      const t = l.replace(/^[*•\-–]\s*/, "");
      const parts = t.split(/\s+[–—-]\s+|\s*:\s+/);
      n.collocations.push([parts[0].trim(), parts.slice(1).join(" – ").trim()]);
      continue;
    }
    if (mode === "q") {
      const mq = l.match(/^Q\s*\d*\s*[.:)]\s*(.*)$/i);
      if (mq) { q = { q: mq[1], a: "" }; n.questions.push(q); continue; }
      const ma = l.match(/^sample answer\s*[:：]?\s*(.*)$/i);
      if (ma) { if (q) q.a = ma[1]; q && (q._a = true); continue; }
      if (q && q._a) q.a += (q.a ? " " : "") + l;
      else if (q) q.q += " " + l;
      else { q = { q: l, a: "" }; n.questions.push(q); }
    }
  }
  n.questions.forEach((x) => delete x._a);
  n.matches = [n.title];
  return n;
}

/* ---------- highlight ---------- */
function highlight(root, notes) {
  root.querySelectorAll("mark.tnote").forEach((m) => m.replaceWith(...m.childNodes));
  root.normalize();
  const forms = [];
  notes.forEach((n) => [...new Set([n.title, ...(n.matches || [])])].filter((f) => f && f.trim().length > 1).forEach((f) => forms.push({ f: f.trim(), id: n.id })));
  if (!forms.length) return;
  forms.sort((a, b) => b.f.length - a.f.length); // longest first
  // flexible wording: "you/your/yourself" also match I/we/they…, "can" also matches "could"
  const SWAP = { you: "you|i|we|they|he|she", your: "your|my|our|their|his|her", yourself: "yourself|myself|ourselves|themselves|himself|herself", someone: "someone|somebody|him|her|them|me|you|us", "someone's": "someone's|his|her|their|my|your|our", can: "can|could", could: "can|could" };
  const reEsc = (s) => s.trim().split(/\s+/).map((w) => SWAP[w.toLowerCase()] ? `(?:${SWAP[w.toLowerCase()]})` : w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/['’]/g, "['’]")).join("\\s+");
  const re = new RegExp(`(?<![\\p{L}])(${forms.map((x) => reEsc(x.f)).join("|")})(?![\\p{L}])`, "giu");
  const idOf = (txt) => forms.find((x) => new RegExp(`^${reEsc(x.f)}$`, "iu").test(txt))?.id;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (t) => (t.parentElement.closest("mark, button, script, style, .ipa") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
  const texts = []; while (walker.nextNode()) texts.push(walker.currentNode);
  texts.forEach((t) => {
    const s = t.nodeValue; re.lastIndex = 0;
    if (!re.test(s)) return;
    re.lastIndex = 0;
    const frag = document.createDocumentFragment(); let last = 0, m;
    while ((m = re.exec(s))) {
      frag.append(s.slice(last, m.index));
      const mk = document.createElement("mark"); mk.className = "tnote"; mk.dataset.note = idOf(m[0]) || ""; mk.textContent = m[0]; mk.title = "Teacher note";
      frag.append(mk); last = m.index + m[0].length;
    }
    frag.append(s.slice(last)); t.replaceWith(frag);
  });
}

/* ---------- views ---------- */
const overlay = (html) => {
  const ov = document.createElement("div"); ov.className = "tn-ov"; ov.innerHTML = `<div class="tn-card">${html}<button class="tn-x" title="Close">×</button></div>`;
  document.body.appendChild(ov);
  const close = () => ov.remove();
  let downOn = false; ov.addEventListener("mousedown", (e) => { downOn = e.target === ov; });
  ov.addEventListener("click", (e) => { if ((e.target === ov && downOn) || e.target.closest(".tn-x")) close(); downOn = false; });
  const onKey = (e) => { if (e.key === "Escape") { close(); document.removeEventListener("keydown", onKey); } };
  document.addEventListener("keydown", onKey);
  return { ov, card: ov.firstElementChild, close };
};
function showNote(n, ctx) {
  const { card, close } = overlay(`
    <h2>${esc(n.title)}</h2>
    <div class="tn-tags">${n.level ? `<span class="lv">${esc(n.level)}</span>` : ""}${n.kind ? `<span>${esc(n.kind)}</span>` : ""}</div>
    ${n.meaning ? `<p><b>Meaning:</b> ${esc(n.meaning)}</p>` : ""}
    ${n.usage ? `<p>${esc(n.usage).replace(/\n/g, "<br>")}</p>` : ""}
    ${n.collocations?.length ? `<h3>Useful collocations & extensions</h3><ul>${n.collocations.map(([en, vi]) => `<li><b>${esc(en)}</b>${vi ? ` – ${esc(vi)}` : ""}</li>`).join("")}</ul>` : ""}
    ${n.questions?.length ? `<h3>💬 Speaking questions</h3>${n.questions.map((q, i) => `<div class="tn-q"><b>Q${i + 1}. ${esc(q.q)}</b>${q.a ? `<button class="ghost sm" data-ans="${i}">Show sample answer</button><div class="tn-ans hidden" data-a="${i}">${esc(q.a)}</div>` : `<span class="tn-muted">No sample answer yet</span>`}</div>`).join("")}` : ""}
    <div class="tn-actions"><button class="ghost sm" data-del>🗑 Delete</button><button class="sm" data-edit>✏️ Edit</button></div>`);
  card.querySelectorAll("[data-ans]").forEach((b) => (b.onclick = () => { const a = card.querySelector(`[data-a="${b.dataset.ans}"]`); a.classList.toggle("hidden"); b.textContent = a.classList.contains("hidden") ? "Show sample answer" : "Hide sample answer"; }));
  card.querySelector("[data-edit]").onclick = () => { close(); editNote(n, ctx); };
  card.querySelector("[data-del]").onclick = async () => {
    if (!confirm(`Delete the note for "${n.title}"?`)) return;
    const { error } = await (await sb()).from("teacher_notes").delete().eq("id", n.id);
    if (error) return alert(error.message);
    close(); toast("Note deleted"); ctx.reload();
  };
}

function editNote(n, ctx) {
  n = n || { title: "", matches: [], level: "", kind: "", meaning: "", usage: "", collocations: [], questions: [] };
  const qrow = (q = { q: "", a: "" }) => `<div class="tn-qrow"><input data-qq placeholder="Question" value="${esc(q.q)}"><textarea data-qa placeholder="Sample answer (optional, you can add it later)">${esc(q.a)}</textarea></div>`;
  const { card, close } = overlay(`
    <h2>${n.id ? "Edit note" : "New teacher note"}</h2>
    <div class="tn-form">
      ${n.id ? "" : `<details ${n.title ? "" : "open"}><summary class="small" style="cursor:pointer;font-weight:700">📋 Paste notes as text (fills the form; several numbered notes are all saved)</summary><textarea data-paste style="min-height:120px" placeholder="1. BIT OFF MORE THAN YOU COULD CHEW&#10;B2&#10;Idiom&#10;Meaning: ...&#10;Useful collocations & extensions&#10;* take on too much – đảm nhận quá nhiều việc&#10;💬 Speaking questions&#10;Q1. ...&#10;Sample answer: ..."></textarea><button class="ghost sm" data-parse type="button">Fill from text</button></details>`}
      <label>Phrase</label><input data-f="title" value="${esc(n.title)}">
      <label>Also highlight these wordings <span class="tn-muted">(one per line, exactly as written in the lesson, e.g. "bit off more than I could chew")</span></label>
      <textarea data-f="matches">${esc((n.matches || []).filter((m) => m !== n.title).join("\n"))}</textarea>
      <div class="tn-row2"><div><label>Level</label><input data-f="level" value="${esc(n.level || "")}" placeholder="B2"></div><div><label>Type</label><input data-f="kind" value="${esc(n.kind || "")}" placeholder="Idiom"></div></div>
      <label>Meaning</label><textarea data-f="meaning">${esc(n.meaning || "")}</textarea>
      <label>When to use</label><textarea data-f="usage">${esc(n.usage || "")}</textarea>
      <label>Useful collocations & extensions <span class="tn-muted">(one per line: phrase – meaning)</span></label>
      <textarea data-f="collocations" style="min-height:110px">${esc((n.collocations || []).map(([a, b]) => (b ? `${a} – ${b}` : a)).join("\n"))}</textarea>
      <label>💬 Speaking questions</label><div data-qs>${(n.questions?.length ? n.questions : [{ q: "", a: "" }]).map(qrow).join("")}</div>
      <button class="ghost sm" data-addq type="button">+ Add question</button>
    </div>
    <div class="tn-actions"><button class="ghost sm" data-cancel>Cancel</button><button class="sm" data-save>Save note</button></div>`);
  let pasted = null;
  const fill = (x) => {
    card.querySelector('[data-f="title"]').value = x.title;
    card.querySelector('[data-f="matches"]').value = ctx.selected && ctx.selected.toLowerCase() !== x.title.toLowerCase() ? ctx.selected : "";
    ["level", "kind", "meaning", "usage"].forEach((k) => (card.querySelector(`[data-f="${k}"]`).value = x[k] || ""));
    card.querySelector('[data-f="collocations"]').value = x.collocations.map(([a, b]) => (b ? `${a} – ${b}` : a)).join("\n");
    card.querySelector("[data-qs]").innerHTML = (x.questions.length ? x.questions : [{ q: "", a: "" }]).map(qrow).join("");
  };
  card.querySelector("[data-parse]")?.addEventListener("click", () => {
    const list = parseNotes(card.querySelector("[data-paste]").value);
    if (!list.length) return alert("Couldn't read that text. Start with a numbered phrase, e.g. \"1. BIT OFF MORE THAN YOU COULD CHEW\".");
    pasted = list; fill(list[0]);
    if (list.length > 1) toast(`${list.length} notes found: the first is shown, all will be saved`);
  });
  card.querySelector("[data-addq]").onclick = () => card.querySelector("[data-qs]").insertAdjacentHTML("beforeend", qrow());
  card.querySelector("[data-cancel]").onclick = close;
  card.querySelector("[data-save]").onclick = async () => {
    const v = (k) => card.querySelector(`[data-f="${k}"]`).value.trim();
    const title = v("title");
    if (!title) return alert("Please enter the phrase.");
    const row = {
      topic_id: ctx.topicId, title,
      matches: [...new Set([title, ...v("matches").split("\n").map((s) => s.trim()).filter(Boolean)])],
      level: v("level"), kind: v("kind"), meaning: v("meaning"), usage: v("usage"),
      collocations: v("collocations").split("\n").map((l) => l.trim().replace(/^[*•\-]\s*/, "")).filter(Boolean).map((l) => { const p = l.split(/\s+[–—-]\s+/); return [p[0].trim(), p.slice(1).join(" – ").trim()]; }),
      questions: [...card.querySelectorAll(".tn-qrow")].map((r) => ({ q: r.querySelector("[data-qq]").value.trim(), a: r.querySelector("[data-qa]").value.trim() })).filter((q) => q.q),
      updated_at: new Date().toISOString(),
    };
    const c = await sb();
    let error;
    if (n.id) ({ error } = await c.from("teacher_notes").update(row).eq("id", n.id));
    else {
      const extra = (pasted || []).slice(1).map((x) => ({ topic_id: ctx.topicId, ...x, updated_at: row.updated_at }));
      ({ error } = await c.from("teacher_notes").insert([row, ...extra]));
    }
    if (error) return alert(/teacher_notes/.test(error.message) ? "The notes table isn't set up yet." : error.message);
    close(); toast("Note saved"); ctx.reload();
  };
}

/* ---------- entry point: call on a rendered lesson (teacher pages only) ---------- */
export async function attachNotes(lessonEl, topicId) {
  style();
  const c = await sb();
  const bar = document.createElement("div"); bar.className = "tn-bar";
  lessonEl.before(bar);
  const ctx = { topicId, notes: [], selected: "" };
  ctx.reload = async () => {
    const { data, error } = await c.from("teacher_notes").select("*").eq("topic_id", topicId).order("title");
    if (error) { bar.innerHTML = `⚠ Teacher notes unavailable: ${esc(error.message)}`; return; }
    ctx.notes = data || [];
    highlight(lessonEl, ctx.notes);
    const missing = ctx.notes.filter((n) => !lessonEl.querySelector(`mark.tnote[data-note="${n.id}"]`));
    bar.innerHTML = `<b>🔒 Teacher notes</b><span class="tn-muted">Only you can see these. Click a <mark class="tnote" style="cursor:default">highlighted phrase</mark> to open its note, or select any words in the lesson to add one.</span><span style="margin-left:auto"></span>
      ${missing.length ? `<span class="tn-muted">Not found in the lesson text:</span>${missing.map((n) => `<button class="ghost sm" data-open="${n.id}">${esc(n.title)}</button>`).join("")}` : ""}
      <button class="sm" data-new>+ New note</button>`;
    bar.querySelectorAll("[data-open]").forEach((b) => (b.onclick = () => showNote(ctx.notes.find((n) => n.id === b.dataset.open), ctx)));
    bar.querySelector("[data-new]").onclick = () => { ctx.selected = ""; editNote(null, ctx); };
  };
  lessonEl.addEventListener("click", (e) => {
    const mk = e.target.closest("mark.tnote"); if (!mk) return;
    const n = ctx.notes.find((x) => x.id === mk.dataset.note); if (n) { e.preventDefault(); showNote(n, ctx); }
  });
  // select words in the lesson → "+ Teacher note" button
  let addBtn;
  const hideAdd = () => { addBtn?.remove(); addBtn = null; };
  const onSel = () => setTimeout(() => {
    const s = getSelection(), txt = s?.toString().trim().replace(/\s+/g, " ");
    hideAdd();
    if (!txt || txt.length > 80 || !lessonEl.contains(s.anchorNode)) return;
    const r = s.getRangeAt(0).getBoundingClientRect();
    addBtn = document.createElement("button"); addBtn.className = "tn-add"; addBtn.textContent = "+ Teacher note";
    addBtn.style.left = `${Math.max(8, r.left)}px`; addBtn.style.top = `${r.bottom + 6}px`;
    addBtn.onmousedown = (e) => e.preventDefault();
    addBtn.onclick = () => { hideAdd(); ctx.selected = txt; editNote({ title: txt, matches: [txt] }, ctx); };
    document.body.appendChild(addBtn);
  }, 0);
  lessonEl.addEventListener("mouseup", onSel);
  lessonEl.addEventListener("touchend", () => setTimeout(onSel, 300));
  document.addEventListener("mousedown", (e) => { if (addBtn && e.target !== addBtn) hideAdd(); });
  lessonEl.closest(".drawer")?.addEventListener("scroll", hideAdd);
  await ctx.reload();
}
