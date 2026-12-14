(() => {
  const LS = localStorage;
  const load = () => JSON.parse(LS.getItem("mockdb") || "null");
  const save = (d) => LS.setItem("mockdb", JSON.stringify(d));
  if (!load()) save({
    users: [{ id: "T", email: "t@x.com", pw: "teach1" }, { id: "S1", email: "an.oe09@students.homework-hub.app", pw: "pass123" }],
    classes: [{ id: "C1", name: "Oi09", level: "A2" }, { id: "C2", name: "Oe09", level: "B1" }],
    profiles: [{ id: "T", username: "teacher", full_name: "Ms Linh", role: "teacher", class_id: null }, { id: "S1", username: "an.oe09", full_name: "Nguyen An", role: "student", class_id: "C2" }],
    class_topics: [], teacher_notes: [], submissions: [], files: {}
  });
  const uid = () => Math.random().toString(36).slice(2, 10);
  class Q {
    constructor(t) { this.t = t; this.f = []; this.op = "select"; this.one = null; }
    select() { if (this.op === "select") this.op = "select"; this.ret = true; return this; }
    eq(k, v) { this.f.push((r) => r[k] === v); return this; }
    in(k, vs) { this.f.push((r) => vs.includes(r[k])); return this; }
    order(k, o) { this.ord = [k, o?.ascending !== false]; return this; }
    limit(n) { this.lim = n; return this; }
    gte(k, v) { this.f.push((r) => r[k] >= v); return this; }
    maybeSingle() { this.one = "maybe"; return this; }
    single() { this.one = "single"; return this; }
    insert(o) { this.op = "insert"; this.val = o; return this; }
    update(o) { this.op = "update"; this.val = o; return this; }
    upsert(o, opt) { this.op = "upsert"; this.val = o; this.conf = opt.onConflict.split(","); return this; }
    delete() { this.op = "delete"; return this; }
    then(res, rej) { try { res(this.run()); } catch (e) { rej(e); } }
    run() {
      const d = load(); const tbl = (d[this.t] ||= []); const now = new Date().toISOString();
      const stamp = (r) => { if (this.t === "submissions") { if (r.answers && !r.exercises_submitted_at) r.exercises_submitted_at = now; if (!r.answers && "answers" in (this.val||{}) ) r.exercises_submitted_at = null; if (this.val && "recording_path" in this.val && this.val.recording_path) r.recording_submitted_at = now; } return r; };
      let rows;
      if (this.op === "select") { rows = tbl.filter((r) => this.f.every((f) => f(r))); if (this.ord) { const [k, up] = this.ord; rows.sort((a, b) => (a[k] > b[k] ? 1 : a[k] < b[k] ? -1 : 0) * (up ? 1 : -1)); } if (this.lim) rows = rows.slice(0, this.lim); }
      if (this.op === "insert") { const r = stamp({ id: uid(), opened_at: now, created_at: now, ...this.val }); tbl.push(r); rows = [r]; }
      if (this.op === "update") { rows = tbl.filter((r) => this.f.every((f) => f(r))); rows.forEach((r) => { Object.assign(r, this.val); stamp(r); }); }
      if (this.op === "upsert") { let r = tbl.find((x) => this.conf.every((k) => x[k] === this.val[k])); if (r) Object.assign(r, this.val); else { r = { id: uid(), ...this.val }; tbl.push(r); } stamp(r); rows = [r]; }
      if (this.op === "delete") { const keep = tbl.filter((r) => !this.f.every((f) => f(r))); d[this.t] = keep; rows = []; }
      save(d);
      const data = JSON.parse(JSON.stringify(rows));
      if (this.one) return { data: data[0] || null, error: this.one === "single" && !data[0] ? { message: "no row" } : null };
      return { data, error: null };
    }
  }
  const sessionOf = () => { const id = LS.getItem("mockuser"); return id ? { user: { id }, access_token: "tok-" + id } : null; };
  window.__mockSupabase = {
    from: (t) => new Q(t),
    auth: {
      getSession: async () => ({ data: { session: sessionOf() } }),
      signInWithPassword: async ({ email, password }) => { const u = load().users.find((x) => x.email === email && x.pw === password); if (!u) return { error: { message: "Invalid login credentials" } }; LS.setItem("mockuser", u.id); return { data: { session: sessionOf() } }; },
      signOut: async () => LS.removeItem("mockuser"),
    },
    functions: { invoke: async (name, { body: b }) => { const d = load();
      if (b.action === "create_student") { const id = uid(); d.users.push({ id, email: b.username + "@students.homework-hub.app", pw: b.password }); d.profiles.push({ id, username: b.username, full_name: b.full_name, role: "student", class_id: b.class_id }); save(d); }
      return { data: { ok: true }, error: null }; } },
    storage: { from: (bucket) => bucket === "media" ? ({ // MEDIA_MOCK: private bucket served from local files
      download: async (p) => { const local = p.startsWith("t/") ? "/topics/" + p.slice(2) : p.startsWith("a/") ? "/audio/" + p.slice(2) : "/audio/v/" + p.slice(2); const r = await fetch(local); return r.ok ? { data: await r.blob(), error: null } : { data: null, error: { message: "not found" } }; },
      createSignedUrls: async (ps) => ({ data: ps.map((p) => ({ signedUrl: p.startsWith("a/") ? "/audio/" + p.slice(2) : "/audio/v/" + p.slice(2) })), error: null }),
      createSignedUrl: async (p) => ({ data: { signedUrl: p.startsWith("a/") ? "/audio/" + p.slice(2) : "/audio/v/" + p.slice(2) }, error: null }),
      list: async () => ({ data: [], error: null }),
      upload: async (p) => ({ data: { path: p }, error: null }),
    }) : ({
      upload: async (path, blob) => { const d = load(); d.files[path] = blob.size; save(d); return { data: { path }, error: null }; },
      remove: async () => ({}),
      download: async (p) => ({ data: await (await fetch('/audio/_test.webm')).blob(), error: null }),
      createSignedUrl: async (p) => ({ data: { signedUrl: "/audio/pitch.mp3#" + p } }),
    }) },
  };
  // mock admin function
  const realFetch = window.fetch;
  window.fetch = async (u, o) => {
    if (String(u).includes("/.netlify/functions/admin")) {
      const b = JSON.parse(o.body); const d = load();
      if (b.action === "create_student") { const id = uid(); d.users.push({ id, email: b.username + "@students.homework-hub.app", pw: b.password }); d.profiles.push({ id, username: b.username, full_name: b.full_name, role: "student", class_id: b.class_id }); save(d); }
      return new Response(JSON.stringify({ ok: true }));
    }
    return realFetch(u, o);
  };
})();
