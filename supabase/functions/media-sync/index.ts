// media-sync: copies encrypted lesson files from the homework-hub GitHub repo into the private 'media' bucket.
// Called from the database (pg_net). Authenticated with the key in public.upload_secrets (service role only).
// { read: ["t/<id>.json"] } returns those lesson files (JSON only) so they can be edited.
// { removeRecordings: [...] } deletes student recordings.
// { put: { path: "t/<id>.json", json: {...} } } saves an edited lesson file (JSON only).
// { say: true } lists word clips used in lessons (vocab, dialogue vocab, phonemic-chart tables) that are not in the
//   public words.json or the pet_reactions table, as [path, source text, topic id], so clips can be made again.
import { createClient } from "npm:@supabase/supabase-js@2";

const REPO = "https://raw.githubusercontent.com/onemoreword123/homework-hub/";
const PATH_OK = /^(t\/[a-z0-9-]+\.json|a\/[a-z0-9-]+\.mp3|v\/[0-9a-f]{10}\.mp3)$/;
const JSON_OK = /^t\/[a-z0-9-]+\.json$/;
const hex = (h: string) => new Uint8Array(h.match(/../g)!.map((x) => parseInt(x, 16)));
const reply = (o: unknown) => new Response(JSON.stringify(o), { headers: { "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("method", { status: 405 });
  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const { data: row } = await db.from("upload_secrets").select("k").limit(1).single();
  const token = req.headers.get("x-sync-token") || "";
  if (!row?.k || token.length !== row.k.length || token !== row.k) return new Response("forbidden", { status: 403 });
  const body = await req.json();
  const out: Record<string, unknown> = {};
  if (Array.isArray(body.read)) {
    for (const p of body.read) {
      try {
        if (typeof p !== "string" || !JSON_OK.test(p)) throw new Error("bad path");
        const { data, error } = await db.storage.from("media").download(p);
        if (error) throw error;
        out[p] = JSON.parse(await data.text());
      } catch (e) { out[p] = "error: " + String((e as Error).message || e); }
    }
    return reply(out);
  }
  if (body.say) {
    const known = new Set<string>();
    try {
      const w = await (await fetch(REPO + "main/docs/topics/words.json")).json();
      for (const L of Object.values(w) as string[][][]) for (const r of L) { if (r[4]) known.add(r[4]); if (r[6]) known.add(r[6]); }
    } catch (_) { /* none */ }
    const { data: rx } = await db.from("pet_reactions").select("audio");
    (rx || []).forEach((r: { audio: string }) => known.add(r.audio));
    const list: [string, string, string][] = [];
    const seen = new Set<string>();
    const add = (path: unknown, text: unknown, id: string) => {
      if (typeof path !== "string" || typeof text !== "string" || !path.startsWith("audio/v/")) return;
      if (known.has(path) || seen.has(path)) return;
      seen.add(path); list.push([path, text, id]);
    };
    const { data: objs } = await db.storage.from("media").list("t", { limit: 1000 });
    for (const o of objs || []) {
      if (!o.name.endsWith(".json")) continue;
      const id = o.name.slice(0, -5);
      try {
        const { data } = await db.storage.from("media").download("t/" + o.name);
        const t = JSON.parse(await data!.text());
        for (const b of t.lesson || []) {
          if (b.type === "table" && Array.isArray(b.say)) b.say.forEach((r: string[], ri: number) => (r || []).forEach((p, ci) => p && add(p, "TABLE:" + b.rows?.[ri]?.[ci], id)));
          if (b.type === "vocab") (b.rows || []).forEach((v: string[]) => add(v[3], v[0], id));
          if (b.type === "dialogue") (b.vocab || []).forEach((v: string[]) => add(v[4], v[0], id));
        }
      } catch (_) { /* skip a broken file */ }
    }
    return reply({ known: known.size, count: list.length, list });
  }
  // { removeRecordings: ["<student>/<file>"] } deletes old student recordings (teacher asked; feedback stays)
  if (Array.isArray(body.removeRecordings)) {
    const paths = body.removeRecordings.filter((p: unknown) => typeof p === "string" && /^[\w-]+\/[\w.-]+$/.test(p as string));
    const { data, error } = await db.storage.from("recordings").remove(paths);
    return reply({ removed: (data || []).length, error: error?.message || null });
  }
  if (body.put) {
    const { path, json } = body.put;
    try {
      if (typeof path !== "string" || !JSON_OK.test(path)) throw new Error("bad path");
      if (!json || typeof json !== "object" || !json.id || !Array.isArray(json.lesson)) throw new Error("not a lesson");
      const text = JSON.stringify(json, null, 1);
      const { error } = await db.storage.from("media").upload(path, new Blob([text], { type: "application/json" }), { upsert: true, contentType: "application/json" });
      if (error) throw error;
      out[path] = "ok";
    } catch (e) { out[String(path)] = String((e as Error).message || e); }
    return reply(out);
  }
  const key = await crypto.subtle.importKey("raw", hex(row.k), "AES-GCM", false, ["decrypt"]);
  for (const f of body.files || []) {
    try {
      if (!PATH_OK.test(f.path)) throw new Error("bad path");
      if (typeof f.url !== "string" || !f.url.startsWith(REPO)) throw new Error("bad url");
      const r = await fetch(f.url);
      if (!r.ok) throw new Error("fetch " + r.status);
      const buf = new Uint8Array(await r.arrayBuffer());
      const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: buf.slice(0, 12) }, key, buf.slice(12));
      const type = f.path.endsWith(".json") ? "application/json" : "audio/mpeg";
      const { error } = await db.storage.from("media").upload(f.path, new Blob([plain], { type }), { upsert: true, contentType: type });
      if (error) throw error;
      out[f.path] = "ok";
    } catch (e) { out[f.path] = String((e as Error).message || e); }
  }
  return reply(out);
});

