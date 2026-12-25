"""Voice clips for The Morning Word stories: one clip per sentence, key word and example.
Usage: python3 tools/paper_audio.py stories.json  → writes docs/audio/v/<hash>.mp3 (private; upload with sync_media)."""
import json, os, re, subprocess, sys, unicodedata
import numpy as np, soundfile as sf

def say_text(t):
    for a, b in (("Dunning–Kruger", "Dunning Kruger"), ("NEWater", "new water"), ("the US", "the U S"), ("1.2 metres", "one point two metres"), ("1.05 billion", "one point zero five billion"), ("12th", "twelfth"), ("62nd", "sixty-second"), ("6-tonne", "six-tonne"), ("shinrin-yoku", "shin-rin yoku"), ("hara hachi bu", "hara hachi boo")):
        t = t.replace(a, b)
    t = t.replace("°C", " degrees Celsius").replace("%", " percent").replace("2.5", "two point five").replace("p.m.", "p m")
    t = "".join(c for c in unicodedata.normalize("NFD", t) if unicodedata.category(c) != "Mn")
    return re.sub(r"\s+", " ", t.replace("’", "'").replace("“", '"').replace("”", '"').replace("…", "...").replace("–", " to ")).strip()

if __name__ == "__main__":
    from kokoro_onnx import Kokoro
    site = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "docs")
    k = Kokoro("/home/claude/tts/kokoro.onnx", "/home/claude/tts/voices.bin")
    made = []
    for s in json.load(open(sys.argv[1])):
        b, vo = s["body"], s.get("voice", "bf_lily")
        items = [x for p in b["paras"] for x in p] + [it for w, v in b["kw"].items() for it in ([w, v[3]], [v[2], v[4]])]
        for text, p in items:
            if os.path.exists(f"{site}/{p}") and "--force" not in sys.argv: continue
            a, sr = k.create(say_text(text), voice=vo, speed=1.0, lang="en-gb")
            a = np.concatenate([np.zeros(int(sr * .05), dtype=a.dtype), a, np.zeros(int(sr * .2), dtype=a.dtype)])
            sf.write("/tmp/mw_line.wav", a, sr)
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", "/tmp/mw_line.wav", "-ac", "1", "-codec:a", "libmp3lame", "-b:a", "48k", f"{site}/{p}"], check=True)
            made.append(p)
    print(len(made), "clips"); open("/tmp/mw_clips.txt", "w").write("\n".join(made))
