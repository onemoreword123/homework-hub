// "Listen and type" (Levels 1–2), winter walk look: each right answer = the pet jumps over an obstacle and grabs a cookie.
// GOAL right answers and the pet walks home and sleeps. Letter boxes check themselves when full (no Enter, easy on phones).
// Every 5 right answers (counted across rounds) unlocks a fun fact (English + Vietnamese), kept in the pet save.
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

const CSS = `#pg .wk .bar1{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px}
#pg .wk .bar1 h1{font-size:30px;margin-right:auto}
#pg .wk .chip{background:#fff;border:2px solid #D9E6EE;border-radius:999px;padding:6px 12px;font-weight:800;font-size:14px;color:#4A5A66}
#pg .wk .chip b{color:#E8743B}
#pg .wk .albumbtn{background:linear-gradient(90deg,#FDE6EE,#FFF3C4);color:#8C2550;border:2px solid #F3B7CB;font-size:14px;min-height:38px;padding:6px 14px}#pg .wk .albumbtn b{color:#5E4200}
#pg .wk #steps{display:flex;align-items:center;gap:5px;margin:0 0 8px}
#pg .wk #steps i{flex:1;height:8px;border-radius:9px;background:#DCE6EC}#pg .wk #steps i.done{background:#7CC4E8}#pg .wk #steps i.now{background:#B9DFF2;box-shadow:0 0 0 2px #7CC4E8}#pg .wk #steps b{font-size:18px}
#pg .wk #scene{position:relative;height:240px;border-radius:24px 24px 0 0;overflow:hidden;border:3px solid #fff;border-bottom:0;background:linear-gradient(#B9CCEB,#DDE8F6 55%,#F4E9F1)}
#pg .wk .snow i{position:absolute;top:-10px;border-radius:50%;background:#fff;opacity:.9;animation:sn linear infinite}@keyframes sn{to{transform:translate(20px,260px)}}
#pg .wk #world{position:absolute;inset:0;transition:transform .9s ease-out;transform:translateX(calc(var(--x,0px) * .3))}
#pg .wk .hills{position:absolute;left:-40px;right:-700px;bottom:0;height:100%}
#pg .wk .ground{position:absolute;left:0;right:0;bottom:0;height:34px;background:#fff;border-top:3px solid #E3EEF6}
#pg .wk .moon{position:absolute;right:14%;top:22px;width:36px;height:36px;border-radius:50%;background:#FFF7E6;box-shadow:0 0 0 8px rgba(255,247,230,.35)}
#pg .wk .bud{position:absolute;left:14%;bottom:24px;width:110px;z-index:3;transition:left 1.6s ease-in-out,opacity .5s}
#pg .wk .bud .pet{width:110px;height:114px}
#pg .wk .bud.jump{animation:b-jump .5s cubic-bezier(.3,.7,.4,1)}@keyframes b-jump{0%{transform:translateY(0)}45%{transform:translateY(-92px) rotate(-6deg)}100%{transform:translateY(0)}}
#pg .wk .bud.bump{animation:b-bump .5s}@keyframes b-bump{30%{transform:translateX(16px) rotate(8deg)}60%{transform:translateX(-8px) rotate(-6deg)}}
#pg .wk .bud.walkin{left:73%;opacity:0;transition:left 1.6s ease-in-out,opacity .4s 1.5s}
#pg .wk .bub2{position:absolute;left:calc(14% + 96px);bottom:120px;z-index:4;background:#fff;border-radius:14px;padding:5px 11px;font-weight:800;font-size:13px;box-shadow:0 6px 14px -10px rgba(31,61,46,.5)}
#pg .wk .bub2.pop{animation:pg-pop .3s}
#pg .wk .obst{position:absolute;bottom:30px;left:110%;width:62px;z-index:2;transition:none}
#pg .wk .obst svg{width:100%;display:block}
#pg .wk .obst.in{left:44%;transition:left .45s ease-out}
#pg .wk .obst.in.out{left:-20%;transition:left .5s ease-in}
#pg .wk .treat{width:26px;margin:0 auto -4px;animation:t-bob 1.6s ease-in-out infinite}@keyframes t-bob{50%{transform:translateY(-5px)}}
#pg .wk .treat.eaten{animation:t-eat .35s forwards}@keyframes t-eat{to{transform:translate(-40px,-30px) scale(0);opacity:0}}
#pg .wk .home{position:absolute;bottom:28px;left:110%;width:130px;z-index:1;transition:left 1.3s ease-out}
#pg .wk .home.in{left:66%}
#pg .wk .home .win{fill:#5A6C8A;transition:fill .6s}#pg .wk .home.lit .win{fill:#FFD983}
#pg .wk #zzz{position:absolute;left:calc(66% + 90px);bottom:150px;font:800 22px Fraunces,serif;color:#5A6C8A;animation:pg-zz 2s ease-in-out infinite;z-index:4}
#pg .wk .board{background:#FFFEFB;border:3px solid #fff;border-top:0;border-radius:0 0 24px 24px;padding:12px 14px 14px;box-shadow:0 14px 30px -20px rgba(40,60,90,.45);display:flex;flex-direction:column;gap:10px;align-items:center}
#pg .wk #vine{width:100%;display:flex;align-items:center;gap:8px}
#pg .wk #vine .stem{flex:1;height:5px;border-radius:9px;background:#BFD9E8;display:flex;justify-content:space-around;align-items:center}
#pg .wk #vine .lf{width:12px;height:12px;border-radius:50%;background:#7CC4E8;transition:transform .4s,opacity .4s,background .4s}
#pg .wk #vine .lf.gone{opacity:0;transform:translateY(18px) scale(.4)}
#pg .wk #vine.hot .lf{background:#E8A93B}
#pg .wk .row2{display:flex;align-items:center;gap:10px;flex-wrap:wrap;justify-content:center}
#pg .wk #vi{font-weight:700;color:#55665B;background:#EEF5FA;border-radius:999px;padding:3px 12px;font-size:14px}
#pg .wk .vi-toggle{font-size:13px;font-weight:700;color:var(--muted)}
#pg .wk #tiles{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 3px;cursor:text;padding:2px;min-height:48px}
#pg .wk .tw{display:flex;gap:5px}#pg .wk .gap{width:14px}
#pg .wk .tile{width:38px;height:46px;border-radius:12px;background:#fff;border:2.5px solid #D9E6EE;display:grid;place-items:center;font:800 23px Mulish,sans-serif;color:#1F3D2E;box-shadow:inset 0 -4px 0 #EEF4F8}
#pg .wk .tile.punct{width:14px;border:0;background:none;box-shadow:none;color:#8FA596}
#pg .wk .tile.fill{border-color:#9CC9E2;animation:t-pop .15s}@keyframes t-pop{50%{transform:scale(1.12)}}
#pg .wk .tile.cursor{border-color:#5BA8D6;box-shadow:inset 0 -4px 0 #EEF4F8,0 0 0 4px rgba(91,168,214,.22)}
#pg .wk .tile.cursor:after{content:"";width:3px;height:22px;background:#5BA8D6;border-radius:2px;animation:t-blink 1s steps(1) infinite}@keyframes t-blink{50%{opacity:0}}
#pg .wk .tile.hint{background:#FFF3C4;border-color:#EDCB57}
#pg .wk .tile.ok{background:#E3F5E8;border-color:#5FB37C;color:#256B40;animation:t-flip .3s calc(var(--d) * .5) both}
#pg .wk .tile.bad{background:#FDECE8;border-color:#D65C48;color:#A33A28;animation:t-flip .45s var(--d) both}
@keyframes t-flip{50%{transform:rotateX(90deg)}}
@media(max-width:560px){#pg .wk .tile{width:27px;height:36px;font-size:17px;border-radius:9px;border-width:2px}#pg .wk .tw{gap:3px}#pg .wk .gap{width:8px}#pg .wk #scene{height:200px}#pg .wk .bud,#pg .wk .bud .pet{width:90px}#pg .wk .bud .pet{height:94px}#pg .wk .bub2{left:calc(14% + 78px);bottom:100px}#pg .wk .home{width:105px}#pg .wk .bar1 h1{font-size:24px}}
#pg .wk #cap{position:absolute;left:0;bottom:0;width:1px;height:1px;opacity:0;font-size:16px;border:0;padding:0}
#pg .wk .msg{min-height:1.3em;font-weight:800;color:var(--muted);text-align:center;font-size:14.5px}#pg .wk .msg.good{color:#2E8A4F}#pg .wk .msg.bad{color:#C2412F}
#pg .wk .tools{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;width:100%;max-width:520px}
#pg .wk .tb{min-height:44px;padding:6px 4px;font-size:14px;background:#EEF5FA;color:#2C4A5E;border:2px solid #D2E4EF}
#pg .wk #nextBtn{justify-content:center;width:100%;max-width:520px;font-size:18px;min-height:52px}
#pg .wk .nextfact{font-size:12.5px;font-weight:700;color:#B5477A}
#pg .wk #factBox,#pg .wk #albumBox,#pg .wk #doneBox{position:absolute;inset:0;z-index:8;display:grid;place-items:center;background:rgba(31,45,60,.35);padding:12px;border-radius:24px}
#pg .wk #factBox[hidden],#pg .wk #albumBox[hidden],#pg .wk #doneBox[hidden]{display:none}#pg .wk #doneBox{place-items:end center;padding-bottom:18px;background:linear-gradient(rgba(31,45,60,0) 40%,rgba(31,45,60,.3))}
#pg .wk .fc{width:min(420px,100%);background:linear-gradient(#FFF8FB,#fff 40%);border:3px solid #F7C6D6;border-radius:26px;padding:16px 18px;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;box-shadow:0 30px 60px -30px rgba(0,0,0,.5);animation:pg-pop .4s cubic-bezier(.2,1.5,.4,1)}
#pg .wk .fc-head{font:800 19px Fraunces,serif;color:#8C2550}
#pg .wk .fc-pic{font-size:56px;line-height:1;width:96px;height:96px;display:grid;place-items:center;border-radius:50%;background:radial-gradient(#FFF3C4,#FDE6EE)}
#pg .wk #factBox.new .fc-pic{animation:fc-spin .9s cubic-bezier(.3,1.5,.5,1)}@keyframes fc-spin{0%{transform:scale(.2) rotate(-90deg)}100%{transform:none}}
#pg .wk .fc-tag{font-size:12px;font-weight:800;color:#fff;background:#D9567F;border-radius:999px;padding:3px 12px}
#pg .wk .fc-en{font:700 18px/1.4 Mulish,sans-serif;margin:2px 0 0}
#pg .wk .fc-vi{font-size:14.5px;color:#6B6F66;font-style:italic;margin:0;border-top:1.5px dashed #F3B7CB;padding-top:8px}
#pg .wk #albumGrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;width:100%;max-height:50vh;overflow:auto}
#pg .wk .afc{min-height:auto;display:flex;flex-direction:column;align-items:center;gap:2px;padding:7px 3px;border-radius:14px;background:#FFF3F7;border:2px solid #F7C6D6;color:#8C2550;font-size:11.5px}
#pg .wk .afc span{font-size:28px;line-height:1.1}#pg .wk .afc.lockd{background:#F2F2EE;border-color:#E2E2DC;color:#A0A39C}#pg .wk .afc.lockd span{font:800 22px Fraunces,serif}

#pg .wk #doneBox{place-items:end center;padding-bottom:18px;background:linear-gradient(rgba(31,45,60,0) 40%,rgba(31,45,60,.3))}
#pg .wk .bar1 .ghost{min-height:38px;padding:6px 14px;font-size:14px}
#pg .wk #pauseBox{position:absolute;inset:0;z-index:9;display:grid;place-items:center;background:rgba(221,232,246,.85);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px);border-radius:24px}
#pg .wk #pauseBox[hidden]{display:none}
#pg .wk .fromBag{font-size:12.5px;font-weight:800;color:#8A5A00;background:#FFF0BF;border-radius:999px;padding:3px 10px}
#pg .wk .endlist{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-height:28vh;overflow:auto}
#pg .wk .endlist button{min-height:36px;padding:4px 12px;font-size:13.5px}
#pg .wk .idle .snow i{animation-play-state:paused}
`;
const SCENE = `<div id="scene" class="calm"><div class="moon"></div>
<div id="world"><svg class="hills" viewBox="0 0 1200 240" preserveAspectRatio="xMinYMax slice" aria-hidden="true"><path d="M0 170q150-90 320-50t300-30 300 10 280-20V240H0z" fill="#E6EEF8"/><path d="M0 196q180-50 360-20t340-10 300 6 200-10V240H0z" fill="#F4F8FC"/><g transform="translate(90 178) scale(0.9)"><path d="M0-46L-14-22h7L-18-4h36L7-22h7z" fill="#6E9C86"/><path d="M0-46l-6 10q3 2 6-1q3 3 6 1zM-10-26q4 3 7 0q3 3 6 0q3 3 7 0l-3-4H-7zM-15-8q5 3 9 0q4 3 8 0q4 3 8 0q4 3 5 0l-2-4h-26z" fill="#fff"/><rect x="-2" y="-4" width="4" height="6" fill="#8A6A4F"/></g><g transform="translate(130 178) scale(0.9)"><path d="M0-46L-14-22h7L-18-4h36L7-22h7z" fill="#6E9C86"/><path d="M0-46l-6 10q3 2 6-1q3 3 6 1zM-10-26q4 3 7 0q3 3 6 0q3 3 7 0l-3-4H-7zM-15-8q5 3 9 0q4 3 8 0q4 3 8 0q4 3 5 0l-2-4h-26z" fill="#fff"/><rect x="-2" y="-4" width="4" height="6" fill="#8A6A4F"/></g><g transform="translate(420 178) scale(0.9)"><path d="M0-46L-14-22h7L-18-4h36L7-22h7z" fill="#6E9C86"/><path d="M0-46l-6 10q3 2 6-1q3 3 6 1zM-10-26q4 3 7 0q3 3 6 0q3 3 7 0l-3-4H-7zM-15-8q5 3 9 0q4 3 8 0q4 3 8 0q4 3 5 0l-2-4h-26z" fill="#fff"/><rect x="-2" y="-4" width="4" height="6" fill="#8A6A4F"/></g><g transform="translate(470 178) scale(0.9)"><path d="M0-46L-14-22h7L-18-4h36L7-22h7z" fill="#6E9C86"/><path d="M0-46l-6 10q3 2 6-1q3 3 6 1zM-10-26q4 3 7 0q3 3 6 0q3 3 7 0l-3-4H-7zM-15-8q5 3 9 0q4 3 8 0q4 3 8 0q4 3 5 0l-2-4h-26z" fill="#fff"/><rect x="-2" y="-4" width="4" height="6" fill="#8A6A4F"/></g><g transform="translate(760 178) scale(0.9)"><path d="M0-46L-14-22h7L-18-4h36L7-22h7z" fill="#6E9C86"/><path d="M0-46l-6 10q3 2 6-1q3 3 6 1zM-10-26q4 3 7 0q3 3 6 0q3 3 7 0l-3-4H-7zM-15-8q5 3 9 0q4 3 8 0q4 3 8 0q4 3 5 0l-2-4h-26z" fill="#fff"/><rect x="-2" y="-4" width="4" height="6" fill="#8A6A4F"/></g><g transform="translate(800 178) scale(0.9)"><path d="M0-46L-14-22h7L-18-4h36L7-22h7z" fill="#6E9C86"/><path d="M0-46l-6 10q3 2 6-1q3 3 6 1zM-10-26q4 3 7 0q3 3 6 0q3 3 7 0l-3-4H-7zM-15-8q5 3 9 0q4 3 8 0q4 3 8 0q4 3 5 0l-2-4h-26z" fill="#fff"/><rect x="-2" y="-4" width="4" height="6" fill="#8A6A4F"/></g><g transform="translate(1080 178) scale(0.9)"><path d="M0-46L-14-22h7L-18-4h36L7-22h7z" fill="#6E9C86"/><path d="M0-46l-6 10q3 2 6-1q3 3 6 1zM-10-26q4 3 7 0q3 3 6 0q3 3 7 0l-3-4H-7zM-15-8q5 3 9 0q4 3 8 0q4 3 8 0q4 3 5 0l-2-4h-26z" fill="#fff"/><rect x="-2" y="-4" width="4" height="6" fill="#8A6A4F"/></g><g transform="translate(250 200) scale(1.15)"><path d="M0-46L-14-22h7L-18-4h36L7-22h7z" fill="#4F8C6E"/><path d="M0-46l-6 10q3 2 6-1q3 3 6 1zM-10-26q4 3 7 0q3 3 6 0q3 3 7 0l-3-4H-7zM-15-8q5 3 9 0q4 3 8 0q4 3 8 0q4 3 5 0l-2-4h-26z" fill="#fff"/><rect x="-2" y="-4" width="4" height="6" fill="#8A6A4F"/></g><g transform="translate(620 200) scale(1.15)"><path d="M0-46L-14-22h7L-18-4h36L7-22h7z" fill="#4F8C6E"/><path d="M0-46l-6 10q3 2 6-1q3 3 6 1zM-10-26q4 3 7 0q3 3 6 0q3 3 7 0l-3-4H-7zM-15-8q5 3 9 0q4 3 8 0q4 3 8 0q4 3 5 0l-2-4h-26z" fill="#fff"/><rect x="-2" y="-4" width="4" height="6" fill="#8A6A4F"/></g><g transform="translate(980 200) scale(1.15)"><path d="M0-46L-14-22h7L-18-4h36L7-22h7z" fill="#4F8C6E"/><path d="M0-46l-6 10q3 2 6-1q3 3 6 1zM-10-26q4 3 7 0q3 3 6 0q3 3 7 0l-3-4H-7zM-15-8q5 3 9 0q4 3 8 0q4 3 8 0q4 3 5 0l-2-4h-26z" fill="#fff"/><rect x="-2" y="-4" width="4" height="6" fill="#8A6A4F"/></g></svg></div>
<div class="snow"><i style="left:30%;animation-duration:9.6s;animation-delay:-1.3s;width:6px;height:3px"></i><i style="left:77%;animation-duration:6.1s;animation-delay:-8.4s;width:5px;height:4px"></i><i style="left:24%;animation-duration:12.0s;animation-delay:-4.7s;width:6px;height:6px"></i><i style="left:81%;animation-duration:11.2s;animation-delay:-2.3s;width:4px;height:6px"></i><i style="left:94%;animation-duration:6.1s;animation-delay:-7.8s;width:4px;height:3px"></i><i style="left:38%;animation-duration:10.7s;animation-delay:-8.2s;width:5px;height:6px"></i><i style="left:76%;animation-duration:10.3s;animation-delay:-8.8s;width:6px;height:6px"></i><i style="left:93%;animation-duration:10.8s;animation-delay:-4.4s;width:4px;height:5px"></i><i style="left:12%;animation-duration:6.2s;animation-delay:-4.9s;width:5px;height:6px"></i><i style="left:99%;animation-duration:9.8s;animation-delay:-3.0s;width:6px;height:5px"></i><i style="left:68%;animation-duration:9.5s;animation-delay:-5.8s;width:5px;height:3px"></i><i style="left:35%;animation-duration:11.9s;animation-delay:-6.7s;width:4px;height:5px"></i><i style="left:69%;animation-duration:11.4s;animation-delay:-5.7s;width:4px;height:5px"></i><i style="left:36%;animation-duration:6.7s;animation-delay:-4.8s;width:6px;height:3px"></i><i style="left:44%;animation-duration:10.8s;animation-delay:-4.1s;width:4px;height:3px"></i><i style="left:37%;animation-duration:8.6s;animation-delay:-4.2s;width:3px;height:3px"></i><i style="left:77%;animation-duration:9.7s;animation-delay:-0.4s;width:5px;height:5px"></i><i style="left:64%;animation-duration:7.4s;animation-delay:-0.4s;width:3px;height:3px"></i><i style="left:13%;animation-duration:9.6s;animation-delay:-0.3s;width:4px;height:6px"></i><i style="left:37%;animation-duration:9.7s;animation-delay:-1.6s;width:3px;height:5px"></i><i style="left:40%;animation-duration:8.2s;animation-delay:-1.4s;width:6px;height:6px"></i><i style="left:58%;animation-duration:11.2s;animation-delay:-3.9s;width:3px;height:5px"></i><i style="left:55%;animation-duration:9.8s;animation-delay:-7.2s;width:5px;height:6px"></i><i style="left:33%;animation-duration:9.1s;animation-delay:-5.5s;width:3px;height:6px"></i><i style="left:74%;animation-duration:7.9s;animation-delay:-3.8s;width:4px;height:3px"></i><i style="left:81%;animation-duration:9.8s;animation-delay:-4.7s;width:5px;height:5px"></i><i style="left:94%;animation-duration:8.9s;animation-delay:-5.9s;width:3px;height:5px"></i><i style="left:32%;animation-duration:9.8s;animation-delay:-3.0s;width:5px;height:4px"></i><i style="left:46%;animation-duration:7.1s;animation-delay:-7.6s;width:5px;height:5px"></i><i style="left:100%;animation-duration:8.3s;animation-delay:-7.7s;width:3px;height:4px"></i><i style="left:39%;animation-duration:9.0s;animation-delay:-6.5s;width:5px;height:4px"></i><i style="left:41%;animation-duration:7.1s;animation-delay:-4.4s;width:3px;height:3px"></i><i style="left:76%;animation-duration:7.9s;animation-delay:-3.3s;width:4px;height:6px"></i><i style="left:21%;animation-duration:6.5s;animation-delay:-7.4s;width:4px;height:6px"></i><i style="left:34%;animation-duration:7.4s;animation-delay:-1.2s;width:4px;height:5px"></i><i style="left:73%;animation-duration:7.1s;animation-delay:-2.8s;width:3px;height:5px"></i><i style="left:75%;animation-duration:6.8s;animation-delay:-2.9s;width:5px;height:6px"></i><i style="left:44%;animation-duration:9.8s;animation-delay:-2.9s;width:6px;height:3px"></i><i style="left:52%;animation-duration:6.9s;animation-delay:-0.0s;width:6px;height:4px"></i><i style="left:4%;animation-duration:10.5s;animation-delay:-8.4s;width:5px;height:5px"></i></div>
<div class="ground"></div>
<div class="home" id="home"><svg viewBox="0 0 130 120" aria-hidden="true"><path d="M14 60h102v56H14z" fill="#C98A6A"/><path d="M4 64L65 14l61 50z" fill="#8C5D48"/><path d="M0 64L65 8l65 56-6 5L65 20 6 69z" fill="#fff"/><rect x="84" y="20" width="14" height="24" fill="#9A6B54"/><path d="M82 20h18v-5H82z" fill="#fff"/><rect class="win" x="26" y="74" width="26" height="22" rx="3"/><path d="M39 74v22M26 85h26" stroke="#C98A6A" stroke-width="3"/><rect x="72" y="78" width="26" height="38" rx="4" fill="#7A4E3C"/><circle cx="92" cy="98" r="2.5" fill="#F2B544"/><path d="M14 116h102" stroke="#fff" stroke-width="6"/></svg></div>
<div class="obst" id="obst"></div>
<div class="bud" id="bud"></div><div class="bub2" id="bub">Let's walk home!</div><div id="zzz" hidden>z z z</div>
</div>`;
const BOARD = `<div class="board">
<div id="vine" aria-label="Time left"><span>⏳</span><span class="stem"><span class="lf" style="--i:0"></span><span class="lf" style="--i:1"></span><span class="lf" style="--i:2"></span><span class="lf" style="--i:3"></span><span class="lf" style="--i:4"></span><span class="lf" style="--i:5"></span><span class="lf" style="--i:6"></span><span class="lf" style="--i:7"></span><span class="lf" style="--i:8"></span><span class="lf" style="--i:9"></span></span></div>
<div class="row2"><label class="vi-toggle"><input type="checkbox" id="showVi"> Show the meaning</label><span id="vi" hidden></span></div>
<div id="tiles" aria-label="Your answer" role="textbox"></div>
<input id="cap" type="text" inputmode="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="next" aria-label="Type what you hear">
<div class="msg" id="msg"></div>
<div class="tools"><button class="tb" id="say" type="button">🔊 Listen</button><button class="tb" id="slow" type="button">🐢 Slowly</button><button class="tb" id="hint" type="button">💡 Hint</button><button class="tb" id="idk" type="button">🤔 Show me</button></div>
<button class="primary" id="nextBtn" type="button" hidden>Next ▶</button>
<div class="nextfact" id="nextFact"></div>
</div>
`;
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const isL = (c) => /[a-z]/i.test(c);
const OBST = [
  `<svg viewBox="0 0 60 70"><circle cx="30" cy="50" r="18" fill="#fff" stroke="#C9DDEA" stroke-width="2"/><circle cx="30" cy="24" r="12" fill="#fff" stroke="#C9DDEA" stroke-width="2"/><circle cx="26" cy="22" r="1.6" fill="#333"/><circle cx="34" cy="22" r="1.6" fill="#333"/><path d="M30 25l8 2-8 2z" fill="#F08A4B"/><path d="M19 33q11 5 22 0" stroke="#E5484D" stroke-width="4" fill="none"/></svg>`,
  `<svg viewBox="0 0 70 50"><path d="M6 46q2-24 22-28q20-6 34 10q6 8 2 18z" fill="#A7B3BE" stroke="#8796A3" stroke-width="2"/><path d="M12 26q16-14 44-4q-6-8-22-10q-16 2-22 14z" fill="#fff"/></svg>`,
  `<svg viewBox="0 0 76 40"><rect x="4" y="14" width="66" height="22" rx="11" fill="#9A6B45" stroke="#7A5233" stroke-width="2"/><ellipse cx="66" cy="25" rx="8" ry="11" fill="#C99A6A" stroke="#7A5233" stroke-width="2"/><path d="M8 14q30-12 60 0z" fill="#fff"/></svg>`,
  `<svg viewBox="0 0 60 56"><path d="M8 52h44l-6-44H14z" fill="#CDEBFA" stroke="#9BCDEB" stroke-width="2"/><path d="M18 14l4 30M32 12l-2 34" stroke="#fff" stroke-width="3" opacity=".8"/></svg>`,
];
const TREAT = `<svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="11" fill="#E9B46A" stroke="#B9813F" stroke-width="2"/><circle cx="11" cy="12" r="1.8" fill="#6E4A2F"/><circle cx="18" cy="17" r="1.8" fill="#6E4A2F"/><circle cx="17" cy="10" r="1.4" fill="#6E4A2F"/></svg>`;

/**
 * opts: { items: [[text, vi, lv, ipa, audio, …]] in play order, goal, secs, title, petSvg, petName, play(item, rate),
 *         isBag(text) → bool, onRight(item), onMiss(item), facts: [unlocked ids], rights (total right answers so far),
 *         onFact(ids, rights), onEnd({ done, right, missed:[item], stars, bestStreak }), onExit() }
 */
export function playWalk(host, opts) {
  if (!document.getElementById("wk-css")) { const s = document.createElement("style"); s.id = "wk-css"; s.textContent = CSS; document.head.appendChild(s); }
  const GOAL = opts.goal || 15, SECS = opts.secs || 20, pet = opts.petName || "Bud";
  host.innerHTML = `<div class="wk"><div class="bar1"><h1>${esc(opts.title || "Listen and type")}</h1><span class="chip">🔥 <b id="streak">0</b></span><button type="button" class="albumbtn" id="album">🌍 Fun facts <b id="albumN"></b></button><button type="button" class="ghost" id="wkFx" aria-pressed="true">🔔 Sounds</button><button type="button" class="ghost" id="wkPause">⏸ Pause</button><button type="button" class="ghost" id="wkExit">← Levels</button></div>
    <div id="steps" aria-label="Steps to home"></div>
    <div style="position:relative">${SCENE}${BOARD}
      <div id="factBox" hidden><div class="fc"><div class="fc-head" id="fcHead"></div><div class="fc-pic" id="fcPic"></div><span class="fc-tag" id="fcTag"></span><p class="fc-en" id="fcEn"></p><p class="fc-vi" id="fcVi"></p><div class="row" style="justify-content:center"><button class="soft" id="fcSay" type="button">🔊 Listen</button><button class="primary" id="fcClose" type="button">Cool! Keep going</button></div></div></div>
      <div id="albumBox" hidden><div class="fc"><div class="fc-head">🌍 My fun facts</div><div id="albumGrid"></div><button class="primary" id="albumClose" type="button">Close</button></div></div>
      <div id="pauseBox" hidden><div class="fc"><div class="fc-head">Paused</div><p class="fc-en">${esc(pet)} is waiting in the snow.</p><button class="primary" id="resume" type="button">▶ Resume</button></div></div>
      <div id="doneBox" hidden><div class="fc"><div class="fc-head" id="doneT"></div><p class="fc-en" id="doneP"></p><div class="endlist" id="doneList"></div><div class="row" style="justify-content:center"><button class="primary" id="again" type="button">Play again</button><button class="ghost" id="doneBack" type="button">Levels</button></div></div></div>
    </div></div>`;
  const $ = (id) => host.querySelector("#" + id);
  const scene = $("scene"), bud = $("bud"), cap = $("cap");
  bud.insertAdjacentHTML("beforeend", opts.petSvg);
  $("bub").textContent = "Let's walk home!";

  let fxOn = true; try { fxOn = localStorage.getItem("hh.wk.fx") !== "0"; } catch (e) {}
  let ac; const tone = (f1, f2, d, type = "sine", v = .2, at = 0) => { if (!fxOn) return; try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d + .02); } catch (e) {} };
  const SFX = { key: () => tone(900 + Math.random() * 300, 1000, .03, "triangle", .018), back: () => tone(500, 400, .04, "triangle", .015), jump: () => tone(300, 900, .25, "sine", .18), land: () => tone(200, 120, .1, "triangle", .15), yum: () => [659, 784, 1047].forEach((f, i) => tone(f, f, .14, "triangle", .15, i * .07)), oops: () => tone(320, 170, .3, "sine", .22), bump: () => tone(150, 70, .25, "sine", .3), hint: () => tone(1200, 1600, .12, "sine", .1), home: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, f, .22, "triangle", .18, i * .12)) };
  let moodT;
  const setMood = (m, ms = 1100) => { clearTimeout(moodT); scene.classList.remove("happy", "hurt", "calm", "sleep"); scene.classList.add(m); if (ms) moodT = setTimeout(() => { scene.classList.remove(m); scene.classList.add("calm"); }, ms); };
  const say = (t) => { const b = $("bub"); b.textContent = t; b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop"); };

  // fun facts
  let unlocked = (opts.facts || []).filter((i) => FACTS[i]), rights = opts.rights || 0;
  const drawFx = () => { $("wkFx").textContent = fxOn ? "🔔 Sounds" : "🔕 Sounds off"; $("wkFx").setAttribute("aria-pressed", fxOn); $("wkFx").title = "Game sounds (the word is still read aloud)"; };
  $("wkFx").onclick = () => { fxOn = !fxOn; try { localStorage.setItem("hh.wk.fx", fxOn ? "1" : "0"); } catch (e) {} drawFx(); };
  drawFx();
  const drawAlbum = () => { $("albumN").textContent = `${unlocked.length} / ${FACTS.length}`; };
  const drawNextFact = () => { const n = 5 - (rights % 5); $("nextFact").textContent = unlocked.length >= FACTS.length ? "You've unlocked every fun fact!" : `${n} more right answer${n === 1 ? "" : "s"} to unlock a fun fact from around the world`; };
  let afterFact = null;
  const showFact = (i, isNew) => {
    const [pic, tag, en, vi] = FACTS[i]; paused = true;
    $("fcPic").textContent = pic; $("fcTag").textContent = tag; $("fcEn").textContent = en; $("fcVi").textContent = vi;
    $("fcHead").textContent = isNew ? "New fun fact unlocked!" : `Fun fact · ${tag}`;
    $("factBox").hidden = false; $("factBox").classList.toggle("new", !!isNew);
    if (isNew) [784, 988, 1175, 1568].forEach((f, k) => tone(f, f, .18, "triangle", .14, k * .09));
    $("fcSay").onclick = () => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(en); u.lang = "en-GB"; u.rate = .85; speechSynthesis.speak(u); } catch (e) {} };
  };
  const unlockFact = () => { const left = FACTS.map((f, i) => i).filter((i) => !unlocked.includes(i)); if (!left.length) return false; const i = left[Math.floor(Math.random() * left.length)]; unlocked.push(i); opts.onFact?.(unlocked.slice(), rights); drawAlbum(); showFact(i, true); return true; };

  // round
  const items = opts.items.filter((it) => [...String(it[0])].some(isL));
  let queue = items.slice(), cur, typed = [], hintsUsed = 0, tries = 0, step = 0, streak = 0, best = 0, left = SECS, tick, locked = false, paused = false, over = false, missed = [], seen = [];
  const letters = () => [...cur[0]].filter(isL);
  const drawTiles = (state, reveal) => {
    const L = letters(); let k = 0;
    $("tiles").innerHTML = String(cur[0]).split(" ").map((w) => `<span class="tw">${[...w].map((c) => {
      if (!isL(c)) return `<span class="tile punct">${esc(c)}</span>`;
      const i = k++, t = typed[i] || "", cls = state ? (state[i] ? "ok" : "bad") : i < hintsUsed ? "hint" : t ? "fill" : i === typed.length ? "cursor" : "";
      return `<span class="tile ${cls}" style="--d:${i * 35}ms">${esc(state && !state[i] && reveal ? L[i] : t)}</span>`;
    }).join("")}</span>`).join(`<span class="gap"></span>`);
  };
  const drawHud = () => {
    $("steps").innerHTML = Array.from({ length: GOAL }, (_, i) => `<i class="${i < step ? "done" : i === step ? "now" : ""}"></i>`).join("") + `<b>🏠</b>`;
    $("streak").textContent = streak;
    const lv = [...host.querySelectorAll("#vine .lf")]; lv.forEach((l, i) => l.classList.toggle("gone", i >= Math.ceil(left / SECS * lv.length)));
    $("vine").classList.toggle("hot", left <= 5);
  };
  const newObstacle = () => { const o = $("obst"); o.className = "obst"; o.innerHTML = `<div class="treat">${TREAT}</div>${OBST[step % OBST.length]}`; void o.offsetWidth; o.classList.add("in"); };
  const focusCap = () => { try { cap.focus({ preventScroll: true }); } catch (e) {} };
  const startTimer = () => { clearInterval(tick); tick = setInterval(() => { if (locked || paused || over) return; left--; drawHud(); if (left <= 0) fail("time"); }, 1000); };
  function next() {
    if (over) return; if (step >= GOAL) return goHome();
    if (!queue.length) queue = items.slice().sort(() => Math.random() - .5);
    if (!queue.length) return;
    cur = queue.shift(); typed = []; hintsUsed = 0; tries = 0; locked = false; left = SECS;
    $("vi").textContent = cur[1] || ""; $("nextBtn").hidden = true;
    $("msg").innerHTML = opts.isBag?.(cur[0]) ? `<span class="fromBag">🎒 From your mistake bag</span>` : "Listen and type. It checks by itself when every box is filled."; $("msg").className = "msg";
    newObstacle(); drawTiles(); drawHud(); setTimeout(() => opts.play(cur), 300); focusCap(); startTimer();
  }
  function check() {
    const L = letters(), state = L.map((c, i) => (typed[i] || "") === c.toLowerCase());
    if (state.every(Boolean)) return right(state);
    tries++; streak = 0; drawHud();
    if (tries >= 2) return fail("wrong", state);
    drawTiles(state); SFX.oops(); setMood("hurt", 900); say("Hmm, listen again!");
    $("msg").textContent = "Red boxes are wrong. Fix them!"; $("msg").className = "msg bad";
    setTimeout(() => { if (over) return; typed = typed.slice(0, state.indexOf(false)); drawTiles(); opts.play(cur, .7); focusCap(); }, 1000);
  }
  function right(state) {
    locked = true; clearInterval(tick); drawTiles(state); streak++; best = Math.max(best, streak); step++; rights++; seen.push(cur); drawHud();
    opts.onRight?.(cur);
    $("msg").innerHTML = `<b>${esc(cur[0])}</b>${cur[1] ? ` · ${esc(cur[1])}` : ""}`; $("msg").className = "msg good";
    SFX.jump(); bud.classList.remove("jump"); void bud.offsetWidth; bud.classList.add("jump");
    setTimeout(() => { $("obst").querySelector(".treat")?.classList.add("eaten"); SFX.yum(); say(["Yum!", "Nom!", "Wheee!", "Got it!"][step % 4]); }, 200);
    setTimeout(() => { SFX.land(); setMood("happy", 700); $("obst").classList.add("out"); $("world").style.setProperty("--x", -step * 60 + "px"); }, 420);
    const fact = rights % 5 === 0 && unlocked.length < FACTS.length;
    drawNextFact(); opts.onFact?.(unlocked.slice(), rights);
    setTimeout(() => { if (over) return; if (fact && unlockFact()) afterFact = next; else next(); }, 850);
  }
  function fail(why, state) {
    locked = true; clearInterval(tick); streak = 0; SFX.bump(); setMood("hurt", 1400); bud.classList.remove("bump"); void bud.offsetWidth; bud.classList.add("bump");
    drawTiles(state || letters().map((c, i) => (typed[i] || "") === c.toLowerCase()), true);
    say(why === "time" ? "Brrr, too slow!" : "Oops! I bumped into it!");
    $("msg").innerHTML = `It's <b>${esc(cur[0])}</b>${cur[1] ? ` · ${esc(cur[1])}` : ""}`; $("msg").className = "msg bad"; opts.play(cur);
    if (!missed.includes(cur)) missed.push(cur); opts.onMiss?.(cur);
    queue.splice(Math.min(3, queue.length), 0, cur); // it comes back a few words later
    $("nextBtn").hidden = false; drawHud();
  }
  function goHome() {
    over = true; locked = true; clearInterval(tick); $("home").classList.add("in"); $("obst").className = "obst";
    say("I'm full… time for bed!"); SFX.home();
    setTimeout(() => { bud.classList.add("walkin"); $("bub").hidden = true; }, 1300);
    setTimeout(() => { $("home").classList.add("lit"); scene.classList.add("sleep"); $("zzz").hidden = false; }, 3200);
    const stars = missed.length <= 1 ? 3 : missed.length <= 4 ? 2 : 1;
    setTimeout(() => {
      $("doneT").textContent = `Home sweet home! ${"★".repeat(stars)}${"☆".repeat(3 - stars)}`;
      $("doneP").textContent = `${pet} walked home, ate ${GOAL} cookies and is fast asleep.${missed.length ? " Words to practise:" : " No mistakes!"}`;
      $("doneList").innerHTML = missed.map((m, i) => `<button type="button" class="soft" data-m="${i}">🔊 ${esc(m[0])}</button>`).join("");
      $("doneBox").hidden = false;
    }, 3900);
    opts.onEnd?.({ done: true, right: step, missed, stars, bestStreak: best });
  }
  // typing: tap the boxes and type; checks by itself when every box is filled
  cap.addEventListener("input", () => {
    const add = cap.value.replace(/[^a-z]/gi, ""); cap.value = "";
    if (locked || paused || over) return; const L = letters();
    for (const ch of add) if (typed.length < L.length) { typed.push(ch.toLowerCase()); SFX.key(); }
    drawTiles(); if (typed.length === L.length) { locked = true; setTimeout(() => { locked = false; check(); }, 180); }
  });
  const del = () => { if (!locked && !paused && typed.length > hintsUsed) { typed.pop(); SFX.back(); drawTiles(); } };
  cap.addEventListener("keydown", (e) => { if (e.key === "Backspace") { e.preventDefault(); del(); } if (e.key === "Enter") { e.preventDefault(); if (!$("nextBtn").hidden) next(); } if (e.key === "Escape") setPause(true); });
  cap.addEventListener("beforeinput", (e) => { if (e.inputType === "deleteContentBackward") { e.preventDefault(); del(); } });
  $("tiles").onclick = focusCap;
  $("say").onclick = () => { opts.play(cur); focusCap(); }; $("slow").onclick = () => { opts.play(cur, .7); focusCap(); };
  $("hint").onclick = () => { if (locked || paused) return; const L = letters(); if (hintsUsed >= L.length - 1) return; hintsUsed++; typed = L.slice(0, hintsUsed).map((c) => c.toLowerCase()); SFX.hint(); drawTiles(); focusCap(); };
  $("idk").onclick = () => { if (!locked && !paused) fail("wrong"); };
  $("nextBtn").onclick = next;
  $("showVi").onchange = () => { $("vi").hidden = !$("showVi").checked; focusCap(); };
  $("doneList").onclick = (e) => { const b = e.target.closest("[data-m]"); if (b) opts.play(missed[+b.dataset.m]); };
  const setPause = (p) => { if (over) return; paused = p; $("pauseBox").hidden = !p; scene.classList.toggle("idle", p); if (!p) focusCap(); };
  $("wkPause").onclick = () => setPause(!paused); $("resume").onclick = () => setPause(false);
  $("fcClose").onclick = () => { $("factBox").hidden = true; paused = false; const f = afterFact; afterFact = null; if (f) f(); else focusCap(); };
  $("album").onclick = () => { paused = true; $("albumGrid").innerHTML = FACTS.map((f, i) => unlocked.includes(i) ? `<button type="button" class="afc" data-f="${i}"><span>${f[0]}</span><small>${esc(f[1])}</small></button>` : `<span class="afc lockd"><span>?</span><small>Locked</small></span>`).join(""); $("albumBox").hidden = false; };
  $("albumGrid").onclick = (e) => { const b = e.target.closest("[data-f]"); if (b) { $("albumBox").hidden = true; showFact(+b.dataset.f, false); } };
  $("albumClose").onclick = () => { $("albumBox").hidden = true; paused = false; focusCap(); };
  const exit = () => { if (!over && step) opts.onEnd?.({ done: false, right: step, missed, stars: 0, bestStreak: best }); over = true; clearInterval(tick); cleanup(); opts.onExit?.(); };
  $("wkExit").onclick = exit; $("doneBack").onclick = exit;
  $("again").onclick = () => { opts.onAgain?.(); };
  const onVis = () => { if (document.hidden && !over) setPause(true); };
  const onHash = () => { if (!location.hash.startsWith("#/pet")) { over = true; clearInterval(tick); cleanup(); } };
  document.addEventListener("visibilitychange", onVis); window.addEventListener("hashchange", onHash);
  const cleanup = () => { document.removeEventListener("visibilitychange", onVis); window.removeEventListener("hashchange", onHash); };
  drawAlbum(); drawNextFact();
  if (/\.test$/.test(location.hostname)) window.__wkCur = () => cur && cur[0]; // local test page only
  if (!items.length) { $("msg").textContent = "No words here yet."; return; }
  next();
}
