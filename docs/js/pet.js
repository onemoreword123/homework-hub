// 🐣 Feed your pet: hear a word or sentence from your lessons, type it, feed your pet.
// Loaded only when a student opens the game. Words and example sentences come from the lessons
// their class has open (topics/words.json); audio is the teacher's word clips plus example clips.
// Pet, name, stars, outfit and mistake bag are saved in pet_state (one row per student).
import { esc, mediaUrls, toast } from "./db.js?v=202612251151";
import { checkKeys } from "./keys.js?v=202612251151";

const CSS = `#pg{color-scheme:light;--bg:light-dark(#EEF4EC,#12201A);--card:light-dark(#FFFFFF,#1B2E25);--ink:light-dark(#1F2D25,#E8F1EA);--muted:light-dark(#55665B,#A9BBAE);--deep:light-dark(#1F3D2E,#CFE5D3);--line:light-dark(#D5E4D6,#2E463A);--green:#2E5A44;--mint:light-dark(#DCEBDD,#24392E);--bad:#D65C48}#pg *{box-sizing:border-box;min-width:0}#pg h1,#pg h2,#pg h3{font-family:Fraunces,Georgia,serif;color:var(--deep);line-height:1.08;margin:0}#pg button{font:inherit;font-weight:800;border:0;border-radius:999px;min-height:46px;padding:10px 20px;cursor:pointer;transition:transform .15s,box-shadow .2s,background .2s}#pg button:hover:not(:disabled){transform:translateY(-2px);box-shadow:0 10px 22px -12px rgba(46,90,68,.6)}#pg button:active{transform:translateY(1px) scale(.97)}#pg button:disabled{opacity:.45;cursor:default}#pg button:focus-visible,#pg input:focus-visible{outline:3px solid #8FC4A1;outline-offset:2px}#pg .primary{background:var(--green);color:#fff}#pg .soft{background:var(--mint);color:var(--deep)}#pg .ghost{background:transparent;color:var(--deep);border:1.5px solid var(--line)}#pg .top{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:14px}#pg .top h1{font-size:38px}#pg .top h1 i{font-weight:400;color:#4F8466}#pg .top p{margin:4px 0 0;color:var(--muted)}#pg .stats{display:flex;gap:8px;flex-wrap:wrap}#pg .stat{background:var(--card);border:1px solid var(--line);border-radius:999px;padding:6px 14px;font-weight:800;font-size:15px}#pg .stat b{color:var(--green)}#pg .stage{position:relative;background:light-dark(#FFF7EE,#24302A);border-radius:30px;overflow:hidden;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);min-height:440px}@media(max-width:680px){#pg .stage{grid-template-columns:1fr}}#pg .left{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:22px 16px 18px;min-height:360px}#pg .hills{position:absolute;inset:auto 0 0 0;height:90px}#pg .petname{position:absolute;top:16px;left:18px;z-index:2;font:700 18px Fraunces,serif;color:var(--deep);background:var(--card);padding:4px 14px;border-radius:999px}#pg .bubble{position:relative;z-index:2;background:var(--card);border-radius:20px;padding:10px 16px;font-weight:800;font-size:18px;max-width:92%;text-align:center;box-shadow:0 12px 26px -16px rgba(31,61,46,.5);margin-bottom:10px;min-height:46px}#pg .bubble:after{content:"";position:absolute;left:50%;bottom:-9px;margin-left:-9px;border:9px solid transparent;border-bottom:0;border-top-color:var(--card)}#pg .bubble.pop{animation:pg-pop .4s cubic-bezier(.2,.9,.3,1.3)}@keyframes pg-pop{0%{transform:scale(.7)}100%{transform:scale(1)}}#pg .pet{position:relative;z-index:1;width:230px;height:236px;overflow:visible}#pg .pet .body{transform-box:fill-box;transform-origin:50% 100%;animation:pg-breathe 3s ease-in-out infinite}@keyframes pg-breathe{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.96) scaleX(1.02)}}#pg .happy .pet .body{animation:pg-bounce .6s cubic-bezier(.3,1.6,.5,1) 2}@keyframes pg-bounce{0%,100%{transform:translateY(0)}40%{transform:translateY(-26px) scaleY(1.06)}70%{transform:translateY(0) scaleY(.92)}}#pg .hurt .pet .body{animation:pg-shake .45s ease-in-out 2}@keyframes pg-shake{0%,100%{transform:translateX(0) rotate(0)}25%{transform:translateX(-10px) rotate(-5deg)}75%{transform:translateX(10px) rotate(5deg)}}#pg .sleep .pet .body{animation:pg-snore 3.4s ease-in-out infinite}@keyframes pg-snore{0%,100%{transform:scaleY(.94) scaleX(1.04)}50%{transform:scaleY(1) scaleX(1)}}#pg .dead .pet .body{animation:none;transform:rotate(-80deg) translate(10px,30px);transition:transform .8s}#pg .face{display:none}#pg .calm .f-calm,#pg .happy .f-happy,#pg .hurt .f-hurt,#pg .low .f-low,#pg .dead .f-dead,#pg .sleep .f-sleep{display:inline}#pg .low:not(.hurt):not(.happy):not(.sleep) .f-calm{display:none}#pg .sleep .f-calm,#pg .sleep .f-low{display:none!important}#pg .sweat{opacity:0}#pg .hurt .sweat,#pg .low:not(.sleep) .sweat{opacity:1;animation:pg-drip 1s ease-in infinite}@keyframes pg-drip{0%{transform:translateY(0);opacity:1}100%{transform:translateY(14px);opacity:0}}#pg .hearts{position:absolute;left:50%;bottom:235px;z-index:3;pointer-events:none}#pg .hearts span{position:absolute;color:#E8798A;font-size:22px;animation:pg-float 1.1s ease-out forwards}@keyframes pg-float{0%{opacity:1;transform:translate(0,0) scale(.6)}100%{opacity:0;transform:translate(var(--x),-90px) scale(1.2)}}#pg .zzz{position:absolute;z-index:3;right:16%;top:44%;font:700 28px Fraunces,serif;color:#3E9A5B;opacity:0;pointer-events:none}#pg .dead .zzz,#pg .sleep .zzz{opacity:1;animation:pg-zz 2s ease-in-out infinite}@keyframes pg-zz{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}#pg .battery{position:relative;z-index:2;display:flex;align-items:center;gap:10px;width:min(260px,90%);margin-top:6px}#pg .cell{flex:1;height:22px;border:3px solid var(--deep);border-radius:9px;padding:2px;position:relative;background:var(--card)}#pg .cell:after{content:"";position:absolute;right:-8px;top:4px;width:5px;height:8px;border-radius:0 3px 3px 0;background:var(--deep)}#pg .fill{height:100%;border-radius:5px;background:#5FB37C;transition:width .5s cubic-bezier(.2,.8,.2,1),background .5s}#pg .pct{font-weight:800;font-size:14px;width:44px;text-align:right}#pg .tummy{position:relative;z-index:2;font-size:13px;color:var(--muted);margin-top:4px;font-weight:700}#pg .right{background:var(--card);padding:24px;display:flex;flex-direction:column;gap:12px;justify-content:center}#pg .screen{display:none;flex-direction:column;gap:12px}#pg .screen.on{display:flex;animation:pg-pop .35s ease-out}#pg .right h2{font-size:26px}#pg .lv{font-size:13px;font-weight:800;color:var(--green);background:var(--mint);border-radius:999px;padding:4px 12px;align-self:flex-start}#pg .timer{height:10px;border-radius:999px;background:var(--mint);overflow:hidden}#pg .timer i{display:block;height:100%;width:100%;background:#5FB37C;transition:width .25s linear,background .3s}#pg .row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}#pg .ans{width:100%;font:700 19px Mulish,sans-serif;padding:13px 16px;border-radius:16px;border:2px solid var(--line);background:var(--bg);color:var(--ink)}#pg .ans.ok{border-color:#3E8E5E;background:light-dark(#E3F5E8,#1E3A2A)}#pg .ans.bad{border-color:var(--bad);background:light-dark(#FDECE8,#3A2222);animation:pg-shake .35s}#pg .hint{color:var(--muted);font-size:15px;min-height:20px;letter-spacing:.05em}#pg .reveal{min-height:56px;border-radius:16px;padding:10px 14px;background:var(--mint);display:none}#pg .reveal.on{display:block;animation:pg-pop .3s ease-out}#pg .reveal b{display:block;color:var(--deep);font-size:17px}#pg .reveal .ipa{display:block;font-style:normal;color:#5560D6;font-size:15px}#pg .reveal span{display:block;color:var(--muted);font-style:italic}#pg .pets{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}@media(max-width:420px){#pg .pets{grid-template-columns:repeat(2,minmax(0,1fr))}}#pg .petbtn{background:var(--bg);border:2px solid var(--line);border-radius:18px;padding:6px 4px 8px;display:flex;flex-direction:column;align-items:center;font-size:13px;min-height:auto}#pg .petbtn svg{width:70px;height:72px}#pg .petbtn[aria-pressed=true]{border-color:var(--green);background:var(--mint)}#pg .namebox{font:700 17px Mulish,sans-serif;padding:11px 14px;border-radius:14px;border:2px solid var(--line);background:var(--bg);color:var(--ink);width:100%}#pg .levels{display:grid;gap:8px}#pg .lvbtn{display:flex;justify-content:space-between;align-items:center;text-align:left;background:var(--bg);border:2px solid var(--line);color:var(--ink);border-radius:18px;padding:12px 16px}#pg .lvbtn small{display:block;color:var(--muted);font-weight:700}#pg .stars{color:#E8B04B;letter-spacing:2px;font-size:18px}#pg .muted{color:var(--muted);margin:0}#pg .bagbtn{display:flex;justify-content:space-between;align-items:center;background:light-dark(#FFF3E2,#3A3020);border:2px dashed #E8B04B;color:var(--ink);border-radius:18px;padding:12px 16px;text-align:left}#pg .bagbtn small{display:block;color:var(--muted);font-weight:700}#pg .fromBag{font-size:13px;font-weight:800;color:#8A5A00;background:#FFF0BF;border-radius:999px;padding:4px 12px;align-self:flex-start}#pg .rush{position:absolute;top:14px;right:16px;z-index:4;background:#F7D774;color:#5A3E00;font-weight:800;border-radius:999px;padding:6px 14px;display:none;box-shadow:0 8px 20px -10px rgba(90,62,0,.6)}#pg .rushing .rush{display:block;animation:pg-pop .4s ease-out}#pg .rushing .pet{filter:drop-shadow(0 0 10px #F7D774) drop-shadow(0 0 22px #FFE9A8);animation:pg-glow 1s ease-in-out infinite alternate}@keyframes pg-glow{from{filter:drop-shadow(0 0 6px #F7D774)}to{filter:drop-shadow(0 0 22px #F7D774) drop-shadow(0 0 34px #FFE9A8)}}#pg .rushing{background:light-dark(#FFF4D6,#3A3420)!important}#pg .wardrobe{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}#pg .wbtn{min-height:auto;padding:6px 2px;border-radius:14px;background:var(--bg);border:2px solid var(--line);font-size:12px;display:flex;flex-direction:column;align-items:center;gap:2px;color:var(--ink)}#pg .wbtn svg{width:34px;height:34px}#pg .wbtn[aria-pressed=true]{border-color:var(--green);background:var(--mint)}#pg .wbtn:disabled{opacity:.5}#pg .starbank{font-weight:800;color:#B07A00}#pg .note{font-size:13px;color:var(--muted);margin:14px 4px 0}#pg .petbtn,#pg .lvbtn,#pg .bagbtn,#pg .wbtn{color:var(--ink)}#pg .reveal .key{display:inline;font-size:inherit;color:var(--deep);font-style:normal}#pg .rv{display:flex;flex-direction:column;gap:10px}#pg .rvmark{align-self:flex-start;font-weight:800;font-size:13px;border-radius:999px;padding:3px 12px}#pg .rvmark.ok{background:#E3F5E8;color:#256B40}#pg .rvmark.no{background:#FDECE8;color:#A33A28}#pg .rvsaid{font:700 22px Fraunces,Georgia,serif;color:var(--deep);margin:0;line-height:1.3}#pg .rvipa{color:#5560D6;margin:-6px 0 0}#pg .rvgot,#pg .rvwhy{margin:0;color:var(--ink)}#pg .rvwhy{background:var(--mint);border-radius:14px;padding:10px 14px}#pg .rvyou{font-weight:800;color:#A33A28;margin-left:6px}#pg .rv .choice{cursor:default}#pg .rv .sit{margin:0}#pg [hidden]{display:none!important}#pg .pink{background:#F7C6D6;color:#8C2550;border:2px solid #E98FAE!important}#pg .pink:hover:not(:disabled){background:#F3B0C6;box-shadow:0 10px 22px -12px rgba(217,86,127,.7)!important}#pg .left{align-self:start;position:sticky;top:0;min-height:440px}#pg .left .hills{-webkit-mask-image:linear-gradient(#000 45%,transparent);mask-image:linear-gradient(#000 45%,transparent)}@media(max-width:680px){#pg .left{position:relative;min-height:360px;padding-top:58px}}#pg .levels{gap:10px}#pg .lvbtn{--c-bg:#E3F1FC;--c-bd:#8EC3EA;--c-ink:#1F5F8B;--c-dot:#3C8DCB;display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:14px;align-items:center;background:light-dark(var(--c-bg),#1B2B36);border:2px solid var(--c-bd);border-radius:20px;padding:12px 14px;box-shadow:0 4px 0 var(--c-bd)}#pg .lvbtn:hover:not(:disabled){box-shadow:0 7px 0 var(--c-bd)}#pg .lvbtn:active:not(:disabled){box-shadow:0 1px 0 var(--c-bd)}#pg .lv2{--c-bg:#FFE9DC;--c-bd:#F2A97E;--c-ink:#8A3D14;--c-dot:#E9784A}#pg .lv3{--c-bg:#EEE8FB;--c-bd:#B4A2E6;--c-ink:#4B3591;--c-dot:#7E64CF}#pg .lv4{--c-bg:#FDE6EE;--c-bd:#EE9BB8;--c-ink:#8C2550;--c-dot:#D9567F}#pg .lv5{--c-bg:#E1F4E6;--c-bd:#7CC495;--c-ink:#1F6B3E;--c-dot:#3E9A5B}#pg .lv5 .lvnum{font-size:24px}#pg .lvnum.lvic{width:64px;height:64px;border-radius:20px;position:relative;transform:rotate(-4deg);display:grid;place-items:center;box-shadow:inset 0 -5px 0 rgba(0,0,0,.12),0 6px 14px -8px var(--c-dot)}#pg .lvic svg{width:52px;height:52px;overflow:visible}#pg .lv5 .lvnum.lvic{background:none;box-shadow:0 6px 14px -8px #3E9A5B}#pg .lv5 .lvic svg{width:64px;height:64px}#pg .lvno{position:absolute;right:-7px;bottom:-7px;width:24px;height:24px;border-radius:50%;background:#fff;color:var(--c-ink);font:800 13px Mulish,sans-serif;font-style:normal;display:grid;place-items:center;box-shadow:0 2px 6px rgba(0,0,0,.18)}#pg .lv5{background:linear-gradient(120deg,#E7F6EA,#EAF6FC 70%,#FFF1E4)}#pg .lv5 .lvtxt b{font-size:23px}#pg .ic-wave{animation:ic-wave 1.6s ease-in-out infinite}@keyframes ic-wave{0%,100%{opacity:.3}50%{opacity:1}}#pg .ic-hop{animation:ic-hop 2s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes ic-hop{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}#pg .ic-pop{animation:ic-pop 2.2s ease-in-out infinite;transform-box:fill-box;transform-origin:20% 100%}@keyframes ic-pop{0%,60%,100%{transform:scale(1)}70%{transform:scale(1.12)}}#pg .ic-fall1{animation:ic-fall 2.4s ease-in infinite}#pg .ic-fall2{animation:ic-fall 2.4s ease-in infinite 1.2s}@keyframes ic-fall{0%{transform:translateY(-6px);opacity:0}15%{opacity:1}80%{transform:translateY(16px);opacity:1}100%{transform:translateY(20px);opacity:0}}#pg .ic-chomp{animation:ic-chomp 1.2s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes ic-chomp{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.3)}}#pg .lvbtn:hover .lvic{animation:pg-wig .5s ease-in-out}@media(prefers-reduced-motion:reduce){#pg .ic-wave,#pg .ic-hop,#pg .ic-pop,#pg .ic-fall1,#pg .ic-fall2,#pg .ic-chomp{animation:none}}@media(max-width:420px){#pg .lvnum.lvic{width:52px;height:52px}#pg .lvic svg{width:42px;height:42px}#pg .lv5 .lvic svg{width:52px;height:52px}}#pg .lvnum{width:46px;height:46px;border-radius:50%;background:var(--c-dot);color:#fff;display:grid;place-items:center;font:800 22px Fraunces,Georgia,serif;transform:rotate(-6deg);box-shadow:inset 0 -4px 0 rgba(0,0,0,.15)}#pg .lvbtn:hover:not(:disabled) .lvnum{animation:pg-wig .5s ease-in-out}@keyframes pg-wig{0%,100%{transform:rotate(-6deg)}30%{transform:rotate(10deg) scale(1.1)}60%{transform:rotate(-12deg)}}#pg .lvtxt{display:flex;flex-direction:column;gap:1px}#pg .lvname{font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:light-dark(var(--c-ink),var(--c-bd))}#pg .lvtxt b{font:700 21px Fraunces,Georgia,serif;color:light-dark(var(--c-ink),#fff)}#pg .lvtxt small{color:var(--ink);font-weight:700;font-size:14px}#pg .lvtxt small.lvinfo{color:var(--muted);font-weight:600;font-size:12.5px}#pg .lvside{display:flex;flex-direction:column;align-items:center;gap:6px}#pg .lvbtn .stars{color:#E8A93B;font-size:17px}#pg .lvtag{font-style:normal;font-size:12px;font-weight:800;border-radius:999px;padding:3px 10px;background:var(--c-dot);color:#fff;white-space:nowrap}#pg .lvtag.new{animation:pg-nudge 1.6s ease-in-out infinite}@keyframes pg-nudge{0%,100%{transform:scale(1)}50%{transform:scale(1.1)}}#pg .lvtag.done{background:#2E5A44}@media(prefers-reduced-motion:reduce){#pg .lvtag.new,#pg .lvbtn:hover .lvnum{animation:none}}@media(max-width:420px){#pg .lvbtn{gap:10px;padding:10px 12px}#pg .lvnum{width:38px;height:38px;font-size:18px}#pg .lvtxt b{font-size:18px}}`;
const EXTRA_CSS = `#pg .choices{display:grid;gap:8px;margin:10px 0 6px}#pg .choices[hidden],#pg form[hidden]{display:none}#pg .choice{display:block;width:100%;text-align:left;padding:11px 14px;border-radius:14px;border:2px solid var(--line,#d9e6da);background:#fff;color:var(--ink);font:inherit;font-weight:700;line-height:1.45;cursor:pointer;transition:background .15s,border-color .15s}#pg .choice:hover:not(:disabled){border-color:#A9CDB9;background:#F3F8F2}#pg .choice.ok{background:#E3F3E4;border-color:#5FB37C}#pg .choice.bad{background:#FBE7E3;border-color:#D65C48}#pg .choice:disabled{cursor:default;opacity:1;color:#6b7a71}#pg .choice.ok:disabled{color:#1F3D2E}#pg .sit{margin:6px 0 0;font-size:15px;color:#5b6b62}#pg .sit b{color:var(--ink)}#pg .said{display:block;font-style:italic;margin-bottom:4px}`;
const SILENT = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
const CONTR = { "i'm": "i am", "you're": "you are", "we're": "we are", "they're": "they are", "he's": "he is", "she's": "she is", "it's": "it is", "that's": "that is", "there's": "there is", "here's": "here is", "what's": "what is", "where's": "where is", "who's": "who is", "how's": "how is", "let's": "let us", "don't": "do not", "doesn't": "does not", "didn't": "did not", "can't": "cannot", "won't": "will not", "isn't": "is not", "aren't": "are not", "wasn't": "was not", "weren't": "were not", "haven't": "have not", "hasn't": "has not", "hadn't": "had not", "couldn't": "could not", "shouldn't": "should not", "wouldn't": "would not", "mustn't": "must not", "i've": "i have", "we've": "we have", "you've": "you have", "they've": "they have", "i'll": "i will", "we'll": "we will", "you'll": "you will", "they'll": "they will", "he'll": "he will", "she'll": "she will", "it'll": "it will", "i'd": "i would", "you'd": "you would", "we'd": "we would", "they'd": "they would", "he'd": "he would", "she'd": "she would", "ok": "okay" };
const norm = (s) => String(s).toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z0-9' ]/g, " ").replace(/\s+/g, " ").trim()
  .split(" ").map((w) => CONTR[w] || w).join(" ").replace(/\bcan not\b/g, "cannot").replace(/'/g, "");
const dist = (a, b) => { const m = a.length, n = b.length; if (Math.abs(m - n) > 3) return 9; let p = Array.from({ length: n + 1 }, (_, j) => j); for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; };
const plain = (s) => String(s || "").replace(/\*/g, "").replace(/\s+/g, " ").trim();
const nWords = (s) => plain(s).split(" ").filter(Boolean).length;
const typeable = (s) => /^[a-z0-9 ,.'’?!-]+$/i.test(s) && !/\b(sth|sb|sb's|somebody|something|n|v)\b/i.test(s) && s.length <= 40;

/** Turns lesson words into the three levels. Items: [text, vi, level, ipa, audio, key]. */
function buildData(words) {
  // Level 1: single words or 2-word phrases · Level 2: longer phrases (3+ words) · Level 3: example sentences
  const L1 = [], L2 = [], L3 = [], seen = new Set();
  for (const w of words) {
    const t = plain(w.show).replace(/\s*\.\.\.$|…$/, "");
    if (w.audio && w.vi && typeable(t) && !seen.has(t.toLowerCase())) {
      seen.add(t.toLowerCase());
      (nWords(t) <= 2 ? L1 : L2).push([t, w.vi, nWords(t) <= 2 ? 1 : 2, w.ipa || "", w.audio, ""]);
    }
    const ex = plain(w.example);
    if (!w.exAudio || !ex || seen.has(ex.toLowerCase()) || /[^\x20-\x7E’‘“”…]/.test(ex)) continue;
    const n = nWords(ex);
    if (n < 4 || n > 18) continue;
    seen.add(ex.toLowerCase());
    L3.push([ex, w.vi, 3, "", w.exAudio, plain(w.show)]);
  }
  return {
    1: { name: "Words", secs: 15, items: L1 },
    2: { name: "Phrases", secs: 20, items: L2 },
    3: { name: "Sentences", secs: 40, items: L3 },
  };
}
// seconds to answer: words 15 · phrases by length · sentences by length
const secsFor = (lv, text) => (lv === 4 ? 30 : lv === 1 ? 15 : lv === 2 ? Math.max(18, Math.round(nWords(text) * 4)) : Math.max(25, Math.round(nWords(text) * 3.2)));

// every level: 15 to fill the tummy, happy at 10
const PER_LEVEL = 15, HAPPY_AT = 10;
const perOf = () => PER_LEVEL, happyOf = () => HAPPY_AT;
const INK = "#3E9A5B";
// little head decorations
const flower = (x, y, r, col, mid = "#F7D774") => `<g>${[0, 72, 144, 216, 288].map((a) => `<circle cx="${(x + Math.cos((a - 90) * Math.PI / 180) * r * .95).toFixed(1)}" cy="${(y + Math.sin((a - 90) * Math.PI / 180) * r * .95).toFixed(1)}" r="${(r * .72).toFixed(1)}" fill="${col}"/>`).join("")}<circle cx="${x}" cy="${y}" r="${(r * .62).toFixed(1)}" fill="${mid}"/></g>`;
const star = (x, y, R, col) => `<path fill="${col}" d="M${Array.from({ length: 10 }, (_, i) => { const a = (i * 36 - 90) * Math.PI / 180, rr = i % 2 ? R * .45 : R; return (x + Math.cos(a) * rr).toFixed(1) + " " + (y + Math.sin(a) * rr).toFixed(1); }).join("L")}Z"/>`;
const heart = (x, y, s, col) => `<path fill="${col}" d="M${x} ${y + s * .9}C${x - s * 1.4} ${y} ${x - s} ${y - s * .9} ${x} ${y - s * .3}C${x + s} ${y - s * .9} ${x + s * 1.4} ${y} ${x} ${y + s * .9}Z"/>`;
const leaf = (x, y, dir, col = "#9ED89A") => `<path fill="${col}" d="M${x} ${y}q${dir * 8} -14 ${dir * 20} -10q${dir * -4} 12 ${dir * -20} 10z"/>`;
const stem = (d) => `<path d="${d}" fill="none"/>`;
const PETS = [
  { id: "bud", label: "Bud", top: stem("M105 26q-3-12 0-24") + leaf(104, 18, -1) + flower(105, -10, 16, "#F6A5BE") },
  { id: "puff", label: "Puff", top: stem("M105 26q3-8 0-14") + heart(105, -6, 24, "#B79CF2") },
  { id: "star", label: "Twinkle", top: stem("M105 26q4-10 0-20") + star(105, -10, 22, "#F7D774") },
  { id: "cap", label: "Cappy", top: stem("M105 26q-2-6-2-12M103 14q-12-6-14-20M103 14q12-6 14-20") + leaf(104, -8, 1) + `<g fill="#EF6F7A"><circle cx="88" cy="2" r="11"/><circle cx="118" cy="2" r="11"/></g><g fill="#fff" stroke="none"><circle cx="84" cy="-2" r="3"/><circle cx="114" cy="-2" r="3"/></g>` }
];
const OUTFITS = [
  { id: "none", label: "None", need: 0, svg: "" },
  { id: "bow", box: "126 28 52 36", label: "Bow", need: 1, svg: `<g stroke="${INK}" stroke-width="4" stroke-linejoin="round"><path d="M152 46l-18-12v24zM152 46l18-12v24z" fill="#F48FA6"/><circle cx="152" cy="46" r="6" fill="#F48FA6"/></g>` },
  { id: "scarf", box: "60 108 90 50", label: "Scarf", need: 3, svg: `<g stroke="${INK}" stroke-width="4" stroke-linejoin="round"><path d="M68 116q37 14 74 0l3 14q-40 16-80 0z" fill="#E86A6A"/><path d="M118 126l6 28h16l-5-31z" fill="#E86A6A"/><path d="M82 122v10M98 125v10M114 125v10" stroke="#fff" stroke-width="3" fill="none"/></g>` },
  { id: "glasses", box: "42 54 126 44", label: "Glasses", need: 5, svg: `<g stroke="${INK}" stroke-width="4.5" fill="rgba(255,255,255,.25)"><circle cx="82" cy="76" r="16"/><circle cx="128" cy="76" r="16"/><path d="M98 74q7-6 14 0M66 72l-20-6M144 72l20-6" fill="none"/></g>` },
  { id: "santa", box: "42 -8 150 72", label: "Santa hat", need: 7, hideTop: true, svg: `<g stroke="${INK}" stroke-width="4" stroke-linejoin="round"><path d="M56 38q30-62 94-26q16 10 22 34q-58-18-116-8z" fill="#E5484D"/><path d="M50 44q58-16 122-2l-2 16q-60-14-118 2z" fill="#fff"/><circle cx="176" cy="52" r="10" fill="#fff"/></g>` },
  { id: "crown", box: "62 -14 86 48", label: "Crown", need: 9, hideTop: true, svg: `<g stroke="${INK}" stroke-width="4" stroke-linejoin="round"><path d="M68 28l10-32 19 20 8-26 8 26 19-20 10 32z" fill="#F7D774"/><circle cx="105" cy="10" r="4" fill="#F48FA6"/><circle cx="84" cy="20" r="3" fill="#8EC5FF"/><circle cx="126" cy="20" r="3" fill="#9ED89A"/></g>` }
];
const HEAD = "M105 24C152 22 168 50 166 78C164 108 142 126 105 126C68 126 46 108 44 78C42 50 58 26 105 24Z";
const TRUNK = "M76 112C72 136 66 160 70 176C82 188 128 188 140 176C144 160 138 136 134 112Z";
// arm from shoulder with a round hand at the end
const arm = (d, hx, hy) => `<path d="${d}" stroke-width="7"/><circle cx="${hx}" cy="${hy}" r="8.5" fill="#fff" stroke-width="5.5"/>`;
const ARMS = {
  calm: arm("M74 130q-14 12-14 30", 60, 162) + arm("M136 130q14 12 14 30", 150, 162),
  happy: arm("M74 128q-18-6-24-30", 50, 96) + arm("M136 128q18-6 24-30", 160, 96),
  hurt: arm("M76 132q4 20 20 24", 98, 157) + arm("M134 132q-4 20-20 24", 112, 157),
  low: arm("M74 134q-6 18-2 34", 72, 170) + arm("M136 134q6 18 2 34", 138, 170),
  sleep: arm("M76 136q10 18 22 20", 100, 157) + arm("M134 136q-10 18-22 20", 110, 157),
  dead: arm("M74 134q-6 18-2 34", 72, 170) + arm("M136 134q6 18 2 34", 138, 170)
};
// faces + arms change with mood (calm, happy, hurt, low, sleep, dead)
const FACES = `<g stroke="${INK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none">
  <g class="face f-calm"><circle cx="82" cy="76" r="7" fill="${INK}" stroke="none"/><circle cx="128" cy="76" r="7" fill="${INK}" stroke="none"/><path d="M98 96q7 7 14 0"/>${ARMS.calm}</g>
  <g class="face f-happy"><path d="M72 78q10-12 20 0M118 78q10-12 20 0"/><path d="M92 92q13 20 26 0z" fill="#E36F7E"/>${ARMS.happy}</g>
  <g class="face f-hurt"><path d="M72 68l16 9-16 9M138 68l-16 9 16 9"/><path d="M92 102q6-8 13 0t13 0"/>${ARMS.hurt}</g>
  <g class="face f-low"><path d="M72 78h18M120 78h18"/><path d="M96 100q9-6 18 0"/>${ARMS.low}</g>
  <g class="face f-sleep"><path d="M72 76q10 10 20 0M118 76q10 10 20 0"/><ellipse cx="105" cy="98" rx="5" ry="4" stroke-width="4"/>${ARMS.sleep}</g>
  <g class="face f-dead"><path d="M76 68l13 13M89 68l-13 13M121 68l13 13M134 68l-13 13"/><path d="M96 100h18"/>${ARMS.dead}</g></g>`;
const SMALLFACE = `<g stroke="${INK}" stroke-width="6" stroke-linecap="round" fill="none"><circle cx="82" cy="76" r="7" fill="${INK}" stroke="none"/><circle cx="128" cy="76" r="7" fill="${INK}" stroke="none"/><path d="M98 96q7 7 14 0"/>${ARMS.calm}</g>`;
const petSVG = (p, big, outfit = "none") => { const o = OUTFITS.find((x) => x.id === outfit) || OUTFITS[0]; return `<svg class="${big ? "pet" : ""}" viewBox="0 -24 210 224" ${big ? `role="img" aria-label="${p.label}"` : 'aria-hidden="true"'}><g class="body">
  <ellipse cx="105" cy="192" rx="52" ry="6" fill="rgba(62,154,91,.15)"/>
  <g filter="url(#wob)">
  ${o.hideTop ? "" : `<g transform="translate(105 26) scale(.7) translate(-105 -26)" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${p.top}</g>`}
  <g stroke="${INK}" stroke-width="6"><ellipse cx="88" cy="184" rx="14" ry="7" fill="#fff"/><ellipse cx="122" cy="184" rx="14" ry="7" fill="#fff"/></g>
  <path d="${TRUNK}" fill="#FFFFFF" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
  <ellipse cx="105" cy="156" rx="19" ry="15" fill="#E3F3E4"/>
  <path class="skin" d="${HEAD}" fill="#FFFFFF" stroke="${INK}" stroke-width="7"/>
  <ellipse cx="62" cy="92" rx="13" ry="8" fill="#F4B4BC"/><ellipse cx="148" cy="92" rx="13" ry="8" fill="#F4B4BC"/>
  ${big ? FACES : SMALLFACE}
  ${o.svg}
  ${big ? `<path class="sweat" d="M162 44q7 11 0 16q-7-5 0-16z" fill="#BFD4FF" stroke="${INK}" stroke-width="3"/>` : ""}</g></g></svg>`; };
const CATCH_FULL = 15, WALK_GOAL = 20, DOORS_GOAL = 10, CATCH_ON = false; // Catch the food switched off (teacher: too like the typing levels)
// lively icons for the level cards (drawn here, no image files)
const LV_ICON = {
  1: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 36v-6a18 18 0 0 1 36 0v6" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><rect x="9" y="34" width="11" height="17" rx="5" fill="#fff"/><rect x="44" y="34" width="11" height="17" rx="5" fill="#fff"/><g class="ic-wave" stroke="#FFE07A" stroke-width="3.5" stroke-linecap="round" fill="none"><path d="M27 38q5 4 0 8"/><path d="M33 34q8 8 0 16"/></g></svg>`,
  2: `<svg viewBox="0 0 64 64" aria-hidden="true"><g class="ic-hop"><rect x="6" y="24" width="20" height="16" rx="5" fill="#fff"/><rect x="22" y="24" width="20" height="16" rx="5" fill="#FFD9C2" stroke="#fff" stroke-width="3"/><rect x="38" y="24" width="20" height="16" rx="5" fill="#fff"/></g><path d="M12 32h8M44 32h8M28 32h8" stroke="#E9784A" stroke-width="3" stroke-linecap="round"/><path d="M18 48q14 8 28 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="2 5"/></svg>`,
  4: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 14h30a5 5 0 0 1 5 5v13a5 5 0 0 1-5 5H20l-8 7v-7H8a5 5 0 0 1-5-5V19a5 5 0 0 1 5-5z" fill="#fff"/><g class="ic-pop"><path d="M56 30H32a5 5 0 0 0-5 5v11a5 5 0 0 0 5 5h14l7 6v-6h3a5 5 0 0 0 5-5V35a5 5 0 0 0-5-5z" fill="#FFE07A"/><circle cx="37" cy="41" r="2.4" fill="#8C2550"/><circle cx="44" cy="41" r="2.4" fill="#8C2550"/><circle cx="51" cy="41" r="2.4" fill="#8C2550"/></g><path d="M12 23h20M12 29h13" stroke="#D9567F" stroke-width="3" stroke-linecap="round"/></svg>`,
  5: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="2" y="2" width="60" height="60" rx="18" fill="url(#icSky)"/><defs><linearGradient id="icSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9FD3F2"/><stop offset="1" stop-color="#FFE9D9"/></linearGradient></defs><path d="M2 50q15-6 30-2t30-2v8a8 8 0 0 1-8 8H10a8 8 0 0 1-8-8z" fill="#7CBF6C"/>
    <g class="ic-fall1"><path d="M14 10h20q-1 12-10 12T14 10z" fill="#F06A6A" stroke="#4E9E5E" stroke-width="3"/><circle cx="20" cy="14" r="1.2" fill="#222"/><circle cx="27" cy="15" r="1.2" fill="#222"/></g>
    <g class="ic-fall2"><ellipse cx="46" cy="18" rx="8" ry="6" fill="#F7C74A" stroke="#D99A1E" stroke-width="2.5"/><path d="M46 12q2-4 6-3" stroke="#5FB37C" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>
    <path d="M24 28v6M44 30v5" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".9"/>
    <g transform="translate(32 47)"><ellipse rx="11" ry="9" cy="0" fill="#fff" stroke="#3E9A5B" stroke-width="3"/><circle cx="-4" cy="-2" r="1.6" fill="#3E9A5B"/><circle cx="4" cy="-2" r="1.6" fill="#3E9A5B"/><ellipse class="ic-chomp" cx="0" cy="3.5" rx="3.5" ry="2.6" fill="#E36F7E"/></g></svg>`,
};

const YUM = ["Yum! Thanks!", "You fed me!", "Delicious word!", "More please!", "I feel amazing!", "Best snack ever!", "You're my hero!", "Mmm, crunchy!"];
const OUCH = ["Ouch!", "That hurts!", "Nooo, my battery!", "Owww, my tummy!", "That's not food!", "I'm fading…", "Help! Wrong snack!", "I'm dying here!"];
const SLOW = ["Too slow! I'm starving!", "Hurry, I'm so hungry!", "Time's up… my tummy…"];
const WEAK = ["Please… the right word…", "So… hungry…", "Battery… almost… empty…"];
const STREAK = ["Streak! You're on fire!", "Unstoppable!", "I'm so full of energy!"];


export async function playPet(root, ctx) {
  const { c, user } = ctx;
  if (!document.getElementById("pg-css")) { const st = document.createElement("style"); st.id = "pg-css"; st.textContent = CSS + EXTRA_CSS; document.head.appendChild(st); }
  root.innerHTML = `<div style="padding-top:18px"><a href="#/" class="back-btn"><span aria-hidden="true">←</span> All homework</a></div><p class="muted" style="padding:20px 0">Loading your pet…</p>`;
  const [allWords, saved] = await Promise.all([ctx.words(), c.from("pet_state").select("data").eq("student_id", user.id).maybeSingle().then((r) => r.data?.data || null, () => null)]);
  const cacheKey = "pet." + user.id;
  let S = saved; if (!S) { try { S = JSON.parse(localStorage.getItem(cacheKey) || "null"); } catch (e) {} }
  S = Object.assign({ id: "bud", name: "", stars: {}, best: 0, bag: {}, bank: 0, outfit: "none" }, S || {});
  let saveT;
  const store = {
    get: (k, d) => S[k] ?? d,
    set(k, v) {
      S[k] = v; try { localStorage.setItem(cacheKey, JSON.stringify(S)); } catch (e) {}
      clearTimeout(saveT);
      saveT = setTimeout(async () => { const { error } = await c.from("pet_state").upsert({ student_id: user.id, data: S, updated_at: new Date().toISOString() }, { onConflict: "student_id" }); if (error) console.warn("pet save", error.message); }, 1200);
    },
  };
  const lessons = [...new Map(allWords.map((w) => [w.topic, w.lesson])).entries()];
  let lessonSel = sessionStorage.getItem("hh.pet.lesson") || "";
  let DATA = buildData(allWords);
  // Level 4 · Reactions: hear what someone says, pick the best reply (A2 classes get the A2 set, others B1)
  const rLevel = /^A/i.test(ctx.level || "") ? "A2" : "B1";
  const rRows = await c.from("pet_reactions").select("*").eq("level", rLevel).then((r) => r.data || [], () => []);
  const R4 = { name: "Reactions", secs: 30, items: rRows.map((r) => [r.said, r.why, 4, "", r.audio, "", { cat: r.category, sit: r.situation, opts: r.options, ans: r.answer }]) };
  const rByText = new Map(R4.items.map((x) => [x[0], x]));
  DATA[4] = R4;
  const useLesson = (id) => {
    lessonSel = id; sessionStorage.setItem("hh.pet.lesson", id);
    const one = id ? buildData(allWords.filter((w) => w.topic === id)) : null;
    const all = buildData(allWords);
    DATA = one ? { 1: one[1].items.length >= 6 ? one[1] : all[1], 2: one[2].items.length >= 4 ? one[2] : all[2], 3: one[3].items.length >= 4 ? one[3] : all[3] } : all;
    if (typeof R4 !== "undefined") DATA[4] = R4;
  };
  useLesson(lessonSel && lessons.some(([id]) => id === lessonSel) ? lessonSel : "");
  if (!DATA[1].items.length && !DATA[2].items.length) { root.innerHTML = `<div style="padding-top:18px"><a href="#/" class="back-btn"><span aria-hidden="true">←</span> All homework</a></div><div class="card"><h2>🐣 Feed your pet</h2><p>No words yet. Your teacher will open lessons for your class soon!</p></div>`; return; }

  root.innerHTML = `<div style="padding-top:18px"><a href="#/" class="back-btn"><span aria-hidden="true">←</span> All homework</a></div><div id="pg"><div class="top"> <div><h1>Feed <i id="titleName">your pet</i></h1><p>Listen, type what you hear, and keep your pet happy.</p></div> <div class="stats"><span class="stat">Score <b id="score">0</b></span><span class="stat">Streak <b id="streak">0</b></span><span class="stat">Best <b id="best">0</b></span></div> </div> <svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="wob"><feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="3.5"/></filter></svg> <div id="catchHost" hidden></div> <div class="stage calm" id="stage"> <div class="left"> <svg class="hills" viewBox="0 0 400 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 50q100-40 200-10t200-14V90H0z" fill="#DCEBDD"/><path d="M0 70q120-26 240-4t160-6V90H0z" fill="#C3DEC8"/></svg> <div class="petname" id="petname" hidden></div> <div class="rush" id="rush">⚡ Sugar rush ×2 · <span id="rushT">30</span>s</div> <div class="bubble" id="bubble" aria-live="polite">Hi! Pick me, or one of my friends!</div> <div class="hearts" id="hearts" aria-hidden="true"></div> <div id="petBox"></div> <div class="zzz" aria-hidden="true">z z z</div> <div class="battery"><div class="cell" aria-hidden="true"><div class="fill" id="fill" style="width:100%"></div></div><span class="pct" id="pct">100%</span></div> <div class="tummy" id="tummy">Tummy: 0 / 20</div> </div> <div class="right"> <div class="screen on" id="sPick"> <h2>Choose your pet</h2> <div class="pets" id="pets" role="group" aria-label="Pets"></div> <label for="petName" class="muted">Give it a name</label> <input class="namebox" id="petName" maxlength="14" placeholder="e.g. Bơ, Mochi, Tí…"> <div class="row" style="justify-content:space-between"><span class="muted">Outfits</span><span class="starbank" id="bank">★ 0</span></div> <div class="wardrobe" id="wardrobe" role="group" aria-label="Outfits"></div> <button class="primary" id="toLevels" type="button">Let's go</button> </div> <div class="screen" id="sLevels"> <h2>Pick a level</h2> <label class="muted" for="lessonSel">Words from</label><select class="namebox" id="lessonSel"></select> <div class="levels" id="levels"></div> <button type="button" class="bagbtn" id="bagBtn"></button> <button class="ghost" id="changePet" type="button">Change pet</button> </div> <div class="screen" id="sPlay"> <span class="fromBag" id="fromBag" hidden>🎒 From your mistake bag</span> <div class="row" style="justify-content:space-between"><span class="lv" id="lvTag">Level 1 · Words</span><b id="count" style="color:var(--muted);font-size:14px">1 / 20</b></div> <div class="timer" aria-hidden="true"><i id="time"></i></div> <div class="row"><button class="soft" id="say" type="button">🔊 Listen</button><button class="ghost" id="slow" type="button">🐢 Slowly</button><button class="ghost" id="hintBtn" type="button">Hint</button><b id="secs" style="margin-left:auto;color:var(--muted)">15s</b></div> <form id="form" autocomplete="off"><label for="ans" style="position:absolute;left:-9999px">Type what you hear</label><input class="ans" id="ans" placeholder="Type what you hear…" spellcheck="false" autocapitalize="off"></form> <p class="sit" id="sit" hidden></p><div class="choices" id="choices" hidden></div><div class="hint" id="hint"></div> <div class="reveal" id="reveal"></div> <div class="row"><button class="primary" id="check" type="button">Feed it</button><button class="primary" id="nextQ" type="button" hidden>Next ▶</button><button class="ghost" id="skip" type="button">Skip</button><button class="pink" id="revBtn" type="button" hidden>↩ Review</button><button class="ghost" id="quit" type="button" style="margin-left:auto">Levels</button></div> </div> <div class="screen" id="sRev"> <div class="row" style="justify-content:space-between"><span class="lv">↩ Look back</span><b id="revN" style="color:var(--muted);font-size:14px"></b></div> <div id="revBody"></div> <div class="row"><button class="ghost" id="revPrev" type="button">◀ Earlier</button><button class="ghost" id="revNext" type="button">Later ▶</button><button class="primary" id="revClose" type="button" style="margin-left:auto">Back to game</button></div> </div> <div class="screen" id="sDone"> <h2 id="doneTitle">Full tummy!</h2> <p class="muted" id="doneText"></p> <div class="stars" id="doneStars"></div> <div class="row"><button class="pink" id="doneRev" type="button">↩ Review this round</button><button class="primary" id="nextLv" type="button">Wake up · next level</button><button class="ghost" id="backLv" type="button">Levels</button></div> </div> </div> </div></div>`;
  const player = new Audio();
  const play = async (it, rate = 1) => {
    if (!it) return;
    if (it[4]) {
      try { const url = (await mediaUrls([it[4]]))[it[4]]; player.src = url; player.playbackRate = rate; player.preservesPitch = true; await player.play(); return; } catch (e) {}
    }
    try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(it[0]); u.lang = "en-GB"; u.rate = rate * .95; speechSynthesis.speak(u); } catch (e) {}
  };
  const bye = () => { if (!location.hash.startsWith("#/pet")) { clearInterval(tick); clearInterval(rushTick); clearTimeout(mood); playing = false; try { player.pause(); } catch (e) {} window.removeEventListener("hashchange", bye); } };
  window.addEventListener("hashchange", bye);

  const $ = (id) => root.querySelector("#" + id);
  const st = $("stage"), bub = $("bubble"), ans = $("ans");
  let pet = PETS.find((p) => p.id === store.get("id", "bud")) || PETS[0], name = store.get("name", ""), stars = store.get("stars", {}), best = store.get("best", 0);
  let bag = store.get("bag", {}), starBank = store.get("bank", 0), outfit = store.get("outfit", "none"), bagMode = false, rushUntil = 0, rushTick;
  let full = 15, miss = [], lvPts = 0, level = 1, queue = [], cur = null, idx = 0, eaten = 0, energy = 100, score = 0, streak = 0, tries = 0, hintN = 0, playing = false, left = 0, tick, mood;
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  let actx; const tone = (f1, f2, d, type = "sine", v = .16) => { try { actx = actx || new AudioContext(); const o = actx.createOscillator(), g = actx.createGain(); o.type = type; o.frequency.setValueAtTime(f1, actx.currentTime); o.frequency.exponentialRampToValueAtTime(f2, actx.currentTime + d); g.gain.setValueAtTime(v, actx.currentTime); g.gain.exponentialRampToValueAtTime(.001, actx.currentTime + d); o.connect(g).connect(actx.destination); o.start(); o.stop(actx.currentTime + d); } catch (e) {} };
  const yumSound = () => { tone(520, 880, .12); setTimeout(() => tone(700, 1200, .16), 110); };
  const ouchSound = () => tone(300, 90, .35, "sawtooth", .1);
  const snoreSound = () => { tone(180, 120, .6, "triangle", .08); setTimeout(() => tone(140, 200, .7, "triangle", .06), 800); };
  const speakUnused = (t, rate = .95) => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = "en-GB"; u.rate = rate; const v = speechSynthesis.getVoices().find((x) => /en-GB/i.test(x.lang)); if (v) u.voice = v; speechSynthesis.speak(u); } catch (e) {} };
  const say = (t) => { bub.textContent = t; bub.classList.remove("pop"); void bub.offsetWidth; bub.classList.add("pop"); };
  const setMood = (m, ms) => { clearTimeout(mood); st.classList.remove("happy", "hurt", "calm", "sleep", "dead"); st.classList.add(m); if (ms) mood = setTimeout(() => { st.classList.remove(m); st.classList.add("calm"); }, ms); };
  const show = (id) => root.querySelectorAll(".screen").forEach((s) => s.classList.toggle("on", s.id === id));
  const drawPet = () => { $("petBox").innerHTML = petSVG(pet, true, outfit); $("petname").hidden = !name; $("petname").textContent = name; $("titleName").textContent = name || "your pet"; };
  const draw = () => {
    $("fill").style.width = energy + "%"; $("pct").textContent = energy + "%";
    $("fill").style.background = energy > 60 ? "#5FB37C" : energy > 30 ? "#E8B04B" : "#D65C48";
    const sk = root.querySelector(".pet .skin"); if (sk) sk.setAttribute("fill", energy > 60 ? "#FFFFFF" : energy > 30 ? "#F1F1F8" : "#E3E4F0");
    st.classList.toggle("low", energy <= 30 && energy > 0);
    $("score").textContent = score; $("streak").textContent = streak; $("best").textContent = best;
    $("tummy").textContent = `Tummy: ${eaten} / ${bagMode ? queueGoal : perOf(level)}${!bagMode && eaten >= happyOf(level) ? " · so happy!" : ""}`;
  };
  const hearts = () => { for (let i = 0; i < 5; i++) { const s = document.createElement("span"); s.textContent = "♥"; s.style.setProperty("--x", (Math.random() * 120 - 60) + "px"); s.style.left = (Math.random() * 40 - 20) + "px"; s.style.animationDelay = i * .08 + "s"; $("hearts").appendChild(s); setTimeout(() => s.remove(), 1400); } };

  // pick pet
  $("pets").innerHTML = PETS.map((p) => `<button type="button" class="petbtn" data-id="${p.id}" aria-pressed="${p.id === pet.id}">${petSVG(p)}<span>${p.label}</span></button>`).join("");
  $("petName").value = name;
  const drawWardrobe = () => {
    $("bank").textContent = `★ ${starBank}`;
    $("wardrobe").innerHTML = OUTFITS.map((o) => { const ok = starBank >= o.need; return `<button type="button" class="wbtn" data-o="${o.id}" aria-pressed="${o.id === outfit}" ${ok ? "" : "disabled"} title="${o.label}${ok ? "" : ` · unlock with ${o.need}★`}">${o.id === "none" ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="#9AA" stroke-width="2"/></svg>' : `<svg viewBox="${o.box || "0 0 210 200"}" aria-hidden="true">${o.svg}</svg>`}<span>${ok ? o.label : "🔒 " + o.need + "★"}</span></button>`; }).join("");
  };
  drawWardrobe();
  $("wardrobe").onclick = (e) => { const b = e.target.closest(".wbtn"); if (!b || b.disabled) return; outfit = b.dataset.o; store.set("outfit", outfit); drawWardrobe(); drawPet(); setMood("happy", 900); say(outfit === "none" ? "Back to basics!" : "Do I look good?"); };
  $("pets").onclick = (e) => { const b = e.target.closest(".petbtn"); if (!b) return; pet = PETS.find((p) => p.id === b.dataset.id); root.querySelectorAll(".petbtn").forEach((x) => x.setAttribute("aria-pressed", x === b)); drawPet(); setMood("happy", 900); say(`Hi! I'm ${name || pet.label}!`); };
  $("petName").oninput = () => { name = $("petName").value.trim(); drawPet(); };
  const levelsScreen = () => {
    $("lessonSel").innerHTML = `<option value="">All my lessons</option>${lessons.map(([id, t]) => `<option value="${esc(id)}"${id === lessonSel ? " selected" : ""}>${esc(t)}</option>`).join("")}`;
    const LV = ["", ["Check your vocab!", "Quick ears! Catch every word."], ["Phrase power!", "Catch the whole phrase."], ["Sentence star!", "Type full sentences, short to long."], ["Smooth talker!", "Hear it, then pick the best reply."]];
    const INFO = ["", "1–2 words · type in the boxes · walk home", "longer phrases · more time · walk home", "more time for longer ones", "listen · pick a door · no typing"];
    $("levels").innerHTML = [1, 2, 4].filter((n) => DATA[n]) /* sentences (3) hidden: typing whole sentences was too hard */.map((n) => { const st = stars[n] || 0; const tag = st === 3 ? `<em class="lvtag done">Mastered</em>` : st ? `<em class="lvtag">Get 3★!</em>` : `<em class="lvtag new">Try me!</em>`; return `<button type="button" class="lvbtn lv${n}" data-lv="${n}" ${DATA[n].items.length ? "" : "disabled"}><span class="lvnum lvic" aria-hidden="true">${LV_ICON[n] || n}<em class="lvno">${n}</em></span><span class="lvtxt"><span class="lvname">Level ${n} · ${DATA[n].name}</span><b>${LV[n][0]}</b><small>${LV[n][1]}</small><small class="lvinfo">${INFO[n]} · ${n <= 2 ? WALK_GOAL : n === 4 ? DOORS_GOAL : perOf(n)} to fill the tummy</small></span><span class="lvside"><span class="stars">${"★".repeat(st)}${"☆".repeat(3 - st)}</span>${tag}</span></button>`; }).join("");
    if (CATCH_ON) { const cs = stars[5] || 0; $("levels").insertAdjacentHTML("afterbegin", `<button type="button" class="lvbtn lv5" data-catch><span class="lvnum lvic" aria-hidden="true">${LV_ICON[5]}</span><span class="lvtxt"><span class="lvname">New game · Catch the food</span><b>Type before it drops!</b><small>Food falls with its meaning. Type the English to feed ${esc(name || pet.label)}.</small><small class="lvinfo">90 seconds · slow, normal or fast · ${CATCH_FULL} to fill the tummy</small></span><span class="lvside"><span class="stars">${"★".repeat(cs)}${"☆".repeat(3 - cs)}</span>${cs === 3 ? `<em class="lvtag done">Mastered</em>` : `<em class="lvtag new">Play!</em>`}</span></button>`); }
    const n = Object.keys(bag).length;
    $("bagBtn").innerHTML = `<span><b>🎒 Mistake bag · ${n} item${n === 1 ? "" : "s"}</b><small>${n ? "Feed me the ones you missed. Each comes back until you get it right twice." : "Empty! Words you miss will wait here."}</small></span><span>›</span>`;
    $("bagBtn").disabled = !n;
    show("sLevels"); setMood("calm"); say(`${name || pet.label} is hungry! Pick a level.`);
  };
  $("toLevels").onclick = () => { name = $("petName").value.trim() || pet.label; $("petName").value = name; store.set("id", pet.id); store.set("name", name); drawPet(); levelsScreen(); };
  $("changePet").onclick = () => show("sPick");
  let queueGoal = PER_LEVEL;
  $("bagBtn").onclick = () => { const n = Object.keys(bag).length; if (!n) return; queueGoal = Math.min(PER_LEVEL, n * 2); startLevel(1, true); say("My bag of leftovers! Let's try again!"); };
  $("levels").onclick = (e) => { if (e.target.closest("[data-catch]")) return openCatch(); const b = e.target.closest("[data-lv]"); if (!b) return; const n = +b.dataset.lv; if (n === 1 || n === 2) openWalk(n); else if (n === 4) openDoors(); else startLevel(n); };
  // Levels 1–2 in the winter-walk look: letter boxes, the pet jumps obstacles, ${WALK_GOAL} right answers = home and bed
  const openWalk = async (n) => {
    const host = $("catchHost"), top = root.querySelector("#pg .top");
    const { playWalk } = await import("./walk.js?v=202612251151");
    bagMode = false; level = n; const q = buildQueue(); const right = new Set(), missedHere = [];
    st.hidden = true; top.hidden = true; host.hidden = false; window.scrollTo({ top: 0, behavior: "smooth" });
    const fin = (r) => {
      const total = r.right + r.missed.length;
      if (r.done) { stars[n] = Math.max(stars[n] || 0, r.stars); store.set("stars", stars); starBank += r.stars; store.set("bank", starBank); drawWardrobe(); }
      if (r.right > best) { best = r.right; store.set("best", best); }
      if (total) c.from("game_scores").insert({ student_id: user.id, game: "pet", correct: r.right, total, points: Math.min(r.right * 10, total * 15), missed: r.missed.map((m) => m[0]).slice(0, 50), complete: !!r.done }).then(({ error }) => { if (error) console.warn("walk score", error.message); else if (r.done) checkKeys(c); });
    };
    playWalk(host, {
      items: q, goal: WALK_GOAL, onShow: (it) => markSeen(it[0]), secs: n === 1 ? 20 : 30, title: n === 1 ? "Level 1 · Words" : "Level 2 · Phrases",
      petSvg: (o) => petSVG(pet, true, o), outfit, petName: name || pet.label, play,
      theme: store.get("theme", ""), onTheme: (t) => store.set("theme", t),
      isBag: (t) => !!bag[t],
      onRight: (it) => { const b = bag[it[0]]; if (b) { b.need--; if (b.need <= 0) delete bag[it[0]]; store.set("bag", bag); } },
      onMiss: (it) => { bag[it[0]] = { vi: it[1], lv: it[2] || n, ipa: it[3] || "", audio: it[4] || "", key: it[5] || "", need: 2 }; const ks = Object.keys(bag); while (ks.length > 60) delete bag[ks.shift()]; store.set("bag", bag); },
      facts: store.get("facts", []), rights: store.get("rights", 0),
      onFact: (ids, rights) => { store.set("facts", ids); store.set("rights", rights); },
      onEnd: fin,
      onAgain: () => openWalk(n),
      onExit: () => { host.hidden = true; host.innerHTML = ""; st.hidden = false; top.hidden = false; levelsScreen(); },
    });
  };
  // Level 4 · Reactions as "Smooth talker": pick the right door, ${DOORS_GOAL} rooms = home and bed
  const openDoors = async () => {
    const host = $("catchHost"), top = root.querySelector("#pg .top");
    const { playDoors } = await import("./doors.js?v=202612251151");
    bagMode = false; level = 4; const q = buildQueue();
    st.hidden = true; top.hidden = true; host.hidden = false; window.scrollTo({ top: 0, behavior: "smooth" });
    playDoors(host, {
      items: q, goal: DOORS_GOAL, onShow: (it) => markSeen(it[0]), petSvg: (o) => petSVG(pet, true, o), outfit, petName: name || pet.label, play,
      theme: store.get("theme", ""), onTheme: (t) => store.set("theme", t),
      onRight: (it) => { const b = bag[it[0]]; if (b) { b.need--; if (b.need <= 0) delete bag[it[0]]; store.set("bag", bag); } },
      onMiss: (it) => { bag[it[0]] = { vi: it[1], lv: 4, ipa: "", audio: it[4] || "", key: "", need: 2 }; const ks = Object.keys(bag); while (ks.length > 60) delete bag[ks.shift()]; store.set("bag", bag); },
      onEnd: (r) => {
        stars[4] = Math.max(stars[4] || 0, r.stars); store.set("stars", stars); starBank += r.stars; store.set("bank", starBank); drawWardrobe();
        if (r.right > best) { best = r.right; store.set("best", best); }
        const total = r.right + r.missed.length;
        c.from("game_scores").insert({ student_id: user.id, game: "pet", correct: r.right, total, points: r.right * 10, missed: r.missed.map((m) => m[0]).slice(0, 50), complete: true }).then(({ error }) => { if (error) console.warn("doors score", error.message); else checkKeys(c); });
      },
      onAgain: () => openDoors(),
      onExit: () => { host.hidden = true; host.innerHTML = ""; st.hidden = false; top.hidden = false; levelsScreen(); },
    });
  };
  // "Catch the food": words and phrases (levels 1–2) fall with their meaning; type the English before they land
  const openCatch = async () => {
    const host = $("catchHost"), top = root.querySelector("#pg .top");
    const { playCatch } = await import("./catch.js?v=202612251151");
    st.hidden = true; top.hidden = true; host.hidden = false; window.scrollTo({ top: 0, behavior: "smooth" });
    playCatch(host, {
      words: [...(DATA[1]?.items || []), ...(DATA[2]?.items || [])], petSvg: petSVG(pet, true, outfit), petName: name || pet.label, play,
      onEnd: (r) => {
        for (const it of r.missed) { if (!bag[it[0]]) bag[it[0]] = { vi: it[1], lv: it[2] || 1, ipa: it[3] || "", audio: it[4] || "", key: it[5] || "", need: 2 }; }
        const ks = Object.keys(bag); while (ks.length > 60) delete bag[ks.shift()]; store.set("bag", bag);
        if (r.stars) { stars[5] = Math.max(stars[5] || 0, r.stars); store.set("stars", stars); starBank += r.stars; store.set("bank", starBank); drawWardrobe(); }
        if (r.fed > best) { best = r.fed; store.set("best", best); }
        const total = r.fed + r.missed.length;
        if (total) c.from("game_scores").insert({ student_id: user.id, game: "pet", correct: r.fed, total, points: Math.min(r.score, total * 15), missed: r.missed.map((m) => m[0]).slice(0, 50) }).then(({ error }) => error && console.warn("catch score", error.message));
      },
      onExit: () => { host.hidden = true; host.innerHTML = ""; st.hidden = false; top.hidden = false; levelsScreen(); },
    });
  };

  // play
  // real shuffle (Fisher–Yates); sort(random) kept nearly the same order every time
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // items seen in recent rounds go to the back, so a new round starts with different ones
  const SEEN_KEY = "hh.pet.seen." + (user?.id || ""); let seen = {}; try { seen = JSON.parse(localStorage.getItem(SEEN_KEY) || "{}"); } catch (e) {}
  const markSeen = (t) => { const l = (seen[level] ||= []); const i = l.indexOf(t); if (i >= 0) l.splice(i, 1); l.push(t); if (l.length > 120) l.shift(); try { localStorage.setItem(SEEN_KEY, JSON.stringify(seen)); } catch (e) {} };
  // never-seen and long-ago items come first in random order; what was seen in the last rounds goes to the back (also shuffled)
  const freshFirst = (a) => { const l = seen[level] || [], recent = new Set(l.slice(-Math.min(40, Math.floor(a.length * .6)))); return [...shuffle(a.filter(([t]) => !recent.has(t))), ...shuffle(a.filter(([t]) => recent.has(t)))]; };
  const bagItems = (lv) => Object.entries(bag).filter(([, v]) => (lv ? v.lv === lv : v.lv !== 3)).map(([t, v]) => (v.lv === 4 ? rByText.get(t) : [t, v.vi, v.lv, v.ipa, v.audio, v.key || ""])).filter(Boolean);
  const buildQueue = () => {
    if (bagMode) return shuffle(bagItems());
    const fromBag = shuffle(bagItems(level)).slice(0, 3);
    const all = freshFirst(DATA[level].items.filter(([t]) => !bag[t]));
    fromBag.forEach((it, i) => all.splice(2 + Math.floor(Math.random() * 6) + i * 5, 0, it));
    // Sentences: this round's sentences in order from short to long
    if (level === 3) { const round = all.slice(0, PER_LEVEL).sort((a, b) => nWords(a[0]) - nWords(b[0])); return [...round, ...all.slice(PER_LEVEL)]; }
    return all;
  };
  let hist = [], waiting = false, paused = false, revI = 0, revFrom = "sPlay", got = "";
  const startLevel = (n, fromBagMode = false) => {
    hist = []; waiting = false; paused = false; $("revBtn").hidden = true;
    bagMode = fromBagMode; level = n; queue = buildQueue(); idx = 0; eaten = 0; energy = 100; streak = 0; playing = true; miss = []; lvPts = 0;
    try { player.src = SILENT; player.play().catch(() => {}); } catch (e) {} mediaUrls(queue.slice(0, 60).map((x) => x[4]).filter(Boolean));
    $("lvTag").textContent = bagMode ? "🎒 Mistake bag" : `Level ${n} · ${DATA[n].name}`; show("sPlay"); setMood("calm"); draw();
    say(n === 1 ? "Feed me words!" : n === 2 ? "Now feed me phrases!" : n === 3 ? "Big sentences! I'm starving!" : "Talk to me! Pick the best reply!"); next();
  };
  const next = () => {
    clearInterval(tick);
    const goal = bagMode ? Math.min(PER_LEVEL, queueGoal) : perOf(level);
    if (eaten >= goal) return finish();
    if (idx >= queue.length) { queue = buildQueue(); idx = 0; if (!queue.length) return finish(); }
    cur = queue[idx++]; tries = 0; hintN = 0;
    if (cur[2] === 4 && cur[6]) { const o = shuffle([0, 1, 2]); cur = [...cur]; cur[6] = { ...cur[6], opts: o.map((i) => cur[6].opts[i]), ans: o.indexOf(cur[6].ans) }; }
    if (!bagMode) markSeen(cur[0]); waiting = false; got = ""; $("nextQ").hidden = true; $("skip").hidden = false;
    if (bagMode) level = cur[2] || 1;
    $("fromBag").hidden = !bag[cur[0]] || bagMode;
    ans.value = ""; ans.className = "ans"; ans.disabled = false; $("hint").textContent = ""; $("reveal").className = "reveal"; $("check").disabled = false;
    const rx = cur[2] === 4 && cur[6];
    $("form").hidden = !!rx; $("check").style.display = rx ? "none" : ""; $("choices").hidden = !rx; $("sit").hidden = !(rx && rx.sit);
    if (rx) {
      $("sit").innerHTML = rx.sit ? `<b>Situation:</b> ${esc(rx.sit)}` : "";
      $("choices").innerHTML = rx.opts.map((o, i) => `<button type="button" class="choice" data-c="${i}">${"ABC"[i]}. ${esc(o)}</button>`).join("");
    }
    $("count").textContent = `${eaten + 1} / ${goal}`; if (!rx) ans.focus(); play(cur);
    left = full = secsFor(level, cur[0]); timer();
    tick = setInterval(() => { if (!playing || paused) return; left -= .25; timer(); if (left <= 0) { clearInterval(tick); wrong(true); } }, 250);
  };
  const timer = () => { const f = Math.max(0, left / full); $("time").style.width = f * 100 + "%"; $("time").style.background = f > .5 ? "#5FB37C" : f > .25 ? "#E8B04B" : "#D65C48"; $("secs").textContent = Math.ceil(Math.max(0, left)) + "s"; };
  const revealIt = () => { if (cur[2] === 4 && cur[6]) { $("reveal").innerHTML = `<span class="said">“${esc(cur[0])}”</span><span>${esc(cur[1])}</span>`; $("reveal").className = "reveal on"; $("choices").querySelectorAll(".choice").forEach((b, i) => { b.disabled = true; if (i === cur[6].ans) b.classList.add("ok"); }); return; }
    $("reveal").innerHTML = `<b>${esc(cur[0])}</b>${cur[3] ? `<em class="ipa">${esc(cur[3])}</em>` : ""}<span>${cur[5] ? `🔑 <b class="key">${esc(cur[5])}</b> ` : ""}${esc(cur[1])}</span>`; $("reveal").className = "reveal on"; };
  // after each answer: keep it on screen until the student presses Next, and remember it for Review
  const done = (ok) => {
    hist.push({ it: cur, ok, got }); waiting = true; $("revBtn").hidden = false;
    $("check").style.display = "none"; $("skip").hidden = true; $("nextQ").hidden = false; setTimeout(() => $("nextQ").focus(), 50);
  };
  const toBag = () => { if (!bag[cur[0]]) miss.push(cur[0]); bag[cur[0]] = { vi: cur[1], lv: cur[2] || level, ipa: cur[3] || "", audio: cur[4] || "", key: cur[5] || "", need: 2 }; const ks = Object.keys(bag); if (ks.length > 60) delete bag[ks[0]]; store.set("bag", bag); };
  const fromBagRight = () => { const b = bag[cur[0]]; if (!b) return ""; b.need--; if (b.need <= 0) { delete bag[cur[0]]; store.set("bag", bag); return " Out of the bag!"; } store.set("bag", bag); return " One more time to clear it!"; };
  const rushing = () => Date.now() < rushUntil;
  const startRush = () => {
    rushUntil = Date.now() + 30000; st.classList.add("rushing"); tone(600, 1400, .5, "triangle", .12);
    clearInterval(rushTick); rushTick = setInterval(() => { const l = Math.ceil((rushUntil - Date.now()) / 1000); $("rushT").textContent = Math.max(0, l); if (l <= 0) { clearInterval(rushTick); st.classList.remove("rushing"); } }, 250);
  };
  const right = (almost) => {
    const bagMsg = fromBagRight();
    clearInterval(tick); const gain = rushing() ? 2 : 1; score += gain; lvPts += gain; streak++; eaten++; energy = Math.min(100, energy + 10);
    if (score > best) { best = score; store.set("best", best); }
    ans.className = "ans ok"; ans.disabled = true; $("check").disabled = true; revealIt(); setMood("happy", 1300); hearts(); yumSound();
    if (!bagMode && eaten === happyOf(level)) { setMood("happy", 2600); hearts(); setTimeout(hearts, 350); setTimeout(hearts, 700); tone(523, 784, .15); setTimeout(() => tone(659, 988, .15), 150); setTimeout(() => tone(784, 1318, .3), 300); say(`${happyOf(level)} ${level === 4 ? "replies" : "words"}! I'm SO happy! ${perOf(level) - happyOf(level)} more and I'm full!`); }
    else if (streak % 5 === 0 && !rushing()) { startRush(); say("SUGAR RUSH! Double points!"); }
    else say((almost ? "Yum! Almost perfect, check the spelling!" : eaten >= (bagMode ? queueGoal : perOf(level)) ? "So full… so sleepy…" : streak % 3 === 0 ? pick(STREAK) : pick(YUM)) + bagMsg);
    draw();
    done(true);
  };
  const wrong = (timeout) => {
    tries++; streak = 0; toBag(); rushUntil = 0; st.classList.remove("rushing"); energy = Math.max(0, energy - 20); ans.className = "ans bad"; setMood("hurt", 900); ouchSound(); draw();
    if (!energy) return faint();
    say(timeout ? pick(SLOW) : energy <= 30 ? pick(WEAK) : pick(OUCH));
    if (timeout || tries >= 2 || cur[2] === 4) { clearInterval(tick); ans.disabled = true; $("check").disabled = true; revealIt(); done(false); }
    else setTimeout(() => { ans.className = "ans"; ans.select(); play(cur); }, 700);
  };
  const faint = () => {
    clearInterval(tick); playing = false; record(); stopRush(); ans.disabled = true; $("check").disabled = true; revealIt(); if (hist[hist.length - 1]?.it !== cur) hist.push({ it: cur, ok: false, got });
    setMood("dead"); say("I'm dying… zzz");
    setTimeout(() => { $("doneTitle").textContent = `${name || pet.label} fainted!`; $("doneText").textContent = `Fed ${eaten} of ${perOf(level)}. Try this level again, slowly!`; $("doneStars").textContent = ""; $("nextLv").textContent = "Try again"; $("nextLv").onclick = () => startLevel(level); $("doneRev").hidden = !hist.length; show("sDone"); }, 1800);
  };
  const stopRush = () => { rushUntil = 0; clearInterval(rushTick); st.classList.remove("rushing"); };
  const finish = () => {
    clearInterval(tick); playing = false; record(); stopRush(); const s = energy >= 80 ? 3 : energy >= 50 ? 2 : 1;
    if (!bagMode) { stars[level] = Math.max(stars[level] || 0, s); store.set("stars", stars); }
    const before = starBank; starBank += s; store.set("bank", starBank); drawWardrobe();
    const unlocked = OUTFITS.filter((o) => o.need > before && o.need <= starBank).map((o) => o.label);
    setMood("sleep"); snoreSound(); say("Full tummy… good night… zzz");
    $("doneTitle").textContent = `${name || pet.label} is full and fast asleep!`;
    $("doneText").textContent = `${bagMode ? "Mistake bag" : `Level ${level} · ${DATA[level].name}`}: ${eaten} eaten with ${energy}% battery left. +${s}★ (you have ${starBank}★).${unlocked.length ? ` New outfit unlocked: ${unlocked.join(", ")}! Change it under Change pet.` : ""}`;
    $("doneStars").textContent = "★".repeat(s) + "☆".repeat(3 - s);
    const nxt = DATA[level + 1]?.items.length ? level + 1 : 0;
    $("nextLv").textContent = nxt ? "Wake up · next level" : "Play again"; $("nextLv").onclick = () => startLevel(nxt || 1);
    $("doneRev").hidden = !hist.length; show("sDone");
  };
  $("form").onsubmit = (e) => { e.preventDefault(); if (!playing || ans.disabled || !ans.value.trim()) return; got = ans.value.trim(); const a = norm(ans.value), b = norm(cur[0]); if (a === b) return right(); if (b.length > 6 && dist(a, b) <= (b.length > 30 ? 2 : 1)) return right(true); wrong(false); };
  $("check").onclick = () => $("form").requestSubmit();
  $("choices").onclick = (e) => {
    const b = e.target.closest("[data-c]"); if (!b || !playing || ans.disabled || b.disabled) return;
    const pick = +b.dataset.c; got = pick;
    if (pick === cur[6].ans) { b.classList.add("ok"); right(); }
    else { b.classList.add("bad"); ans.disabled = true; wrong(false); }
  };
  $("nextQ").onclick = () => { if (waiting && playing) next(); };
  const openRev = (from) => { if (!hist.length) return; revFrom = from; paused = true; revI = hist.length - 1; drawRev(); show("sRev"); };
  const drawRev = () => {
    const h = hist[revI], it = h.it, rx = it[2] === 4 && it[6];
    $("revN").textContent = `${revI + 1} / ${hist.length}`; $("revPrev").disabled = revI === 0; $("revNext").disabled = revI === hist.length - 1;
    const mark = `<span class="rvmark ${h.ok ? "ok" : "no"}">${h.ok ? "✓ Right" : "✗ Missed"}</span>`;
    $("revBody").innerHTML = rx
      ? `<div class="rv">${mark}${rx.sit ? `<p class="sit"><b>Situation:</b> ${esc(rx.sit)}</p>` : ""}<p class="rvsaid">“${esc(it[0])}”</p><div class="row"><button class="soft" type="button" data-rv="1">🔊 Listen</button><button class="ghost" type="button" data-rv=".7">🐢 Slowly</button></div><div class="choices">${rx.opts.map((o, i) => `<div class="choice${i === rx.ans ? " ok" : i === h.got ? " bad" : ""}">${"ABC"[i]}. ${esc(o)}${i === h.got ? ' <small class="rvyou">your answer</small>' : ""}</div>`).join("")}</div><p class="rvwhy">${esc(it[1])}</p></div>`
      : `<div class="rv">${mark}<p class="rvsaid">${esc(it[0])}</p>${it[3] ? `<p class="rvipa">${esc(it[3])}</p>` : ""}<div class="row"><button class="soft" type="button" data-rv="1">🔊 Listen</button><button class="ghost" type="button" data-rv=".7">🐢 Slowly</button></div>${h.got !== "" ? `<p class="rvgot">You typed: <b>${esc(String(h.got))}</b></p>` : `<p class="rvgot">No answer</p>`}${it[1] ? `<p class="rvwhy">${it[5] ? `🔑 <b>${esc(it[5])}</b> ` : ""}${esc(it[1])}</p>` : ""}</div>`;
    $("revBody").querySelectorAll("[data-rv]").forEach((b) => (b.onclick = () => play(it, +b.dataset.rv)));
  };
  $("revBtn").onclick = () => openRev("sPlay"); $("doneRev").onclick = () => openRev("sDone");
  $("revPrev").onclick = () => { if (revI > 0) { revI--; drawRev(); } }; $("revNext").onclick = () => { if (revI < hist.length - 1) { revI++; drawRev(); } };
  $("revClose").onclick = () => { paused = false; show(revFrom); if (revFrom === "sPlay" && waiting) $("nextQ").focus(); };
  $("say").onclick = () => play(cur); $("slow").onclick = () => play(cur, .7);
  $("hintBtn").onclick = () => { if (!playing || ans.disabled) return;
    if (cur[2] === 4) { $("hint").textContent = `“${cur[0]}”`; energy = Math.max(0, energy - 5); draw(); say("Here's what they said… it costs a little battery!"); if (!energy) faint(); return; } const w = cur[0]; hintN = Math.min(hintN + (level === 1 ? 1 : 3), w.length); $("hint").textContent = w.split("").map((c, i) => c === " " ? "  " : i < hintN || /[^a-z]/i.test(c) ? c : "_").join(" "); energy = Math.max(0, energy - 5); draw(); say("Here's a clue… it costs a little battery!"); if (!energy) faint(); };
  $("skip").onclick = () => { if (!playing || ans.disabled) return; clearInterval(tick); streak = 0; toBag(); draw(); ans.disabled = true; revealIt(); say("Okay, next one!"); done(false); };
  $("quit").onclick = () => { clearInterval(tick); paused = false; waiting = false; if (playing && eaten) record(); playing = false; rushUntil = 0; st.classList.remove("rushing"); levelsScreen(); };
  $("backLv").onclick = levelsScreen;
  drawPet(); draw();
  if (name) say(`Welcome back! ${name} missed you!`);

  $("lessonSel").onchange = (e) => { useLesson(e.target.value); levelsScreen(); };
  // one game_scores row per finished (or fainted) level, like the other word games
  function record() {
    const total = Math.min(50, eaten + miss.length); if (!total) return;
    c.from("game_scores").insert({ student_id: user.id, game: "pet", correct: Math.min(eaten, total), total, points: Math.min(lvPts, total * 15), missed: miss.slice(0, 50) }).then(({ error }) => error && console.warn("pet score", error.message));
    miss = []; lvPts = 0;
  }

}
