// Shadowing: play a short talk, follow it word by word with the Vietnamese meaning of each chunk,
// repeat chunk by chunk, then record yourself. Each shadowing text is submitted on its own,
// separately from the exercises (submissions.shadowing = { "0": { path, at }, "1": {...} }).
import { esc, fmtDate } from "./db.js?v=202612291558";
import { guardAudio } from "./protect.js?v=202612291558";

function pickMime() {
  const types = ["audio/webm;codecs=opus", "audio/mp4", "audio/webm", "audio/ogg;codecs=opus"];
  return types.find((t) => window.MediaRecorder && MediaRecorder.isTypeSupported?.(t)) || "";
}
const extFor = (mime) => (mime.includes("mp4") ? "m4a" : mime.includes("ogg") ? "ogg" : mime.includes("mpeg") ? "mp3" : mime.includes("wav") ? "wav" : "webm");
const fmt = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;

/**
 * section: { title, instructions, items: [{ title, ctx, audio, lines: [[{ en, vi, t0, t1, w: [[word, start, end]] }]] }] }
 * opts: { saved: {i: {path, at}}, urls: {i: signedUrl}, locked: {i: bool}, onSave(i, blob, ext) }
 */
export function renderShadowing(el, section, opts = {}) {
  const saved = opts.saved || {}, urls = opts.urls || {}, locked = opts.locked || {};
  el.innerHTML = `<section class="card shd-head"><h2>${esc(section.title || "Shadowing")}</h2>${section.instructions ? `<p class="muted small">${esc(section.instructions)}</p>` : ""}
    <p class="small muted" style="margin:0">🎧 Each shadowing has its own <b>Submit recording</b> button. You can send it any time, before or after your answers.</p></section>`;
  section.items.forEach((it, i) => el.appendChild(item(it, i)));

  function item(s, idx) {
    const card = document.createElement("section");
    card.className = "card shd";
    const sv = saved[idx];
    card.innerHTML = `<h2>${esc(s.title)}</h2>${s.ctx ? `<p class="context">Context: ${esc(s.ctx)}</p>` : ""}
      <div class="shd-bar"><button class="accent shd-play">▶ Play</button>
        <div class="shd-sp" role="group" aria-label="Speed"><button data-sp="0.75" aria-pressed="false">0.75×</button><button data-sp="1" aria-pressed="true">1×</button></div>
        <button class="shd-chip" data-t="pause" aria-pressed="false">🔁 Dừng sau mỗi cụm</button>
        <button class="shd-chip" data-t="vi" aria-pressed="false">👁 Hiện nghĩa</button>
        <div class="shd-prog"><i></i></div></div>
      <div class="shd-sub" aria-live="polite">Bấm ▶ Play hoặc chạm vào một cụm để nghe.<small>Nghĩa tiếng Việt của cụm đang đọc sẽ hiện ở đây.</small></div>
      <div class="shd-text">${s.lines.map((L, li) => `<div class="shd-line">${L.map((c, ci) => `<span class="shd-ck" data-l="${li}" data-c="${ci}">${c.w.map((w) => `<span class="shd-w">${esc(w[0])}</span>`).join(" ")}</span>`).join('<span class="shd-sl"> / </span>')}<div class="shd-vi">${L.map((c) => esc(c.vi)).join(" ")}</div></div>`).join("")}</div>
      <p class="small muted" style="margin:10px 0 0">💡 Nghe một lần trước. Sau đó bật <b>🔁 Dừng sau mỗi cụm</b>: sau mỗi cụm audio dừng lại để bạn đọc nhại theo, rồi tự chạy tiếp.</p>
      <div class="shd-rec">
        <h3>🎤 Record your shadowing</h3>
        <div data-cur>${sv ? `<div class="notice ok small">✅ Submitted ${fmtDate(sv.at)}.${locked[idx] ? " Your teacher has reviewed it." : " You can record again to replace it until your teacher reviews it."}</div>${urls[idx] ? `<audio controls src="${esc(urls[idx])}"></audio>` : ""}` : ""}</div>
        ${locked[idx] ? "" : `<p class="small muted" style="margin:0 0 10px">Đọc cả đoạn theo đúng nhịp của bài. Có thể bật audio cùng lúc (nên dùng tai nghe) hoặc tự đọc.</p>
        <div class="shd-row"><button class="shd-recb" data-rec>● Record</button><button class="shd-chip" data-t="with" aria-pressed="true">🎧 Phát audio khi ghi</button><span class="small muted" data-time></span></div>
        <div class="shd-row hidden" data-prev style="margin-top:10px"><audio controls></audio><button class="ghost" data-redo>↺ Record again</button><button class="accent" data-send>Submit recording</button></div>
        <div class="small" data-msg></div>`}
      </div>`;

    // ---- player ----
    const chunks = s.lines.flatMap((L, li) => L.map((c, ci) => ({ ...c, el: card.querySelector(`.shd-ck[data-l="${li}"][data-c="${ci}"]`) })));
    const a = document.createElement("audio"); a.preload = "metadata"; a.className = "hidden"; card.appendChild(a);
    guardAudio(a, s.audio);
    const btn = card.querySelector(".shd-play"), sub = card.querySelector(".shd-sub"), bar = card.querySelector(".shd-prog i");
    let pauseMode = false, stopAt = null, waiting = null, cur = -1, single = false, raf = 0;
    const show = (i) => { if (i === cur) return; cur = i; chunks.forEach((c, j) => c.el.classList.toggle("on", j === i)); sub.innerHTML = `${esc(chunks[i].en)}<small>${esc(chunks[i].vi)}</small>`; };
    const paint = (t) => { bar.style.width = (t / (a.duration || 1)) * 100 + "%"; chunks.forEach((c) => c.w.forEach((w, wi) => c.el.children[wi].classList.toggle("done", t >= w[1]))); };
    const idle = () => { btn.textContent = "▶ Play"; };
    const tick = () => {
      const t = a.currentTime; paint(t);
      const i = chunks.findIndex((c) => t >= c.t0 && t < c.t1 + 0.15); if (i >= 0) show(i);
      if (stopAt !== null && t >= stopAt) {
        a.pause(); stopAt = null; const c = chunks[cur];
        if (pauseMode && !single && cur < chunks.length - 1) {
          sub.innerHTML = `🗣️ Đến lượt bạn: ${esc(c.en)}<small>${esc(c.vi)}</small>`;
          waiting = setTimeout(() => { waiting = null; playFrom(cur + 1); }, ((c.t1 - c.t0) / a.playbackRate) * 1000 + 900);
        } else idle();
        return;
      }
      if (!a.paused) raf = requestAnimationFrame(tick);
    };
    const go = () => a.play().then(() => { btn.textContent = "⏸ Pause"; cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); }).catch(() => {});
    const playFrom = (i, one = false) => { clearTimeout(waiting); waiting = null; single = one; a.currentTime = chunks[i].t0; stopAt = pauseMode || one ? chunks[i].t1 : null; cur = -1; show(i); go(); };
    a.addEventListener("ended", () => { idle(); paint(a.duration); });
    btn.onclick = () => {
      if (!a.paused || waiting) { a.pause(); clearTimeout(waiting); waiting = null; idle(); return; }
      const done = a.currentTime >= (a.duration || 1e9) - 0.2, i = cur < 0 || done ? 0 : cur;
      if (pauseMode) playFrom(i); else { single = false; stopAt = null; if (cur < 0 || done) a.currentTime = 0; go(); }
    };
    chunks.forEach((c, i) => (c.el.onclick = () => playFrom(i, true)));
    card.querySelectorAll("[data-sp]").forEach((b) => (b.onclick = () => { a.playbackRate = +b.dataset.sp; card.querySelectorAll("[data-sp]").forEach((x) => x.setAttribute("aria-pressed", x === b)); }));
    let withAudio = true;
    card.querySelectorAll(".shd-chip").forEach((b) => (b.onclick = () => {
      const on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", on);
      if (b.dataset.t === "pause") pauseMode = on;
      if (b.dataset.t === "vi") card.classList.toggle("showvi", on);
      if (b.dataset.t === "with") withAudio = on;
    }));
    window.addEventListener("hashchange", () => { a.pause(); clearTimeout(waiting); }, { once: true });

    // ---- recorder ----
    if (locked[idx]) return card;
    const rb = card.querySelector("[data-rec]"), tm = card.querySelector("[data-time]"), prev = card.querySelector("[data-prev]"), pa = prev.querySelector("audio"), msg = card.querySelector("[data-msg]");
    let mr = null, parts = [], secs = 0, timer = null, blob = null, ext = "webm", stream = null;
    const stopRec = () => { if (mr?.state === "recording") mr.stop(); };
    rb.onclick = async () => {
      if (mr?.state === "recording") return stopRec();
      msg.textContent = "";
      try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
      catch { msg.innerHTML = '<span style="color:var(--bad)">Microphone blocked. Allow microphone access in your browser settings.</span>'; return; }
      const mime = pickMime();
      mr = new MediaRecorder(stream, mime ? { mimeType: mime, audioBitsPerSecond: 48000 } : undefined);
      parts = []; secs = 0; tm.textContent = "0:00";
      mr.ondataavailable = (e) => e.data.size && parts.push(e.data);
      mr.onstop = () => {
        stream.getTracks().forEach((t) => t.stop()); clearInterval(timer);
        const type = mr.mimeType || mime || "audio/webm"; blob = new Blob(parts, { type }); ext = extFor(type);
        pa.src = URL.createObjectURL(blob); prev.classList.remove("hidden"); rb.classList.add("hidden"); rb.classList.remove("live"); rb.textContent = "● Record";
        a.pause(); idle();
      };
      mr.start(1000); rb.classList.add("live"); rb.textContent = "■ Stop";
      timer = setInterval(() => { secs++; tm.textContent = fmt(secs); if (secs >= 300) stopRec(); }, 1000);
      if (withAudio) { pauseMode = false; card.querySelector('[data-t="pause"]').setAttribute("aria-pressed", "false"); single = false; stopAt = null; a.currentTime = 0; cur = -1; go(); }
    };
    card.querySelector("[data-redo]").onclick = () => { blob = null; prev.classList.add("hidden"); rb.classList.remove("hidden"); tm.textContent = ""; };
    card.querySelector("[data-send]").onclick = async (e) => {
      if (!blob || !opts.onSave) return;
      e.target.disabled = true; e.target.textContent = "Uploading…"; msg.textContent = "";
      try { await opts.onSave(idx, blob, ext); }
      catch (err) { msg.innerHTML = `<span style="color:var(--bad)">Upload failed: ${esc(err.message || err)}. Please try again.</span>`; e.target.disabled = false; e.target.textContent = "Submit recording"; }
    };
    return card;
  }
}
