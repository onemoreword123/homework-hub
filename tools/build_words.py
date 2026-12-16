# Builds docs/topics/words.json: {topic_id: [[term, ipa, pos, vi, audio, example, example_audio], ...]}
# for Word of the day, the word games and Feed your pet. example_audio is set only if the clip exists (tools/example_audio.py).
import json, glob, os, re, hashlib
site = os.environ.get("SITE", "/home/claude/homework-hub/docs")
out = {}
for f in sorted(glob.glob(f"{site}/topics/*.json")):
    name = os.path.basename(f)
    if name in ("index.json", "words.json"): continue
    t = json.load(open(f)); words = []
    for b in t["lesson"]:
        if b.get("type") == "dialogue":
            for v in b["vocab"]:
                v = (v + [""] * 7)[:7]
                vi = v[6] or v[3]
                if not vi: continue
                ex = re.sub(r"\s+", " ", re.sub(r"[*]", "", v[5] or "")).strip()
                exa = "audio/v/" + hashlib.sha1(ex.lower().encode()).hexdigest()[:10] + ".mp3" if ex else ""
                words.append([v[0], v[1], v[2], vi, v[4], v[5]] + ([exa] if exa and os.path.exists(f"{site}/{exa}") else []))
    if words: out[t["id"]] = words
json.dump(out, open(f"{site}/topics/words.json", "w"), ensure_ascii=False, separators=(",", ":"))
print({k: len(v) for k, v in out.items()}, os.path.getsize(f"{site}/topics/words.json"), "bytes")
