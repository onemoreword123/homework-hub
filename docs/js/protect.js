import { mediaPath, mediaUrls } from "./db.js?v=202612111226";
// Copy protection for student pages.
// Students can't select/copy lesson or homework content, right-click, save, print or drag media.
// They CAN still copy their teacher's full corrected version ("Bản sửa đầy đủ") and use their own answer boxes.
// Note: this stops casual copying only. A determined user can always get around browser-side protection.

const ALLOW = ".fb-corrected, input, textarea, select, [contenteditable='true']";
const allowed = (node) => {
  const el = node && (node.nodeType === 1 ? node : node.parentElement);
  return !!el?.closest(ALLOW);
};
const selectionAllowed = () => {
  const s = document.getSelection();
  if (!s || s.isCollapsed) return true;
  // the whole selection must sit inside an allowed area
  return allowed(s.anchorNode) && allowed(s.focusNode) && allowed(s.getRangeAt(0).commonAncestorContainer);
};
const fieldFocused = () => document.activeElement?.matches?.("input, textarea, select, [contenteditable='true']");

let on = false;
export function protectPage() {
  if (on) return;
  on = true;
  document.documentElement.classList.add("protect");
  const css = document.createElement("style");
  css.textContent = `
    html.protect body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
    html.protect .fb-corrected, html.protect input, html.protect textarea, html.protect [contenteditable="true"]{-webkit-user-select:text;user-select:text;-webkit-touch-callout:default}
    html.protect img, html.protect audio, html.protect video{-webkit-user-drag:none;user-drag:none;pointer-events:auto}
    html.protect .fb-corrected{position:relative}
    html.protect .fb-copy{float:right;margin:0 0 6px 10px;font:inherit;font-size:13px;font-weight:700;cursor:pointer;border:1.5px solid currentColor;border-radius:999px;background:#fff;padding:3px 12px;-webkit-user-select:none;user-select:none}
    @media print{html.protect body *{visibility:hidden!important}html.protect body:after{content:"Printing is turned off for lesson pages.";visibility:visible;display:block;padding:40px;font:18px sans-serif}}`;
  document.head.appendChild(css);

  const block = (e) => { e.preventDefault(); e.stopPropagation(); };
  document.addEventListener("copy", (e) => { if (!fieldFocused() && !selectionAllowed()) block(e); }, true);
  document.addEventListener("cut", (e) => { if (!fieldFocused() && !selectionAllowed()) block(e); }, true);
  document.addEventListener("contextmenu", (e) => { if (!allowed(e.target)) block(e); }, true);
  document.addEventListener("dragstart", (e) => { if (!allowed(e.target)) block(e); }, true);
  document.addEventListener("selectstart", (e) => { if (!allowed(e.target)) block(e); }, true);
  document.addEventListener("keydown", (e) => {
    const k = e.key?.toLowerCase(), mod = e.ctrlKey || e.metaKey;
    if (mod && ["s", "u", "p"].includes(k)) return block(e);                       // save page, view source, print
    if (mod && ["c", "x", "a"].includes(k) && !fieldFocused() && !selectionAllowed()) return block(e);
  }, true);

  // "Copy" button on every full corrected version (works on phones too)
  const addButtons = (root) => root.querySelectorAll?.(".fb-corrected:not([data-copy])").forEach((box) => {
    box.dataset.copy = "1";
    const b = document.createElement("button");
    b.type = "button"; b.className = "fb-copy"; b.textContent = "📋 Copy";
    b.onclick = async () => {
      const text = [...box.childNodes].filter((n) => n !== b).map((n) => n.innerText ?? n.textContent).join("").trim();
      try { await navigator.clipboard.writeText(text); b.textContent = "✅ Copied"; }
      catch { const r = document.createRange(); r.selectNodeContents(box); const s = getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent = "Press Ctrl+C"; }
      setTimeout(() => (b.textContent = "📋 Copy"), 1800);
    };
    box.prepend(b);
  });
  addButtons(document);
  new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => n.nodeType === 1 && (n.matches(".fb-corrected") ? addButtons(n.parentElement) : addButtons(n))))).observe(document.body, { childList: true, subtree: true });
}

// Play lesson audio without exposing a downloadable link on the page:
// the file is fetched into memory and played from a temporary blob address.
export async function guardAudio(audio, src) {
  audio.setAttribute("controlsList", "nodownload");
  audio.disableRemotePlayback = true;
  audio.oncontextmenu = (e) => e.preventDefault();
  try {
    if (mediaPath(src)) src = (await mediaUrls([src]))[src]; // private file → short-lived link
    const res = await fetch(src);
    if (!res.ok) throw new Error(res.status);
    audio.src = URL.createObjectURL(await res.blob());
  } catch { audio.src = src; } // fall back so the lesson still works
}
