// ❄ Gentle snow for December (and the first days of January).
// One small canvas, ~50 flakes, pauses when the tab is hidden, off for "reduce motion".
// Students can switch it off with the ❄ button (remembered on their device).
(function () {
  const now = new Date();
  const season = now.getMonth() === 11 || (now.getMonth() === 0 && now.getDate() <= 6);
  if (!season || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const KEY = "hh.snow";
  let on = true;
  try { on = localStorage.getItem(KEY) !== "off"; } catch (e) {}
  let cv, ctx, flakes = [], W = 0, H = 0, raf = 0;

  function size() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(55, Math.round(W / 24));
    while (flakes.length < n) flakes.push(make(true));
    flakes.length = n;
  }
  function make(anywhere) {
    return { x: Math.random() * W, y: anywhere ? Math.random() * H : -8, r: 2.2 + Math.random() * 3.4,
      v: 0.35 + Math.random() * 0.8, p: Math.random() * 6.28, s: 0.4 + Math.random() * 0.8 };
  }
  function tick() {
    ctx.clearRect(0, 0, W, H);
    for (const f of flakes) {
      f.y += f.v; f.p += 0.012; f.x += Math.sin(f.p) * f.s * 0.5;
      if (f.y > H + 8) Object.assign(f, make(false));
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283);
      ctx.fillStyle = "rgba(255,255,255,.95)"; ctx.fill();
      ctx.lineWidth = 1.2; ctx.strokeStyle = "rgba(96,140,115,.55)"; ctx.stroke();
    }
    raf = requestAnimationFrame(tick);
  }
  function start() {
    if (!cv) {
      cv = document.createElement("canvas");
      cv.setAttribute("aria-hidden", "true");
      cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:50";
      document.body.appendChild(cv);
      ctx = cv.getContext("2d");
      addEventListener("resize", size);
    }
    cv.style.display = ""; size();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function stop() { cancelAnimationFrame(raf); if (cv) cv.style.display = "none"; }
  document.addEventListener("visibilitychange", () => { if (!on) return; document.hidden ? cancelAnimationFrame(raf) : (raf = requestAnimationFrame(tick)); });

  function ready() {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "snow-btn";
    const label = () => { b.textContent = on ? "❄" : "☁"; b.title = b.ariaLabel = on ? "Turn snow off" : "Turn snow on"; };
    label();
    b.onclick = () => { on = !on; try { localStorage.setItem(KEY, on ? "on" : "off"); } catch (e) {} on ? start() : stop(); label(); };
    document.body.appendChild(b);
    if (on) start();
  }
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", ready) : ready();
})();
