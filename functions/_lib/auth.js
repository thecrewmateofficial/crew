/**
 * Admin sign-in for the dashboard at /admin.
 *
 * Settings (Cloudflare Pages > Settings > Variables and secrets, as secrets):
 *   ADMIN_EMAIL          the address you sign in with; several, comma
 *                        separated, all share ADMIN_PASSWORD_HASH
 *   ADMIN_PASSWORD_HASH  made by `node scripts/admin-password.mjs` (never the password itself)
 *   SESSION_SECRET       optional, a long random string; sessions are signed with it
 *                        (falls back to ADMIN_PASSWORD_HASH, so changing the password
 *                        also signs everyone out)
 *
 * A session is a signed, HttpOnly cookie that lives for 12 hours and is only
 * sent to /api/admin. Failed sign-ins are counted per IP in D1 and blocked
 * after five in fifteen minutes.
 */
import { safeEqual } from './util.js';

export const COOKIE = 'cm_admin';

/** The addresses allowed to sign in, lower-cased. */
export const adminEmails = (env) =>
  String(env.ADMIN_EMAIL || '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);

/**
 * Is this one of them? Compared one by one with a constant-time compare so the
 * answer does not leak which address was close, and never with Array.includes.
 */
export const isAdminEmail = (env, email) => {
  const want = String(email || '').trim().toLowerCase();
  // Reduce, not some(): every address is compared, so the time does not vary.
  return adminEmails(env).reduce((hit, a) => safeEqual(want, a) || hit, false);
};
const SESSION_SECONDS = 12 * 60 * 60;
const MAX_FAILS = 5;
const WINDOW_SECONDS = 15 * 60;

const enc = new TextEncoder();

const b64url = (bytes) => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const fromB64 = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));

/** Checks a password against "pbkdf2-sha256$<iterations>$<salt b64>$<hash b64>". */
export async function verifyPassword(password, stored) {
  const [scheme, iter, saltB64, hashB64] = String(stored || '').split('$');
  if (scheme !== 'pbkdf2-sha256' || !iter || !saltB64 || !hashB64) return false;
  const key = await crypto.subtle.importKey('raw', enc.encode(String(password)), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: fromB64(saltB64), iterations: Number(iter) },
    key,
    256,
  );
  return safeEqual(b64url(bits), hashB64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''));
}

const secretOf = (env) => env.SESSION_SECRET || env.ADMIN_PASSWORD_HASH || '';

async function hmac(env, data) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secretOf(env)), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64url(await crypto.subtle.sign('HMAC', key, enc.encode(data)));
}

export async function makeSession(env, email) {
  const payload = b64url(enc.encode(JSON.stringify({ sub: email, exp: Math.floor(Date.now() / 1000) + SESSION_SECONDS })));
  return `${payload}.${await hmac(env, payload)}`;
}

/** Returns the signed-in email, or null. */
export async function readSession(env, request) {
  if (!secretOf(env)) return null;
  const cookie = (request.headers.get('cookie') || '').split(/;\s*/).find((c) => c.startsWith(`${COOKIE}=`));
  if (!cookie) return null;
  const [payload, sig] = cookie.slice(COOKIE.length + 1).split('.');
  if (!payload || !sig || !safeEqual(sig, await hmac(env, payload))) return null;
  try {
    const data = JSON.parse(new TextDecoder().decode(fromB64(payload)));
    if (!data.exp || data.exp < Date.now() / 1000) return null;
    // Re-check against the current list: dropping an address from ADMIN_EMAIL
    // invalidates that person's cookie at once, without waiting for it to expire.
    if (!isAdminEmail(env, data.sub)) return null;
    return data.sub;
  } catch {
    return null;
  }
}

export const sessionCookie = (value, maxAge = SESSION_SECONDS) =>
  `${COOKIE}=${value}; Path=/api/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=${maxAge}`;

/* ---------- failed sign-in counter ---------- */

async function ensureTable(env) {
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS admin_logins (ip TEXT NOT NULL, at INTEGER NOT NULL, ok INTEGER NOT NULL)').run();
}

export async function tooManyFails(env, ip) {
  if (!env.DB) return false;
  await ensureTable(env);
  const since = Math.floor(Date.now() / 1000) - WINDOW_SECONDS;
  const row = await env.DB.prepare('SELECT COUNT(*) AS n FROM admin_logins WHERE ip = ? AND ok = 0 AND at > ?').bind(ip, since).first();
  return (row?.n || 0) >= MAX_FAILS;
}

export async function recordLogin(env, ip, ok) {
  if (!env.DB) return;
  await ensureTable(env);
  const now = Math.floor(Date.now() / 1000);
  await env.DB.batch([
    env.DB.prepare('INSERT INTO admin_logins (ip, at, ok) VALUES (?, ?, ?)').bind(ip, now, ok ? 1 : 0),
    env.DB.prepare('DELETE FROM admin_logins WHERE at < ?').bind(now - 7 * 24 * 60 * 60),
  ]);
}
