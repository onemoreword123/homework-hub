// "Catch the food": food falls with a Vietnamese meaning and the shape of the word; type the English before it lands.
// Bud stands in the field and eats what you type. Food that lands stays on the ground; 8 on the ground or the
// 90-second clock running out ends the round. Sounds are made in the browser (no files). Pause button + auto-pause.
const SCENE = `<svg class="sky" viewBox="0 0 800 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<defs><linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9FD3F2"/><stop offset=".55" stop-color="#CFEAF7"/><stop offset=".85" stop-color="#FFE9D9"/><stop offset="1" stop-color="#FFE3CC"/></linearGradient>
<radialGradient id="sunG"><stop offset="0" stop-color="#FFF6C9"/><stop offset=".6" stop-color="#FFE58A"/><stop offset="1" stop-color="#FFE58A" stop-opacity="0"/></radialGradient></defs>
<rect width="800" height="520" fill="url(#skyG)"/>
<g transform="translate(690 78)"><circle r="70" fill="url(#sunG)" opacity=".7"/><g class="rays"><path d="M0 -50v-14" transform="rotate(0)" stroke="#FFE07A" stroke-width="5" stroke-linecap="round"/><path d="M0 -50v-14" transform="rotate(30)" stroke="#FFE07A" stroke-width="5" stroke-linecap="round"/><path d="M0 -50v-14" transform="rotate(60)" stroke="#FFE07A" stroke-width="5" stroke-linecap="round"/><path d="M0 -50v-14" transform="rotate(90)" stroke="#FFE07A" stroke-width="5" stroke-linecap="round"/><path d="M0 -50v-14" transform="rotate(120)" stroke="#FFE07A" stroke-width="5" stroke-linecap="round"/><path d="M0 -50v-14" transform="rotate(150)" stroke="#FFE07A" stroke-width="5" stroke-linecap="round"/><path d="M0 -50v-14" transform="rotate(180)" stroke="#FFE07A" stroke-width="5" stroke-linecap="round"/><path d="M0 -50v-14" transform="rotate(210)" stroke="#FFE07A" stroke-width="5" stroke-linecap="round"/><path d="M0 -50v-14" transform="rotate(240)" stroke="#FFE07A" stroke-width="5" stroke-linecap="round"/><path d="M0 -50v-14" transform="rotate(270)" stroke="#FFE07A" stroke-width="5" stroke-linecap="round"/><path d="M0 -50v-14" transform="rotate(300)" stroke="#FFE07A" stroke-width="5" stroke-linecap="round"/><path d="M0 -50v-14" transform="rotate(330)" stroke="#FFE07A" stroke-width="5" stroke-linecap="round"/></g><circle r="34" fill="#FFE58A"/><circle r="34" fill="none" stroke="#F7CF5A" stroke-width="3"/><g fill="#7A5A1E"><circle cx="-11" cy="-4" r="3"/><circle cx="11" cy="-4" r="3"/></g><path d="M-10 8q10 9 20 0" stroke="#7A5A1E" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="-20" cy="6" rx="6" ry="3.5" fill="#F7A9A0" opacity=".8"/><ellipse cx="20" cy="6" rx="6" ry="3.5" fill="#F7A9A0" opacity=".8"/></g>
<g class="cl" style="animation-duration:60s;animation-delay:-0s"><g transform="translate(40 60) scale(1)"><path d="M0 30q-2-16 16-16q6-14 22-10q10-10 26 0q18-2 18 14q12 2 10 12z" fill="#fff"/><path d="M4 30h88" stroke="#E4EEF6" stroke-width="3" stroke-linecap="round"/></g></g><g class="cl" style="animation-duration:80s;animation-delay:-30s"><g transform="translate(300 110) scale(0.75)"><path d="M0 30q-2-16 16-16q6-14 22-10q10-10 26 0q18-2 18 14q12 2 10 12z" fill="#fff"/><path d="M4 30h88" stroke="#E4EEF6" stroke-width="3" stroke-linecap="round"/></g></g><g class="cl" style="animation-duration:70s;animation-delay:-50s"><g transform="translate(520 40) scale(1.15)"><path d="M0 30q-2-16 16-16q6-14 22-10q10-10 26 0q18-2 18 14q12 2 10 12z" fill="#fff"/><path d="M4 30h88" stroke="#E4EEF6" stroke-width="3" stroke-linecap="round"/></g></g><g class="cl" style="animation-duration:90s;animation-delay:-10s"><g transform="translate(160 170) scale(0.6)"><path d="M0 30q-2-16 16-16q6-14 22-10q10-10 26 0q18-2 18 14q12 2 10 12z" fill="#fff"/><path d="M4 30h88" stroke="#E4EEF6" stroke-width="3" stroke-linecap="round"/></g></g>
<g class="birds" fill="none" stroke="#6B7F95" stroke-width="2.4" stroke-linecap="round"><path d="M0 0q6-6 12 0q6-6 12 0"/><path d="M30 14q5-5 10 0q5-5 10 0"/></g>
<path d="M0 420q90-70 200-40t200-20 210 10 190-10V520H0z" fill="#B7DDB0"/>
<path d="M0 446q120-46 250-16t230-6 170 6 150-10V520H0z" fill="#A3D29A"/>
<g fill="#7FBF7A"><path d="M120 404l12-34 12 34z"/><path d="M140 408l9-24 9 24z"/><path d="M610 398l13-36 13 36z"/><path d="M632 404l9-26 9 26z"/></g>
</svg>
<svg class="lawn" viewBox="0 0 800 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 22q40-10 80 0t80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0V70H0z" fill="#8FCB7E"/><path d="M0 36q60-8 120 0t120 0 120 0 120 0 120 0 120 0 80 0V70H0z" fill="#7CBF6C"/><path d="M4 70q3 -5.5 -4 -11" stroke="#5EA650" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M13 70q3 -7.0 -4 -14" stroke="#6FB45F" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M22 70q-3 -4.5 4 -9" stroke="#5EA650" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M31 70q-3 -6.0 -4 -12" stroke="#5EA650" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M40 70q3 -8.0 4 -16" stroke="#6FB45F" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M49 70q3 -4.5 -4 -9" stroke="#6FB45F" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M58 70q3 -6.0 -4 -12" stroke="#6FB45F" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M67 70q3 -6.0 4 -12" stroke="#6FB45F" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M76 70q3 -6.5 -4 -13" stroke="#6FB45F" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M85 70q3 -5.5 4 -11" stroke="#6FB45F" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M94 70q3 -8.0 -4 -16" stroke="#7CC06A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M103 70q-3 -6.0 4 -12" stroke="#7CC06A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M112 70q3 -6.0 4 -12" stroke="#6FB45F" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M121 70q3 -5.5 4 -11" stroke="#6FB45F" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M130 70q-3 -4.5 4 -9" stroke="#5EA650" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M139 70q3 -6.0 4 -12" stroke="#6FB45F" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M148 70q-3 -5.5 4 -11" stroke="#6FB45F" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M157 70q3 -7.5 -4 -15" stroke="#7CC06A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M166 70q3 -7.0 -4 -14" stroke="#7CC06A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M175 70q-3 -4.5 -4 -9" stroke="#7CC06A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M184 70q-3 -5.5 4 -11" stroke="#6FB45F" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M193 70q3 -6.0 -4 -12" stroke="#6FB45F" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M202 70q-3 -6.5 4 -13" stroke="#5EA650" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M211 70q-3 -6.5 4 -13" stroke="#7CC06A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M220 70q-3 -6.5 4 -13" stroke="#5EA650" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M229 70q3 -4.5 -4 -9" stroke="#7CC06A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M238 70q-3 -6.0 4 -12" stroke="#7CC06A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M247 70q3 -5.0 -4 -10" stroke="#7CC06A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M256 70q3 -4.0 -4 -8" stroke="#7CC06A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M265 70q3 -6.5 -4 -13" stroke="#7CC06A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M274 70q3 -5.5 -4 -11" stroke="#6FB45F" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M283 70q-3 -4.0 -4 -8" stroke="#5EA650" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M292 70q-3 -5.0 -4 -10" stroke="#5EA650" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M301 70q-3 -7.5 4 -15" stroke="#6FB45F" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M310 70q3 -4.5 4 -9" stroke="#5EA650" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M319 70q3 -5.5 -4 -11" stroke="#6FB45F" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M328 70q3 -7.5 4 -15" stroke="#6FB45F" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M337 70q3 -5.5 4 -11" stroke="#6FB45F" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M346 70q-3 -7.0 4 -14" stroke="#6FB45F" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M355 70q-3 -4.0 4 -8" stroke="#7CC06A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M364 70q-3 -5.5 -4 -11" stroke="#7CC06A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M373 70q-3 -6.0 4 -12" stroke="#6FB45F" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M382 70q-3 -6.5 4 -13" stroke="#5EA650" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M391 70q3 -4.0 4 -8" stroke="#6FB45F" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M400 70q-3 -7.0 -4 -14" stroke="#7CC06A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M409 70q3 -6.0 4 -12" stroke="#7CC06A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M418 70q-3 -8.0 4 -16" stroke="#7CC06A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M427 70q3 -7.0 -4 -14" stroke="#7CC06A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M436 70q-3 -5.5 4 -11" stroke="#5EA650" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M445 70q3 -5.0 -4 -10" stroke="#6FB45F" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M454 70q3 -7.5 4 -15" stroke="#7CC06A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M463 70q-3 -5.5 -4 -11" stroke="#6FB45F" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M472 70q3 -4.0 -4 -8" stroke="#7CC06A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M481 70q-3 -7.0 -4 -14" stroke="#6FB45F" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M490 70q3 -5.0 4 -10" stroke="#5EA650" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M499 70q-3 -7.5 -4 -15" stroke="#6FB45F" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M508 70q3 -4.5 4 -9" stroke="#5EA650" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M517 70q-3 -5.0 4 -10" stroke="#6FB45F" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M526 70q-3 -8.0 4 -16" stroke="#7CC06A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M535 70q-3 -4.5 4 -9" stroke="#7CC06A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M544 70q3 -5.5 4 -11" stroke="#6FB45F" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M553 70q3 -7.5 -4 -15" stroke="#6FB45F" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M562 70q3 -4.5 4 -9" stroke="#7CC06A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M571 70q-3 -7.5 -4 -15" stroke="#5EA650" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M580 70q3 -6.0 4 -12" stroke="#6FB45F" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M589 70q-3 -8.0 4 -16" stroke="#6FB45F" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M598 70q-3 -5.0 4 -10" stroke="#7CC06A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M607 70q3 -6.5 -4 -13" stroke="#5EA650" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M616 70q-3 -5.0 4 -10" stroke="#6FB45F" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M625 70q-3 -8.0 4 -16" stroke="#5EA650" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M634 70q-3 -7.5 -4 -15" stroke="#7CC06A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M643 70q3 -6.0 -4 -12" stroke="#6FB45F" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M652 70q-3 -4.0 4 -8" stroke="#5EA650" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M661 70q3 -7.5 4 -15" stroke="#5EA650" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M670 70q3 -7.5 -4 -15" stroke="#7CC06A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M679 70q3 -6.5 -4 -13" stroke="#7CC06A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M688 70q-3 -4.5 -4 -9" stroke="#7CC06A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M697 70q-3 -6.5 4 -13" stroke="#5EA650" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M706 70q-3 -4.5 4 -9" stroke="#5EA650" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M715 70q3 -5.0 4 -10" stroke="#7CC06A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M724 70q3 -5.0 -4 -10" stroke="#5EA650" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M733 70q-3 -4.0 4 -8" stroke="#6FB45F" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M742 70q-3 -5.0 4 -10" stroke="#5EA650" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M751 70q-3 -4.5 -4 -9" stroke="#5EA650" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M760 70q-3 -7.5 4 -15" stroke="#5EA650" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M769 70q-3 -7.0 4 -14" stroke="#5EA650" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M778 70q3 -5.5 4 -11" stroke="#6FB45F" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M787 70q3 -6.5 4 -13" stroke="#5EA650" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M796 70q3 -7.0 4 -14" stroke="#7CC06A" stroke-width="2.4" fill="none" stroke-linecap="round"/><g class="fl" style="transform-origin:30px 64px"><path d="M30 66v-10" stroke="#5E9C58" stroke-width="2"/><circle cx="30" cy="50" r="3.2" fill="#F6A5BE"/><circle cx="34" cy="54" r="3.2" fill="#F6A5BE"/><circle cx="30" cy="58" r="3.2" fill="#F6A5BE"/><circle cx="26" cy="54" r="3.2" fill="#F6A5BE"/><circle cx="30" cy="54" r="2.4" fill="#FFE07A"/></g><g class="fl" style="transform-origin:92px 67px"><path d="M92 69v-10" stroke="#5E9C58" stroke-width="2"/><circle cx="92" cy="53" r="3.2" fill="#FFFFFF"/><circle cx="96" cy="57" r="3.2" fill="#FFFFFF"/><circle cx="92" cy="61" r="3.2" fill="#FFFFFF"/><circle cx="88" cy="57" r="3.2" fill="#FFFFFF"/><circle cx="92" cy="57" r="2.4" fill="#FFE07A"/></g><g class="fl" style="transform-origin:154px 58px"><path d="M154 60v-10" stroke="#5E9C58" stroke-width="2"/><circle cx="154" cy="44" r="3.2" fill="#F7D774"/><circle cx="158" cy="48" r="3.2" fill="#F7D774"/><circle cx="154" cy="52" r="3.2" fill="#F7D774"/><circle cx="150" cy="48" r="3.2" fill="#F7D774"/><circle cx="154" cy="48" r="2.4" fill="#FFE07A"/></g><g class="fl" style="transform-origin:216px 62px"><path d="M216 64v-10" stroke="#5E9C58" stroke-width="2"/><circle cx="216" cy="48" r="3.2" fill="#B9A6FF"/><circle cx="220" cy="52" r="3.2" fill="#B9A6FF"/><circle cx="216" cy="56" r="3.2" fill="#B9A6FF"/><circle cx="212" cy="52" r="3.2" fill="#B9A6FF"/><circle cx="216" cy="52" r="2.4" fill="#FFE07A"/></g><g class="fl" style="transform-origin:278px 60px"><path d="M278 62v-10" stroke="#5E9C58" stroke-width="2"/><circle cx="278" cy="46" r="3.2" fill="#F6A5BE"/><circle cx="282" cy="50" r="3.2" fill="#F6A5BE"/><circle cx="278" cy="54" r="3.2" fill="#F6A5BE"/><circle cx="274" cy="50" r="3.2" fill="#F6A5BE"/><circle cx="278" cy="50" r="2.4" fill="#FFE07A"/></g><g class="fl" style="transform-origin:340px 66px"><path d="M340 68v-10" stroke="#5E9C58" stroke-width="2"/><circle cx="340" cy="52" r="3.2" fill="#FFFFFF"/><circle cx="344" cy="56" r="3.2" fill="#FFFFFF"/><circle cx="340" cy="60" r="3.2" fill="#FFFFFF"/><circle cx="336" cy="56" r="3.2" fill="#FFFFFF"/><circle cx="340" cy="56" r="2.4" fill="#FFE07A"/></g><g class="fl" style="transform-origin:402px 65px"><path d="M402 67v-10" stroke="#5E9C58" stroke-width="2"/><circle cx="402" cy="51" r="3.2" fill="#F48FAE"/><circle cx="406" cy="55" r="3.2" fill="#F48FAE"/><circle cx="402" cy="59" r="3.2" fill="#F48FAE"/><circle cx="398" cy="55" r="3.2" fill="#F48FAE"/><circle cx="402" cy="55" r="2.4" fill="#FFE07A"/></g><g class="fl" style="transform-origin:464px 66px"><path d="M464 68v-10" stroke="#5E9C58" stroke-width="2"/><circle cx="464" cy="52" r="3.2" fill="#F7D774"/><circle cx="468" cy="56" r="3.2" fill="#F7D774"/><circle cx="464" cy="60" r="3.2" fill="#F7D774"/><circle cx="460" cy="56" r="3.2" fill="#F7D774"/><circle cx="464" cy="56" r="2.4" fill="#FFE07A"/></g><g class="fl" style="transform-origin:526px 67px"><path d="M526 69v-10" stroke="#5E9C58" stroke-width="2"/><circle cx="526" cy="53" r="3.2" fill="#FFFFFF"/><circle cx="530" cy="57" r="3.2" fill="#FFFFFF"/><circle cx="526" cy="61" r="3.2" fill="#FFFFFF"/><circle cx="522" cy="57" r="3.2" fill="#FFFFFF"/><circle cx="526" cy="57" r="2.4" fill="#FFE07A"/></g><g class="fl" style="transform-origin:588px 63px"><path d="M588 65v-10" stroke="#5E9C58" stroke-width="2"/><circle cx="588" cy="49" r="3.2" fill="#B9A6FF"/><circle cx="592" cy="53" r="3.2" fill="#B9A6FF"/><circle cx="588" cy="57" r="3.2" fill="#B9A6FF"/><circle cx="584" cy="53" r="3.2" fill="#B9A6FF"/><circle cx="588" cy="53" r="2.4" fill="#FFE07A"/></g><g class="fl" style="transform-origin:650px 64px"><path d="M650 66v-10" stroke="#5E9C58" stroke-width="2"/><circle cx="650" cy="50" r="3.2" fill="#F6A5BE"/><circle cx="654" cy="54" r="3.2" fill="#F6A5BE"/><circle cx="650" cy="58" r="3.2" fill="#F6A5BE"/><circle cx="646" cy="54" r="3.2" fill="#F6A5BE"/><circle cx="650" cy="54" r="2.4" fill="#FFE07A"/></g><g class="fl" style="transform-origin:712px 64px"><path d="M712 66v-10" stroke="#5E9C58" stroke-width="2"/><circle cx="712" cy="50" r="3.2" fill="#FFFFFF"/><circle cx="716" cy="54" r="3.2" fill="#FFFFFF"/><circle cx="712" cy="58" r="3.2" fill="#FFFFFF"/><circle cx="708" cy="54" r="3.2" fill="#FFFFFF"/><circle cx="712" cy="54" r="2.4" fill="#FFE07A"/></g><g class="fl" style="transform-origin:774px 67px"><path d="M774 69v-10" stroke="#5E9C58" stroke-width="2"/><circle cx="774" cy="53" r="3.2" fill="#F7D774"/><circle cx="778" cy="57" r="3.2" fill="#F7D774"/><circle cx="774" cy="61" r="3.2" fill="#F7D774"/><circle cx="770" cy="57" r="3.2" fill="#F7D774"/><circle cx="774" cy="57" r="2.4" fill="#FFE07A"/></g></svg>`;
const CSS = `#pg .cf .hud{display:grid;grid-template-columns:auto minmax(0,1fr) minmax(0,1fr) auto;gap:10px;align-items:center;background:#fff;border:2px solid var(--line);border-radius:20px;padding:10px 14px;margin-bottom:10px}
@media(max-width:640px){#pg .cf .hud{grid-template-columns:auto minmax(0,1fr)}}
#pg .cf .meter{display:flex;flex-direction:column;gap:3px;font-size:12.5px;font-weight:800;color:var(--muted)}
#pg .cf .meter>span{display:flex;justify-content:space-between;gap:6px}
#pg .cf .bar{height:12px;border-radius:9px;background:#EDE7DC;overflow:hidden}#pg .cf .bar i{display:block;height:100%;width:0;transition:width .3s,background .3s;border-radius:9px}
#pg .cf #clock{display:flex;align-items:center;gap:8px;font:800 26px Fraunces,serif;color:var(--deep);min-width:92px}
#pg .cf #clock .tb{width:46px;height:8px;border-radius:9px;background:#E3EDE4;overflow:hidden}#pg .cf #clock .tb i{display:block;height:100%;background:#5FB37C;transition:width 1s linear}
#pg .cf #clock.hot{color:#D65C48;animation:pg-beat 1s infinite}#pg .cf #clock.hot .tb i{background:#D65C48}
@keyframes pg-beat{50%{transform:scale(1.12)}}
#pg .cf .sc{font:800 22px Fraunces,serif;color:#B07A00;text-align:right}#pg .cf .sc small{display:block;font:800 11px Mulish;color:var(--muted);letter-spacing:.04em}

#pg .cf #field{position:relative;height:min(62vh,520px);min-height:420px;border-radius:26px;overflow:hidden;background:#CFEAF7;border:3px solid #fff;box-shadow:0 14px 30px -20px rgba(31,61,46,.5);transition:box-shadow .3s}
#pg .cf #field.danger{box-shadow:inset 0 0 0 4px #F2A08F,inset 0 0 40px rgba(214,92,72,.45);animation:pg-alarm 1s infinite}
@keyframes pg-alarm{50%{box-shadow:inset 0 0 0 4px #D65C48,inset 0 0 60px rgba(214,92,72,.6)}}
#pg .cf #field.shake{animation:pg-quake .3s}@keyframes pg-quake{25%{transform:translate(-4px,2px)}75%{transform:translate(4px,-2px)}}
#pg .sky{position:absolute;inset:0;width:100%;height:100%}
#pg .cl{animation:pg-drift linear infinite}@keyframes pg-drift{from{transform:translateX(-200px)}to{transform:translateX(900px)}}
#pg .rays{animation:pg-spin2 30s linear infinite}@keyframes pg-spin2{to{transform:rotate(360deg)}}
#pg .birds{animation:pg-birds 26s linear infinite}@keyframes pg-birds{from{transform:translate(-80px,140px)}to{transform:translate(880px,60px)}}
#pg .lawn{position:absolute;left:0;right:0;bottom:0;width:100%;height:46px}
#pg .fl{animation:pg-sway 3s ease-in-out infinite alternate}@keyframes pg-sway{from{transform:rotate(-6deg)}to{transform:rotate(6deg)}}
#pg .cloud{position:absolute;height:26px;border-radius:20px;background:#fff;opacity:.85;animation:pg-drift linear infinite}
#pg .cloud:before,#pg .cloud:after{content:"";position:absolute;background:#fff;border-radius:50%}#pg .cloud:before{width:34px;height:34px;left:14px;top:-16px}#pg .cloud:after{width:24px;height:24px;left:40px;top:-10px}
@keyframes pg-drift{from{transform:translateX(-140px)}to{transform:translateX(1000px)}}
#pg .grass{position:absolute;left:0;right:0;bottom:0;height:30px;background:#BCDCB0;border-top:3px solid #A6CF98}
#pg .cf #bud{position:absolute;left:40%;width:20%;bottom:20px;display:flex;justify-content:center;z-index:3}
#pg .cf #bud .pet{width:min(140px,100%);height:auto}
#pg .cf .bub{position:absolute;left:50%;bottom:calc(100% + 2px);transform:translateX(-50%);background:#fff;border-radius:14px;padding:5px 12px;font-weight:800;font-size:14px;white-space:nowrap;box-shadow:0 8px 18px -12px rgba(31,61,46,.5)}
#pg .cf .bub.pop{animation:pg-pop .35s}
#pg .cf .food{position:absolute;z-index:2;width:calc(20% - 8px);display:flex;flex-direction:column;align-items:center;gap:1px;padding:5px 4px 6px;background:rgba(255,255,255,.96);border:2px solid #E6DCCB;border-radius:16px;color:#1F3D2E;font-size:12.5px;line-height:1.2;text-align:center;box-shadow:0 8px 16px -10px rgba(0,0,0,.35)}
#pg .cf .food svg{width:40px;height:30px;flex:none}#pg .cf .food small{font-weight:700;color:#55665B}
#pg .cf .food .shape{font:800 15px Mulish;letter-spacing:.08em;color:#4B3591;word-break:break-word}#pg .cf .food .shape i{font-style:normal}#pg .cf .food .shape i.hit{color:#2E9A55}
#pg .cf .food.lock{border-color:#5FB37C;box-shadow:0 0 0 3px rgba(95,179,124,.35),0 8px 16px -10px rgba(0,0,0,.35);transform:scale(1.05)}
#pg .cf .food.fly{z-index:4;pointer-events:none}
#pg .cf .food.landed{background:#F2EFE8;border-color:#D9D2C4;color:#8A7F6C;height:46px;flex-direction:row;justify-content:center;gap:4px;font-weight:800;box-shadow:none;animation:pg-splat .3s}
#pg .cf .food.landed svg{width:22px;height:18px}
@keyframes pg-splat{0%{transform:scaleY(.6) scaleX(1.2)}100%{transform:none}}
#pg .cf .crumb{position:absolute;z-index:4;width:6px;height:6px;border-radius:50%;background:#E9B46A;animation:pg-crumb .6s ease-out forwards}
@keyframes pg-crumb{to{transform:translate(var(--x),40px);opacity:0}}
#pg .cf #combo{position:absolute;left:50%;top:38%;transform:translate(-50%,-50%);z-index:6;font:800 40px Fraunces,serif;color:#E8A93B;-webkit-text-stroke:2px #fff;opacity:0;pointer-events:none}
#pg .cf #combo.show{animation:pg-combo .9s ease-out}@keyframes pg-combo{0%{opacity:0;transform:translate(-50%,-30%) scale(.6)}25%{opacity:1;transform:translate(-50%,-50%) scale(1.15)}100%{opacity:0;transform:translate(-50%,-90%) scale(1)}}
#pg .cf .worried .f-low{display:inline}#pg .cf .worried .f-calm{display:none}
#pg .cf .dance .pet .body{animation:pg-dance .45s ease-in-out infinite}#pg .cf .dance .f-happy{display:inline}#pg .cf .dance .f-calm{display:none}
@keyframes pg-dance{0%,100%{transform:rotate(0) translateX(0)}25%{transform:rotate(-10deg) translateX(-10px)}75%{transform:rotate(10deg) translateX(10px)}}
#pg .cf .over{position:absolute;inset:0;z-index:7;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:rgba(255,255,255,.9);text-align:center;padding:20px}
#pg .cf .over[hidden]{display:none}#pg .cf .over h3{font-size:30px}#pg .cf .over .stars{font-size:34px;color:#E8A93B;display:block}
#pg .cf #endS{display:flex;flex-direction:column;gap:4px;align-items:center}
#pg .cf #endM{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:520px}#pg .cf #endM p{width:100%;margin:0}
#pg .cf .sm{min-height:38px;padding:6px 14px;font-size:14px}#pg .cf .speeds{pointer-events:auto;display:flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:center;background:rgba(255,255,255,.92);border-radius:999px;padding:6px 8px 6px 14px;box-shadow:0 8px 20px -12px rgba(31,61,46,.5)}#pg .cf .speeds[hidden]{display:none}#pg .cf .speeds>span{font-weight:800;color:var(--muted);font-size:14px}#pg .cf .sp{min-height:40px;padding:6px 14px;font-size:15px;background:#fff;color:var(--deep);border:2px solid var(--line)}#pg .cf .sp[aria-pressed=true]{background:#2E5A44;color:#fff;border-color:#2E5A44}
#pg .cf .ans{margin-top:10px;font-size:20px}

#pg .cf #end{justify-content:flex-start;padding-top:28px;overflow-y:auto;background:linear-gradient(rgba(255,255,255,.94) 58%,rgba(255,255,255,0) 72%)}@media(max-width:600px){#pg .cf #end{background:rgba(255,255,255,.95);padding-top:16px}#pg .cf .food{font-size:12px}#pg .cf .food .shape{font-size:14px}#pg .cf .hud{gap:8px 14px}#pg .cf .cfbar h2{font-size:24px;width:100%}}
#pg .cf .cfbar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:10px}
#pg .cf .cfbar h2{font-size:28px;margin-right:auto}
#pg .cf #pause{background:#F7C6D6;color:#8C2550;border:2px solid #E98FAE}
#pg .cf #paused{background:rgba(207,234,247,.82);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
#pg .cf #paused h3{font-size:30px}
#pg .cf .idle .cl,#pg .cf .idle .rays,#pg .cf .idle .birds,#pg .cf .idle .fl{animation-play-state:paused}
#pg .cf #endM button{max-width:100%}
@media(prefers-reduced-motion:reduce){#pg .cf .cl,#pg .cf .rays,#pg .cf .birds,#pg .cf .fl{animation:none}}
`;

const FULL = 15, PILE_MAX = 8, ROUND = 90;
// 5 columns with Bud in the middle one; on a phone 3 wider columns (Bud in the middle), so the words fit
let NC = 5, COLS = [0, 1, 3, 4];
const SPEEDS = { slow: { v: .38, gap: 5200, min: 3400 }, normal: { v: .55, gap: 4000, min: 2300 }, fast: { v: .8, gap: 3000, min: 1700 } };
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = (s) => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z' ]/g, " ").replace(/\s+/g, " ").trim();
const shape = (w) => w.replace(/[A-Za-z]+/g, (x) => x[0] + "_".repeat(x.length - 1));
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
// the answer a student types: "be really into + N / V-ing" → "be really into"; skip items with sb/sth or choices
export const catchAnswer = (t) => {
  const a = String(t || "").replace(/\*/g, "").replace(/\s*\+.*$/, "").replace(/\s*\(.*?\)\s*/g, " ").replace(/…|\.\.\./g, "").replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim();
  if (!a || a.length > 24 || /\b(sb|sth|someone|something)\b|\b[XYAB]\b|\/|=|\[/.test(a) || !/[a-z]/i.test(a)) return "";
  return a;
};
const FOOD = [
  `<svg viewBox="0 0 44 34" aria-hidden="true"><path d="M4 20q0-12 18-14t18 12q-2 10-18 10T4 20z" fill="#E9B46A" stroke="#B9813F" stroke-width="2.5"/><path d="M12 14l3 4M20 12l3 4M28 13l3 4" stroke="#B9813F" stroke-width="2" stroke-linecap="round"/></svg>`,
  `<svg viewBox="0 0 44 34" aria-hidden="true"><ellipse cx="22" cy="19" rx="16" ry="12" fill="#F7C74A" stroke="#D99A1E" stroke-width="2.5"/><path d="M22 7q3-6 9-5" stroke="#5FB37C" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="16" cy="15" rx="4" ry="3" fill="#fff" opacity=".55"/></svg>`,
  `<svg viewBox="0 0 44 34" aria-hidden="true"><path d="M6 26q2-14 16-16t16 16z" fill="#FFF4E6" stroke="#D8C2A6" stroke-width="2.5"/><path d="M14 18q4 4 8 0q4 4 8 0" stroke="#D8C2A6" stroke-width="2" fill="none"/></svg>`,
  `<svg viewBox="0 0 44 34" aria-hidden="true"><path d="M10 16h24l-3 15H13z" fill="#9ED0F0" stroke="#5F9CC8" stroke-width="2.5"/><path d="M8 16q2-12 14-12t14 12z" fill="#F6A5BE" stroke="#E36F7E" stroke-width="2.5"/><circle cx="22" cy="4" r="3" fill="#E5484D"/></svg>`,
  `<svg viewBox="0 0 44 34" aria-hidden="true"><path d="M4 8h36q-2 22-18 22T4 8z" fill="#F06A6A" stroke="#4E9E5E" stroke-width="3.5"/><g fill="#2A2A2A"><circle cx="15" cy="16" r="1.6"/><circle cx="22" cy="20" r="1.6"/><circle cx="29" cy="16" r="1.6"/></g></svg>`,
];
const CRUMB = `<svg viewBox="0 0 44 34" aria-hidden="true"><path d="M4 20q0-12 18-14t18 12q-2 10-18 10T4 20z" fill="#DAD4C6" stroke="#B5AE9E" stroke-width="2.5"/></svg>`;

/**
 * host: element to draw in. opts: { words: [[text, vi, lv, ipa, audio, …]], petSvg, petName, play(item), onEnd(result), onExit() }
 * result: { won, fed, score, stars, best, speed, missed: [item] }
 */
export function playCatch(host, opts) {
  if (!document.getElementById("cf-css")) { const s = document.createElement("style"); s.id = "cf-css"; s.textContent = CSS; document.head.appendChild(s); }
  const WORDS = opts.words.map((w) => [catchAnswer(w[0]), w]).filter(([a, w]) => a && w[1]);
  const pet = opts.petName || "Bud";
  host.innerHTML = `<div class="cf">
    <div class="cfbar"><h2>🍉 Catch the food</h2><button type="button" class="ghost sm" id="cfMute" aria-pressed="false">🔊 Sound on</button><button type="button" class="sm" id="pause" disabled>⏸ Pause</button><button type="button" class="ghost sm" id="cfExit">← Levels</button></div>
    <div class="hud"><div id="clock" aria-label="Time left"><span id="cfTime">${ROUND}</span><span class="tb"><i id="tbar" style="width:100%"></i></span></div>
      <div class="meter"><span>${esc(pet)}'s tummy <b id="tum">0 / ${FULL}</b></span><div class="bar"><i id="cfFill" style="background:#5FB37C"></i></div></div>
      <div class="meter"><span>On the ground <b id="gnum">0 / ${PILE_MAX}</b></span><div class="bar"><i id="gfill"></i></div></div>
      <div class="sc"><small>SCORE</small><span id="cfScore">0</span></div></div>
    <div id="field" class="calm idle">${SCENE}<div id="bud"><div class="bub" id="bub">I'm hungry!</div>${opts.petSvg}</div><div id="combo"></div>
      <div class="over" id="paused" hidden><h3>Paused</h3><p class="muted">The food is frozen. Take a breath!</p><button class="primary" id="resume" type="button">▶ Resume</button></div>
      <div class="over" id="end" hidden><h3 id="endT"></h3><div id="endS"></div><div id="endM"></div><div class="row" style="justify-content:center"><button class="primary" id="again" type="button">Play again</button><button class="ghost" id="cfBack" type="button">Levels</button></div></div>
      <div class="over" id="startBox" style="background:transparent;pointer-events:none"><div class="speeds" id="speeds" role="group" aria-label="Speed"><span>Speed</span><button type="button" class="sp" data-sp="slow" aria-pressed="false">🐢 Slow</button><button type="button" class="sp" data-sp="normal" aria-pressed="true">🐇 Normal</button><button type="button" class="sp" data-sp="fast" aria-pressed="false">🚀 Fast</button></div><button class="primary" id="start" type="button" style="pointer-events:auto;font-size:20px;padding:14px 34px">Start</button></div>
    </div>
    <input class="ans" id="cfAns" placeholder="Type the English…" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Type the English" disabled>
    <p class="note">Each food shows the meaning and the shape of the word. Type the English before it lands. ${FULL} words fill ${esc(pet)}'s tummy; ${PILE_MAX} on the ground or the clock running out ends the round.</p></div>`;
  const $ = (id) => host.querySelector("#" + id);
  const field = $("field"), budBox = $("bud"), ans = $("cfAns");
  if (WORDS.length < 4) { $("start").disabled = true; $("bub").textContent = "Not enough words yet!"; }

  // ---- sounds made in the browser ----
  let ac, muted = false;
  try { muted = localStorage.getItem("hh.cf.mute") === "1"; } catch (e) {}
  const audio = () => (ac ||= new (window.AudioContext || window.webkitAudioContext)());
  const tone = (f1, f2, dur, type = "sine", vol = .25, at = 0) => { if (muted) return; try { const a = audio(), t = a.currentTime + at, o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur); o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + .02); } catch (e) {} };
  const noise = (dur, vol = .3, at = 0, hp = 800) => { if (muted) return; try { const a = audio(), t = a.currentTime + at, b = a.createBuffer(1, a.sampleRate * dur, a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length); const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); s.buffer = b; f.type = "highpass"; f.frequency.value = hp; g.gain.value = vol; s.connect(f).connect(g).connect(a.destination); s.start(t); } catch (e) {} };
  const SFX = {
    pop: () => tone(420, 900, .09, "sine", .18), key: () => tone(1200, 1300, .03, "square", .04),
    chomp: () => { noise(.07, .35, 0, 1200); noise(.07, .3, .11, 900); tone(180, 120, .08, "triangle", .2, .02); },
    thud: () => { tone(140, 50, .28, "sine", .45); noise(.12, .15, 0, 200); },
    ding: (n) => { tone(880, 880, .12, "triangle", .2); tone(1320 + n * 60, 1320 + n * 60, .25, "triangle", .2, .09); },
    tick: () => tone(1500, 1500, .04, "square", .07),
    win: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, f, .22, "triangle", .22, i * .12)),
    lose: () => [392, 330, 262, 196].forEach((f, i) => tone(f, f * .97, .3, "sine", .22, i * .2)),
  };
  const drawMute = () => { $("cfMute").textContent = muted ? "🔇 Sound off" : "🔊 Sound on"; $("cfMute").setAttribute("aria-pressed", muted); };
  drawMute();
  const say = (t) => { const b = $("bub"); b.textContent = t; b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop"); };
  let moodT;
  const setMood = (m, ms = 900) => { clearTimeout(moodT); field.classList.remove("happy", "hurt", "calm", "low", "dance", "worried"); field.classList.add(m); if (ms) moodT = setTimeout(() => { field.classList.remove(m); field.classList.add(pile.length >= PILE_MAX - 2 ? "worried" : "calm"); }, ms); };
  const mouth = () => { const r = budBox.querySelector("svg").getBoundingClientRect(), f = field.getBoundingClientRect(); return { x: r.left - f.left + r.width / 2, y: r.top - f.top + r.height * .45 }; };

  let speed = "normal"; try { speed = localStorage.getItem("hh.cf.speed") || "normal"; } catch (e) {}
  if (!SPEEDS[speed]) speed = "normal";
  let items = [], pile = [], fed = 0, combo = 0, best = 0, score = 0, left = ROUND, playing = false, paused = false, over = false, tick, clock, spawnT, n = 0, bag = [], missed = [];
  const nextWord = () => { for (let t = 0; t < WORDS.length; t++) { if (!bag.length) bag = shuffle(WORDS.slice()); const w = bag.pop(); if (!items.some((i) => i.w === w)) return w; } return null; };
  const ground = () => field.clientHeight - 34;
  const pileTop = (c) => ground() - 50 - pile.filter((p) => p.col === c).length * 50;
  const drawHud = () => {
    $("cfFill").style.width = (fed / FULL * 100) + "%"; $("tum").textContent = `${fed} / ${FULL}`;
    $("gfill").style.width = (pile.length / PILE_MAX * 100) + "%"; $("gnum").textContent = `${pile.length} / ${PILE_MAX}`;
    $("gfill").style.background = pile.length >= PILE_MAX - 2 ? "#D65C48" : pile.length >= PILE_MAX / 2 ? "#E8A93B" : "#5FB37C";
    $("cfTime").textContent = left; $("tbar").style.width = (left / ROUND * 100) + "%"; $("clock").classList.toggle("hot", left <= 10 && playing);
    $("cfScore").textContent = score; field.classList.toggle("danger", pile.length >= PILE_MAX - 2 && playing && !paused);
  };
  const makeFood = (w) => {
    const free = COLS.filter((c) => !items.some((i) => i.col === c && i.y < 70) && pileTop(c) > 60); if (!free.length) return;
    const col = free[Math.floor(Math.random() * free.length)], k = n++;
    const el = document.createElement("div"); el.className = "food"; el.style.left = `calc(${col * 100 / NC}% + 4px)`; el.style.width = `calc(${100 / NC}% - 8px)`; el.style.top = "-80px";
    el.innerHTML = `${FOOD[k % FOOD.length]}<small>${esc(w[1][1])}</small><span class="shape">${[...shape(w[0])].map((ch) => `<i data-o="${esc(ch)}">${esc(ch)}</i>`).join("")}</span>`;
    field.appendChild(el); items.push({ el, w, col, y: -80, v: SPEEDS[speed].v + fed * .025 }); SFX.pop(); if (!muted) opts.play(w[1]); match();
  };
  // letters light up on the food that matches what is being typed
  const match = () => {
    const v = norm(ans.value);
    for (const it of items) {
      const a = norm(it.w[0]), on = v && a.startsWith(v) ? v.length : 0, letters = a.replace(/'/g, ""); let k = 0;
      it.el.querySelectorAll(".shape i").forEach((i) => { const o = i.dataset.o, isL = /[A-Za-z_]/.test(o); if (!isL && o !== " ") return; if (isL) { if (k < on) { i.textContent = letters[k] || o; i.className = "hit"; } else { i.textContent = o; i.className = ""; } } k++; });
      it.el.classList.toggle("lock", on > 0);
    }
  };
  const crumbs = () => { const m = mouth(); for (let i = 0; i < 6; i++) { const s = document.createElement("b"); s.className = "crumb"; s.style.left = m.x + "px"; s.style.top = m.y + "px"; s.style.setProperty("--x", (Math.random() * 70 - 35) + "px"); field.appendChild(s); setTimeout(() => s.remove(), 600); } };
  const eat = (it) => {
    items = items.filter((x) => x !== it); combo++; best = Math.max(best, combo); const mult = combo >= 6 ? 3 : combo >= 3 ? 2 : 1;
    score += 10 * mult; fed++; const m = mouth();
    it.el.classList.add("fly"); it.el.style.transition = "left .35s ease-in, top .35s ease-in, transform .35s ease-in, opacity .35s";
    requestAnimationFrame(() => { it.el.style.left = (m.x - 50) + "px"; it.el.style.top = (m.y - 30) + "px"; it.el.style.transform = "scale(.25)"; it.el.style.opacity = ".2"; });
    setTimeout(() => { it.el.remove(); SFX.chomp(); setMood("happy"); crumbs(); }, 330);
    if (mult > 1) { SFX.ding(combo); const c = $("combo"); c.textContent = `Combo ×${mult}!`; c.classList.remove("show"); void c.offsetWidth; c.classList.add("show"); }
    say(["Yum!", "Delicious!", "More!", "Nom nom!"][fed % 4]); drawHud(); if (fed >= FULL) end(true);
  };
  const land = (it) => {
    items = items.filter((x) => x !== it); combo = 0; missed.push(it.w[1]);
    it.el.className = "food landed"; it.el.innerHTML = `${CRUMB}<span>${esc(it.w[0])}</span>`;
    pile.push(it); it.el.style.top = pileTop(it.col) + 50 + "px"; SFX.thud(); field.classList.add("shake"); setTimeout(() => field.classList.remove("shake"), 300);
    setMood("hurt"); say(`Oh no! "${it.w[0]}"`); drawHud(); if (pile.length >= PILE_MAX) end(false, "The ground is full!");
  };
  const spawn = () => { if (!playing || paused) return; const w = nextWord(); if (w) makeFood(w); spawnT = setTimeout(spawn, Math.max(SPEEDS[speed].min, SPEEDS[speed].gap - fed * 90)); };
  const run = () => {
    clearInterval(tick); clearInterval(clock);
    tick = setInterval(() => { if (!playing || paused) return; for (const it of items.slice()) { it.y += it.v * 1.6; it.el.style.top = it.y + "px"; if (it.y >= pileTop(it.col)) { land(it); if (!playing) return; } } }, 33);
    clock = setInterval(() => { if (!playing || paused) return; left--; if (left <= 10 && left > 0) SFX.tick(); drawHud(); if (left <= 0) end(false, "Time's up!"); }, 1000);
  };
  const setPause = (p) => {
    if (!playing || over) return; paused = p; $("paused").hidden = !p; $("pause").textContent = p ? "▶ Resume" : "⏸ Pause"; field.classList.toggle("idle", p); ans.disabled = p;
    clearTimeout(spawnT); if (!p) { spawnT = setTimeout(spawn, 1200); ans.focus(); } drawHud();
  };
  const stop = () => { playing = false; clearInterval(tick); clearInterval(clock); clearTimeout(spawnT); };
  function end(won, why) {
    stop(); over = true; ans.disabled = true; $("pause").disabled = true; field.classList.remove("danger"); field.classList.add("idle");
    const stars = won ? (pile.length <= 1 ? 3 : pile.length <= 4 ? 2 : 1) : 0;
    if (won) { SFX.win(); setMood("dance", 0); say("I'm full! Thank you!"); } else { SFX.lose(); setMood("low", 0); say("I'm still hungry…"); }
    $("endT").textContent = won ? "Full tummy!" : why;
    $("endS").innerHTML = `<span class="stars">${"★".repeat(stars)}<span style="color:#D8D2C4">${"★".repeat(3 - stars)}</span></span><span>Score <b>${score}</b> · Best combo <b>${best}</b>${won ? ` · <b>${left}s</b> left` : ""}</span>`;
    const miss = [...new Map(missed.map((w) => [w[0], w])).values()];
    $("endM").innerHTML = miss.length ? `<p class="muted">Words to practise (they're in your mistake bag):</p>${miss.map((w, i) => `<button type="button" class="soft sm" data-m="${i}">🔊 ${esc(catchAnswer(w[0]))}</button>`).join("")}` : `<p class="muted">No mistakes. Amazing!</p>`;
    $("endM").onclick = (e) => { const b = e.target.closest("[data-m]"); if (b) opts.play(miss[+b.dataset.m]); };
    $("end").hidden = false;
    try { opts.onEnd?.({ won, fed, score, stars, best, speed, missed: miss }); } catch (e) { console.warn(e); }
  }
  const reset = () => {
    stop(); paused = false; over = false;
    if (field.clientWidth && field.clientWidth < 560) { NC = 3; COLS = [0, 2]; } else { NC = 5; COLS = [0, 1, 3, 4]; }
    budBox.style.left = `${100 / NC * Math.floor(NC / 2)}%`; budBox.style.width = `${100 / NC}%`;
    field.querySelectorAll(".food,.crumb").forEach((f) => f.remove()); items = []; pile = []; fed = 0; combo = 0; best = 0; score = 0; left = ROUND; missed = [];
    $("end").hidden = true; $("paused").hidden = true; $("startBox").hidden = false; $("pause").disabled = true; $("pause").textContent = "⏸ Pause";
    ans.value = ""; ans.disabled = true; field.classList.add("idle"); setMood("calm", 0); say("I'm hungry! Feed me!"); drawHud();
    host.querySelectorAll("[data-sp]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.sp === speed));
  };
  ans.addEventListener("input", () => {
    if (!playing || paused) return; SFX.key(); match();
    const v = norm(ans.value), hit = v && items.find((it) => norm(it.w[0]) === v);
    if (hit) { eat(hit); ans.value = ""; match(); }
  });
  ans.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); if (ans.value.trim()) { ans.classList.add("bad"); setTimeout(() => ans.classList.remove("bad"), 400); } } if (e.key === "Escape") setPause(true); });
  $("speeds").onclick = (e) => { const b = e.target.closest("[data-sp]"); if (!b) return; speed = b.dataset.sp; try { localStorage.setItem("hh.cf.speed", speed); } catch (er) {} SFX.pop(); host.querySelectorAll("[data-sp]").forEach((x) => x.setAttribute("aria-pressed", x === b)); };
  $("start").onclick = () => { try { audio().resume?.(); } catch (e) {} $("startBox").hidden = true; ans.disabled = false; ans.focus(); playing = true; $("pause").disabled = false; field.classList.remove("idle"); run(); spawn(); };
  $("pause").onclick = () => setPause(!paused);
  $("resume").onclick = () => setPause(false);
  $("again").onclick = reset;
  $("cfMute").onclick = () => { muted = !muted; try { localStorage.setItem("hh.cf.mute", muted ? "1" : "0"); } catch (e) {} drawMute(); };
  const exit = () => { if (playing && fed) end(false, "Stopped"); stop(); cleanup(); opts.onExit?.(); };
  $("cfExit").onclick = exit; $("cfBack").onclick = exit;
  // pause by itself when the student switches tab or app; stop when leaving the page
  const onVis = () => { if (document.hidden && playing && !paused) setPause(true); };
  const onHash = () => { if (!location.hash.startsWith("#/pet")) { stop(); cleanup(); } };
  document.addEventListener("visibilitychange", onVis); window.addEventListener("hashchange", onHash);
  const cleanup = () => { document.removeEventListener("visibilitychange", onVis); window.removeEventListener("hashchange", onHash); };
  reset();
}
