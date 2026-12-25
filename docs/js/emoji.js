// Cute emoji: swaps emoji characters for the soft Fluent emoji drawings kept in img/emoji (MIT, Microsoft).
// Only text is changed; inputs, editors and code stay as they are.
const RE = /\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic}\uFE0F?|[\u{1F3FB}-\u{1F3FF}])*/gu;
const SKIP = new Set(["SCRIPT", "STYLE", "TEXTAREA", "INPUT", "SELECT", "OPTION", "CODE", "PRE", "svg", "SVG"]);
const name = (e) => [...e].map((c) => c.codePointAt(0).toString(16).padStart(4, "0")).filter((c) => c !== "fe0f").join("-");
const base = new URL("../img/emoji/", import.meta.url).href;

function swapNode(t) {
  const s = t.nodeValue; RE.lastIndex = 0;
  if (!RE.test(s)) return; RE.lastIndex = 0;
  const frag = document.createDocumentFragment(); let last = 0, m;
  while ((m = RE.exec(s))) {
    const e = m[0];
    if (e.codePointAt(0) < 0x2000) continue; // ©, ®, digits etc.
    if (m.index > last) frag.append(s.slice(last, m.index));
    const img = document.createElement("img");
    img.className = "emo"; img.alt = e; img.draggable = false; img.decoding = "async";
    img.src = base + name(e) + ".svg";
    img.onerror = () => img.replaceWith(e); // no drawing for this one: keep the normal emoji
    frag.append(img); last = m.index + e.length;
  }
  if (!last) return;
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
