import { createHash, randomBytes } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const [target, action, value, ...args] = process.argv.slice(2);
const user = /^[a-z0-9_-]{2,40}$/;
const slug = /^[a-z0-9_-]{1,80}$/;
const sql = value => "'" + value.replaceAll("'", "''") + "'";
const cwd = fileURLToPath(new URL('.', import.meta.url));
let statement;
let password;

if (target !== 'local' && target !== 'remote') throw new Error('Choose local or remote as the first argument.');

if ((action === 'user' || action === 'remove-user') && user.test(value ?? '') && !args.length) {
  if (action === 'user') {
    password = randomBytes(32).toString('base64url');
    const hash = createHash('sha256').update(password).digest('hex');
    statement = `
      DELETE FROM sessions WHERE username = ${sql(value)};
      INSERT INTO users (username, password_hash) VALUES (${sql(value)}, ${sql(hash)})
      ON CONFLICT(username) DO UPDATE SET password_hash = excluded.password_hash;`;
  } else {
    statement = `DELETE FROM users WHERE username = ${sql(value)};`;
  }
} else if (action === 'post' && slug.test(value ?? '') && args.length === 2) {
  const [title, file] = args;
  const body = readFileSync(file, 'utf8').replace(/^\uFEFF/, '');
  if (!title.trim() || !body.trim() || title.length > 160 || Buffer.byteLength(body) > 60000 || (title + body).includes('\0')) {
    throw new Error('Provide a title of up to 160 characters and a UTF-8 text file of up to 60 KB.');
  }
  statement = `INSERT INTO posts (slug, title, body) VALUES (${sql(value)}, ${sql(title)}, ${sql(body)})
    ON CONFLICT(slug) DO UPDATE SET title = excluded.title, body = excluded.body, updated_at = CURRENT_TIMESTAMP;`;
} else if ((action === 'grant' || action === 'revoke') && slug.test(value ?? '') && args.length === 1 && user.test(args[0])) {
  statement = action === 'grant'
    ? `INSERT INTO grants (slug, username) VALUES (${sql(value)}, ${sql(args[0])}) ON CONFLICT DO NOTHING;`
    : `DELETE FROM grants WHERE slug = ${sql(value)} AND username = ${sql(args[0])};`;
} else {
  throw new Error('Usage: node manage.mjs <local|remote> user <id> | remove-user <id> | post <slug> <title> <file> | grant/revoke <slug> <id>');
}

const folder = mkdtempSync(join(tmpdir(), 'bx23-posts-'));
try {
  const path = join(folder, 'change.sql');
  writeFileSync(path, statement, { mode: 0o600 });
  const command = ['--yes', 'wrangler@4', 'd1', 'execute', 'bx23-private-blog', '--' + target,
    '--yes', '--file', 'change.sql', '--config', join(cwd, 'wrangler.jsonc')];
  if (target === 'local') command.push('--persist-to', join(cwd, '.wrangler/state'));
  const windows = process.platform === 'win32';
  if (windows) command.unshift(join(dirname(process.execPath), 'node_modules', 'npm', 'bin', 'npx-cli.js'));
  const result = spawnSync(windows ? process.execPath : 'npx', command, {
    cwd: folder,
    encoding: 'utf8',
    env: { ...process.env, WRANGLER_SEND_METRICS: 'false' },
  });
  if (result.status !== 0) throw new Error('Database update failed. Check Wrangler login, database settings and the supplied IDs.');
  console.log('Database updated.');
  if (password) console.log(`ID: ${value}\nPassword: ${password}`);
} finally {
  rmSync(folder, { recursive: true, force: true });
}
