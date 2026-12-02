/**
 * Where uploaded CVs live.
 *
 * With the R2 bucket bound (RESUMES), CVs go to R2. Without it (R2 not yet
 * switched on for the account), they are kept in D1 as base64 chunks in the
 * cv_chunks table, so applications never fail for lack of storage. Reading
 * tries R2 first and then D1, so turning R2 on later keeps old CVs readable.
 */
import { toBase64 } from './util.js';

const CHUNK = 512 * 1024; // raw bytes per row (about 0.7 MB as base64; D1 rows may be 2 MB)

async function ensureTable(env) {
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS cv_chunks (key TEXT NOT NULL, seq INTEGER NOT NULL, data TEXT NOT NULL, PRIMARY KEY (key, seq))').run();
}

export async function putCv(env, key, bytes, contentType, meta) {
  if (env.RESUMES) {
    await env.RESUMES.put(key, bytes, { httpMetadata: { contentType }, customMetadata: meta });
    return;
  }
  await ensureTable(env);
  const all = new Uint8Array(bytes);
  const rows = [];
  for (let i = 0, seq = 0; i < all.length; i += CHUNK, seq += 1) {
    rows.push(env.DB.prepare('INSERT OR REPLACE INTO cv_chunks (key, seq, data) VALUES (?, ?, ?)').bind(key, seq, toBase64(all.subarray(i, i + CHUNK))));
  }
  await env.DB.batch(rows);
}

/** Returns a body for a Response, or null when the CV is not found anywhere. */
export async function getCv(env, key) {
  if (env.RESUMES) {
    const obj = await env.RESUMES.get(key);
    if (obj) return obj.body;
  }
  try {
    const { results } = await env.DB.prepare('SELECT data FROM cv_chunks WHERE key = ? ORDER BY seq').bind(key).all();
    if (!results.length) return null;
    const parts = results.map((r) => Uint8Array.from(atob(r.data), (c) => c.charCodeAt(0)));
    const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
    let at = 0;
    parts.forEach((p) => { out.set(p, at); at += p.length; });
    return out;
  } catch {
    return null; // table not created yet
  }
}

/** Removes a CV from R2 and from D1, wherever it is kept. */
export async function deleteCv(env, key) {
  if (!key) return;
  if (env.RESUMES) await env.RESUMES.delete(key).catch(() => {});
  await env.DB.prepare('DELETE FROM cv_chunks WHERE key = ?').bind(key).run().catch(() => {});
}
