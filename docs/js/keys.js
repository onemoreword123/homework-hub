// 🔑 Keys: the wallet lives on the server (key_events). After anything that can earn a key, call checkKeys():
// it asks the server for the balance and the keys not shown yet, and pops each one up ("+1 🔑 Homework done!").
const TXT = {
  welcome: ["Welcome to The Morning Word!", "Here's your first key, free"],
  homework: ["Homework done!", "Exercises submitted"],
  recording: ["Recording sent!", "Speaking homework"],
  writing: ["Writing sent!", "Writing homework"],
  game: ["Round complete!", "Your pet is full and happy"],
  teacher: ["A gift from your teacher!", "Well done"],
};
const KEY = `<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="16" cy="24" r="10" fill="#FFD66B" stroke="#B9813F" stroke-width="3"/><circle cx="16" cy="24" r="4" fill="#FFF3D1" stroke="#B9813F" stroke-width="2.5"/><path d="M26 24h17v7M36 24v5" fill="none" stroke="#B9813F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

let wallet = null, queue = [], busy = false;
export const keysNow = () => wallet;

export async function checkKeys(c, { quiet = false } = {}) {
  try {
    const { data, error } = await c.rpc("mw_keys");
    if (error || !data) return wallet;
    wallet = data;
    document.querySelectorAll("[data-keys]").forEach((el) => (el.textContent = data.keys));
    if (!quiet) data.fresh.forEach((f) => queue.push(f));
    pump();
    return data;
  } catch (e) { return wallet; }
}

function pump() {
  if (busy || !queue.length) return;
  busy = true;
  const f = queue.shift(), [t, s] = TXT[f.kind] || ["New key!", ""];
  const left = wallet.keys - queue.reduce((n, x) => n + x.delta, 0);
  const el = document.createElement("div");
  el.className = "kpop"; el.setAttribute("role", "status");
  el.innerHTML = `<div class="kbig">${KEY}<b>+${f.delta}</b></div><div><div class="kt">${t}</div><div class="ks">${s}</div><div class="kn">You now have ${left} 🔑</div></div>`;
  document.body.appendChild(el);
  setTimeout(() => { el.remove(); busy = false; pump(); }, 3300);
}
