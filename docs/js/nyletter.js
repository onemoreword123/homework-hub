// New Year 2027 letter: pops up once (1–2 Jan, Vietnam time), then lives as a small card on the banner until 3 Jan.
const FIRST = "2027-01-01", POP_LAST = "2027-01-02", CARD_LAST = "2027-01-03";
const vnDay = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ho_Chi_Minh" }).format(new Date());

function fireworks() {
  let seed = 4; const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  const fw = (x, y, r, c, d) => `<g class="nyl-pfw" style="animation-delay:${d}s;transform-origin:${x}px ${y}px">` +
    Array.from({ length: 12 }, (_, k) => { const a = k * Math.PI / 6; return `<line x1="${(x + Math.cos(a) * r * .35).toFixed(1)}" y1="${(y + Math.sin(a) * r * .35).toFixed(1)}" x2="${(x + Math.cos(a) * r).toFixed(1)}" y2="${(y + Math.sin(a) * r).toFixed(1)}" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/>`; }).join("") + `</g>`;
  const c = ["#F6D58E", "#F4A3B8", "#FFFFFF", "#CFE6B8"];
  return `<svg class="nyl-fws" viewBox="0 0 400 110" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${fw(70, 44, 26, c[0], 0)}${fw(200, 30, 32, c[1], .9)}${fw(320, 50, 24, c[2], 1.8)}${fw(140, 80, 16, c[3], 2.6)}${fw(265, 84, 18, c[0], 3.3)}` +
    Array.from({ length: 14 }, () => `<circle class="nyl-tw" cx="${Math.round(10 + rnd() * 380)}" cy="${Math.round(8 + rnd() * 92)}" r="1.4" fill="${c[0]}" style="animation-delay:${(rnd() * 3).toFixed(1)}s"/>`).join("") + `</svg>`;
}
const BIRD = `<span class="nyl-bird" aria-hidden="true"><svg viewBox="0 0 44 30" width="40" height="27"><g class="nyl-twig"><path d="M0 26 q20 -3 40 0" stroke="#8A6A55" stroke-width="1.6" fill="none" stroke-linecap="round"/><ellipse cx="34" cy="24" rx="3" ry="1.6" fill="#9CC59A"/><g class="nyl-tilt"><path d="M10 20 l-6 2 6 -5z" fill="#6E9A72"/><ellipse cx="17" cy="19" rx="8" ry="6.5" fill="#6E9A72"/><ellipse cx="18" cy="21" rx="5" ry="3.4" fill="#F9E6D8"/><circle cx="22" cy="13" r="5.4" fill="#6E9A72"/><circle cx="23.4" cy="12" r="1.2" fill="#2F3A33"/><path d="M27 11.6 l3.6 .9 -3.6 1z" fill="#F2A33A"/><path class="nyl-bk" d="M27 13.4 l3 .5 -3 .9z" fill="#E08A2A"/></g></g><text class="nyl-nt" x="31" y="8" font-size="8" fill="#6E9A72">♪</text><text class="nyl-nt nyl-n2" x="35" y="11" font-size="7" fill="#F6D58E">♪</text></svg></span>`;
const LETTER = () => `<div class="nyl-pop" role="dialog" aria-label="A New Year letter from your teacher"><div class="nyl-card"><button class="nyl-x" aria-label="Close">×</button>
<div class="nyl-sky">${fireworks()}<div class="nyl-moon"></div><h2>Happy New Year<i>2027</i></h2></div>
<div class="nyl-in"><p>Happy New Year, everyone! 🎉 I hope you all had a meaningful 2026. I am always thankful that you chose to spend your precious time learning with me. I hope your 2027 will be full of happiness and good results.</p>
<p>In the words of the great poet Emily Dickinson:</p>
<blockquote class="nyl-poem">“Hope” is the thing with feathers<br>That perches in the soul,<br>And sings the tune without the words,<br>And never stops at all.</blockquote>
<p>May hope keep singing for you all year <span style="white-space:nowrap">long. ${BIRD}</span></p>
<div class="nyl-sign">With love,<b>OneMoreWord</b></div><button class="nyl-ok">Thank you! 💛</button></div></div></div>`;
const MINI = `<button class="nyl-mini" aria-label="Read the New Year letter again"><span class="nyl-mc"><span class="nyl-mt"><i>2027</i></span><span class="nyl-mb"><b></b><b></b><b style="width:60%"></b></span></span><span>Your New Year letter</span></button>`;

export async function nyLetter(root, uid, db) {
  const day = vnDay();
  if (day < FIRST || day > CARD_LAST) return;
  const key = "hh.nyl2027." + (uid || "");
  let seen = false; try { seen = !!localStorage.getItem(key); } catch (e) {}
  if (!seen && db) { // seen on another device? (saved to the account)
    try { const { data } = await db.from("popup_seen").select("key").eq("user_id", uid).eq("key", "ny2027").limit(1); seen = !!(data && data.length); if (seen) localStorage.setItem(key, "1"); } catch (e) {}
  }
  if (!seen && day > POP_LAST) return; // never opened it in time: nothing to show
  if (!document.getElementById("nyl-css")) {
    const l = document.createElement("link"); l.id = "nyl-css"; l.rel = "stylesheet";
    l.href = new URL("../css/nyletter.css" + new URL(import.meta.url).search, import.meta.url).href; document.head.appendChild(l);
  }
  const text = root.querySelector(".hero .hero-text");
  if (!text || text.querySelector(".nyl-mini")) return;
  text.insertAdjacentHTML("beforeend", MINI);
  const mini = text.querySelector(".nyl-mini");
  let pop = null;
  const open = () => {
    if (!pop) { document.body.insertAdjacentHTML("beforeend", LETTER()); pop = document.body.lastElementChild;
      pop.addEventListener("click", (e) => { if (e.target === pop || e.target.closest(".nyl-x,.nyl-ok")) close(); }); }
    pop.classList.add("on");
  };
  const close = () => {
    try { localStorage.setItem(key, "1"); } catch (e) {}
    try { if (db) db.from("popup_seen").upsert({ key: "ny2027" }, { onConflict: "user_id,key", ignoreDuplicates: true }).then(() => {}, () => {}); } catch (e) {}
    const card = pop.querySelector(".nyl-card"), a = card.getBoundingClientRect();
    mini.classList.add("show");
    const b = mini.querySelector(".nyl-mc").getBoundingClientRect();
    if (!b.width || matchMedia("(prefers-reduced-motion: reduce)").matches) { pop.classList.remove("on"); return; }
    const g = card.cloneNode(true);
    g.style.cssText = `position:fixed;left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px;margin:0;z-index:1001;transform-origin:top left;transition:transform .7s cubic-bezier(.5,0,.3,1),opacity .7s;animation:none;overflow:hidden;pointer-events:none`;
    document.body.appendChild(g); pop.classList.remove("on"); mini.classList.add("hide");
    requestAnimationFrame(() => requestAnimationFrame(() => { g.style.transform = `translate(${b.left - a.left}px,${b.top - a.top}px) scale(${b.width / a.width},${b.height / a.height}) rotate(-6deg)`; g.style.opacity = ".2"; }));
    setTimeout(() => { g.remove(); mini.classList.remove("hide"); mini.classList.add("got"); setTimeout(() => mini.classList.remove("got"), 900); }, 720);
  };
  mini.onclick = open;
  if (seen) mini.classList.add("show"); else setTimeout(() => { if (!document.querySelector(".nyl-pop.on") && mini.isConnected) open(); }, 700);
}
