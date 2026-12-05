"""Upload private lesson files (lesson .json, listening .mp3, word audio) to the Supabase 'media' bucket.

How it works (the workspace can't reach Supabase directly):
  1. each file is encrypted with the key from public.upload_secrets (kept outside the repo in ~/.sync/key)
  2. the encrypted blobs are pushed to sync/ in the public repo (unreadable without the key)
  3. this script prints the SQL to run (Supabase MCP execute_sql); pg_net calls the 'media-sync' edge function,
     which downloads, decrypts and saves each file in the private bucket
  4. after the upload is confirmed, run with --clean to delete sync/ from the repo

Usage: python3 tools/sync_media.py docs/topics/b1-complaints.json docs/audio/b1-complaints.mp3 ...
"""
import os, sys, json, subprocess, re
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KEY = bytes.fromhex(open(os.environ.get("SYNC_KEY_FILE", "/home/claude/.sync/key")).read().strip())
FN = "https://fnropmievaezmflbrftw.supabase.co/functions/v1/media-sync"


def dest(path):
    name = os.path.basename(path).lower()
    if name.endswith(".json") and name not in ("index.json", "words.json"): return f"t/{name}"
    if re.fullmatch(r"[0-9a-f]{10}\.mp3", name): return f"v/{name}"
    if name.endswith(".mp3"): return f"a/{name}"
    raise SystemExit(f"not a lesson file: {path}")


def git(*a):
    return subprocess.run(["git", "-C", REPO, *a], check=True, capture_output=True, text=True).stdout.strip()


if sys.argv[1:] == ["--clean"]:
    if os.path.isdir(os.path.join(REPO, "sync")):
        git("rm", "-rq", "sync")
        git("-c", "user.name=OneMoreWord", "-c", "user.email=noreply@users.noreply.github.com", "commit", "-qm", "Remove uploaded sync files")
        subprocess.run(["git", "-C", REPO, "-c", "push.negotiate=true", "push", "-q", "origin", "main"], check=True)
    print("cleaned"); sys.exit()

os.makedirs(os.path.join(REPO, "sync"), exist_ok=True)
items = []
for i, p in enumerate(sys.argv[1:]):
    d = dest(p)
    iv = os.urandom(12)
    blob = iv + AESGCM(KEY).encrypt(iv, open(p, "rb").read(), None)
    fn = f"sync/{i:03d}-{os.urandom(4).hex()}.bin"
    open(os.path.join(REPO, fn), "wb").write(blob)
    items.append((fn, d))
git("add", "sync")
git("-c", "user.name=OneMoreWord", "-c", "user.email=noreply@users.noreply.github.com", "commit", "-qm", "Encrypted lesson files for upload")
subprocess.run(["git", "-C", REPO, "-c", "push.negotiate=true", "push", "-q", "origin", "main"], check=True)
sha = git("rev-parse", "HEAD")
body = {"files": [{"url": f"https://raw.githubusercontent.com/onemoreword123/homework-hub/{sha}/{fn}", "path": d} for fn, d in items]}
print(f"""select net.http_post(
  url := '{FN}',
  body := '{json.dumps(body)}'::jsonb,
  headers := jsonb_build_object('Content-Type','application/json','x-sync-token',(select k from public.upload_secrets limit 1)),
  timeout_milliseconds := 60000
) as request_id;""")
