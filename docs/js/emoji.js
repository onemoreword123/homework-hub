// Cute emoji: swaps emoji characters for the soft Fluent emoji drawings (MIT, Microsoft).
// All drawings live in ONE file (img/emoji/sprite.svg), so a page makes a single request for them.
// Only text is changed; inputs, editors and code stay as they are.
const RE = /\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic}\uFE0F?|[\u{1F3FB}-\u{1F3FF}])*/gu;
const SKIP = new Set(["SCRIPT", "STYLE", "TEXTAREA", "INPUT", "SELECT", "OPTION", "CODE", "PRE", "svg", "SVG"]);
const HAVE = new Set(["1f308", "1f30d", "1f30f", "1f319", "1f31e", "1f31f", "1f331", "1f337", "1f338", "1f342", "1f349", "1f34c", "1f34d", "1f35c", "1f36f", "1f383", "1f384", "1f385", "1f386", "1f389", "1f38a", "1f392", "1f399", "1f3a4", "1f3a7", "1f3ac", "1f3ad", "1f3ae", "1f3af", "1f3b8", "1f3b9", "1f3c6", "1f3dd", "1f3e0", "1f3e1", "1f3ee", "1f407", "1f408", "1f418", "1f419", "1f422", "1f423", "1f426", "1f427", "1f428", "1f42c", "1f43e", "1f43f", "1f440", "1f441", "1f442", "1f446", "1f44b", "1f44d", "1f44e", "1f44f", "1f465", "1f49b", "1f4a1", "1f4aa", "1f4ac", "1f4af", "1f4bc", "1f4be", "1f4c8", "1f4ca", "1f4cb", "1f4cc", "1f4d6", "1f4d8", "1f4da", "1f4dd", "1f4f0", "1f501", "1f507", "1f50a", "1f511", "1f512", "1f514", "1f515", "1f524", "1f525", "1f58d", "1f5d1", "1f5d3", "1f5de", "1f5e3", "1f5fc", "1f60a", "1f624", "1f642", "1f648", "1f680", "1f6e0", "1f916", "1f91d", "1f938", "1f962", "1f96e", "1f973", "1f984", "1f98b", "1f998", "1f99f", "1f9a6", "1f9a9", "1f9e0", "1f9e7", "1f9ed", "1fa90", "2197", "21a9", "23ee", "23f0", "23f1", "23f3", "23f8", "25b6", "25c0", "2600", "2615", "2665", "2699", "26a0", "26a1", "26c4", "26f0", "2705", "270b", "270d", "270f", "2714", "2728", "2744", "274c", "2753", "2757", "2764", "27a1", "2b06", "2b07", "2b50"]);
const name = (e) => [...e].map((c) => c.codePointAt(0).toString(16).padStart(4, "0")).filter((c) => c !== "fe0f").join("-");
const SPRITE = new URL("../img/emoji/sprite.svg?v=1", import.meta.url).href;
const NS = "http://www.w3.org/2000/svg";

function swapNode(t) {
  const s = t.nodeValue; RE.lastIndex = 0;
  if (!RE.test(s)) return; RE.lastIndex = 0;
  const frag = document.createDocumentFragment(); let last = 0, m, hit = false;
  while ((m = RE.exec(s))) {
    const e = m[0], n = name(e);
    if (e.codePointAt(0) < 0x2000 || !HAVE.has(n)) continue; // no drawing: keep the normal emoji
    if (m.index > last) frag.append(s.slice(last, m.index));
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "emo"); svg.setAttribute("role", "img"); svg.setAttribute("aria-label", e);
    const use = document.createElementNS(NS, "use"); use.setAttribute("href", SPRITE + "#e-" + n);
    svg.append(use); frag.append(svg); last = m.index + e.length; hit = true;
  }
  if (!hit) return;
  if (last < s.length) frag.append(s.slice(last));
  t.replaceWith(frag);
}
export function cuteEmoji(root) {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => {
    for (let p = n.parentNode; p && p !== root.parentNode; p = p.parentNode) if (SKIP.has(p.nodeName) || p.isContentEditable) return NodeFilter.FILTER_REJECT;
    return NodeFilter.FILTER_ACCEPT; } });
  const list = []; while (w.nextNode()) list.push(w.currentNode);
  list.forEach(swapNode);
}
export function watchEmoji(root = document.body) {
  cuteEmoji(root);
  let q = false;
  new MutationObserver(() => { if (q) return; q = true; requestAnimationFrame(() => { q = false; cuteEmoji(root); }); }).observe(root, { childList: true, subtree: true, characterData: true });
}
