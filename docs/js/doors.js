// Level 4 · Reactions as "Smooth talker": a neighbour says a line, three little doors on a seasonal hill carry three replies.
// The right door opens and the pet hops through; ◀ Back looks at earlier rooms; after GOAL rooms the pet walks home, full, and sleeps.
import { THEMES, TR, ICON } from "./walk.js?v=202612251140";

const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const DOORS = {
  winter: [["#9CC3E6", "#6E9CC8"], ["#E7A9B9", "#C9788F"], ["#B9D9C6", "#7FB397"]],
  spring: [["#F4A9BE", "#DA7D98"], ["#A9D7A0", "#78B46C"], ["#F6D27A", "#D8AA3F"]],
  summer: [["#7CC4E8", "#4C9CC8"], ["#F6C870", "#D8A23F"], ["#F29F8C", "#D47460"]],
  autumn: [["#E39A5E", "#C3723A"], ["#C9A0D6", "#9C74AE"], ["#A8C47E", "#7E9C55"]],
  tet: [["#E77A6E", "#C2503F"], ["#F5C25A", "#D69A2B"], ["#F3A5BE", "#D27795"]],
};
const doorSvg = (i, c, d) => `<svg viewBox="0 0 100 130" aria-hidden="true"><ellipse cx="50" cy="124" rx="40" ry="6" fill="#000" opacity=".07"/><path d="M14 122V52a36 36 0 0 1 72 0v70z" fill="#fff"/><path d="M20 122V54a30 30 0 0 1 60 0v68z" fill="#FFF7E6"/><g class="spark" fill="#F5CB62"><path d="M40 70l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M62 88l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z"/><circle cx="58" cy="64" r="2.4"/></g><g class="leaf"><path d="M20 122V54a30 30 0 0 1 60 0v68z" fill="${c}"/><circle cx="50" cy="58" r="11" fill="#fff" opacity=".85"/><path d="M50 47v22M39 58h22" stroke="${c}" stroke-width="3"/><circle cx="68" cy="94" r="4.2" fill="#fff"/></g><circle cx="50" cy="18" r="13" fill="#fff" stroke="${c}" stroke-width="3"/><text x="50" y="23.5" text-anchor="middle" font-size="15" font-weight="800" fill="${d}" font-family="Mulish,sans-serif">${"ABC"[i]}</text></svg>`;
const NPCS = [
  (c) => `<svg viewBox="0 0 100 120"><g class="nb"><path d="M24 40l8-28 14 18M76 40l-8-28-14 18" fill="${c}" stroke="#5A4A44" stroke-width="3.5" stroke-linejoin="round"/><ellipse cx="50" cy="56" rx="32" ry="28" fill="${c}" stroke="#5A4A44" stroke-width="3.5"/><circle cx="39" cy="54" r="3.6" fill="#5A4A44"/><circle cx="61" cy="54" r="3.6" fill="#5A4A44"/><ellipse class="mouth" cx="50" cy="66" rx="5" ry="3" fill="#C2566A"/><ellipse cx="31" cy="64" rx="5" ry="3" fill="#F4B4BC"/><ellipse cx="69" cy="64" rx="5" ry="3" fill="#F4B4BC"/><path d="M26 84q24 30 48 0v34H26z" fill="${c}" stroke="#5A4A44" stroke-width="3.5"/></g></svg>`,
  (c) => `<svg viewBox="0 0 100 120"><g class="nb"><ellipse cx="36" cy="22" rx="9" ry="20" fill="${c}" stroke="#5A4A44" stroke-width="3.5"/><ellipse cx="64" cy="22" rx="9" ry="20" fill="${c}" stroke="#5A4A44" stroke-width="3.5"/><ellipse cx="50" cy="58" rx="31" ry="27" fill="${c}" stroke="#5A4A44" stroke-width="3.5"/><circle cx="39" cy="56" r="3.6" fill="#5A4A44"/><circle cx="61" cy="56" r="3.6" fill="#5A4A44"/><ellipse class="mouth" cx="50" cy="68" rx="5" ry="3" fill="#C2566A"/><ellipse cx="31" cy="66" rx="5" ry="3" fill="#F4B4BC"/><ellipse cx="69" cy="66" rx="5" ry="3" fill="#F4B4BC"/><path d="M26 86q24 30 48 0v32H26z" fill="${c}" stroke="#5A4A44" stroke-width="3.5"/></g></svg>`,
  (c) => `<svg viewBox="0 0 100 120"><g class="nb"><circle cx="26" cy="30" r="12" fill="${c}" stroke="#5A4A44" stroke-width="3.5"/><circle cx="74" cy="30" r="12" fill="${c}" stroke="#5A4A44" stroke-width="3.5"/><ellipse cx="50" cy="58" rx="32" ry="28" fill="${c}" stroke="#5A4A44" stroke-width="3.5"/><ellipse cx="50" cy="66" rx="13" ry="9" fill="#FFF1E0"/><circle cx="39" cy="52" r="3.6" fill="#5A4A44"/><circle cx="61" cy="52" r="3.6" fill="#5A4A44"/><ellipse class="mouth" cx="50" cy="69" rx="4.5" ry="2.6" fill="#C2566A"/><path d="M26 86q24 30 48 0v32H26z" fill="${c}" stroke="#5A4A44" stroke-width="3.5"/></g></svg>`,
];
const NPC_C = ["#F7D9A8", "#ECE6F7", "#D8B48E", "#FBE0E6", "#D9EEF7", "#E3F0D2"];

const CSS = `#pg .dr2 .themes{display:flex;gap:6px;flex-wrap:wrap;margin:0}#pg .dr2 .themes button{min-height:38px;font-size:14px;border:2px solid #D5E0D6;background:#fff;color:#2E5A44;padding:6px 14px}#pg .dr2 .themes button[aria-pressed=true]{background:#2E5A44;color:#fff;border-color:#2E5A44}#pg .dr2 .back2{min-height:38px;padding:6px 14px;font-size:14px}
#pg .dr2 .dcard{position:relative;background:#fff;border-radius:22px;box-shadow:0 10px 30px -22px rgba(0,0,0,.45);overflow:hidden}
#pg .dr2 .head{display:flex;align-items:center;gap:8px;padding:10px 14px}#pg .dr2 .head h2{font:700 20px Fraunces,serif;margin:0 auto 0 0;color:#1F3D2E;white-space:nowrap}
#pg .dr2 #treats{display:flex;gap:1px}#pg .dr2 #treats span{width:19px;height:19px;filter:grayscale(1);opacity:.28;transition:all .3s}#pg .dr2 #treats span svg{width:100%;height:100%;display:block}#pg .dr2 #treats span.got{filter:none;opacity:1;animation:pg-pop .4s}
#pg .dr2 .ic{min-height:36px;width:36px;padding:0;border-radius:50%;background:#F2F5F1;border:0;font-size:16px;display:grid;place-items:center}
#pg .dr2 #scene{position:relative;height:270px;overflow:hidden;transition:background .3s}
#pg .dr2 #scene.out{opacity:0;transform:scale(1.04);transition:opacity .18s,transform .18s}#pg .dr2 #scene.enter{animation:dr-in .26s ease-out}@keyframes dr-in{from{opacity:0;transform:translateX(18px)}}
#pg .dr2 #hills{position:absolute;inset:0;width:100%;height:100%}#pg .dr2 .swing{animation:dr-sw 3s ease-in-out infinite}@keyframes dr-sw{50%{transform:rotate(4deg)}}
#pg .dr2 .fall{position:absolute;inset:0;pointer-events:none;z-index:1}#pg .dr2 .fall i{position:absolute;top:-10px;animation:dr-fl linear infinite;opacity:.85}@keyframes dr-fl{to{transform:translate(30px,290px) rotate(200deg)}}
#pg .dr2 .fall.snow i{width:5px;height:5px;border-radius:50%;background:#fff}#pg .dr2 .fall.petal i{width:7px;height:5px;border-radius:5px 0 5px 0;background:#F7A6BD}#pg .dr2 .fall.leaf i{width:9px;height:6px;border-radius:0 8px 0 8px;background:#E8853C}
#pg .dr2 .talkbox{position:absolute;left:12px;top:10px;right:24%;display:flex;gap:8px;align-items:flex-start;z-index:3}
#pg .dr2 #npc{flex:none;width:72px}#pg .dr2 #npc svg{width:100%;display:block}#pg .dr2 #npc .nb{transform-origin:50% 100%;animation:dr-nb 3s ease-in-out infinite}@keyframes dr-nb{50%{transform:translateY(-2px)}}
#pg .dr2 #npc .mouth{transform-box:fill-box;transform-origin:center}#pg .dr2 #npc.talk .mouth{animation:dr-mo .22s ease-in-out infinite alternate}@keyframes dr-mo{to{transform:scaleY(1.9)}}
#pg .dr2 .bubble2{position:relative;background:#fff;border-radius:18px;padding:9px 13px;box-shadow:0 8px 20px -12px rgba(0,0,0,.35);margin-top:6px}#pg .dr2 .bubble2:before{content:"";position:absolute;left:-9px;top:18px;border:9px solid transparent;border-left:0;border-right-color:#fff}
#pg .dr2 #sit{display:block;font-size:14.5px;font-weight:700;line-height:1.35;color:#6B4A00;background:#FFF3D1;border-radius:10px;padding:5px 10px 5px 9px;border-left:4px solid #EDBE4F;margin:0 0 7px}#pg .dr2 #sit:before{content:"Situation";display:block;font-size:10.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#B07A00;margin-bottom:1px}#pg .dr2 #said{font-weight:800;font-size:16px;line-height:1.35;color:#1F2D25}#pg .dr2 #said.hide{filter:blur(6px);user-select:none}
#pg .dr2 #reveal{display:inline-block;margin-top:4px;min-height:auto;padding:0;background:none;border:0;color:#3C83C4;font-size:12.5px;font-weight:800;box-shadow:none;transform:none}
#pg .dr2 #doors{position:absolute;left:0;right:0;bottom:7%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));z-index:2;pointer-events:none;transition:opacity .4s,transform .4s}
#pg .dr2 .door{position:relative;justify-self:center;width:96px;min-height:auto;padding:0;background:none;border:0;border-radius:0;pointer-events:auto;cursor:pointer;box-shadow:none!important;transition:transform .15s}#pg .dr2 .door:disabled{opacity:1}#pg .dr2 .door:hover:not(:disabled){transform:translateY(-3px)}
#pg .dr2 .door svg{width:100%;display:block;overflow:visible}#pg .dr2 .door .leaf{transform-box:fill-box;transform-origin:left center;transition:transform .32s cubic-bezier(.3,.8,.3,1)}#pg .dr2 .door.open .leaf{transform:perspective(220px) rotateY(-70deg)}
#pg .dr2 .door .spark{opacity:0;transition:opacity .2s .1s}#pg .dr2 .door.open .spark{opacity:1}#pg .dr2 .door.still,#pg .dr2 .door.still .leaf,#pg .dr2 .door.still .spark{transition:none;animation:none}
#pg .dr2 .door.locked{animation:pg-shake .3s;filter:grayscale(.7) opacity(.55)}#pg .dr2 .door.hint{animation:dr-dh 1s ease-in-out infinite}@keyframes dr-dh{50%{transform:translateY(-5px)}}
#pg .dr2 #home{position:absolute;right:6%;bottom:6%;width:120px;z-index:2;opacity:0;transform:translateX(60px);transition:opacity .5s,transform .5s}#pg .dr2 #home svg{display:block;width:100%}#pg .dr2 #home .win{fill:#5A6C8A;transition:fill .6s}#pg .dr2 #home.lit .win{fill:#FFD983}
#pg .dr2 #scene.ending #doors{opacity:0;transform:translateY(16px)}#pg .dr2 #scene.ending #home{opacity:1;transform:none}
#pg .dr2 #zzz{position:absolute;right:11%;bottom:44%;z-index:4;font:700 22px Fraunces,serif;color:#5A6C8A;animation:pg-zz 2s ease-in-out infinite}
#pg .dr2 .petw{position:absolute;left:50%;bottom:3%;width:74px;margin-left:-37px;z-index:4;transition:left .32s ease-out,transform .18s,opacity .18s}#pg .dr2 .petw.walking{margin-left:0}#pg .dr2 .petw .pet{width:74px;height:78px}
#pg .dr2 .petw.walking .pet{animation:dr-wk .16s ease-in-out infinite}@keyframes dr-wk{50%{transform:translateY(-7px)}}#pg .dr2 .petw.inside{transform:translateY(-22px) scale(.55);opacity:0}
#pg .dr2 .petw.tohome{left:calc(94% - 70px)!important;transition:left 1s ease-in-out,opacity .3s .9s,transform .3s .9s;opacity:0;transform:scale(.6)}
#pg .dr2 .board{padding:12px 14px 14px;display:flex;flex-direction:column;gap:8px}#pg .dr2 #lookTag{align-self:center;font-size:12px;font-weight:800;background:#F7C6D6;color:#8C2550;border-radius:999px;padding:3px 12px}
#pg .dr2 #opts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
#pg .dr2 .opt{display:flex;flex-direction:column;align-items:flex-start;gap:6px;text-align:left;min-height:84px;padding:10px 12px;border-radius:16px;background:#FAFAF7;border:2px solid #E6EAE4;color:#1F2D25;font-weight:700;font-size:14.5px;line-height:1.35;box-shadow:0 3px 0 #E6EAE4}
#pg .dr2 .opt:hover:not(:disabled){border-color:var(--c,#B9D7C2);background:#fff}#pg .dr2 .opt:disabled{opacity:1}
#pg .dr2 .ab{flex:none;width:26px;height:26px;border-radius:8px;background:var(--c);color:#fff;display:grid;place-items:center;font-size:13px}
#pg .dr2 .opt.isok,#pg .dr2 .opt.show{background:#E9F7EC;border-color:#5FB37C;box-shadow:0 3px 0 #BFE3C9}#pg .dr2 .opt.isno{background:#FBF0ED;border-color:#EBC0B4;color:#9A8C86;box-shadow:none}
#pg .dr2 .tools{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}#pg .dr2 .tb{display:flex;align-items:center;justify-content:center;gap:4px;min-height:42px;padding:4px;font-size:13px;background:#F2F5F1;color:#2E5A44;border:0;border-radius:14px}#pg .dr2 #prev{background:#F7C6D6;color:#8C2550}
#pg .dr2 .msg{min-height:1.3em;font-size:14px;font-weight:700;color:#6B7A71;text-align:center}#pg .dr2 .msg.good{color:#2E8A4F}#pg .dr2 .msg.bad{color:#C2412F}
#pg .dr2 #doneBox{position:absolute;left:0;right:0;bottom:0;top:326px;z-index:9;display:grid;place-items:center;background:rgba(255,255,255,.88);animation:dr-in .3s}
#pg .dr2 .fc{background:#fff;border-radius:24px;padding:18px 22px;text-align:center;display:flex;flex-direction:column;gap:8px;align-items:center;border:3px solid #F7C6D6;max-width:92%;box-shadow:0 14px 30px -18px rgba(0,0,0,.4)}#pg .dr2 .fc h3{font:800 24px Fraunces,serif;color:#8C2550;margin:0}#pg .dr2 .fc p{margin:0}
#pg .dr2 #doneList{display:flex;flex-direction:column;gap:6px}#pg .dr2 #doneList button{min-height:38px;font-size:13.5px}
@media(max-width:600px){#pg .dr2 .tn{display:none}#pg .dr2 .themes button{min-width:38px;padding:6px 7px}#pg .dr2 .back2{padding:6px 10px}#pg .dr2 #scene{height:236px}#pg .dr2 #doneBox{top:290px}#pg .dr2 .talkbox{right:10px}#pg .dr2 #npc{width:52px}#pg .dr2 #said{font-size:14px}#pg .dr2 #sit{font-size:13.5px}#pg .dr2 .door{width:68px}#pg .dr2 .petw,#pg .dr2 .petw .pet{width:58px}#pg .dr2 .petw .pet{height:62px}#pg .dr2 .petw{margin-left:-29px}#pg .dr2 #home{width:90px}#pg .dr2 #opts{grid-template-columns:1fr}#pg .dr2 .opt{flex-direction:row;align-items:center;min-height:50px;font-size:14px}#pg .dr2 #treats span{width:14px;height:14px}#pg .dr2 .head h2{font-size:16px}#pg .dr2 .tb{font-size:12px}}
@media(prefers-reduced-motion:reduce){#pg .dr2 *{animation:none!important;transition:none!important}}`;

export function playDoors(host, opts) {
  if (!document.getElementById("dr2-css")) { const s = document.createElement("style"); s.id = "dr2-css"; s.textContent = CSS; document.head.appendChild(s); }
  const GOAL = opts.goal || 10, pet = opts.petName || "Bud";
  const m = new Date().getMonth(), bySeason = m === 11 || m <= 1 ? "winter" : m <= 4 ? "spring" : m <= 7 ? "summer" : "autumn";
  let theme = THEMES[opts.theme] ? opts.theme : bySeason;
  host.innerHTML = `<div class="dr2">
    <div class="row" style="justify-content:space-between;margin-bottom:8px"><div class="themes" role="group" aria-label="Look">${Object.entries(THEMES).map(([id, t]) => `<button type="button" data-th="${id}" title="${t.name}">${ICON[id]}<span class="tn"> ${t.name}</span></button>`).join("")}</div><button type="button" class="ghost back2" id="drExit">← Levels</button></div>
    <div class="dcard">
      <div class="head"><h2>Smooth talker</h2><span id="treats" aria-label="Treats"></span><button class="ic" id="fx" type="button" title="Game sounds"></button></div>
      <div id="scene"><svg id="hills" viewBox="0 0 1200 220" preserveAspectRatio="xMidYMax slice" aria-hidden="true"></svg><div class="fall" id="fall"></div>
        <div class="talkbox"><div id="npc"></div><div class="bubble2"><span id="sit"></span><span id="said" aria-live="polite"></span><br><button id="reveal" type="button">Show the words</button></div></div>
        <div id="doors"></div><div id="home"></div><div id="zzz" hidden>z z z</div><div class="petw calm" id="petw"></div></div>
      <div class="board"><span id="lookTag" hidden></span><div id="opts"></div><div class="msg" id="msg"></div>
        <div class="tools"><button class="tb" id="prev" type="button">◀ Back</button><button class="tb" id="listen" type="button">🔊 Listen</button><button class="tb" id="slow" type="button">🐢 Slowly</button><button class="tb" id="words" type="button">👀 Words</button></div>
        <button class="primary" id="nextBtn" type="button" hidden>Next room ▶</button><button class="pink" id="back" type="button" hidden>Back to the game ▶</button></div>
      <div id="doneBox" hidden><div class="fc"><h3 id="doneT"></h3><p id="doneP"></p><div id="doneList"></div><div class="row" style="justify-content:center"><button class="primary" id="again" type="button">Play again</button><button class="ghost" id="toLv" type="button">Levels</button></div></div></div>
    </div></div>`;
  const $ = (id) => host.querySelector("#" + id);
  let fxOn = localStorage.getItem("hh.wk.fx") !== "0", ac;
  const tone = (f1, f2, d, type = "sine", v = .2, at = 0) => { if (!fxOn) return; try { ac ||= new AudioContext(); const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d + .02); } catch (e) {} };
  const SFX = { open: () => [784, 1047, 1319].forEach((f, i) => tone(f, f, .14, "sine", .1, i * .06)), locked: () => { tone(160, 120, .08, "square", .07); tone(160, 120, .08, "square", .07, .12); }, home: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, f, .25, "triangle", .13, i * .14)) };
  const drawFx = () => { $("fx").textContent = fxOn ? "🔔" : "🔕"; };
  let talkT; const npcTalk = (t, r = 1) => { const n = $("npc"); n.classList.add("talk"); clearTimeout(talkT); talkT = setTimeout(() => n.classList.remove("talk"), 500 + String(t).length * 60 / r); };
  const say = (it, r = 1) => { if (!it) return; npcTalk(it[0], r); opts.play?.(it, r); };

  // a round: each item with its three replies in a fresh order
  const prep = (it) => { const x = it[6], o = shuffle([0, 1, 2]); return { it, sit: x.sit || "", said: it[0], why: it[1], opts: o.map((i) => x.opts[i]), ans: o.indexOf(x.ans) }; };
  const queue = (opts.items || []).filter((it) => it?.[6]?.opts?.length === 3).map(prep);
  let room = 0, locked = false, cur, view = -1, over = false, tries = [], qi = 0, right = 0;
  const log = [], missed = [];
  const T = () => THEMES[theme];
  const drawTop = () => { $("treats").innerHTML = Array.from({ length: GOAL }, (_, i) => `<span class="${i < room ? "got" : ""}">${TR[T().treat]}</span>`).join(""); };
  function drawScene() {
    const t = T();
    $("scene").style.background = `linear-gradient(${t.sky[0]},${t.sky[1]})`;
    $("hills").innerHTML = `${t.top || ""}<circle cx="1040" cy="40" r="20" fill="${t.sun}"/><path d="M0 150q160-60 340-30t340-20 520 10V220H0z" fill="${t.hill2}"/>${t.deco}<path d="M0 182q200-26 420-10t420-6 360 4V220H0z" fill="${t.hill}"/>`;
    const f = $("fall"); f.className = "fall " + t.fall; f.innerHTML = t.fall ? Array.from({ length: 16 }, (_, i) => `<i style="left:${(i * 47) % 100}%;animation-duration:${7 + (i % 5)}s;animation-delay:-${i % 7}s"></i>`).join("") : "";
    $("home").innerHTML = `<svg viewBox="0 0 120 100"><path d="M14 46h92v52H14z" fill="${t.home}"/><path d="M4 50L60 8l56 42z" fill="${t.roof}"/><path d="M0 50L60 4l60 46-5 4L60 14 5 54z" fill="${t.roofTop}"/><rect class="win" x="24" y="58" width="22" height="18" rx="3"/><rect x="68" y="62" width="22" height="36" rx="3" fill="#7A4E3C"/></svg>`;
    const p = $("petw"); p.querySelector("svg")?.remove(); p.insertAdjacentHTML("beforeend", opts.petSvg(opts.outfit && opts.outfit !== "none" ? opts.outfit : t.outfit));
    host.querySelectorAll("[data-th]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.th === theme));
    drawTop(); if (cur && !over) paint(view >= 0 ? log[view] : null);
  }
  function paint(rv) {
    const e = rv || { q: cur, wrong: tries }, q = e.q, C = DOORS[theme] || DOORS.winter, n = rv ? view : room, reveal = !!rv || (locked && tries.length >= 2);
    $("sit").textContent = q.sit; $("sit").hidden = !q.sit; $("said").textContent = q.said;
    $("npc").innerHTML = NPCS[n % NPCS.length](NPC_C[n % NPC_C.length]);
    $("doors").innerHTML = q.opts.map((o, i) => `<button type="button" class="door${rv && i === q.ans ? " open still" : ""}${!rv && reveal && i === q.ans ? " hint" : ""}${e.wrong.includes(i) ? " locked still" : ""}" data-o="${i}" aria-label="Door ${"ABC"[i]}" ${rv ? "disabled" : ""}>${doorSvg(i, ...C[i])}</button>`).join("");
    $("opts").innerHTML = q.opts.map((o, i) => `<button type="button" class="opt${reveal && i === q.ans ? " show" : ""}${e.wrong.includes(i) ? " isno" : ""}" data-o="${i}" ${rv || e.wrong.includes(i) ? "disabled" : ""}><b class="ab" style="--c:${C[i][1]}">${"ABC"[i]}</b><span>${esc(o)}</span></button>`).join("");
    $("lookTag").hidden = !rv;
    if (rv) { $("lookTag").textContent = `Looking back · room ${view + 1}`; $("said").classList.remove("hide"); $("reveal").hidden = true; $("msg").innerHTML = `${rv.wrong.length ? `You tried ${rv.wrong.map((w) => "ABC"[w]).join(", ")} first. ` : "✨ First try! "}<b>${"ABC"[q.ans]}</b> is right. ${esc(q.why)}`; $("msg").className = "msg"; }
    $("prev").disabled = rv ? view <= 0 : log.length - (locked ? 1 : 0) <= 0;
    $("back").hidden = !rv; $("nextBtn").hidden = !!rv || !(locked && !over && tries.length >= 2);
  }
  function show() {
    if (!queue.length) { $("said").textContent = "No reactions yet for these lessons."; return; }
    cur = queue[qi++ % queue.length]; opts.onShow?.(cur.it); locked = false; tries = []; view = -1;
    $("said").classList.add("hide"); $("reveal").hidden = false; $("msg").textContent = ""; $("msg").className = "msg";
    const p = $("petw"); p.className = "petw calm"; p.style.left = "";
    paint(null); drawTop();
    $("scene").classList.remove("out"); $("scene").classList.add("enter"); setTimeout(() => $("scene").classList.remove("enter"), 260);
    setTimeout(() => !over && view < 0 && say(cur.it), 250);
  }
  const logIt = () => log.push({ q: cur, wrong: tries.slice() });
  function pick(i) {
    if (locked || over || view >= 0 || tries.includes(i)) return;
    const b = $("opts").querySelector(`[data-o="${i}"]`), d = $("doors").querySelector(`[data-o="${i}"]`);
    $("said").classList.remove("hide"); $("reveal").hidden = true;
    if (i === cur.ans) {
      locked = true; logIt(); right++; if (!tries.length) opts.onRight?.(cur.it); b.classList.add("isok"); d.classList.add("open"); SFX.open();
      $("msg").innerHTML = `✨ <b>Nice!</b> ${esc(cur.why)}`; $("msg").className = "msg good";
      const p = $("petw"), dr = d.getBoundingClientRect(), sc = $("scene").getBoundingClientRect();
      p.className = "petw happy walking"; p.style.left = `${dr.left - sc.left + dr.width / 2 - p.offsetWidth / 2}px`;
      room++; drawTop(); $("prev").disabled = log.length <= 1;
      setTimeout(() => p.classList.add("inside"), 330);
      if (room >= GOAL) return setTimeout(goHome, 700);
      setTimeout(() => $("scene").classList.add("out"), 520);
      setTimeout(show, 700);
    } else {
      if (!tries.length) { missed.push(cur.it); opts.onMiss?.(cur.it); }
      tries.push(i); b.classList.add("isno"); b.disabled = true; d.classList.add("locked"); d.disabled = true; SFX.locked();
      const p = $("petw"); p.className = "petw hurt"; setTimeout(() => (p.className = "petw calm"), 700);
      if (tries.length >= 2) { locked = true; logIt(); $("opts").querySelector(`[data-o="${cur.ans}"]`).classList.add("show"); $("doors").querySelector(`[data-o="${cur.ans}"]`).classList.add("hint"); $("msg").innerHTML = `The right door was <b>${"ABC"[cur.ans]}</b>. ${esc(cur.why)}`; $("msg").className = "msg bad"; $("nextBtn").hidden = false; $("prev").disabled = log.length <= 1; }
      else { $("msg").innerHTML = "🔒 Locked! Try another door."; $("msg").className = "msg bad"; }
    }
  }
  function next() { room++; if (room >= GOAL) return goHome(); $("scene").classList.add("out"); setTimeout(show, 180); }
  function goHome() {
    over = true; locked = true; view = -1; SFX.home(); drawTop();
    const sc = $("scene"); sc.classList.remove("out"); sc.classList.add("ending");
    $("said").textContent = "Well done! Time to go home."; $("said").classList.remove("hide"); $("sit").hidden = true; $("reveal").hidden = true; $("lookTag").hidden = true; $("back").hidden = true; $("nextBtn").hidden = true;
    const p = $("petw"); p.className = "petw happy walking"; p.style.left = "";
    setTimeout(() => p.classList.add("tohome"), 600);
    setTimeout(() => { $("home").classList.add("lit"); $("zzz").hidden = false; }, 1700);
    const stars = missed.length <= 1 ? 3 : missed.length <= 3 ? 2 : 1;
    setTimeout(() => {
      $("doneT").textContent = `Full and happy! ${"★".repeat(stars)}${"☆".repeat(3 - stars)}`;
      $("doneP").textContent = `${pet} ate ${GOAL} treats and is fast asleep.${missed.length ? " Lines to practise:" : " No mistakes!"}`;
      $("doneList").innerHTML = log.filter((e) => e.wrong.length).map((e, i) => `<button type="button" class="soft" data-l="${log.indexOf(e)}">🔊 ${esc(e.q.opts[e.q.ans])}</button>`).join("");
      $("doneBox").hidden = false;
    }, 2300);
    opts.onEnd?.({ done: true, right: GOAL - missed.length, missed: missed.map((it) => [it[0]]), stars });
  }
  const sayTxt = (t) => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = "en-GB"; u.rate = .95; speechSynthesis.speak(u); } catch (e) {} };
  $("opts").onclick = (e) => { const b = e.target.closest("[data-o]"); if (b) pick(+b.dataset.o); };
  $("doors").onclick = (e) => { const b = e.target.closest("[data-o]"); if (b) pick(+b.dataset.o); };
  $("nextBtn").onclick = next;
  $("prev").onclick = () => { if (over) return; const v = view < 0 ? log.length - (locked ? 2 : 1) : view - 1; if (v < 0) return; view = v; paint(log[view]); say(log[view].q.it); };
  $("back").onclick = () => { view = -1; paint(null); if (!locked) { $("said").classList.toggle("hide", !tries.length); $("reveal").hidden = !!tries.length; $("msg").textContent = ""; $("msg").className = "msg"; } };
  const now = () => (view >= 0 ? log[view].q : cur)?.it;
  $("listen").onclick = () => say(now()); $("slow").onclick = () => say(now(), .7);
  $("reveal").onclick = () => { $("said").classList.remove("hide"); $("reveal").hidden = true; };
  $("words").onclick = () => $("reveal").click();
  $("fx").onclick = () => { fxOn = !fxOn; localStorage.setItem("hh.wk.fx", fxOn ? "1" : "0"); drawFx(); };
  $("doneList").onclick = (e) => { const b = e.target.closest("[data-l]"); if (b) { const q = log[+b.dataset.l].q; sayTxt(q.opts[q.ans]); } };
  $("again").onclick = () => opts.onAgain?.();
  $("toLv").onclick = $("drExit").onclick = () => { try { speechSynthesis.cancel(); } catch (e) {} opts.onExit?.(); };
  host.querySelector(".themes").onclick = (e) => { const b = e.target.closest("[data-th]"); if (!b) return; theme = b.dataset.th; opts.onTheme?.(theme); drawScene(); };
  drawFx(); drawScene(); show();
}
