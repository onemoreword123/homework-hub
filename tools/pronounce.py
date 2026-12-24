# Pronunciation fixes for the Kokoro voice (bf_emma, en-gb), shared by vocab_audio.py and example_audio.py.
# The voice guesses words spelt the same but said differently (live/lives, read, close, use…) and sometimes
# picks the wrong one. FIXES rewrites the phonemes for phrases where it guessed wrong; WATCH lists words to
# check by ear (or by their phonemes) before uploading new clips.
import re

# (regex on the English text, wrong phonemes, right phonemes)
FIXES = [
    (r"\blives? up to\b", "lˈaɪv", "lˈɪv"),   # live up to the hype: verb /lɪv/, not adjective /laɪv/
    (r"(?<!go )(?<!goes )(?<!going )(?<!went )(?<!gone )\blives? on\b", "lˈaɪv", "lˈɪv"),  # live on + N (food, money): verb /lɪv/; not "go live on" (adjective /laɪv/)
    (r"\bobject to\b", "ˈɒbdʒɛkt", "əbdʒˈɛkt"),  # object to (verb): /əbˈdʒekt/, not the noun
    (r"\bA/B\b", "ɐ slˈaʃ bˈiː", "ˈeɪ bˈiː"),  # A/B test: "A B", not "a slash B"
    (r"\bused to\b", "jˈuːzd t", "jˈuːst t"),  # used to / get used to: /juːst tə/
    (r"\bexcuse me\b", "ɛkskjˈuːs", "ɛkskjˈuːz"),  # Excuse me: verb /z/ (no excuse: noun /s/ stays)
    (r"\bI read somewhere\b", "ɹˈiːd", "ɹˈɛd"),  # past tense read /rɛd/
]

WATCH = ["live", "lives", "read", "lead", "close", "closes", "use", "uses", "used", "record", "present", "object",
         "minute", "wind", "tear", "tears", "wound", "bow", "row", "content", "desert", "refuse", "polish", "invalid",
         "produce", "project", "permit", "conduct", "subject", "contract", "increase", "decrease", "house", "excuse",
         "advocate", "estimate", "separate", "moderate", "graduate", "lives", "does", "putting", "resume", "wound"]


def phonemes(tok, text, lang="en-gb"):
    """Phonemes for text with FIXES applied."""
    ph = tok.phonemize(text, lang)
    for pat, wrong, right in FIXES:
        if re.search(pat, text, re.I):
            ph = ph.replace(wrong, right)
    return ph


# Voices: lessons alternate within each level (1st Lily, 2nd Lewis, 3rd Lily…) so students hear both.
VOICES = ("bf_lily", "bm_lewis")


def voice_for(topic_id, site=None):
    import json, os
    site = site or os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "docs")
    ix = json.load(open(f"{site}/topics/index.json"))
    t = next((t for t in ix if t["id"] == topic_id), None)
    if not t: return VOICES[0]
    same = [x["id"] for x in ix if x["level"] == t["level"]]
    return VOICES[same.index(topic_id) % 2]


def speak(k, text, voice="bf_lily", speed=1.0, lang="en-gb"):
    """Kokoro audio for text, with FIXES applied."""
    return k.create(phonemes(k.tokenizer, text, lang), voice=voice, speed=speed, is_phonemes=True)


def watch_words(text):
    words = set(re.findall(r"[a-z]+", text.lower()))
    return sorted(words & set(WATCH))
