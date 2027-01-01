// 📰 The Morning Word: short stories unlocked with keys. Loaded only when a student opens it.
// Stories: mw_stories (cards) + mw_bodies (text, visible after unlocking). Keys: key_events via mw_keys / mw_unlock.
import { mediaUrls } from "./db.js?v=202701012039";
import { checkKeys } from "./keys.js?v=202701012039";

const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const LV = ["A2", "B1", "B2", "IELTS"]; // order = difficulty; the server gives the student's place in it
const TZ = "Asia/Bangkok";
const today = () => new Date().toLocaleDateString("en-CA", { timeZone: TZ }); // YYYY-MM-DD
const fmt = (d) => new Date(d + "T12:00:00").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
const isNew = (d) => (new Date(today()) - new Date(d)) / 864e5 < 3;
// next Monday or Thursday after today
const nextIssue = () => { const d = new Date(today() + "T12:00:00"); do d.setDate(d.getDate() + 1); while (![1, 4].includes(d.getDay())); return d.toISOString().slice(0, 10); };

export const ART = {
  sleep: `<svg viewBox="0 0 120 90"><circle cx="60" cy="48" r="30" fill="#fff" stroke="#2E5A44" stroke-width="3"/><path d="M47 46q5 4 10 0M63 46q5 4 10 0" stroke="#2E5A44" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M54 60q6 4 12 0" stroke="#2E5A44" stroke-width="3" fill="none" stroke-linecap="round"/><text x="88" y="26" font-size="16" font-weight="800" fill="#8C2550" font-family="Fraunces,serif">z</text><text x="98" y="14" font-size="12" font-weight="800" fill="#8C2550" font-family="Fraunces,serif">z</text><path d="M14 80h92" stroke="#E98FAE" stroke-width="4" stroke-linecap="round"/></svg>`,
  octo: `<svg viewBox="0 0 120 90"><path d="M36 50a24 24 0 0 1 48 0v8H36z" fill="#F7C6D6" stroke="#8C2550" stroke-width="3"/>${[38, 46, 54, 62, 70, 78].map((x, i) => `<path d="M${x} 58q${i % 2 ? 6 : -6} 10 0 20q-2 4 3 4" stroke="#8C2550" stroke-width="3" fill="none" stroke-linecap="round"/>`).join("")}<circle cx="52" cy="44" r="3" fill="#8C2550"/><circle cx="68" cy="44" r="3" fill="#8C2550"/></svg>`,
  sloth: `<svg viewBox="0 0 120 90"><path d="M10 18h100" stroke="#8B5E3C" stroke-width="5" stroke-linecap="round"/><path d="M42 18v14M78 18v14" stroke="#8B5E3C" stroke-width="4" stroke-linecap="round"/><ellipse cx="60" cy="48" rx="26" ry="20" fill="#C9B79C" stroke="#6B5640" stroke-width="3"/><ellipse cx="60" cy="50" rx="15" ry="11" fill="#F3E7D3"/><path d="M50 47q4-4 8 0M62 47q4-4 8 0" stroke="#6B5640" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M56 55q4 3 8 0" stroke="#6B5640" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="40" cy="40" r="3" fill="#9ED89A"/><circle cx="82" cy="58" r="3" fill="#9ED89A"/></svg>`,
  tea: `<svg viewBox="0 0 120 90"><path d="M36 38h44v22a22 22 0 0 1-44 0z" fill="#fff" stroke="#2E5A44" stroke-width="3"/><path d="M80 44q14 0 10 12t-10 6" fill="none" stroke="#2E5A44" stroke-width="3"/><path d="M50 30q-4-8 2-14M62 30q-4-8 2-14" stroke="#E8A93B" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
  note: `<svg viewBox="0 0 120 90"><path d="M50 62V20l36-8v42" fill="none" stroke="#5B4A8A" stroke-width="4" stroke-linejoin="round"/><ellipse cx="42" cy="64" rx="10" ry="8" fill="#B79CF2" stroke="#5B4A8A" stroke-width="3"/><ellipse cx="78" cy="56" rx="10" ry="8" fill="#B79CF2" stroke="#5B4A8A" stroke-width="3"/></svg>`,
  calendar: `<svg viewBox="0 0 120 90"><rect x="28" y="16" width="64" height="60" rx="8" fill="#fff" stroke="#2E5A44" stroke-width="3"/><path d="M28 32h64" stroke="#2E5A44" stroke-width="3"/><path d="M44 10v12M76 10v12" stroke="#2E5A44" stroke-width="4" stroke-linecap="round"/>${[0, 1, 2, 3].map((i) => `<rect x="${36 + i * 13}" y="42" width="9" height="9" rx="2" fill="#9ED89A"/>`).join("")}<rect x="88" y="42" width="0" height="0"/><path d="M38 60h44" stroke="#F29BB0" stroke-width="5" stroke-linecap="round"/></svg>`,
  tree: `<svg viewBox="0 0 120 90"><rect x="56" y="50" width="8" height="30" rx="3" fill="#8B5E3C"/><circle cx="60" cy="38" r="22" fill="#7FC37A" stroke="#2E5A44" stroke-width="3"/><circle cx="40" cy="50" r="13" fill="#A6D89B" stroke="#2E5A44" stroke-width="3"/><circle cx="82" cy="50" r="13" fill="#A6D89B" stroke="#2E5A44" stroke-width="3"/><circle cx="98" cy="18" r="8" fill="#F7D774"/></svg>`,
  phone: `<svg viewBox="0 0 120 90"><rect x="42" y="8" width="36" height="72" rx="8" fill="#fff" stroke="#5B4A8A" stroke-width="3"/><circle cx="54" cy="38" r="3" fill="#5B4A8A"/><circle cx="66" cy="38" r="3" fill="#5B4A8A"/><path d="M52 50h16" stroke="#5B4A8A" stroke-width="3" stroke-linecap="round"/><path d="M86 26q8 8 0 16M92 20q14 14 0 28" fill="none" stroke="#E8A93B" stroke-width="3" stroke-linecap="round"/></svg>`,
  bottle: `<svg viewBox="0 0 120 90"><rect x="52" y="8" width="16" height="10" rx="3" fill="#3C83C4"/><path d="M50 22h20l6 12v44a6 6 0 0 1-6 6H50a6 6 0 0 1-6-6V34z" fill="#D9EEF7" stroke="#2F5D8C" stroke-width="3"/><path d="M46 50h28" stroke="#2F5D8C" stroke-width="3"/><path d="M84 40l10-6 2 12" fill="none" stroke="#5FB37C" stroke-width="3" stroke-linecap="round"/></svg>`,
  clock: `<svg viewBox="0 0 120 90"><circle cx="60" cy="46" r="30" fill="#fff" stroke="#1F3550" stroke-width="3"/><path d="M60 46V28M60 46l13 8" stroke="#1F3550" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="46" r="3.5" fill="#E8609A"/><path d="M36 18l-8-6M84 18l8-6" stroke="#1F3550" stroke-width="4" stroke-linecap="round"/><path d="M92 70q8-2 10 6" stroke="#F29BB0" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
  paper: `<svg viewBox="0 0 120 90"><rect x="30" y="14" width="52" height="62" rx="6" fill="#fff" stroke="#1F3550" stroke-width="3"/><rect x="38" y="22" width="36" height="9" rx="2" fill="#F29BB0"/><path d="M38 40h16M38 48h16M38 56h12" stroke="#1F3550" stroke-width="3" stroke-linecap="round"/><rect x="60" y="40" width="14" height="14" rx="2" fill="#FFD66B"/><path d="M82 26h8v42a8 8 0 0 1-8 8" fill="#DCEBF7" stroke="#1F3550" stroke-width="3"/></svg>`,
  honey: `<svg viewBox="0 0 120 90"><path d="M44 30h32l4 8v34a8 8 0 0 1-8 8H48a8 8 0 0 1-8-8V38z" fill="#FFD66B" stroke="#8B5E3C" stroke-width="3"/><rect x="42" y="20" width="36" height="10" rx="3" fill="#E8A93B" stroke="#8B5E3C" stroke-width="3"/><rect x="48" y="46" width="24" height="16" rx="3" fill="#fff" opacity=".8"/><path d="M90 40l6-4 6 4v7l-6 4-6-4z" fill="#FFF3D1" stroke="#E8A93B" stroke-width="2.5"/><circle cx="24" cy="30" r="4" fill="#F7D774" stroke="#1F3550" stroke-width="2"/><path d="M20 26q-4-6 2-6M28 26q4-6-2-6" stroke="#1F3550" stroke-width="2" fill="none"/></svg>`,
  penguin: `<svg viewBox="0 0 120 90"><ellipse cx="60" cy="50" rx="20" ry="28" fill="#1F3550"/><ellipse cx="60" cy="56" rx="13" ry="20" fill="#fff"/><circle cx="54" cy="34" r="2.5" fill="#fff"/><circle cx="66" cy="34" r="2.5" fill="#fff"/><path d="M57 40l3 4 3-4z" fill="#E8A93B"/><path d="M48 24q-4 6 4 8M72 24q4 6-4 8" stroke="#F7D774" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="60" cy="76" rx="9" ry="6" fill="#FDF6E3" stroke="#8B5E3C" stroke-width="2.5"/><path d="M48 80h-6M72 80h6" stroke="#E8A93B" stroke-width="4" stroke-linecap="round"/><circle cx="20" cy="22" r="2" fill="#9CC3E6"/><circle cx="98" cy="16" r="2" fill="#9CC3E6"/><circle cx="92" cy="40" r="1.6" fill="#9CC3E6"/></svg>`,
  banana: `<svg viewBox="0 0 120 90"><path d="M28 30q8 44 64 36q-4 6-12 8q-50 6-58-40z" fill="#FFD66B" stroke="#8B5E3C" stroke-width="3" stroke-linejoin="round"/><path d="M26 30l-2-8" stroke="#8B5E3C" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="58" r="1.6" fill="#8B5E3C"/><circle cx="58" cy="61" r="1.6" fill="#8B5E3C"/><circle cx="66" cy="63" r="1.6" fill="#8B5E3C"/><path d="M90 20q10 0 10 12t-10 14q-10-2-10-14t10-12z" fill="#F29BB0" stroke="#8C2550" stroke-width="2.5"/><path d="M86 18l4 4 4-4" stroke="#5FB37C" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="87" cy="30" r="1.3" fill="#FFF3D1"/><circle cx="93" cy="34" r="1.3" fill="#FFF3D1"/><circle cx="88" cy="38" r="1.3" fill="#FFF3D1"/></svg>`,
  wall: `<svg viewBox="0 0 120 90"><circle cx="96" cy="18" r="9" fill="#F7D774"/><path d="M8 70l20-14 18 8 22-20 22 12 22-10" fill="none" stroke="#8B5E3C" stroke-width="6" stroke-linejoin="round"/>${[28, 68, 90].map((x, i) => `<rect x="${x - 6}" y="${[48, 36, 46][i]}" width="12" height="12" fill="#E8D7B8" stroke="#8B5E3C" stroke-width="2.5"/>`).join("")}<path d="M6 82h108" stroke="#9ED89A" stroke-width="4" stroke-linecap="round"/><circle cx="24" cy="18" r="5" fill="#fff" stroke="#1F3550" stroke-width="2"/><path d="M18 18h-6M30 18h6" stroke="#1F3550" stroke-width="2.5"/></svg>`,
  onion: `<svg viewBox="0 0 120 90"><path d="M60 16q-26 26-22 44a22 22 0 0 0 44 0q4-18-22-44z" fill="#D7C3F2" stroke="#5B4A8A" stroke-width="3"/><path d="M60 22q-12 22-8 50M60 22q12 22 8 50" stroke="#5B4A8A" stroke-width="2" fill="none" opacity=".6"/><path d="M60 16v-8" stroke="#5FB37C" stroke-width="4" stroke-linecap="round"/><path d="M92 34q4 6 0 10q-4-4 0-10zM100 50q4 6 0 10q-4-4 0-10z" fill="#9CC3E6"/></svg>`,
  biscuit: `<svg viewBox="0 0 120 90"><path d="M8 74h104" stroke="#8B5E3C" stroke-width="4" stroke-linecap="round"/><circle cx="56" cy="56" r="16" fill="#E8B86B" stroke="#8B5E3C" stroke-width="3"/><circle cx="50" cy="52" r="2.2" fill="#6B4423"/><circle cx="60" cy="50" r="2.2" fill="#6B4423"/><circle cx="58" cy="62" r="2.2" fill="#6B4423"/><circle cx="88" cy="32" r="16" fill="#fff" stroke="#1F3550" stroke-width="3"/><path d="M88 22v10l7 4" stroke="#E8609A" stroke-width="3" fill="none" stroke-linecap="round"/><text x="22" y="34" font-size="20" font-weight="800" fill="#8C2550" font-family="Fraunces,serif">5s</text></svg>`,
  bee: `<svg viewBox="0 0 120 90"><ellipse cx="60" cy="50" rx="22" ry="15" fill="#FFD66B" stroke="#1F3550" stroke-width="3"/><path d="M54 36v28M66 36v28" stroke="#1F3550" stroke-width="5"/><circle cx="84" cy="48" r="7" fill="#1F3550"/><ellipse cx="52" cy="30" rx="10" ry="12" fill="#E4F1F8" stroke="#1F3550" stroke-width="2.5"/><ellipse cx="66" cy="28" rx="10" ry="12" fill="#E4F1F8" stroke="#1F3550" stroke-width="2.5"/><path d="M38 52l-8 2" stroke="#1F3550" stroke-width="3" stroke-linecap="round"/><path d="M10 78q20-10 40 0t40 0 30 0" stroke="#5FB37C" stroke-width="3" fill="none"/></svg>`,
  bowl: `<svg viewBox="0 0 120 90"><path d="M26 44h68a34 30 0 0 1-68 0z" fill="#fff" stroke="#2E5A44" stroke-width="3"/><path d="M30 44q30-22 60 0" fill="#F3E7D3"/><circle cx="48" cy="38" r="5" fill="#E98FAE"/><circle cx="62" cy="34" r="5" fill="#9ED89A"/><circle cx="74" cy="40" r="5" fill="#E8A93B"/><path d="M86 18l-18 22M94 22l-20 20" stroke="#8B5E3C" stroke-width="3" stroke-linecap="round"/><text x="14" y="26" font-size="16" font-weight="800" fill="#2E5A44" font-family="Fraunces,serif">80%</text></svg>`,
  drop: `<svg viewBox="0 0 120 90"><path d="M60 10q-24 30-24 46a24 24 0 0 0 48 0q0-16-24-46z" fill="#9CC3E6" stroke="#2F5D8C" stroke-width="3"/><path d="M50 56a10 10 0 0 0 10 10" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M90 30a14 14 0 1 1-4-10M86 14v6h6" stroke="#5FB37C" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
  bike: `<svg viewBox="0 0 120 90"><circle cx="34" cy="58" r="16" fill="none" stroke="#2E5A44" stroke-width="3.5"/><circle cx="86" cy="58" r="16" fill="none" stroke="#2E5A44" stroke-width="3.5"/><path d="M34 58l16-22h26l10 22M50 36l12 22h-28M76 36l-4-10h-8M44 30h12" stroke="#E8609A" stroke-width="3.5" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M98 16l6 10h-12z" fill="#E8A93B"/><path d="M98 26v12" stroke="#8B5E3C" stroke-width="3"/></svg>`,
  bin: `<svg viewBox="0 0 120 90"><path d="M38 30h44l-4 48H42z" fill="#E3F0D2" stroke="#2E5A44" stroke-width="3" stroke-linejoin="round"/><rect x="32" y="22" width="56" height="8" rx="3" fill="#9ED89A" stroke="#2E5A44" stroke-width="3"/><path d="M52 40v28M68 40v28" stroke="#2E5A44" stroke-width="2.5" stroke-linecap="round"/><circle cx="92" cy="16" r="8" fill="#F29BB0"/><path d="M92 8q2-4 6-4" stroke="#5FB37C" stroke-width="2.5" fill="none"/><path d="M14 40q4-10 14-6q-2 10-14 6z" fill="#FFD66B" stroke="#8B5E3C" stroke-width="2"/></svg>`,
  pill: `<svg viewBox="0 0 120 90"><g transform="rotate(-30 60 46)"><rect x="30" y="34" width="60" height="24" rx="12" fill="#fff" stroke="#8C2550" stroke-width="3"/><path d="M60 34h18a12 12 0 0 1 0 24H60z" fill="#F29BB0"/><rect x="30" y="34" width="60" height="24" rx="12" fill="none" stroke="#8C2550" stroke-width="3"/></g><path d="M90 66l4 4 8-10" stroke="#5FB37C" stroke-width="4" fill="none" stroke-linecap="round"/><text x="16" y="28" font-size="14" font-weight="800" fill="#5B4A8A" font-family="Fraunces,serif">?</text></svg>`,
  speech: `<svg viewBox="0 0 120 90"><rect x="14" y="14" width="56" height="30" rx="10" fill="#fff" stroke="#5B4A8A" stroke-width="3"/><path d="M26 44l-4 10 12-10" fill="#fff" stroke="#5B4A8A" stroke-width="3" stroke-linejoin="round"/><rect x="50" y="40" width="56" height="30" rx="10" fill="#D7C3F2" stroke="#5B4A8A" stroke-width="3"/><path d="M94 70l4 10-12-10" fill="#D7C3F2" stroke="#5B4A8A" stroke-width="3" stroke-linejoin="round"/><path d="M24 26h36M24 34h24M60 52h36M60 60h24" stroke="#5B4A8A" stroke-width="3" stroke-linecap="round"/></svg>`,
  chart: `<svg viewBox="0 0 120 90"><path d="M20 12v64h84" stroke="#1F3550" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="32" y="56" width="12" height="20" rx="2" fill="#9CC3E6"/><rect x="52" y="44" width="12" height="32" rx="2" fill="#9CC3E6"/><rect x="72" y="34" width="12" height="42" rx="2" fill="#9CC3E6"/><path d="M30 24q20-4 30 10t40 2" stroke="#E8609A" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-dasharray="1 7"/><path d="M28 22l8 0" stroke="#E8609A" stroke-width="3.5" stroke-linecap="round"/></svg>`,
  jar: `<svg viewBox="0 0 120 90">${[[30, "#E98FAE"], [60, "#B79CF2"], [90, "#F7D774"]].map(([x, c]) => `<rect x="${x - 12}" y="34" width="24" height="40" rx="5" fill="${c}" stroke="#8B5E3C" stroke-width="2.5"/><rect x="${x - 13}" y="26" width="26" height="8" rx="2" fill="#fff" stroke="#8B5E3C" stroke-width="2.5"/>`).join("")}<path d="M6 80h108" stroke="#8B5E3C" stroke-width="3" stroke-linecap="round"/><text x="54" y="18" font-size="14" font-weight="800" fill="#8C2550" font-family="Fraunces,serif">×24</text></svg>`,
  cat: `<svg viewBox="0 0 120 90"><path d="M26 70q-4-26 22-30q30-4 42 14q8 14-4 18H30q-6 0-4-2z" fill="#F2B880" stroke="#1F3550" stroke-width="3" stroke-linejoin="round"/><path d="M78 48l4-14 8 10M92 44l6-12 4 14" fill="#F2B880" stroke="#1F3550" stroke-width="3" stroke-linejoin="round"/><path d="M84 56q3 2 6 0M94 56q3 2 6 0" stroke="#1F3550" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M26 70q-14 2-14-10" stroke="#1F3550" stroke-width="3" fill="none" stroke-linecap="round"/><text x="96" y="26" font-size="12" font-weight="800" fill="#9CC3E6" font-family="Fraunces,serif">z</text><text x="104" y="16" font-size="9" font-weight="800" fill="#9CC3E6" font-family="Fraunces,serif">z</text></svg>`,
  bamboo: `<svg viewBox="0 0 120 90">${[[40, 84, 10], [60, 84, 4], [80, 84, 16]].map(([x, b, t]) => `<path d="M${x} ${b}V${t}" stroke="#6FA86A" stroke-width="7" stroke-linecap="round"/>${[30, 50, 70].map((y) => `<path d="M${x - 4} ${y}h8" stroke="#3F7A4A" stroke-width="2.5"/>`).join("")}`).join("")}<path d="M60 20q14-8 22-4q-12 4-22 4zM40 34q-14-6-22-2q12 4 22 2zM80 30q14-4 20 2q-12 0-20-2z" fill="#8CC49A" stroke="#1F3550" stroke-width="2"/><path d="M60 4v-4" stroke="#E8609A" stroke-width="3" stroke-dasharray="1 3"/></svg>`,
  koala: `<svg viewBox="0 0 120 90"><path d="M92 6v84" stroke="#8B5E3C" stroke-width="7" stroke-linecap="round"/><circle cx="40" cy="30" r="12" fill="#C9CDD4" stroke="#1F3550" stroke-width="3"/><circle cx="80" cy="30" r="12" fill="#C9CDD4" stroke="#1F3550" stroke-width="3"/><ellipse cx="60" cy="44" rx="24" ry="22" fill="#B4B9C2" stroke="#1F3550" stroke-width="3"/><ellipse cx="60" cy="50" rx="7" ry="9" fill="#1F3550"/><path d="M48 40q3 2 6 0M66 40q3 2 6 0" stroke="#1F3550" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M96 20q10-6 16 0q-8 4-16 0zM96 50q10-6 16 0q-8 4-16 0z" fill="#8CC49A" stroke="#1F3550" stroke-width="2"/></svg>`,
  camel: `<svg viewBox="0 0 120 90"><path d="M6 80h108" stroke="#E8A93B" stroke-width="3" stroke-linecap="round"/><path d="M30 56q0-16 12-18q6-14 14-2q8-12 16 2q8 0 10 10l8-16q4-8 12-6l4 4h-6l-10 24v6H30z" fill="#E8C089" stroke="#1F3550" stroke-width="3" stroke-linejoin="round"/><path d="M36 62v16M48 62v16M72 62v16M82 62v16" stroke="#1F3550" stroke-width="3.5" stroke-linecap="round"/><circle cx="100" cy="32" r="1.8" fill="#1F3550"/><circle cx="22" cy="18" r="8" fill="#F7D774"/></svg>`,
  goat: `<svg viewBox="0 0 120 90"><ellipse cx="54" cy="52" rx="26" ry="16" fill="#fff" stroke="#1F3550" stroke-width="3"/><path d="M38 64v16M48 66v14M62 66v14M72 64v16" stroke="#1F3550" stroke-width="3.5" stroke-linecap="round"/><path d="M76 46q4-16 16-14q10 2 8 14q-2 8-10 10q-8 0-14-10z" fill="#fff" stroke="#1F3550" stroke-width="3"/><path d="M84 34q-2-14 10-20M92 32q2-12 12-14" stroke="#8B5E3C" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M92 56q-2 8 2 12" stroke="#1F3550" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="92" cy="42" r="2" fill="#1F3550"/><path d="M14 20l3 6 6 1-5 4 1 6-5-3-6 3 1-6-4-4 6-1z" fill="#E98FAE"/></svg>`,
  dolphin: `<svg viewBox="0 0 120 90"><path d="M6 66q14-8 28 0t28 0t28 0t24 0" stroke="#6FA8DC" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M22 56q10-30 50-28q18 2 26 10l10 2-8 4q-6 14-28 16q-16 2-28-4l-10 10-2-14z" fill="#9CC3E6" stroke="#1F3550" stroke-width="3" stroke-linejoin="round"/><path d="M56 30l6-12 6 12" fill="#9CC3E6" stroke="#1F3550" stroke-width="3" stroke-linejoin="round"/><circle cx="88" cy="40" r="2.2" fill="#1F3550"/><path d="M76 40q3-2 6 0" stroke="#1F3550" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`,
  sunflower: `<svg viewBox="0 0 120 90"><path d="M60 50v38" stroke="#6FA86A" stroke-width="4"/><path d="M60 70q-14-8-18 0q10 6 18 0z" fill="#8CC49A" stroke="#1F3550" stroke-width="2"/>${Array.from({ length: 12 }, (_, k) => `<ellipse cx="60" cy="16" rx="6" ry="12" fill="#F7D774" stroke="#E8A93B" stroke-width="1.5" transform="rotate(${k * 30} 60 32)"/>`).join("")}<circle cx="60" cy="32" r="12" fill="#8B5E3C" stroke="#1F3550" stroke-width="3"/><circle cx="104" cy="14" r="7" fill="#F7D774"/></svg>`,
  brick: `<svg viewBox="0 0 120 90"><rect x="22" y="44" width="76" height="30" rx="3" fill="#E96F5A" stroke="#1F3550" stroke-width="3"/>${[34, 54, 74].map((x) => `<rect x="${x - 7}" y="34" width="14" height="10" rx="2" fill="#F08A74" stroke="#1F3550" stroke-width="3"/>`).join("")}<rect x="36" y="14" width="40" height="18" rx="3" fill="#F7D774" stroke="#1F3550" stroke-width="3"/><rect x="44" y="6" width="10" height="8" rx="2" fill="#F7D774" stroke="#1F3550" stroke-width="3"/><rect x="60" y="6" width="10" height="8" rx="2" fill="#F7D774" stroke="#1F3550" stroke-width="3"/></svg>`,
  sky: `<svg viewBox="0 0 120 90"><circle cx="86" cy="28" r="14" fill="#F7D774" stroke="#E8A93B" stroke-width="3"/><path d="M20 60q0-12 14-12q4-10 16-8q14 0 14 14q10 0 10 10H20z" fill="#fff" stroke="#1F3550" stroke-width="3" stroke-linejoin="round"/><path d="M10 82q20-16 50-16t50 16" stroke="#E98FAE" stroke-width="4" fill="none"/><path d="M16 84q18-12 44-12t44 12" stroke="#9CC3E6" stroke-width="4" fill="none"/></svg>`,
  yawn: `<svg viewBox="0 0 120 90"><circle cx="60" cy="46" r="30" fill="#F7D774" stroke="#1F3550" stroke-width="3"/><path d="M44 38q4-3 8 0M68 38q4-3 8 0" stroke="#1F3550" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="60" cy="58" rx="8" ry="11" fill="#8C2550" stroke="#1F3550" stroke-width="3"/><path d="M94 20q6 0 6 6M100 12q10 0 10 10" stroke="#9CC3E6" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
  fish: `<svg viewBox="0 0 120 90"><path d="M26 18h68v56a8 8 0 0 1-8 8H34a8 8 0 0 1-8-8z" fill="#E4F1F8" stroke="#1F3550" stroke-width="3"/><path d="M26 30h68" stroke="#9CC3E6" stroke-width="2.5"/><path d="M44 54q10-14 26-6l10-8v20l-10-6q-16 8-26-0z" fill="#F2A65A" stroke="#1F3550" stroke-width="3" stroke-linejoin="round"/><circle cx="52" cy="52" r="2" fill="#1F3550"/><circle cx="40" cy="42" r="2.5" fill="none" stroke="#9CC3E6" stroke-width="2"/><circle cx="36" cy="34" r="1.6" fill="none" stroke="#9CC3E6" stroke-width="2"/></svg>`,
  keyboard: `<svg viewBox="0 0 120 90"><rect x="10" y="30" width="100" height="42" rx="6" fill="#fff" stroke="#1F3550" stroke-width="3"/>${"QWERTY".split("").map((c, i) => `<rect x="${18 + i * 14}" y="38" width="11" height="11" rx="2" fill="#E4F1F8" stroke="#1F3550" stroke-width="1.5"/><text x="${23.5 + i * 14}" y="46.5" font-size="8" text-anchor="middle" font-weight="800" fill="#1F3550" font-family="Mulish,sans-serif">${c}</text>`).join("")}<rect x="30" y="56" width="60" height="9" rx="2" fill="#E4F1F8" stroke="#1F3550" stroke-width="1.5"/></svg>`,
  ice: `<svg viewBox="0 0 120 90"><path d="M30 20h60l-6 62H36z" fill="#E4F1F8" stroke="#1F3550" stroke-width="3" stroke-linejoin="round"/><path d="M32 40h56" stroke="#9CC3E6" stroke-width="2.5"/><rect x="42" y="30" width="16" height="14" rx="3" fill="#fff" stroke="#6FA8DC" stroke-width="2.5" transform="rotate(-10 50 37)"/><rect x="60" y="32" width="15" height="13" rx="3" fill="#fff" stroke="#6FA8DC" stroke-width="2.5" transform="rotate(12 67 38)"/></svg>`,
  banhchung: `<svg viewBox="0 0 120 90"><rect x="32" y="22" width="56" height="52" rx="6" fill="#8CC49A" stroke="#1F3550" stroke-width="3"/><path d="M32 40h56M32 58h56M50 22v52M70 22v52" stroke="#F3E6C4" stroke-width="3.5"/><path d="M14 80h92" stroke="#E8A93B" stroke-width="3" stroke-linecap="round"/><path d="M100 18l2 5 5 1-4 3 1 5-4-3-5 3 1-5-4-3 5-1z" fill="#E98FAE"/></svg>`,
  hiccup: `<svg viewBox="0 0 120 90"><circle cx="52" cy="48" r="26" fill="#F9D3C0" stroke="#1F3550" stroke-width="3"/><circle cx="44" cy="42" r="2.5" fill="#1F3550"/><circle cx="60" cy="42" r="2.5" fill="#1F3550"/><ellipse cx="52" cy="56" rx="4" ry="5" fill="#8C2550"/><text x="80" y="30" font-size="16" font-weight="800" fill="#E8609A" font-family="Fraunces,serif">hic!</text></svg>`,
  moon: `<svg viewBox="0 0 120 90"><path d="M62 14a30 30 0 1 0 28 40a24 24 0 1 1-28-40z" fill="#F7D774" stroke="#E8A93B" stroke-width="3"/><path d="M20 20l2 5 5 1-4 3 1 5-4-3-5 3 1-5-4-3 5-1zM98 20l1.5 4 4 .8-3 2.4.8 4-3.3-2.2-3.5 2.2.8-4-3-2.4 4-.8z" fill="#B79CF2"/><path d="M90 70q6-4 12 0" stroke="#9CC3E6" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
  coffee: `<svg viewBox="0 0 120 90"><path d="M40 26h40l-4 14H44z" fill="#C9CDD4" stroke="#1F3550" stroke-width="3" stroke-linejoin="round"/><path d="M44 40h32v40a4 4 0 0 1-4 4H48a4 4 0 0 1-4-4z" fill="#fff" stroke="#1F3550" stroke-width="3"/><rect x="47" y="56" width="26" height="25" fill="#8B5E3C"/><rect x="47" y="70" width="26" height="11" fill="#F3E6C4"/><path d="M76 50h8a8 8 0 0 1 0 16h-8" stroke="#1F3550" stroke-width="3" fill="none"/><path d="M52 18q-4-6 0-10M62 18q-4-6 0-10M72 18q-4-6 0-10" stroke="#9CC3E6" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`,
  city: `<svg viewBox="0 0 120 90">${[[10, 40], [30, 24], [52, 34], [74, 16], [94, 38]].map(([x, y]) => `<rect x="${x}" y="${y}" width="18" height="${84 - y}" fill="#C9CDD4" stroke="#1F3550" stroke-width="2.5"/>`).join("")}<rect x="30" y="18" width="18" height="6" fill="#8CC49A" stroke="#1F3550" stroke-width="2"/><rect x="74" y="10" width="18" height="6" fill="#8CC49A" stroke="#1F3550" stroke-width="2"/><circle cx="104" cy="14" r="8" fill="#F2A65A"/><path d="M4 84h112" stroke="#1F3550" stroke-width="3"/></svg>`,
  mangrove: `<svg viewBox="0 0 120 90"><path d="M6 66q14-6 28 0t28 0t28 0t24 0" stroke="#6FA8DC" stroke-width="3" fill="none"/><path d="M60 50v-16M60 50q-10 6-16 20M60 50q10 6 16 20M60 50q-2 10-6 20M60 50q2 10 6 20" stroke="#8B5E3C" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="60" cy="26" rx="30" ry="16" fill="#8CC49A" stroke="#1F3550" stroke-width="3"/><path d="M20 76q6-6 12 0" stroke="#E8609A" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
  stars: `<svg viewBox="0 0 120 90"><rect x="0" y="0" width="120" height="90" rx="8" fill="#2F3F63"/>${[[20, 20], [44, 12], [70, 28], [96, 14], [30, 44], [88, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#FFF3D1"/>`).join("")}<path d="M10 58q30-16 100-10" stroke="#B79CF2" stroke-width="6" opacity=".35" fill="none"/>${[14, 30, 46, 62, 78, 94].map((x, i) => `<rect x="${x}" y="${66 - (i % 3) * 6}" width="12" height="${24 + (i % 3) * 6}" fill="#1F3550"/><rect x="${x + 3}" y="${70 - (i % 3) * 6}" width="3" height="3" fill="#F7D774"/>`).join("")}</svg>`,
  rice: `<svg viewBox="0 0 120 90"><path d="M4 70h112" stroke="#6FA8DC" stroke-width="3"/><path d="M4 78h112" stroke="#9CC3E6" stroke-width="2"/>${[20, 40, 60, 80, 100].map((x) => `<path d="M${x} 70q-2-24 ${x % 40 ? 8 : -8} -40M${x} 70q2-18 -6 -32M${x} 70q0-20 6 -28" stroke="#6FA86A" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="${x + (x % 40 ? 8 : -8)}" cy="30" r="3" fill="#E8C089"/>`).join("")}</svg>`,
  shirt: `<svg viewBox="0 0 120 90"><path d="M44 14l-24 12 8 16 10-4v42h44V38l10 4 8-16-24-12q-6 8-16 8t-16-8z" fill="#E98FAE" stroke="#1F3550" stroke-width="3" stroke-linejoin="round"/><path d="M54 48h20M54 58h20" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M96 66l6 6 10-12" stroke="#6FA86A" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>`,
  plantlight: `<svg viewBox="0 0 120 90">${[22, 52].map((y) => `<rect x="14" y="${y}" width="92" height="6" rx="2" fill="#C9CDD4" stroke="#1F3550" stroke-width="2.5"/><path d="M20 ${y - 14}h80" stroke="#B79CF2" stroke-width="4" stroke-linecap="round"/>${[30, 50, 70, 90].map((x) => `<path d="M${x} ${y}q-6-10 0-14q6 4 0 14z" fill="#8CC49A" stroke="#1F3550" stroke-width="1.8"/>`).join("")}`).join("")}<path d="M14 84h92" stroke="#1F3550" stroke-width="3"/></svg>`,
  brain: `<svg viewBox="0 0 120 90"><path d="M60 16q-24-4-28 16q-14 6-6 22q0 16 20 16q6 8 14 4q8 4 14-4q20 0 20-16q8-16-6-22q-4-20-28-16z" fill="#F4B3C3" stroke="#1F3550" stroke-width="3" stroke-linejoin="round"/><path d="M60 16v58M44 34q8 4 4 14M76 34q-8 4-4 14" stroke="#1F3550" stroke-width="2.5" fill="none" stroke-linecap="round"/><text x="8" y="22" font-size="13" font-weight="800" fill="#6FA8DC" font-family="Fraunces,serif">A</text><text x="100" y="22" font-size="13" font-weight="800" fill="#E8A93B" font-family="Fraunces,serif">Ă</text></svg>`,
  wheel: `<svg viewBox="0 0 120 90"><circle cx="60" cy="46" r="34" fill="#fff" stroke="#1F3550" stroke-width="3"/>${Array.from({ length: 8 }, (_, k) => `<path d="M60 46L${(60 + 34 * Math.cos(k * 0.785)).toFixed(1)} ${(46 + 34 * Math.sin(k * 0.785)).toFixed(1)}A34 34 0 0 1 ${(60 + 34 * Math.cos((k + 1) * 0.785)).toFixed(1)} ${(46 + 34 * Math.sin((k + 1) * 0.785)).toFixed(1)}z" fill="${["#F7D774", "#9CC3E6", "#E98FAE", "#8CC49A"][k % 4]}"/>`).join("")}<circle cx="60" cy="46" r="5" fill="#1F3550"/><path d="M60 4l-6 10h12z" fill="#1F3550"/></svg>`,
  ticket: `<svg viewBox="0 0 120 90"><path d="M14 26h92v12a8 8 0 0 0 0 16v12H14V54a8 8 0 0 0 0-16z" fill="#F7D774" stroke="#1F3550" stroke-width="3" stroke-linejoin="round"/><path d="M80 26v40" stroke="#1F3550" stroke-width="2.5" stroke-dasharray="4 4"/><path d="M28 40h40M28 50h28" stroke="#8B5E3C" stroke-width="3" stroke-linecap="round"/><path d="M90 40l8 12M98 40l-8 12" stroke="#E8609A" stroke-width="3" stroke-linecap="round"/></svg>`,
  box: `<svg viewBox="0 0 120 90"><path d="M30 34l30-14 30 14v36l-30 14-30-14z" fill="#E8C089" stroke="#1F3550" stroke-width="3" stroke-linejoin="round"/><path d="M30 34l30 14 30-14M60 48v36" stroke="#1F3550" stroke-width="3" fill="none"/><path d="M96 20l6 6M102 20l-6 6" stroke="#8B5E3C" stroke-width="3" stroke-linecap="round"/><path d="M14 64l6-6 4 4-6 6z" fill="#9CC3E6" stroke="#1F3550" stroke-width="2"/><path d="M98 60q6-6 12 0q-6 10-6 10t-6-10z" fill="#E98FAE"/></svg>`,
  spotlight: `<svg viewBox="0 0 120 90"><path d="M50 6h20l26 80H24z" fill="#FFF3D1"/><rect x="48" y="0" width="24" height="10" rx="3" fill="#1F3550"/><circle cx="60" cy="46" r="9" fill="#F9D3C0" stroke="#1F3550" stroke-width="3"/><path d="M46 80q0-20 14-20t14 20z" fill="#E98FAE" stroke="#1F3550" stroke-width="3"/><circle cx="14" cy="70" r="6" fill="#C9CDD4"/><circle cx="106" cy="70" r="6" fill="#C9CDD4"/></svg>`,
  wave: `<svg viewBox="0 0 120 90"><path d="M8 70q16-6 24-24q8-20 16-4q8 20 20 10q10-10 20 2q8 10 24 2" stroke="#1F3550" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="40" cy="36" r="5" fill="#E8609A"/><circle cx="112" cy="56" r="5" fill="#6FA86A"/><path d="M40 20v-8M112 40v-8" stroke="#1F3550" stroke-width="2" stroke-dasharray="2 3"/><text x="28" y="12" font-size="9" font-weight="800" fill="#E8609A" font-family="Mulish,sans-serif">peak</text><text x="100" y="30" font-size="9" font-weight="800" fill="#6FA86A" font-family="Mulish,sans-serif">end</text></svg>`,
  crowd: `<svg viewBox="0 0 120 90">${[[24, "#C9CDD4"], [44, "#C9CDD4"], [76, "#C9CDD4"], [96, "#C9CDD4"], [60, "#8CC49A"]].map(([x, c]) => `<circle cx="${x}" cy="${x === 60 ? 34 : 40}" r="9" fill="${c}" stroke="#1F3550" stroke-width="2.5"/><path d="M${x - 12} 80q0-24 12-24t12 24z" fill="${c}" stroke="#1F3550" stroke-width="2.5"/>`).join("")}<path d="M74 52l14-14" stroke="#1F3550" stroke-width="3" stroke-linecap="round"/><path d="M90 32l2 6" stroke="#E8609A" stroke-width="3" stroke-linecap="round"/></svg>`,
  eye: `<svg viewBox="0 0 120 90"><path d="M12 46q48-44 96 0q-48 44-96 0z" fill="#fff" stroke="#1F3550" stroke-width="3"/><circle cx="60" cy="46" r="15" fill="#9CC3E6" stroke="#1F3550" stroke-width="3"/><circle cx="60" cy="46" r="6" fill="#1F3550"/><circle cx="64" cy="42" r="2" fill="#fff"/><path d="M96 16q4 4 8 0M106 24q4 4 8 0" stroke="#E98FAE" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
  bulb: `<svg viewBox="0 0 120 90"><path d="M60 10a22 22 0 0 0-12 40v8h24v-8a22 22 0 0 0-12-40z" fill="#F7D774" stroke="#1F3550" stroke-width="3"/><rect x="48" y="60" width="24" height="8" rx="2" fill="#C9CDD4" stroke="#1F3550" stroke-width="3"/><path d="M54 74h12" stroke="#1F3550" stroke-width="3" stroke-linecap="round"/><path d="M24 30h-10M106 30h-10M32 10l-6-6M88 10l6-6" stroke="#E8A93B" stroke-width="3" stroke-linecap="round"/></svg>`,
  checklist: `<svg viewBox="0 0 120 90"><rect x="28" y="8" width="64" height="76" rx="6" fill="#fff" stroke="#1F3550" stroke-width="3"/>${[24, 42, 60].map((y, i) => `<rect x="38" y="${y}" width="10" height="10" rx="2" fill="${i < 2 ? "#8CC49A" : "#fff"}" stroke="#1F3550" stroke-width="2"/><path d="M54 ${y + 5}h28" stroke="#9CC3E6" stroke-width="3" stroke-linecap="round"/>`).join("")}<path d="M40 29l3 3 5-6M40 47l3 3 5-6" stroke="#1F3550" stroke-width="2" fill="none"/><path d="M40 65h6" stroke="#E8609A" stroke-width="3"/></svg>`,
  goose: `<svg viewBox="0 0 120 90"><path d="M20 66q40-30 80 0" stroke="#1F3550" stroke-width="3" fill="#F9D3C0"/>${[30, 44, 58, 72, 86].map((x, i) => `<circle cx="${x}" cy="${58 - Math.sin(i / 4 * 3.14) * 12}" r="3" fill="#F4B3A0" stroke="#1F3550" stroke-width="1.5"/><path d="M${x} ${54 - Math.sin(i / 4 * 3.14) * 12}v-10" stroke="#8B5E3C" stroke-width="2" stroke-linecap="round"/>`).join("")}<path d="M90 14q6 8 0 16M100 18q6 8 0 16" stroke="#9CC3E6" stroke-width="3" fill="none" stroke-linecap="round"/><text x="12" y="26" font-size="16" fill="#B79CF2">♪</text></svg>`,
  hourglass: `<svg viewBox="0 0 120 90"><rect x="38" y="8" width="44" height="6" rx="2" fill="#8B5E3C"/><rect x="38" y="76" width="44" height="6" rx="2" fill="#8B5E3C"/><path d="M42 14h36q0 20-18 31q18 11 18 31H42q0-20 18-31q-18-11-18-31z" fill="#fff" stroke="#1F3550" stroke-width="3"/><path d="M48 20h24q-4 12-12 18q-8-6-12-18zM46 76q2-12 14-16q12 4 14 16z" fill="#E8C089"/><path d="M60 44v16" stroke="#E8C089" stroke-width="2" stroke-dasharray="2 2"/></svg>`,
  tags: `<svg viewBox="0 0 120 90">${[[14, "#C9CDD4", "$59"], [46, "#E98FAE", "$125"], [80, "#8CC49A", "$125"]].map(([x, c, t], i) => `<g transform="rotate(${[-6, 4, -3][i]} ${x + 14} 40)"><path d="M${x} 24h22l6 8v32H${x}z" fill="${c}" stroke="#1F3550" stroke-width="2.5"/><circle cx="${x + 22}" cy="31" r="2" fill="#fff"/><text x="${x + 13}" y="52" font-size="9" text-anchor="middle" font-weight="800" fill="#1F3550" font-family="Mulish,sans-serif">${t}</text></g>`).join("")}<path d="M90 76l4 4 8-10" stroke="#2E5A44" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
};

let CSS_DONE = false;
const CSS = `
#mw{--ink:#1F2D25;--blue:#2F5D8C;--pink:#E8609A;--pinkd:#8C2550;--line:#E8E0CF;color-scheme:light}
#mw [hidden]{display:none!important}
#mw .paper{background:#FFFDF7;border-radius:22px;box-shadow:0 10px 30px -22px rgba(0,0,0,.45);padding:16px 18px 14px;border:1px solid #EFE6D2}
#mw .mast{display:grid;grid-template-columns:1fr auto 1fr;align-items:end;border-bottom:3px double #2E3A33;padding-bottom:6px;gap:8px}
#mw .mast h1{font:700 34px Fraunces,serif;color:#22302A;text-align:center;margin:0}
#mw .mast .dt,#mw .mast .ed{font-size:12px;font-weight:800;color:#7A6E5A;text-transform:uppercase;letter-spacing:.06em}#mw .mast .ed{text-align:right}
#mw .edrow{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:10px 0 0}
#mw .eds{display:flex;background:#F4EEDF;border-radius:999px;padding:3px}#mw .eds button{min-height:34px;padding:3px 16px;background:none;color:#7A6E5A;border:0;border-radius:999px;font-weight:800;box-shadow:none}
#mw .eds button[aria-pressed=true]{background:var(--blue);color:#fff}
#mw .ednote{font-size:13.5px;color:#5E4A1A}#mw .ednote.up{background:#FDE4EC;color:var(--pinkd);border-radius:999px;padding:3px 12px}
#mw .wallet{display:flex;gap:12px;align-items:center;background:#FFF3D1;border-radius:16px;padding:10px 14px;margin:12px 0}
#mw .keys{font:800 22px Fraunces,serif;color:#7A5600;white-space:nowrap}#mw .keys small{font:800 12px Mulish,sans-serif;display:block;color:#A07A1E}
#mw .how{font-size:13.5px;color:#5E4A1A;line-height:1.45}
#mw .front{display:grid;grid-template-columns:1fr 1fr}
#mw .story{all:unset;box-sizing:border-box;cursor:pointer;padding:12px 14px;border-bottom:1px solid var(--line);display:flex;flex-direction:column;gap:6px;transition:background .2s}
#mw .story:nth-child(even){border-left:1px solid var(--line)}#mw .story:not(.lead):last-child:nth-child(even){grid-column:span 2;border-left:0}#mw .story:hover{background:#FFF8E6}#mw .story:focus-visible{outline:3px solid var(--pink);outline-offset:-3px}
#mw .story.lead{grid-column:span 2;display:grid;grid-template-columns:1.1fr 1fr;grid-template-rows:auto auto 1fr auto;column-gap:18px;border-left:0}
#mw .story.lead .art{grid-row:1/5;grid-column:1;height:190px}#mw .story.lead>*:not(.art){grid-column:2}
#mw .story .art{height:86px;border-radius:12px;display:grid;place-items:center}#mw .story .art svg{height:76%}
#mw .kick{display:flex;justify-content:space-between;gap:6px;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.08em;color:#B0587E}
#mw .sdate{font-size:12px;color:#7A6E5A;letter-spacing:.02em;text-transform:none}
#mw .newb{background:var(--pink);color:#fff;border-radius:999px;padding:1px 7px;font-size:10.5px;letter-spacing:.06em;text-transform:uppercase;margin-right:4px}
#mw .story h3{font:700 19px/1.2 Fraunces,serif;color:#22302A;margin:0}#mw .story.lead h3{font-size:28px}
#mw .teaser{font-size:14px;color:#55635B;line-height:1.4;margin:0}#mw .story.locked .teaser{-webkit-mask-image:linear-gradient(90deg,#000 55%,transparent);mask-image:linear-gradient(90deg,#000 55%,transparent)}
#mw .meta{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-top:auto;font-size:12px;font-weight:800;color:#7A6E5A}
#mw .lockb{background:#2E3A33;color:#FFE9A8;border-radius:999px;padding:3px 10px}#mw .lockb.three{background:var(--pinkd);color:#FFE9EF}#mw .openb{background:#E9F7EC;color:#2E8A4F;border-radius:999px;padding:3px 10px}
#mw .nextup{margin-top:10px;background:#EEF5FB;border-radius:14px;padding:8px 12px;font-size:13.5px;color:#1F3550;text-align:center}
#mw .foot{margin:10px 0 0;text-align:center;font-size:13px;color:#7A6E5A}
#mw .empty{padding:26px 10px;text-align:center;color:#7A6E5A}#mw .empty svg{width:110px}
#mw .facts{margin-top:12px}#mw .facts summary{cursor:pointer;font-weight:800;color:var(--pinkd)}#mw .facts li{margin:6px 0;font-size:14.5px}
.mw-modal{position:fixed;inset:0;background:rgba(31,45,40,.35);display:grid;place-items:center;z-index:60;padding:14px}
.mw-modal .mbox{background:#fff;border-radius:22px;padding:18px;max-width:380px;width:100%;text-align:center;display:flex;flex-direction:column;gap:8px;border:3px solid #F7C6D6}
.mw-modal .art{height:110px;border-radius:14px;display:grid;place-items:center}.mw-modal .art svg{height:90px}.mw-modal h3{font:700 21px Fraunces,serif;margin:0}.mw-modal p{margin:0;color:#55665B}
.mw-modal .row2{display:flex;gap:8px;justify-content:center}
#mw .top{display:flex;align-items:center;gap:10px;margin:14px 0 10px}
#mw .clip{background:#FFFDF7;border:1px solid #E8DFC9;border-radius:6px;padding:22px 28px;box-shadow:0 14px 30px -22px rgba(0,0,0,.5);background-image:repeating-linear-gradient(0deg,transparent 0 31px,rgba(0,0,0,.018) 31px 32px)}
#mw .cmh{display:flex;justify-content:space-between;align-items:end;border-bottom:3px double #2E3A33;padding-bottom:6px;font-size:11.5px;font-weight:800;text-transform:uppercase;letter-spacing:.08em;color:#7A6E5A}#mw .cmh b{font:700 26px Fraunces,serif;text-transform:none;letter-spacing:0;color:#22302A}
#mw .chd{text-align:center;padding:16px 0 10px}#mw .ckick{font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#B0587E}#mw .chd h2{font:700 40px/1.1 Fraunces,serif;margin:6px 0;color:#1C2620}#mw .chd p{margin:0 auto;max-width:620px;font-style:italic;color:#5E5A50}
#mw .cfig{margin:8px 0 14px;border-radius:10px;padding:12px;display:grid;place-items:center;border:1px solid rgba(0,0,0,.06)}#mw .cfig svg{height:170px;max-width:100%;animation:mw-bob 3.2s ease-in-out infinite}@keyframes mw-bob{50%{transform:translateY(-5px)}}
#mw .cfig figcaption{font-size:12.5px;color:#5E5A50;font-style:italic;background:rgba(255,255,255,.7);border-radius:999px;padding:3px 12px;margin-top:4px}
#mw .clip .panel{background:none;box-shadow:none;padding:6px 0 0;border-radius:0}
#mw .clip .text{columns:2;column-gap:34px;column-rule:1px solid #E8DFC9;font-size:17px}
#mw .clip .text p:first-child:first-letter{float:left;font:700 64px/.85 Fraunces,serif;color:#8C2550;margin:6px 10px 0 0}#mw .top .ghost{white-space:nowrap;flex:none}#mw .top h2{font:700 22px Fraunces,serif;color:var(--blue);margin:0}
#mw .steps{display:flex;gap:6px;margin-bottom:12px;overflow-x:auto}#mw .steps button{flex:1;min-width:max-content;min-height:42px;font-size:13.5px;background:#fff;color:#6B7A71;border:2px solid #E3EAE2;box-shadow:none}
#mw .steps button[aria-current=true]{background:#2E5A44;color:#fff;border-color:#2E5A44}#mw .steps button.ok{color:#2E8A4F;border-color:#BFE3C9}#mw .steps button.ok:before{content:"✓ "}
#mw .panel{background:#fff;border-radius:22px;box-shadow:0 10px 30px -22px rgba(0,0,0,.45);padding:18px}
#mw .mwplay{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:12px}
#mw .speed{display:flex;background:#F2F5F1;border-radius:999px;padding:3px}#mw .speed button{min-height:32px;padding:3px 12px;background:none;color:#6B7A71;font-size:13px;border:0;box-shadow:none}#mw .speed button[aria-pressed=true]{background:#fff;color:#2E5A44;box-shadow:0 1px 4px rgba(0,0,0,.1)}
#mw .echo{display:flex;align-items:center;gap:6px;font-size:13.5px;font-weight:700;color:#6B7A71;cursor:pointer}#mw .echo input{width:18px;height:18px;accent-color:var(--pink)}
#mw .text{font-size:18px;line-height:1.75}#mw .text p{margin:0 0 12px}
#mw .s{border-radius:6px;padding:1px 2px;cursor:pointer;transition:background .2s}#mw .s:hover{background:#F4F7F3}#mw .s.on{background:#FFE9A8}#mw .s.yours{background:#FDE4EC;box-shadow:0 0 0 2px #F3C7D6}
#mw .kw{font-weight:800;color:var(--pinkd);border-bottom:2px dotted #E98FAE;cursor:pointer}
#mw .tip{font-size:13px;color:#6B7A71}
.mw-pop{position:fixed;z-index:55;background:#fff;border-radius:16px;box-shadow:0 14px 30px -10px rgba(0,0,0,.35);padding:10px 14px;max-width:290px;border:2px solid #F7C6D6;font-size:14.5px}
.mw-pop .vi{color:#8C2550;font-weight:700;margin-top:4px}.mw-pop .ex{color:#6B7A71;margin-top:4px;font-style:italic}
#mw .vib{background:#FDE4EC;color:#8C2550;border:0;box-shadow:none;min-height:38px;padding:6px 16px}#mw .vib:hover{background:#F7C6D6}
#mw .words{display:grid;gap:8px}#mw .w{display:flex;gap:10px;align-items:center;background:#FAFAF7;border:2px solid #E3EAE2;border-radius:16px;padding:10px 12px}
#mw .w .t{font-weight:800;font-size:16px;min-width:130px}#mw .w .d{flex:1;font-size:14.5px}#mw .w .vi{color:var(--pinkd);font-weight:700}
#mw .sp{min-height:36px;width:36px;padding:0;background:#E9F5EC;border:0;box-shadow:none}
#mw .q{margin-bottom:14px}#mw .q p{font-weight:800;margin:0 0 6px}#mw .opts{display:flex;gap:6px;flex-wrap:wrap}
#mw .opts button{background:#FAFAF7;border:2px solid #E3EAE2;color:var(--ink);font-weight:700;min-height:42px;text-align:left;border-radius:14px;box-shadow:none}
#mw .opts button.ok{background:#E9F7EC;border-color:#5FB37C}#mw .opts button.no{background:#FBF0ED;border-color:#EBC0B4;color:#9A8C86}
#mw .why{font-size:13.5px;color:#2E8A4F;font-weight:700;margin-top:4px}
#mw .note{display:flex;flex-direction:column;gap:5px;margin-bottom:12px}#mw .note b{font-size:15px}
#mw .note textarea{font:inherit;font-size:15.5px;color:#1F2D25;caret-color:var(--pink);border:2px solid #E3EAE2;border-radius:14px;padding:10px 12px;resize:vertical;background:#FFFDF7}#mw .note textarea:focus{outline:none;border-color:#E98FAE}
#mw .saved{font-size:13px;min-height:1em;color:#2E8A4F}
#mw .mwfact{background:linear-gradient(135deg,#FFF3D1,#FDE4EC);border-radius:22px;padding:20px;text-align:center}#mw .mwfact h3{color:var(--pinkd);font:700 24px Fraunces,serif;margin:6px 0}#mw .mwfact .big{font-size:18px;font-weight:700;margin:10px auto;max-width:520px;line-height:1.5}
#mw .nav{display:flex;justify-content:space-between;margin-top:14px;gap:8px}
@media(max-width:700px){#mw .story.lead{display:flex}#mw .story.lead .art{height:140px}#mw .mast{grid-template-columns:1fr}#mw .mast h1{font-size:28px}#mw .mast .ed{display:none}#mw .mast .dt{text-align:center}#mw .wallet{flex-direction:column;align-items:flex-start;gap:4px}#mw .story h3{font-size:16.5px}#mw .story.lead h3{font-size:22px}#mw .text{font-size:16.5px}#mw .w{flex-wrap:wrap}#mw .clip{padding:16px}#mw .chd h2{font-size:28px}#mw .clip .text{columns:1}#mw .cmh span{display:none}#mw .cmh{justify-content:center}#mw .cfig svg{height:130px}#mw .w .t{min-width:0}#mw .steps button{font-size:12.5px;padding:4px 10px}#mw .top .ghost{white-space:nowrap;flex:none}#mw .top h2{font-size:18px}}
@media(max-width:480px){#mw .front{grid-template-columns:1fr}#mw .story.lead{grid-column:auto}#mw .story:nth-child(even){border-left:0}}`;

export async function playPaper(main, { c, user, petName = "your pet" }) {
  if (!CSS_DONE) { const s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s); CSS_DONE = true; }
  main.innerHTML = `<div style="padding-top:18px"><a href="#/" class="back-btn"><span aria-hidden="true">←</span> Home</a></div><div id="mw"><p class="muted" style="padding:20px 0">Fetching the paper…</p></div>`;
  const root = main.querySelector("#mw");
  const [w, st, ev, rd] = await Promise.all([
    checkKeys(c, { quiet: true }),
    c.from("mw_stories").select("id,level,pub_date,kicker,title,teaser,art,bg,minutes").order("pub_date", { ascending: false }).limit(200),
    c.from("key_events").select("ref").eq("student_id", user.id).eq("kind", "unlock"),
    c.from("mw_reads").select("story_id,done_at,fact").eq("student_id", user.id),
  ]);
  if (st.error) { root.innerHTML = `<div class="card"><p>The paper isn't ready yet. Please try again later.</p></div>`; return; }
  const my = w?.level ?? 0;
  let keys = w?.keys ?? 0;
  const stories = st.data || [];
  const opened = new Set((ev.data || []).map((r) => r.ref));
  const reads = Object.fromEntries((rd.data || []).map((r) => [r.story_id, r]));
  let edition = LV[my];
  const cost = (s) => (LV.indexOf(s.level) > my ? 3 : 1);

  function front() {
    const list = stories.filter((s) => s.level === edition);
    const up = LV.indexOf(edition) > my;
    const facts = Object.values(reads).filter((r) => r.done_at && r.fact);
    root.innerHTML = `<div class="paper">
      <div class="mast"><span class="dt">${new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: TZ })}</span><h1>The Morning Word</h1><span class="ed">${edition} edition</span></div>
      <div class="edrow"><div class="eds" role="group" aria-label="Edition">${LV.map((l) => `<button type="button" data-ed="${l}" aria-pressed="${l === edition}">${l}</button>`).join("")}</div>
        <span class="ednote${up ? " up" : ""}">${up ? `⬆ <b>Challenge edition.</b> Above your level (${LV[my]}): each story costs <b>3 🔑</b>.` : edition === LV[my] ? `Your level. Each story costs <b>1 🔑</b>.` : `Easier edition. Each story costs <b>1 🔑</b>.`}</span></div>
      <div class="wallet"><div class="keys">🔑 × <span data-keys>${keys}</span><small>${keys ? "ready to use" : "finish homework to get one"}</small></div>
        <div class="how"><b>Earn keys:</b> 📝 homework exercises = <b>1 🔑</b> · 🎙 recording = <b>1 🔑</b> · ✍️ writing = <b>1 🔑</b> · 🎮 a full pet game round = <b>1 🔑</b> (2 a day)<br>Your level or easier: <b>1 🔑</b> a story · a higher level: <b>3 🔑</b> a story.</div></div>
      ${list.length ? `<div class="front">${list.map((s, i) => {
        const op = opened.has(s.id), done = reads[s.id]?.done_at, k = cost(s);
        return `<button type="button" class="story${i === 0 ? " lead" : ""}${op ? "" : " locked"}" data-id="${esc(s.id)}"><span class="kick"><span>${esc(s.kicker)}</span><span class="sdate">${isNew(s.pub_date) ? `<b class="newb">New</b>` : ""}${fmt(s.pub_date)}</span></span><div class="art" style="background:${esc(s.bg)}">${ART[s.art] || ART.paper}</div><h3>${esc(s.title)}</h3><p class="teaser">${esc(s.teaser)}</p><div class="meta">${done ? `<span class="openb">✓ Read · fact saved</span>` : op ? `<span class="openb">Unlocked · tap to read</span>` : `<span class="lockb${k > 1 ? " three" : ""}">🔒 ${k} key${k > 1 ? "s" : ""}</span>`}<span>${s.minutes} min</span></div></button>`;
      }).join("")}</div>` : `<div class="empty">${ART.paper}<p><b>The first ${edition} stories are coming soon.</b><br>Keep your keys: you'll be able to use them here.</p></div>`}
      <div class="nextup">🗞 Next story: <b>${fmt(nextIssue())}</b> · 2 new stories every week (Monday & Thursday)</div>
      ${facts.length ? `<details class="facts"><summary>💡 My facts (${facts.length})</summary><ul>${facts.map((r) => `<li>${esc(r.fact)}</li>`).join("")}</ul></details>` : ""}
      <p class="foot">Finish a story: <b>+3 ★</b> for ${esc(petName)} and a fact for your collection</p></div>`;
    root.querySelector(".eds").onclick = (e) => { const b = e.target.closest("[data-ed]"); if (b) { edition = b.dataset.ed; front(); } };
    root.querySelector(".front")?.addEventListener("click", (e) => { const b = e.target.closest("[data-id]"); if (b) pick(stories.find((s) => s.id === b.dataset.id)); });
  }

  function pick(s) {
    if (opened.has(s.id)) return read(s);
    const k = cost(s), m = document.createElement("div");
    m.className = "mw-modal";
    m.innerHTML = `<div class="mbox" role="dialog" aria-modal="true"><div class="art" style="background:${esc(s.bg)}">${ART[s.art] || ART.paper}</div><h3>${esc(s.title)}</h3>
      <p>${keys >= k ? `${k > 1 ? `This is ${s.level === "IELTS" ? "an" : "a"} <b>${s.level}</b> story, above your level, so it costs <b>3 keys</b>. ` : ""}${keys === k ? `Use your last ${k > 1 ? "3 keys" : "key"}` : `Use ${k} of your ${keys} keys`} to unlock it? It stays open for you.` : `This story costs <b>${k} key${k > 1 ? "s" : ""}</b> and you have ${keys}. Finish a homework or a full pet game round to earn more!`}</p>
      <div class="row2"><button type="button" class="ghost" data-no>Not now</button>${keys >= k ? `<button type="button" class="primary" data-yes>Unlock · ${k} 🔑</button>` : ""}</div></div>`;
    document.body.appendChild(m);
    const close = () => m.remove();
    m.onclick = async (e) => {
      if (e.target === m || e.target.closest("[data-no]")) return close();
      const y = e.target.closest("[data-yes]"); if (!y) return;
      y.disabled = true; y.textContent = "Unlocking…";
      const { data, error } = await c.rpc("mw_unlock", { p_story: s.id });
      close();
      if (error || !data?.ok) { alert(error ? "Sorry, that didn't work. Please try again." : "Not enough keys yet."); return; }
      keys = data.keys; opened.add(s.id); read(s);
    };
  }

  // ---------- reading a story ----------
  async function read(s) {
    root.innerHTML = `<p class="muted" style="padding:20px 0">Opening…</p>`;
    const { data } = await c.from("mw_bodies").select("body").eq("story_id", s.id).maybeSingle();
    const B = data?.body; if (!B) { root.innerHTML = `<div class="card"><p>Sorry, this story can't be opened right now.</p></div>`; return; }
    const all = B.paras.flat(); // [text, clip]
    const urls = await mediaUrls([...all.map((x) => x[1]), ...Object.values(B.kw).flatMap((k) => [k[3], k[4]])].filter(Boolean));
    const audio = new Audio();
    let rate = 1, playing = false, at = 0, echo = false, step = 0, showVi = false, token = 0;
    const done = new Set();
    const notes = [...(reads[s.id]?.notes || [])];
    const QS = [B.notesQ, "What do you want to share today?"];
    const STEPS = ["1 · Listen & read", "2 · Key words", "3 · Check", "4 · My notes", "5 · New fact"];

    // play one clip (our voice) — falls back to the browser's voice if the clip isn't there
    const say = (text, clip, r = rate) => new Promise((res) => {
      const u = clip && urls[clip];
      if (u && /^https?:/.test(u)) { audio.pause(); audio.src = u; audio.playbackRate = r; audio.onended = audio.onerror = () => res(); audio.play().catch(() => res()); return; }
      try { speechSynthesis.cancel(); const v = new SpeechSynthesisUtterance(text); v.lang = "en-GB"; v.rate = r * .95; v.onend = v.onerror = () => res(); speechSynthesis.speak(v); } catch (e) { res(); }
    });
    const stop = () => { playing = false; token++; audio.pause(); try { speechSynthesis.cancel(); } catch (e) {} document.querySelectorAll(".mw-pop").forEach((p) => p.remove()); };
    const save = (() => { let t; return (extra = {}) => { clearTimeout(t); t = setTimeout(() => c.from("mw_reads").upsert({ student_id: user.id, story_id: s.id, notes, updated_at: new Date().toISOString(), ...extra }, { onConflict: "student_id,story_id" }).then(({ error }) => error && console.warn("notes", error.message)), extra.done_at ? 0 : 700); }; })();
    const kwRe = new RegExp(`\\b(${Object.keys(B.kw).map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).sort((a, b) => b.length - a.length).join("|")})\\b`, "gi");
    const kwKey = (m) => Object.keys(B.kw).find((k) => k.toLowerCase() === m.toLowerCase());

    root.innerHTML = `<div class="top"><button type="button" class="ghost" data-back>← Front page</button></div>
      <article class="clip"><div class="cmh"><span>${new Date(s.pub_date + "T12:00:00").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}</span><b>The Morning Word</b><span>${esc(s.level)} edition</span></div>
        <header class="chd"><span class="ckick">${esc(s.kicker)}</span><h2>${esc(s.title)}</h2><p>${esc(s.teaser)}</p></header>
        <figure class="cfig" style="background:${esc(s.bg)}">${ART[s.art] || ART.paper}${B.caption ? `<figcaption>${esc(B.caption)}</figcaption>` : ""}</figure>
        <div class="steps"></div><div class="panel"></div>
        <div class="nav"><button type="button" class="ghost" data-prev>◀ Back</button><button type="button" class="primary" data-next>Next ▶</button></div></article>`;
    const pnl = root.querySelector(".panel"), stepsEl = root.querySelector(".steps");
    root.querySelector("[data-back]").onclick = () => { stop(); front(); scrollTo(0, 0); };
    root.querySelector("[data-prev]").onclick = () => { stop(); step = Math.max(0, step - 1); render(); };
    root.querySelector("[data-next]").onclick = () => { stop(); done.add(step); if (step < 4) { step++; render(); scrollTo(0, 0); } else { front(); scrollTo(0, 0); } };
    stepsEl.onclick = (e) => { const b = e.target.closest("[data-s]"); if (b) { stop(); step = +b.dataset.s; render(); } };

    function render() {
      stepsEl.innerHTML = STEPS.map((t, i) => `<button type="button" data-s="${i}" ${i === step ? 'aria-current="true"' : ""} class="${done.has(i) ? "ok" : ""}">${t}</button>`).join("");
      root.querySelector("[data-prev]").style.visibility = step ? "visible" : "hidden";
      root.querySelector("[data-next]").textContent = step === 4 ? "Finish ✓" : "Next ▶";
      pnl.onclick = null;
      [listen, words, check, write, fact][step]();
    }
    function listen() {
      let n = 0;
      pnl.innerHTML = `<div class="mwplay"><button type="button" class="primary" data-play>${at > 0 ? "▶ Resume" : "▶ Play"}</button><button type="button" class="ghost" data-restart ${at > 0 ? "" : "hidden"}>⏮ Start again</button>
        <div class="speed" role="group" aria-label="Speed">${[[.8, "🐢 Slow"], [1, "Normal"]].map(([r, l]) => `<button type="button" data-r="${r}" aria-pressed="${r === rate}">${l}</button>`).join("")}</div>
        <label class="echo"><input type="checkbox" data-echo ${echo ? "checked" : ""}> 🗣 Gap to repeat after each sentence</label></div>
        <div class="text">${B.paras.map((p) => `<p>${p.map(([t]) => `<span class="s" data-n="${n++}">${esc(t).replace(kwRe, (m) => `<span class="kw" data-k="${esc(kwKey(m))}">${m}</span>`)}</span>`).join(" ")}</p>`).join("")}</div>
        <p class="tip">⏸ Pause any time. Tap a sentence to hear it again. Tap a <span class="kw">pink word</span> to see what it means. Turn on 🗣 to get time to say each sentence yourself.</p>`;
      const btn = pnl.querySelector("[data-play]"), rs = pnl.querySelector("[data-restart]");
      const mark = (i) => pnl.querySelectorAll(".s").forEach((x) => x.classList.toggle("on", +x.dataset.n === i));
      pnl.querySelector("[data-echo]").onchange = (e) => (echo = e.target.checked);
      pnl.querySelector(".speed").onclick = (e) => { const b = e.target.closest("[data-r]"); if (!b) return; rate = +b.dataset.r; pnl.querySelectorAll("[data-r]").forEach((x) => x.setAttribute("aria-pressed", x === b)); };
      rs.onclick = () => { stop(); at = 0; listen(); };
      btn.onclick = async () => {
        if (playing) { stop(); btn.textContent = "▶ Resume"; mark(at); return; }
        playing = true; const my = ++token; btn.textContent = "⏸ Pause"; rs.hidden = false;
        for (; at < all.length; at++) {
          mark(at); pnl.querySelector(`.s[data-n="${at}"]`).scrollIntoView({ block: "nearest", behavior: "smooth" });
          await say(...all[at]); if (my !== token) return;
          if (echo) { const el = pnl.querySelector(`.s[data-n="${at}"]`); el.classList.add("yours"); await new Promise((r) => setTimeout(r, 900 + all[at][0].length * 55 / rate)); el.classList.remove("yours"); if (my !== token) return; }
        }
        playing = false; at = 0; mark(-1); btn.textContent = "▶ Play again"; rs.hidden = true; done.add(0);
      };
      pnl.onclick = (e) => {
        const k = e.target.closest(".kw[data-k]"); if (k) { e.stopPropagation(); return showKw(k); }
        const sEl = e.target.closest(".s"); if (!sEl) return;
        stop(); at = +sEl.dataset.n; btn.textContent = "▶ Resume"; rs.hidden = false; mark(at); say(...all[at]).then(() => sEl.classList.remove("on"));
      };
    }
    function showKw(k) {
      document.querySelectorAll(".mw-pop").forEach((p) => p.remove());
      const [d, vi, ex, clip] = B.kw[k.dataset.k], r = k.getBoundingClientRect(), p = document.createElement("div");
      p.className = "mw-pop";
      p.innerHTML = `<b>${esc(k.dataset.k)}</b> <button type="button" class="soft" style="min-height:28px;padding:2px 10px;margin-left:4px">🔊</button><div>${esc(d)}</div><div class="ex">${esc(ex)}</div><div class="vi">${esc(vi)}</div>`;
      p.style.left = Math.min(innerWidth - 300, Math.max(8, r.left)) + "px"; p.style.top = r.bottom + 8 + "px";
      document.body.appendChild(p);
      p.querySelector("button").onclick = () => say(k.dataset.k, clip, 1);
      say(k.dataset.k, clip, 1);
      const off = (e) => { if (!e.target.closest(".mw-pop,.kw")) { p.remove(); document.removeEventListener("click", off); removeEventListener("scroll", gone); } };
      const gone = () => { p.remove(); removeEventListener("scroll", gone); };
      setTimeout(() => { document.addEventListener("click", off); addEventListener("scroll", gone, { passive: true }); });
    }
    function words() {
      pnl.innerHTML = `<div class="mwplay"><h3 style="margin:0 auto 0 0;font:700 19px Fraunces,serif">${Object.keys(B.kw).length} words from the story</h3><button type="button" class="vib" data-vi>${showVi ? "Ẩn nghĩa" : "Hiện nghĩa"}</button></div>
        <div class="words">${Object.entries(B.kw).map(([k, [d, vi, ex]]) => `<div class="w"><button type="button" class="sp" data-w="${esc(k)}" aria-label="Hear ${esc(k)}">🔊</button><span class="t">${esc(k)}</span><span class="d">${esc(d)}<br><i class="muted">${esc(ex)}</i>${showVi ? `<br><span class="vi">${esc(vi)}</span>` : ""}</span></div>`).join("")}</div>`;
      pnl.querySelector("[data-vi]").onclick = () => { showVi = !showVi; words(); };
      pnl.onclick = (e) => { const b = e.target.closest("[data-w]"); if (!b) return; const [, , ex, wc, ec] = B.kw[b.dataset.w]; stop(); const my = ++token; say(b.dataset.w, wc, 1).then(() => my === token && say(ex, ec, 1)); };
    }
    function check() {
      pnl.innerHTML = B.quiz.map(([q, o], i) => `<div class="q" data-q="${i}"><p>${i + 1}. ${esc(q)}</p><div class="opts">${o.map((x, j) => `<button type="button" data-o="${j}">${esc(x)}</button>`).join("")}</div><div class="why" hidden></div></div>`).join("") + `<p class="muted" data-score></p>`;
      pnl.onclick = (e) => {
        const b = e.target.closest("[data-o]"); if (!b || b.disabled) return;
        const q = b.closest(".q"), [, , a, why] = B.quiz[+q.dataset.q];
        if (+b.dataset.o === a) { b.classList.add("ok"); q.querySelectorAll("button").forEach((x) => (x.disabled = true)); const w = q.querySelector(".why"); w.hidden = false; w.textContent = "✓ " + why; q.dataset.done = q.dataset.wrong ? "late" : "first"; }
        else { b.classList.add("no"); b.disabled = true; q.dataset.wrong = 1; }
        const f = pnl.querySelectorAll('[data-done="first"]').length, d = pnl.querySelectorAll("[data-done]").length;
        if (d === B.quiz.length) { pnl.querySelector("[data-score]").textContent = `${f} of ${B.quiz.length} right first time${f === B.quiz.length ? " 🎉" : ""}`; done.add(2); }
      };
    }
    function write() {
      pnl.innerHTML = `<h3 style="margin:0 0 4px;font:700 19px Fraunces,serif">My notes</h3><p class="muted" style="margin:0 0 12px">Write a few words or a few sentences. Only you and your teacher can see this.</p>
        ${QS.map((q, i) => `<label class="note"><b>${esc(q)}</b><textarea rows="3" data-n="${i}" maxlength="1500" placeholder="${i ? "A fact, a question, a funny story… anything about this story" : "Write your answer…"}">${esc(notes[i] || "")}</textarea></label>`).join("")}<p class="saved" data-saved></p>`;
      pnl.querySelectorAll("textarea").forEach((t) => (t.oninput = () => { notes[+t.dataset.n] = t.value; pnl.querySelector("[data-saved]").textContent = "✓ Saved"; save(); }));
    }
    function fact() {
      const first = !reads[s.id]?.done_at;
      pnl.innerHTML = `<div class="mwfact"><div style="font-size:40px">💡</div><h3>${first ? "New fact unlocked!" : "Your fact"}</h3><p class="big">${esc(B.fact)}</p><p class="muted">${first ? `+3 ★ for ${esc(petName)} · saved to your facts` : "Already in your facts"}</p></div>`;
      if (first) {
        const at2 = new Date().toISOString();
        reads[s.id] = { ...(reads[s.id] || {}), story_id: s.id, done_at: at2, fact: B.fact, notes };
        save({ done_at: at2, fact: B.fact });
        petStars(3);
      }
    }
    render();
  }

  // +3 stars for the pet (stored with the pet in pet_state)
  async function petStars(n) {
    try {
      const { data } = await c.from("pet_state").select("data").eq("student_id", user.id).maybeSingle();
      const d = data?.data || {}; d.bank = (d.bank || 0) + n;
      await c.from("pet_state").upsert({ student_id: user.id, data: d, updated_at: new Date().toISOString() }, { onConflict: "student_id" });
    } catch (e) {}
  }

  front();
}
