# Makes a clip for every vocab example sentence in topics/words.json (used by the Feed your pet game).
# Same voices and file scheme as vocab_audio.py: audio/v/<sha1(text.lower())[:10]>.mp3
import json, re, hashlib, os, subprocess, sys, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pronounce import speak, voice_for
site = os.environ.get("SITE", "/home/claude/homework-hub/docs")
k = Kokoro("/home/claude/tts/kokoro.onnx", "/home/claude/tts/voices.bin")
def plain(s): return re.sub(r"\s+", " ", re.sub(r"[*]", "", s or "")).strip()
def clip_path(text): return "audio/v/" + hashlib.sha1(text.lower().encode()).hexdigest()[:10] + ".mp3"
w = json.load(open(f"{site}/topics/words.json"))
todo = {}
for tid, L in w.items():  # each example in the voice of the first lesson it appears in
    for r in L:
        if len(r) > 5 and plain(r[5]): todo.setdefault(plain(r[5]), voice_for(tid, site))
limit = int(sys.argv[1]) if len(sys.argv) > 1 else 10**9
made = 0
for text, voice in todo.items():
    p = f"{site}/{clip_path(text)}"
    if os.path.exists(p): continue
    a, sr = speak(k, text, voice=voice)
    a = np.concatenate([np.zeros(int(sr*0.05), dtype=a.dtype), a, np.zeros(int(sr*0.2), dtype=a.dtype)])
    sf.write("/tmp/ex.wav", a, sr)
    subprocess.run(["ffmpeg","-y","-loglevel","error","-i","/tmp/ex.wav","-ac","1","-codec:a","libmp3lame","-b:a","48k",p], check=True)
    made += 1
    if made % 50 == 0: print(made, flush=True)
    if made >= limit: break
print("made", made, "of", len(todo))
