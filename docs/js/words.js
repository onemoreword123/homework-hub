// Lesson words for the students' practice pages (🐣 Feed your pet), from topics/words.json.
const plain = (s) => String(s || "").replace(/\*/g, "").trim();

/** All words from the given lessons, one entry per phrase. */
export async function loadWords(topicIds, index) {
  let all;
  try { all = await (await fetch("topics/words.json")).json(); } catch { return []; }
  const seen = new Set(), out = [];
  topicIds.forEach((id) => (all[id] || []).forEach(([term, ipa, pos, vi, audio, example, exAudio]) => {
    const k = plain(term).toLowerCase();
    if (!k || seen.has(k)) return; seen.add(k);
    out.push({ term, show: plain(term), ipa, pos, vi, audio, example, exAudio, topic: id, lesson: index.find((t) => t.id === id)?.title || "" });
  }));
  return out;
}
