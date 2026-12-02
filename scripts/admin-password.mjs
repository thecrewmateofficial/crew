#!/usr/bin/env node
/**
 * Makes the ADMIN_PASSWORD_HASH for the dashboard at /admin.
 *
 *   node scripts/admin-password.mjs
 *
 * It asks for the password (nothing is shown as you type) and prints a hash.
 * Store the hash as a secret; the password itself is never saved anywhere:
 *
 *   npx wrangler pages secret put ADMIN_PASSWORD_HASH
 */
import { pbkdf2Sync, randomBytes } from 'node:crypto';
import { stdin, stdout } from 'node:process';

// Cloudflare Workers allow at most 100,000 PBKDF2 iterations.
const ITERATIONS = 100000;

function ask(question) {
  return new Promise((resolve) => {
    stdout.write(question);
    let value = '';
    const raw = stdin.isTTY;
    if (raw) stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding('utf8');
    const onData = (ch) => {
      if (ch === '\r' || ch === '\n' || ch === '\u0004') {
        if (raw) stdin.setRawMode(false);
        stdin.pause();
        stdin.off('data', onData);
        stdout.write('\n');
        resolve(value);
      } else if (ch === '\u0003') {
        process.exit(1);
      } else if (ch === '\u007f') {
        value = value.slice(0, -1);
      } else {
        value += ch;
      }
    };
    stdin.on('data', onData);
  });
}

const b64url = (buf) => buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

const password = await ask('Admin password: ');
if (password.length < 8) {
  console.error('Use at least 8 characters.');
  process.exit(1);
}
const again = await ask('Same again: ');
if (again !== password) {
  console.error('The two passwords do not match.');
  process.exit(1);
}

const salt = randomBytes(16);
const hash = pbkdf2Sync(password, salt, ITERATIONS, 32, 'sha256');
console.log(`\npbkdf2-sha256$${ITERATIONS}$${b64url(salt)}$${b64url(hash)}\n`);
