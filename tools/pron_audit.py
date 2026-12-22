# Lists lesson words and example sentences that contain words the voice may say wrongly (pronounce.WATCH),
# with the phonemes it will use (pronounce.FIXES applied). Check the list before uploading new clips.
# Usage (from /home/claude/tts): python3 /home/claude/homework-hub/tools/pron_audit.py [topic-id ...]
import sys, os, json, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kokoro_onnx.tokenizer import Tokenizer
from pronounce import phonemes, watch_words
site = os.environ.get("SITE", os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "docs"))
w = json.load(open(f"{site}/topics/words.json"))
ids = sys.argv[1:] or list(w)
t = Tokenizer()
plain = lambda s: re.sub(r"\s+", " ", (s or "").replace("*", "")).strip()
for tid in ids:
    for r in w.get(tid, []):
        for txt in (plain(r[0]), plain(r[5])):
            ww = watch_words(txt)
            if ww: print(f"{tid}\t{','.join(ww)}\t{txt}\t{phonemes(t, txt)}")
