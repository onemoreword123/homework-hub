"""Make the 'Play the whole dialogue' clips for one lesson.

Usage (from /home/claude/tts):  python3 /home/claude/homework-hub/tools/dialogue_audio.py <topic-id>
Reads docs/topics/<id>.json and writes docs/audio/v/<sha1("line:" + line text)[:10]>.mp3 for every dialogue line.
The site finds each clip from the line's text, so the lesson file itself is not changed. If a line's text is edited
later, run this again (and upload the new clips).
Voices: women's names get bf_lily (then bf_emma, bf_isabella), men's names get bm_lewis (then bm_george, bm_daniel).
Add new names to FEMALE below.
"""
import sys, os, re, json, hashlib, subprocess, unicodedata
import numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pronounce import speak

FEMALE = {"Linh", "Emma", "Anna", "Sophie", "Hannah", "Hà", "Lucy", "Mia", "Chloe", "Ella", "Mai", "Laura", "Emily", "Vy",
          "Hoa", "Lan", "Rachel", "Ji-woo", "Ngọc", "Sarah", "Claire", "Phương", "Jess", "Thu", "Trang", "Huong", "Hương", "Lily", "Linda", "Chloe", "Mia", "Sophia", "Olivia", "Grace", "Amy", "Kate", "Jenny", "Lisa", "Anna", "Julia", "Nhi", "Hạnh", "Hanh", "Mây", "My", "Ngân", "Linh"}
VF, VM = ["bf_lily", "bf_emma", "bf_isabella"], ["bm_lewis", "bm_george", "bm_daniel"]


def clip_path(text):
    return "audio/v/" + hashlib.sha1(("line:" + text).encode()).hexdigest()[:10] + ".mp3"


def say_text(t):
    t = re.sub(r"\*", "", t); t = re.sub(r"==", "", t)
    t = re.sub(r"\([^)]*\)", "", t); t = re.sub(r"\[[^\]]*\]", "", t)   # stage directions
    t = t.replace("đ", "d").replace("Đ", "D")
    t = "".join(c for c in unicodedata.normalize("NFD", t) if unicodedata.category(c) != "Mn")
    return re.sub(r"\s+", " ", t.replace("’", "'").replace("…", "...")).strip()


def voices(lines):
    v, f, m = {}, 0, 0
    for who, *_ in lines:
        if who in v: continue
        base = re.sub(r"^(Mr|Mrs|Ms)\.?\s*", "", who or "")
        if (who or "").startswith(("Mrs", "Ms")) or base in FEMALE: v[who] = VF[f % 3]; f += 1
        else: v[who] = VM[m % 3]; m += 1
    return v


if __name__ == "__main__":
    from kokoro_onnx import Kokoro
    site = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "docs")
    k = Kokoro("/home/claude/tts/kokoro.onnx", "/home/claude/tts/voices.bin")
    t = json.load(open(f"{site}/topics/{sys.argv[1]}.json"))
    made = []
    for b in t.get("lesson", []):
        if b.get("type") != "dialogue": continue
        vo = voices(b["lines"])
        for who, text, *_ in b["lines"]:
            p = clip_path(text)
            if os.path.exists(f"{site}/{p}") and "--force" not in sys.argv: continue
            a, sr = speak(k, say_text(text), voice=vo[who])
            a = np.concatenate([np.zeros(int(sr * .05), dtype=a.dtype), a, np.zeros(int(sr * .25), dtype=a.dtype)])
            sf.write("/tmp/dlg_line.wav", a, sr)
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", "/tmp/dlg_line.wav", "-ac", "1", "-codec:a", "libmp3lame", "-b:a", "48k", f"{site}/{p}"], check=True)
            made.append(p)
    print(len(made), "clips"); print(" ".join(made))
