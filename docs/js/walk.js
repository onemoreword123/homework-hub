// "Listen and type" (Levels 1–2): a simple screen with a little scene. The pet walks home; each right answer = a jump over
// an obstacle and a treat. GOAL right answers = home and bed. Letter boxes check themselves when full (no Enter).
// Students pick a look (winter, spring, summer, autumn, Tết); every 5 right answers unlocks a fun fact (English + Vietnamese).
// cute, true fun facts (A2–B1 English + Vietnamese)
export const FACTS = [
  ["🦦", "Sea otters", "Sea otters hold hands when they sleep, so they don't float away from each other.", "Rái cá biển nắm tay nhau khi ngủ để không bị trôi xa nhau."],
  ["🦩", "Flamingos", "A group of flamingos is called a \"flamboyance\".", "Một đàn hồng hạc được gọi là một \"flamboyance\" (sự rực rỡ)."],
  ["🐙", "Octopuses", "An octopus has three hearts and blue blood.", "Bạch tuộc có ba quả tim và máu màu xanh."],
  ["🍯", "Egypt", "Honey never goes bad. People found honey in old Egyptian tombs, and it was still good to eat!", "Mật ong không bao giờ hỏng. Người ta tìm thấy mật ong trong lăng mộ Ai Cập cổ, và vẫn còn ăn được!"],
  ["🦘", "Australia", "A baby kangaroo is as small as a jelly bean when it is born.", "Kangaroo con khi mới sinh chỉ nhỏ bằng một viên kẹo dẻo."],
  ["🍌", "Fruit", "Bananas are berries, but strawberries are not!", "Chuối là một loại quả mọng, nhưng dâu tây thì không phải!"],
  ["🐧", "Penguins", "Some penguins give a pretty pebble to the penguin they love.", "Một số loài chim cánh cụt tặng một viên sỏi đẹp cho bạn đời mà chúng yêu."],
  ["🦋", "Butterflies", "Butterflies taste food with their feet.", "Bướm nếm thức ăn bằng chân."],
  ["🦄", "Scotland", "The national animal of Scotland is the unicorn.", "Con vật biểu tượng quốc gia của Scotland là kỳ lân."],
  ["🐨", "Australia", "Koalas sleep about 20 hours a day.", "Gấu koala ngủ khoảng 20 tiếng mỗi ngày."],
  ["🐾", "Wombats", "Wombats make poop in the shape of little cubes.", "Gấu túi mũi trần (wombat) thải ra phân hình khối vuông nhỏ."],
  ["🦟", "Iceland", "There are no mosquitoes in Iceland.", "Ở Iceland không có muỗi."],
  ["🐿️", "Forests", "Squirrels forget where they hide many of their nuts, and the nuts grow into new trees.", "Sóc quên chỗ giấu nhiều hạt dẻ, và những hạt đó mọc thành cây mới."],
  ["☕", "Vietnam", "Vietnam grows more coffee than any country in the world except Brazil.", "Việt Nam trồng nhiều cà phê nhất thế giới, chỉ sau Brazil."],
  ["🏝️", "Vietnam", "Hạ Long Bay has about 1,600 islands.", "Vịnh Hạ Long có khoảng 1.600 hòn đảo."],
  ["⛰️", "Vietnam", "Sơn Đoòng in Vietnam is the biggest cave in the world. It has its own jungle and even its own clouds!", "Sơn Đoòng ở Việt Nam là hang động lớn nhất thế giới. Bên trong có cả rừng và cả mây riêng!"],
  ["🐬", "Dolphins", "Dolphins have names! Each dolphin has its own special whistle.", "Cá heo có tên! Mỗi con cá heo có một tiếng huýt sáo riêng."],
  ["🍍", "Pineapples", "A pineapple takes about two years to grow.", "Một quả dứa mất khoảng hai năm để lớn."],
  ["🐦", "Hummingbirds", "Hummingbirds are the only birds that can fly backwards.", "Chim ruồi là loài chim duy nhất có thể bay lùi."],
  ["⭐", "Starfish", "A starfish has no brain.", "Sao biển không có não."],
  ["🗼", "France", "The Eiffel Tower is about 15 cm taller in summer, because metal grows in the heat.", "Tháp Eiffel cao thêm khoảng 15 cm vào mùa hè, vì kim loại nở ra khi nóng."],
  ["🐈", "Cats", "Cats spend about two-thirds of their life sleeping.", "Mèo dành khoảng hai phần ba cuộc đời để ngủ."],
  ["🪐", "Venus", "A day on Venus is longer than a year on Venus.", "Một ngày trên sao Kim dài hơn một năm trên sao Kim."],
  ["🐘", "Elephants", "Elephants can recognise themselves in a mirror.", "Voi có thể nhận ra chính mình trong gương."],
];
// ---- 5 looks for the "walk home" typing game. Same game, simpler screen. ----
const tree = (x, y, s, c, snow) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-2" y="-4" width="4" height="7" fill="#8A6A4F"/><path d="M0-46L-14-22h7L-18-4h36L7-22h7z" fill="${c}"/>${snow ? `<path d="M0-46l-6 10q3 2 6-1q3 3 6 1zM-10-26q4 3 7 0q3 3 6 0q3 3 7 0l-3-4H-7z" fill="#fff"/>` : ""}</g>`;
const round = (x, y, s, c1, c2) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-2.5" y="-14" width="5" height="16" fill="#8A6A4F"/><circle cy="-26" r="15" fill="${c1}"/><circle cx="-9" cy="-20" r="9" fill="${c2}"/><circle cx="9" cy="-21" r="9" fill="${c2}"/></g>`;
const blossom = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 2v-22M0-12l-10-10M0-16l9-9" stroke="#7A4E3C" stroke-width="3" stroke-linecap="round"/>${[[-10, -24], [10, -27], [0, -30], [-4, -18], [6, -20], [-14, -16]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="5" fill="${c}"/>`).join("")}</g>`;
const palm = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0q4-22-2-40" stroke="#9A6B45" stroke-width="5" fill="none"/><g fill="#4FA36A"><path d="M-2-40q-20-6-30 6q14-12 30-2z"/><path d="M-2-40q20-8 30 4q-14-10-30 0z"/><path d="M-2-40q-6-14-22-14q14 4 20 16z"/><path d="M-2-40q8-14 24-12q-14 4-22 14z"/></g></g>`;
const lantern = (x, y) => `<g transform="translate(${x} 0)"><path d="M0 0v${y}" stroke="#C99A3A" stroke-width="1.5"/><g class="swing" style="transform-origin:${x}px 0"><ellipse cx="0" cy="${y + 14}" rx="12" ry="14" fill="#E04A3F"/><rect x="-5" y="${y - 1}" width="10" height="4" fill="#F2B544"/><rect x="-5" y="${y + 26}" width="10" height="4" fill="#F2B544"/><path d="M0 ${y + 30}v8" stroke="#F2B544" stroke-width="2"/></g></g>`;
const OB = {
  snowman: `<svg viewBox="0 0 60 70"><circle cx="30" cy="50" r="18" fill="#fff" stroke="#C9DDEA" stroke-width="2"/><circle cx="30" cy="24" r="12" fill="#fff" stroke="#C9DDEA" stroke-width="2"/><circle cx="26" cy="22" r="1.6" fill="#333"/><circle cx="34" cy="22" r="1.6" fill="#333"/><path d="M30 25l8 2-8 2z" fill="#F08A4B"/><path d="M19 33q11 5 22 0" stroke="#E5484D" stroke-width="4" fill="none"/></svg>`,
  bush: `<svg viewBox="0 0 70 50"><ellipse cx="35" cy="34" rx="30" ry="16" fill="#7CC06A"/><g fill="#F6A5BE"><circle cx="20" cy="26" r="4"/><circle cx="36" cy="22" r="4"/><circle cx="50" cy="28" r="4"/></g></svg>`,
  castle: `<svg viewBox="0 0 70 56"><path d="M8 54V28h10v-8h8v8h18v-8h8v8h10v26z" fill="#F2D48F" stroke="#D9B262" stroke-width="2"/><path d="M30 54V40h10v14" fill="#D9B262"/><path d="M48 20V6l12 5-12 4" fill="#E5484D"/></svg>`,
  pumpkin: `<svg viewBox="0 0 64 52"><ellipse cx="32" cy="32" rx="26" ry="18" fill="#F08A3C" stroke="#C9661F" stroke-width="2"/><path d="M32 14v36M20 16q-6 16 0 34M44 16q6 16 0 34" stroke="#C9661F" stroke-width="2" fill="none"/><path d="M32 14q0-8 6-10" stroke="#5E8A3A" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`,
  banhchung: `<svg viewBox="0 0 56 56"><rect x="6" y="10" width="44" height="44" rx="4" fill="#3F8F55"/><rect x="11" y="15" width="34" height="34" rx="3" fill="#5DAA6A"/><path d="M20 10v44M36 10v44M6 26h44M6 40h44" stroke="#E9DDB0" stroke-width="3"/></svg>`,
};
export const TR = {
  cookie: `<svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="11" fill="#E9B46A" stroke="#B9813F" stroke-width="2"/><circle cx="11" cy="12" r="1.8" fill="#6E4A2F"/><circle cx="18" cy="17" r="1.8" fill="#6E4A2F"/></svg>`,
  strawberry: `<svg viewBox="0 0 30 30"><path d="M15 27q-11-8-9-16q4-4 9-2q5-2 9 2q2 8-9 16z" fill="#E5484D"/><path d="M9 8q6-6 12 0q-6-2-12 0z" fill="#4FA36A"/></svg>`,
  icecream: `<svg viewBox="0 0 30 30"><path d="M9 14l6 14 6-14z" fill="#E9B46A"/><circle cx="15" cy="11" r="7" fill="#F6A5BE"/></svg>`,
  apple: `<svg viewBox="0 0 30 30"><circle cx="15" cy="17" r="10" fill="#D9472F"/><path d="M15 7q1-4 5-5" stroke="#6E4A2F" stroke-width="2" fill="none"/></svg>`,
  lixi: `<svg viewBox="0 0 30 30"><rect x="7" y="4" width="16" height="22" rx="2" fill="#E04A3F"/><circle cx="15" cy="14" r="4" fill="#F2C14E"/></svg>`,
};
export const THEMES = {
  winter: { name: "Winter", sky: ["#BFD0EC", "#EEF3FA"], hill: "#F7FAFD", hill2: "#E6EEF8", fall: "snow", ob: "snowman", treat: "cookie", outfit: "scarf", home: "#C98A6A", roof: "#8C5D48", roofTop: "#fff",
    deco: tree(90, 170, .8, "#6E9C86", 1) + tree(130, 172, .6, "#6E9C86", 1) + tree(560, 176, .9, "#4F8C6E", 1) + tree(720, 170, .7, "#6E9C86", 1) + tree(1050, 172, .8, "#4F8C6E", 1), sun: "#FFF7E6" },
  spring: { name: "Spring", sky: ["#BDE6F6", "#F4FBEF"], hill: "#CFEAB8", hill2: "#B6DDA2", fall: "petal", ob: "bush", treat: "strawberry", outfit: "bow", home: "#F2C9A0", roof: "#E36F7E", roofTop: "#E36F7E",
    deco: blossom(100, 178, 1.1, "#F7B6C8") + blossom(330, 176, .8, "#F7B6C8") + blossom(640, 178, 1.2, "#F7B6C8") + blossom(980, 176, .9, "#F7B6C8"), sun: "#FFE58A" },
  summer: { name: "Summer", sky: ["#86CDF2", "#E9F7FD"], hill: "#F4DFA8", hill2: "#7FC8E8", fall: "", ob: "castle", treat: "icecream", outfit: "glasses", home: "#F5E1C0", roof: "#3C8DCB", roofTop: "#3C8DCB",
    deco: palm(110, 182, 1) + palm(600, 182, 1.15) + palm(1000, 182, .9), sun: "#FFD94A" },
  autumn: { name: "Autumn", sky: ["#F7D6B4", "#FCF1E4"], hill: "#E9C38D", hill2: "#DDAA6A", fall: "leaf", ob: "pumpkin", treat: "apple", outfit: "scarf", home: "#C98A6A", roof: "#9A4A2A", roofTop: "#9A4A2A",
    deco: round(100, 178, 1, "#E8853C", "#D9603A") + round(360, 176, .8, "#F2B544", "#E8853C") + round(650, 178, 1.1, "#D9603A", "#E8853C") + round(1000, 176, .9, "#F2B544", "#D9603A"), sun: "#FFE3A3" },
  tet: { name: "Tết", sky: ["#FFD8C4", "#FFF5EA"], hill: "#F9DCC8", hill2: "#F3C6AE", fall: "petal", ob: "banhchung", treat: "lixi", outfit: "bow", home: "#F2C9A0", roof: "#C2402F", roofTop: "#C2402F",
    deco: blossom(100, 178, 1.1, "#F7A6BD") + blossom(640, 178, 1.2, "#FFD34E") + blossom(980, 176, .9, "#F7A6BD"), top: lantern(200, 20) + lantern(260, 34) + lantern(860, 24), sun: "#FFE3A3" },
};

const CSS = `#pg .wk2 .themes{display:flex;gap:6px;flex-wrap:wrap;margin:0}#pg .wk2 .wcard{background:#fff;border-radius:22px;box-shadow:0 10px 30px -22px rgba(0,0,0,.45);overflow:hidden}@media(max-width:560px){#pg .wk2 .tn,#pg .wk2 .lvl{display:none}#pg .wk2 .themes button{min-width:38px;padding:6px 7px;min-height:38px}#pg .wk2 .back2{padding:6px 10px}}#pg .wk2 .themes button{min-height:38px;font-size:14px;border:2px solid #D5E0D6;background:#fff;color:#2E5A44;padding:6px 14px}#pg .wk2 .themes button[aria-pressed=true]{background:#2E5A44;color:#fff;border-color:#2E5A44}
#pg .wk2 .wcard{background:#fff;border-radius:22px;box-shadow:0 10px 30px -22px rgba(0,0,0,.45);overflow:hidden}
#pg .wk2 .head{display:flex;align-items:center;gap:8px;padding:10px 14px}
#pg .wk2 .head h2{font:700 20px Fraunces,serif;margin:0 auto 0 0;color:#1F3D2E}
#pg .wk2 .ic{min-height:36px;width:36px;padding:0;border-radius:50%;background:#F2F5F1;border:0;font-size:16px;display:grid;place-items:center}
#pg .wk2 .pbar{flex:0 0 140px;height:8px;border-radius:9px;background:#EDF0EC;overflow:hidden}#pg .wk2 .pbar i{display:block;height:100%;background:#5FB37C;border-radius:9px;transition:width .3s}
#pg .wk2 #progN{font-size:13px;font-weight:800;color:#6B7A71;min-width:44px}
#pg .wk2 #scene{position:relative;height:170px;overflow:hidden;transition:background .4s}
#pg .wk2 #hills{position:absolute;left:0;bottom:0;width:100%;height:100%}
#pg .wk2 .swing{animation:wk-sw 3s ease-in-out infinite}@keyframes wk-sw{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}
#pg .wk2 .fall i{position:absolute;top:-10px;animation:wk-fl linear infinite}@keyframes wk-fl{to{transform:translate(30px,200px) rotate(200deg)}}
#pg .wk2 .fall.snow i{width:5px;height:5px;border-radius:50%;background:#fff}
#pg .wk2 .fall.petal i{width:7px;height:5px;border-radius:5px 0 5px 0;background:#F7A6BD}
#pg .wk2 .fall.leaf i{width:9px;height:6px;border-radius:0 8px 0 8px;background:#E8853C}
#pg .wk2 #bud{position:absolute;left:12%;bottom:6px;width:86px;z-index:3}#pg .wk2 #bud .pet{width:86px;height:90px}
#pg .wk2 #bud.jump{animation:jp .5s cubic-bezier(.3,.7,.4,1)}@keyframes jp{45%{transform:translateY(-70px)}}
#pg .wk2 .obst{position:absolute;bottom:10px;left:110%;width:48px;z-index:2}#pg .wk2 .obst svg{width:100%;display:block}
#pg .wk2 .obst.in{left:46%;transition:left .45s ease-out}#pg .wk2 .obst.in.out{left:-15%;transition:left .5s ease-in}
#pg .wk2 .treat{width:22px;margin:0 auto -2px}#pg .wk2 .treat.eaten{animation:te .3s forwards}@keyframes te{to{transform:translate(-30px,-20px) scale(0);opacity:0}}
#pg .wk2 #home{position:absolute;right:4%;bottom:8px;width:76px;opacity:.95}#pg .wk2 #home .win{fill:#FFD983}
#pg .wk2 .board{padding:14px 14px 16px;display:flex;flex-direction:column;align-items:center;gap:10px}
#pg .wk2 #tiles{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 3px;cursor:text;min-height:46px}
#pg .wk2 .tw{display:flex;gap:5px}#pg .wk2 .gap{width:14px}
#pg .wk2 .tile{width:38px;height:46px;border-radius:10px;background:#F7F8F6;border:2px solid #E1E6E0;display:grid;place-items:center;font:800 22px Mulish,sans-serif;color:#1F3D2E}
#pg .wk2 .tile.p{width:12px;border:0;background:none;color:#9AA59C}
#pg .wk2 .tile.f{background:#fff;border-color:#B9D7C2}
#pg .wk2 .tile.cur{background:#fff;border-color:#5FB37C}#pg .wk2 .tile.cur:after{content:"";width:2px;height:22px;background:#5FB37C;animation:wk-bl 1s steps(1) infinite}@keyframes wk-bl{50%{opacity:0}}
#pg .wk2 .tile.ok{background:#E6F5EA;border-color:#5FB37C;color:#256B40}#pg .wk2 .tile.bad{background:#FDEDE9;border-color:#D65C48;color:#A33A28}
@media(max-width:520px){#pg .wk2 #scene{height:118px}#pg .wk2 #bud,#pg .wk2 #bud .pet{width:66px}#pg .wk2 #bud .pet{height:70px}#pg .wk2 .obst{width:38px}#pg .wk2 #home{width:58px}#pg .wk2 .head{padding:8px 10px;gap:6px}#pg .wk2 .head h2{font-size:15px;white-space:nowrap}#pg .wk2 .pbar{flex:1 1 auto}#pg .wk2 .ic{width:32px;min-height:32px;font-size:14px}#pg .wk2 .board{padding:10px 10px 12px;gap:8px}#pg .wk2 .tb{min-height:42px;font-size:12px}#pg .wk2 .tile{width:27px;height:36px;font-size:17px;border-radius:8px}#pg .wk2 .tw{gap:3px}#pg .wk2 .gap{width:8px}#pg .wk2 .pbar{flex-basis:70px}}
#pg .wk2 #cap{position:absolute;left:0;bottom:0;width:1px;height:1px;opacity:0;font-size:16px;border:0}
#pg .wk2 #vi{font-size:14px;color:#55665B;font-weight:700}
#pg .wk2 .msg{min-height:1.3em;font-size:14.5px;font-weight:800;color:#6B7A71;text-align:center}#pg .wk2 .msg.good{color:#2E8A4F}#pg .wk2 .msg.bad{color:#C2412F}
#pg .wk2 .tools{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;width:100%;max-width:460px}
#pg .wk2 .tb{min-height:44px;padding:4px 2px;font-size:13px;background:#F2F5F1;color:#2E5A44;border:0;border-radius:14px;display:flex;flex-direction:column;align-items:center;gap:0;line-height:1.1}#pg .wk2 .tb span{font-size:17px}#pg .wk2 .timer{position:absolute;left:0;right:0;bottom:0;height:4px;background:rgba(255,255,255,.5);z-index:4}#pg .wk2 .timer i{display:block;height:100%;width:100%;background:#5FB37C;transition:width 1s linear,background .3s}
#pg .wk2 .tb[aria-pressed=true]{background:#DCEFE1}#pg .wk2 #viBtn{background:#FDE4EC;color:#8C2550}#pg .wk2 #viBtn[aria-pressed=true]{background:#F7C6D6;box-shadow:inset 0 0 0 2px #E98FAE}#pg .wk2 .vil{font-weight:inherit}
#pg .wk2 #nextBtn{min-height:46px;padding:8px 34px}

#pg .wk2 .wcard{position:relative}
#pg .wk2 .ic{flex:none}#pg .wk2 .ic.on{background:#FDE6EE}
#pg .wk2 .bub{position:absolute;left:calc(12% + 70px);bottom:84px;z-index:4;background:#fff;border-radius:12px;padding:3px 10px;font-weight:800;font-size:12.5px;box-shadow:0 6px 14px -10px rgba(31,61,46,.5)}
#pg .wk2 .bub.pop{animation:pg-pop .3s}
#pg .wk2 #bud.bump{animation:bp .45s}@keyframes bp{30%{transform:translateX(12px) rotate(8deg)}60%{transform:translateX(-6px)}}
#pg .wk2 #bud.walkin{left:84%;opacity:0;transition:left 1.4s ease-in-out,opacity .4s 1.3s}
#pg .wk2 #home .win{fill:#5A6C8A;transition:fill .6s}#pg .wk2 #home.lit .win{fill:#FFD983}
#pg .wk2 #zzz{position:absolute;right:6%;bottom:80px;font:800 18px Fraunces,serif;color:#5A6C8A;animation:pg-zz 2s ease-in-out infinite;z-index:4}
#pg .wk2 .fromBag{font-size:12.5px;font-weight:800;color:#8A5A00;background:#FFF0BF;border-radius:999px;padding:2px 10px}
#pg .wk2 .nf{font-size:12px;font-weight:700;color:#B5477A;min-height:1.1em;text-align:center}
#pg .wk2 .ov{position:absolute;inset:0;z-index:9;display:grid;place-items:center;background:rgba(31,45,60,.35);padding:10px;border-radius:22px}
#pg .wk2 .ov[hidden]{display:none}
#pg .wk2 #pauseBox{background:rgba(242,245,241,.88);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px)}
#pg .wk2 #doneBox{place-items:end center;padding-bottom:14px;background:linear-gradient(rgba(31,45,60,0) 35%,rgba(31,45,60,.3))}
#pg .wk2 .fc{width:min(420px,100%);background:linear-gradient(#FFF8FB,#fff 40%);border:3px solid #F7C6D6;border-radius:24px;padding:14px 16px;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;box-shadow:0 30px 60px -30px rgba(0,0,0,.5);animation:pg-pop .35s cubic-bezier(.2,1.5,.4,1);max-height:100%;overflow:auto}
#pg .wk2 .fc-head{font:800 18px Fraunces,serif;color:#8C2550}
#pg .wk2 .fc-pic{font-size:50px;line-height:1;width:86px;height:86px;display:grid;place-items:center;border-radius:50%;background:radial-gradient(#FFF3C4,#FDE6EE)}
#pg .wk2 .fc-tag{font-size:12px;font-weight:800;color:#fff;background:#D9567F;border-radius:999px;padding:2px 12px}
#pg .wk2 .fc-en{font:700 17px/1.4 Mulish,sans-serif;margin:0;color:#1F2D25}
#pg .wk2 .fc-vi{font-size:14px;color:#6B6F66;font-style:italic;margin:0;border-top:1.5px dashed #F3B7CB;padding-top:6px}
#pg .wk2 #albumGrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;width:100%;max-height:46vh;overflow:auto}
#pg .wk2 .afc{min-height:auto;display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 3px;border-radius:14px;background:#FFF3F7;border:2px solid #F7C6D6;color:#8C2550;font-size:11.5px}
#pg .wk2 .afc span{font-size:26px;line-height:1.1}#pg .wk2 .afc.lockd{background:#F2F2EE;border-color:#E2E2DC;color:#A0A39C}#pg .wk2 .afc.lockd span{font:800 20px Fraunces,serif}
#pg .wk2 .endlist{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}#pg .wk2 .endlist button{min-height:34px;padding:4px 12px;font-size:13px}
#pg .wk2 .back2{min-height:38px;padding:6px 14px;font-size:14px}
#pg .wk2 .idle .fall i,#pg .wk2 .idle .swing{animation-play-state:paused}
`;
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const isL = (c) => /[a-z]/i.test(c);
export const ICON = { winter: "❄️", spring: "🌸", summer: "☀️", autumn: "🍂", tet: "🧧" };

/**
 * opts: { items, goal, secs, title, pet (PETS entry), petSvg(pet, outfit), outfit, petName, play(item, rate), isBag(text),
 *         onRight(item), onMiss(item), facts, rights, onFact(ids, rights), theme, onTheme(id), onEnd(r), onAgain(), onExit() }
 */
export function playWalk(host, opts) {
  if (!document.getElementById("wk2-css")) { const s = document.createElement("style"); s.id = "wk2-css"; s.textContent = CSS; document.head.appendChild(s); }
  const GOAL = opts.goal || 20, SECS = opts.secs || 20, pet = opts.petName || "Bud";
  // until the student picks one, the look follows the season
  const m = new Date().getMonth(), bySeason = m === 11 || m <= 1 ? "winter" : m <= 4 ? "spring" : m <= 7 ? "summer" : "autumn";
  let theme = THEMES[opts.theme] ? opts.theme : bySeason;
  host.innerHTML = `<div class="wk2">
    <div class="row" style="justify-content:space-between;margin-bottom:8px"><div class="themes" role="group" aria-label="Look">${Object.entries(THEMES).map(([id, t]) => `<button type="button" data-th="${id}" title="${t.name}">${ICON[id]}<span class="tn"> ${t.name}</span></button>`).join("")}</div><button type="button" class="ghost back2" id="wkExit">← Levels</button></div>
    <div class="wcard">
      <div class="head"><h2><span class="lvl">${esc((opts.title || "").split(" · ")[0])} · </span>${esc((opts.title || "Listen and type").split(" · ").pop())}</h2><span class="pbar"><i id="prog"></i></span><span id="progN"></span><button class="ic" id="fx" type="button"></button><button class="ic" id="album" type="button" title="My fun facts">🌍</button><button class="ic" id="pause" type="button" title="Pause" aria-label="Pause"><svg viewBox="0 0 16 16" width="14" height="14"><rect x="3" y="2" width="3.5" height="12" rx="1" fill="#2E5A44"/><rect x="9.5" y="2" width="3.5" height="12" rx="1" fill="#2E5A44"/></svg></button></div>
      <div id="scene"><svg id="hills" viewBox="0 0 1200 220" preserveAspectRatio="xMidYMax slice" aria-hidden="true"></svg><div class="fall" id="fall"></div><div id="home"></div><div class="obst" id="obst"></div><div id="bud" class="calm"></div><div class="bub" id="bub">Let's go!</div><div id="zzz" hidden>z z z</div><div class="timer"><i id="tbar"></i></div></div>
      <div class="board">
        <div id="tiles" aria-label="Your answer"></div><input id="cap" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="next" aria-label="Type what you hear">
        <div id="vi" hidden></div><div class="msg" id="msg"></div>
        <div class="tools"><button class="tb" id="say" type="button"><span>🔊</span>Listen</button><button class="tb" id="slow" type="button"><span>🐢</span>Slowly</button><button class="tb" id="viBtn" type="button" aria-pressed="false"><span>💬</span><b class="vil">Hiện nghĩa</b></button><button class="tb" id="showme" type="button"><span>👀</span>Show me</button></div>
        <button class="primary" id="nextBtn" type="button" hidden>Next ▶</button>
        <div class="nf" id="nf"></div>
      </div>
      <div class="ov" id="factBox" hidden><div class="fc"><div class="fc-head" id="fcHead"></div><div class="fc-pic" id="fcPic"></div><span class="fc-tag" id="fcTag"></span><p class="fc-en" id="fcEn"></p><p class="fc-vi" id="fcVi"></p><div class="row" style="justify-content:center"><button class="soft" id="fcSay" type="button">🔊 Listen</button><button class="primary" id="fcClose" type="button">Keep going</button></div></div></div>
      <div class="ov" id="albumBox" hidden><div class="fc"><div class="fc-head">🌍 My fun facts</div><div id="albumGrid"></div><button class="primary" id="albumClose" type="button">Close</button></div></div>
      <div class="ov" id="pauseBox" hidden><div class="fc"><div class="fc-head">Paused</div><button class="primary" id="resume" type="button">▶ Resume</button></div></div>
      <div class="ov" id="doneBox" hidden><div class="fc"><div class="fc-head" id="doneT"></div><p class="fc-en" id="doneP" style="font-size:15px"></p><div class="endlist" id="doneList"></div><div class="row" style="justify-content:center"><button class="primary" id="again" type="button">Play again</button><button class="ghost" id="doneBack" type="button">Levels</button></div></div></div>
    </div></div>`;
  const $ = (id) => host.querySelector("#" + id);
  const cap = $("cap"), bud = $("bud"), scene = $("scene");

  // sounds (the word audio is separate and always on)
  let fxOn = true; try { fxOn = localStorage.getItem("hh.wk.fx") !== "0"; } catch (e) {}
  let ac; const tone = (f1, f2, d, type = "sine", v = .2, at = 0) => { if (!fxOn) return; try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d + .02); } catch (e) {} };
  const drawFx = () => { $("fx").textContent = fxOn ? "🔔" : "🔕"; $("fx").title = fxOn ? "Game sounds on (the word is always read)" : "Game sounds off (the word is still read)"; };
  $("fx").onclick = () => { fxOn = !fxOn; try { localStorage.setItem("hh.wk.fx", fxOn ? "1" : "0"); } catch (e) {} drawFx(); focusCap(); };
  drawFx();
  let moodT;
  const setMood = (m, ms = 900) => { clearTimeout(moodT); bud.classList.remove("happy", "hurt", "calm", "sleep"); bud.classList.add(m); if (ms) moodT = setTimeout(() => { bud.classList.remove(m); bud.classList.add("calm"); }, ms); };
  const say = (t) => { const b = $("bub"); b.textContent = t; b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop"); };

  // looks
  const drawScene = () => {
    const T = THEMES[theme];
    scene.style.background = `linear-gradient(${T.sky[0]},${T.sky[1]})`;
    $("hills").innerHTML = `${T.top || ""}<circle cx="1040" cy="40" r="20" fill="${T.sun}"/><path d="M0 150q160-60 340-30t340-20 520 10V220H0z" fill="${T.hill2}"/>${T.deco}<path d="M0 182q200-26 420-10t420-6 360 4V220H0z" fill="${T.hill}"/>`;
    $("home").innerHTML = `<svg viewBox="0 0 120 100"><path d="M14 46h92v52H14z" fill="${T.home}"/><path d="M4 50L60 8l56 42z" fill="${T.roof}"/><path d="M0 50L60 4l60 46-5 4L60 14 5 54z" fill="${T.roofTop}"/><rect class="win" x="24" y="58" width="22" height="18" rx="3"/><rect x="68" y="62" width="22" height="36" rx="3" fill="#7A4E3C"/></svg>`;
    const f = $("fall"); f.className = "fall " + T.fall; f.innerHTML = T.fall ? Array.from({ length: 18 }, (_, i) => `<i style="left:${(i * 47) % 100}%;animation-duration:${6 + (i % 5)}s;animation-delay:-${i % 7}s"></i>`).join("") : "";
    bud.querySelector("svg")?.remove(); bud.insertAdjacentHTML("beforeend", opts.petSvg(opts.outfit && opts.outfit !== "none" ? opts.outfit : T.outfit));
    host.querySelectorAll("[data-th]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.th === theme));
    if (cur && !over) newObstacle();
  };
  host.querySelector(".themes").onclick = (e) => { const b = e.target.closest("[data-th]"); if (!b) return; theme = b.dataset.th; opts.onTheme?.(theme); drawScene(); focusCap(); };
  const newObstacle = () => { const T = THEMES[theme], o = $("obst"); o.className = "obst"; o.innerHTML = `<div class="treat">${TR[T.treat]}</div>${OB[T.ob]}`; void o.offsetWidth; o.classList.add("in"); };

  // fun facts
  let unlocked = (opts.facts || []).filter((i) => FACTS[i]), rights = opts.rights || 0, afterFact = null;
  const drawNf = () => { const n = 5 - (rights % 5); $("nf").textContent = unlocked.length >= FACTS.length ? "" : `🌍 ${n} more to unlock a fun fact · ${unlocked.length}/${FACTS.length} collected`; };
  const showFact = (i, isNew) => {
    const [pic, tag, en, vi] = FACTS[i]; paused = true;
    $("fcPic").textContent = pic; $("fcTag").textContent = tag; $("fcEn").textContent = en; $("fcVi").textContent = vi;
    $("fcHead").textContent = isNew ? "New fun fact unlocked!" : "Fun fact"; $("factBox").hidden = false;
    if (isNew) [784, 988, 1175, 1568].forEach((f, k) => tone(f, f, .16, "triangle", .12, k * .08));
    $("fcSay").onclick = () => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(en); u.lang = "en-GB"; u.rate = .85; speechSynthesis.speak(u); } catch (e) {} };
  };
  const unlockFact = () => { const left = FACTS.map((f, i) => i).filter((i) => !unlocked.includes(i)); if (!left.length) return false; const i = left[Math.floor(Math.random() * left.length)]; unlocked.push(i); opts.onFact?.(unlocked.slice(), rights); drawNf(); showFact(i, true); return true; };

  // the round
  const items = opts.items.filter((it) => [...String(it[0])].some(isL));
  let queue = items.slice(), cur = null, typed = [], tries = 0, step = 0, streak = 0, best = 0, left = SECS, tick, locked = false, paused = false, over = false, missed = [];
  const letters = () => [...cur[0]].filter(isL);
  const drawTiles = (state, reveal) => {
    const L = letters(); let k = 0;
    $("tiles").innerHTML = String(cur[0]).split(" ").map((w) => `<span class="tw">${[...w].map((c) => { if (!isL(c)) return `<span class="tile p">${esc(c)}</span>`; const i = k++, t = typed[i] || ""; const cls = state ? (state[i] ? "ok" : "bad") : t ? "f" : i === typed.length ? "cur" : ""; return `<span class="tile ${cls}">${esc(state && !state[i] && reveal ? L[i] : t)}</span>`; }).join("")}</span>`).join(`<span class="gap"></span>`);
  };
  const drawProg = () => { $("prog").style.width = (step / GOAL * 100) + "%"; $("progN").textContent = `${step} / ${GOAL}`; };
  const drawTime = () => { $("tbar").style.width = (left / SECS * 100) + "%"; $("tbar").style.background = left <= 5 ? "#E8A93B" : "#5FB37C"; };
  const focusCap = () => { try { cap.focus({ preventScroll: true }); } catch (e) {} };
  const startTimer = () => { clearInterval(tick); tick = setInterval(() => { if (locked || paused || over) return; left--; drawTime(); if (left <= 0) fail("time"); }, 1000); };
  function next() {
    if (over) return; if (step >= GOAL) return goHome();
    if (!queue.length) queue = items.slice().sort(() => Math.random() - .5);
    if (!queue.length) return;
    cur = queue.shift(); opts.onShow?.(cur); typed = []; tries = 0; locked = false; left = SECS;
    $("vi").textContent = cur[1] || ""; $("nextBtn").hidden = true;
    $("msg").innerHTML = opts.isBag?.(cur[0]) ? `<span class="fromBag">🎒 From your mistake bag</span>` : ""; $("msg").className = "msg";
    newObstacle(); drawTiles(); drawTime(); setTimeout(() => opts.play(cur), 250); focusCap(); startTimer();
  }
  function check() {
    const L = letters(), st = L.map((c, i) => (typed[i] || "") === c.toLowerCase());
    if (st.every(Boolean)) return right(st);
    tries++; streak = 0;
    if (tries >= 2) return fail("wrong", st);
    drawTiles(st); tone(320, 170, .25, "sine", .2); setMood("hurt"); say("Listen again!");
    $("msg").textContent = "Fix the red boxes."; $("msg").className = "msg bad";
    setTimeout(() => { if (over) return; typed = typed.slice(0, st.indexOf(false)); drawTiles(); opts.play(cur, .7); focusCap(); }, 900);
  }
  function right(st) {
    locked = true; clearInterval(tick); drawTiles(st); streak++; best = Math.max(best, streak); step++; rights++; drawProg(); opts.onRight?.(cur);
    $("msg").innerHTML = `<b>${esc(cur[0])}</b>${cur[1] ? ` · ${esc(cur[1])}` : ""}`; $("msg").className = "msg good";
    tone(300, 900, .2, "sine", .15); bud.classList.remove("jump"); void bud.offsetWidth; bud.classList.add("jump");
    setTimeout(() => { $("obst").querySelector(".treat")?.classList.add("eaten"); [659, 988].forEach((f, i) => tone(f, f, .1, "triangle", .12, i * .06)); say(["Yum!", "Nom!", "Got it!", "Wheee!"][step % 4]); setMood("happy", 700); }, 200);
    setTimeout(() => $("obst").classList.add("out"), 420);
    const fact = rights % 5 === 0 && unlocked.length < FACTS.length;
    drawNf(); opts.onFact?.(unlocked.slice(), rights);
    setTimeout(() => { if (over) return; if (fact && unlockFact()) afterFact = next; else next(); }, 850);
  }
  function fail(why, st) {
    locked = true; clearInterval(tick); streak = 0; tone(150, 70, .25, "sine", .25); setMood("hurt", 1200); bud.classList.remove("bump"); void bud.offsetWidth; bud.classList.add("bump");
    drawTiles(st || letters().map((c, i) => (typed[i] || "") === c.toLowerCase()), true);
    say(why === "time" ? "Too slow!" : "Oops!");
    $("msg").innerHTML = `It's <b>${esc(cur[0])}</b>${cur[1] ? ` · ${esc(cur[1])}` : ""}`; $("msg").className = "msg bad"; opts.play(cur);
    if (!missed.includes(cur)) missed.push(cur); opts.onMiss?.(cur);
    queue.splice(Math.min(3, queue.length), 0, cur); // it comes back a few words later
    $("nextBtn").hidden = false;
  }
  function goHome() {
    over = true; locked = true; clearInterval(tick); $("obst").className = "obst"; say("Home! Time for bed…"); [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, f, .2, "triangle", .16, i * .1));
    setTimeout(() => { bud.classList.add("walkin"); $("bub").hidden = true; }, 700);
    setTimeout(() => { $("home").classList.add("lit"); $("zzz").hidden = false; }, 2200);
    const stars = missed.length <= 1 ? 3 : missed.length <= 4 ? 2 : 1;
    setTimeout(() => {
      $("doneT").textContent = `Home sweet home! ${"★".repeat(stars)}${"☆".repeat(3 - stars)}`;
      $("doneP").textContent = `${pet} got home with ${GOAL} words and is fast asleep.${missed.length ? " Words to practise:" : " No mistakes!"}`;
      $("doneList").innerHTML = missed.map((m, i) => `<button type="button" class="soft" data-m="${i}">🔊 ${esc(m[0])}</button>`).join("");
      $("doneBox").hidden = false;
    }, 2700);
    opts.onEnd?.({ done: true, right: step, missed, stars, bestStreak: best });
  }
  // typing: tap the boxes and type; checks by itself when every box is filled
  cap.addEventListener("input", () => {
    const add = cap.value.replace(/[^a-z]/gi, ""); cap.value = "";
    if (locked || paused || over || !cur) return; const L = letters();
    for (const ch of add) if (typed.length < L.length) { typed.push(ch.toLowerCase()); tone(1000, 1100, .03, "triangle", .018); }
    drawTiles(); if (typed.length === L.length) { locked = true; setTimeout(() => { locked = false; check(); }, 150); }
  });
  const del = () => { if (!locked && !paused && typed.length) { typed.pop(); drawTiles(); } };
  cap.addEventListener("keydown", (e) => { if (e.key === "Backspace") { e.preventDefault(); del(); } if (e.key === "Enter") { e.preventDefault(); if (!$("nextBtn").hidden) next(); } if (e.key === "Escape") setPause(true); });
  cap.addEventListener("beforeinput", (e) => { if (e.inputType === "deleteContentBackward") { e.preventDefault(); del(); } });
  $("tiles").onclick = focusCap;
  $("say").onclick = () => { if (cur) opts.play(cur); focusCap(); }; $("slow").onclick = () => { if (cur) opts.play(cur, .7); focusCap(); };
  $("viBtn").onclick = () => { $("vi").hidden = !$("vi").hidden; $("viBtn").setAttribute("aria-pressed", !$("vi").hidden); $("viBtn").querySelector(".vil").textContent = $("vi").hidden ? "Hiện nghĩa" : "Ẩn nghĩa"; focusCap(); };
  $("showme").onclick = () => { if (!locked && !paused && cur) { tries = 1; fail("wrong"); } };
  $("nextBtn").onclick = next;
  $("doneList").onclick = (e) => { const b = e.target.closest("[data-m]"); if (b) opts.play(missed[+b.dataset.m]); };
  const setPause = (p) => { if (over) return; paused = p; $("pauseBox").hidden = !p; scene.classList.toggle("idle", p); if (!p) focusCap(); };
  $("pause").onclick = () => setPause(!paused); $("resume").onclick = () => setPause(false);
  $("fcClose").onclick = () => { $("factBox").hidden = true; paused = false; const f = afterFact; afterFact = null; if (f) f(); else focusCap(); };
  $("album").onclick = () => { paused = true; $("albumGrid").innerHTML = FACTS.map((f, i) => unlocked.includes(i) ? `<button type="button" class="afc" data-f="${i}"><span>${f[0]}</span><small>${esc(f[1])}</small></button>` : `<span class="afc lockd"><span>?</span><small>Locked</small></span>`).join(""); $("albumBox").hidden = false; };
  $("albumGrid").onclick = (e) => { const b = e.target.closest("[data-f]"); if (b) { $("albumBox").hidden = true; showFact(+b.dataset.f, false); } };
  $("albumClose").onclick = () => { $("albumBox").hidden = true; paused = false; focusCap(); };
  const exit = () => { if (!over && step) opts.onEnd?.({ done: false, right: step, missed, stars: 0, bestStreak: best }); over = true; clearInterval(tick); cleanup(); opts.onExit?.(); };
  $("wkExit").onclick = exit; $("doneBack").onclick = exit;
  $("again").onclick = () => { over = true; clearInterval(tick); cleanup(); opts.onAgain?.(); };
  const onVis = () => { if (document.hidden && !over) setPause(true); };
  const onHash = () => { if (!location.hash.startsWith("#/pet")) { over = true; clearInterval(tick); cleanup(); } };
  document.addEventListener("visibilitychange", onVis); window.addEventListener("hashchange", onHash);
  const cleanup = () => { document.removeEventListener("visibilitychange", onVis); window.removeEventListener("hashchange", onHash); };
  if (/\.test$/.test(location.hostname)) window.__wkCur = () => cur && cur[0]; // local test page only
  drawScene(); drawProg(); drawNf();
  if (!items.length) { $("msg").textContent = "No words here yet."; return; }
  next();
}
