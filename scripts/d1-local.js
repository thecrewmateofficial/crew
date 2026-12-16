/**
 * A local stand-in for Cloudflare D1, on Node's built-in SQLite.
 *
 * Dev and tests only. It implements the part of D1's API the functions use
 * (prepare -> bind -> first / all / run), so server/chat.js and the admin API
 * run against a real SQL database on this machine exactly as they will on
 * Cloudflare. The database file lives in .leads-local/, which is not deployed.
 */
import { DatabaseSync } from 'node:sqlite';
import { mkdirSync, readFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const cache = new Map();

export function localD1(file, schemaFile) {
  if (cache.has(file)) return cache.get(file);
  mkdirSync(dirname(file), { recursive: true });
  const fresh = !existsSync(file);
  const sqlite = new DatabaseSync(file);
  if (fresh && schemaFile) sqlite.exec(readFileSync(schemaFile, 'utf-8'));
  const plain = (row) => (row ? { ...row } : null);
  const statement = (sql, args = []) => ({
    bind: (...a) => statement(sql, a),
    async first() { return plain(sqlite.prepare(sql).get(...args)); },
    async all() { return { results: sqlite.prepare(sql).all(...args).map(plain), success: true }; },
    async run() { const r = sqlite.prepare(sql).run(...args); return { success: true, meta: { changes: Number(r.changes), last_row_id: Number(r.lastInsertRowid) } }; },
  });
  const db = { prepare: (sql) => statement(sql), exec: async (sql) => { sqlite.exec(sql); } };
  cache.set(file, db);
  return db;
}

export const devDatabase = (root) => localD1(resolve(root, '.leads-local/dev.sqlite'), resolve(root, 'db/schema.sql'));
