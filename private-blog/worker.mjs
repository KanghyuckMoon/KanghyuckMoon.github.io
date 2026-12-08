import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';

const lifetime = 60 * 60 * 12;
const cookieName = '__Host-bx23-session';
const usernamePattern = /^[a-z0-9_-]{2,40}$/;
const tokenPattern = /^[A-Za-z0-9_-]{43}$/;
const escape = value => String(value).replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const digest = value => createHash('sha256').update(value).digest('hex');

const headers = {
  'Cache-Control': 'private, no-store',
  'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
};

function html(title, content, status = 200) {
  return new Response(`<!doctype html><html lang="ko"><meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(title)} | 문강혁</title>
  <style>
    :root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#14171d;color:#f3f6f8;font:16px/1.65 system-ui,sans-serif}
    main{width:min(42rem,calc(100% - 2rem));margin:3rem auto;padding:clamp(1rem,5vw,2rem);background:#1c222d;border:1px solid #434e5f;border-radius:14px;border-top:4px solid #52d6ed}
    h1{margin:.45rem 0 .6rem;line-height:1.2}a{color:#82e7f4;text-underline-offset:4px}
    label{display:grid;gap:.25rem;margin:.8rem 0}input,button{min-height:44px;padding:.5rem .75rem;font:inherit;border:1px solid #566276;border-radius:6px}
    button{background:#52d6ed;color:#14171d;font-weight:700;cursor:pointer}
    header{display:flex;align-items:center;justify-content:space-between;gap:1rem}li{margin:.6rem 0}
    .post{white-space:pre-wrap;overflow-wrap:anywhere}.error{color:#ffc0bb}:focus-visible{outline:2px solid #82e7f4;outline-offset:3px}
  </style><main>${content}</main></html>`, { status, headers: { ...headers, 'Content-Type': 'text/html; charset=utf-8' } });
}

function login(status = 200, error = '') {
  return html('비공개 글 로그인', `<a href="https://kanghyuckmoon.github.io/blog/">← 공개 블로그</a>
    <h1>비공개 글</h1><p>발급받은 아이디와 비밀번호로 로그인하세요.</p>
    ${error ? `<p class="error" role="alert">${escape(error)}</p>` : ''}
    <form method="post" action="/login">
      <label>아이디<input name="username" required maxlength="40" autocomplete="username" autocapitalize="none"></label>
      <label>비밀번호<input name="password" required type="password" maxlength="128" autocomplete="current-password"></label>
      <button>로그인</button>
    </form>`, status);
}

function redirect(path, token = '', maxAge = 0) {
  const result = new Headers({ ...headers, Location: path });
  if (maxAge || path === '/') {
    result.set('Set-Cookie', `${cookieName}=${token}; Path=/; Max-Age=${maxAge}; Secure; HttpOnly; SameSite=Lax`);
  }
  return new Response(null, { status: 303, headers: result });
}

function sessionToken(req) {
  const value = req.headers.get('Cookie')?.split(';').map(part => part.trim())
    .find(part => part.startsWith(cookieName + '='))?.slice(cookieName.length + 1);
  return tokenPattern.test(value ?? '') ? value : null;
}

async function signIn(req, env, origin, now) {
  if (req.headers.get('Origin') !== origin) return html('접근 제한', '<h1>요청을 확인할 수 없어요.</h1>', 403);
  const { success } = await env.LOGIN_LIMIT.limit({ key: req.headers.get('CF-Connecting-IP') ?? 'local' });
  if (!success) return login(429, '잠시 후 다시 시도해 주세요.');

  if (!req.body || req.headers.get('Content-Type')?.split(';')[0] !== 'application/x-www-form-urlencoded') {
    return login(400, '로그인 양식으로 다시 시도해 주세요.');
  }
  const reader = req.body.getReader();
  const data = new Uint8Array(2048);
  let size = 0;
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    if (size + value.length > data.length) {
      await reader.cancel();
      return login(400, '입력 길이를 확인해 주세요.');
    }
    data.set(value, size);
    size += value.length;
  }
  const fields = new URLSearchParams(new TextDecoder().decode(data.subarray(0, size)));
  const username = (fields.get('username') ?? '').trim().toLowerCase();
  const password = fields.get('password') ?? '';
  const user = usernamePattern.test(username) && await env.DB
    .prepare('SELECT username, password_hash FROM users WHERE username = ?').bind(username).first();
  const stored = user?.password_hash ?? '0'.repeat(64);
  const valid = timingSafeEqual(Buffer.from(digest(password), 'hex'), Buffer.from(stored, 'hex'));
  if (!user || !tokenPattern.test(password) || !valid) return login(401, '아이디 또는 비밀번호를 확인해 주세요.');

  const token = randomBytes(32).toString('base64url');
  await env.DB.batch([
    env.DB.prepare('DELETE FROM sessions WHERE expires <= ?').bind(now),
    env.DB.prepare('INSERT INTO sessions (token_hash, username, expires) SELECT ?, username, ? FROM users WHERE username = ? AND password_hash = ?')
      .bind(digest(token), now + lifetime, username, stored),
  ]);
  return redirect('/posts', token, lifetime);
}

export default {
  async fetch(req, env) {
    const { pathname, origin } = new URL(req.url);
    const now = Math.floor(Date.now() / 1000);
    if (req.method === 'POST' && pathname === '/login') return signIn(req, env, origin, now);

    const token = sessionToken(req);
    if (req.method === 'POST' && pathname === '/logout') {
      if (req.headers.get('Origin') !== origin) return html('접근 제한', '<h1>요청을 확인할 수 없어요.</h1>', 403);
      if (token) await env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(digest(token)).run();
      return redirect('/');
    }

    if (req.method !== 'GET') return new Response(null, { status: 405, headers });
    const session = token && await env.DB.prepare('SELECT username FROM sessions WHERE token_hash = ? AND expires > ?')
      .bind(digest(token), now).first();
    if (!session) return login(pathname === '/' ? 200 : 401);
    if (pathname === '/') return redirect('/posts');

    const menu = '<header><a href="/posts">비공개 글 목록</a><form method="post" action="/logout"><button>로그아웃</button></form></header>';
    if (pathname === '/posts') {
      const { results } = await env.DB.prepare(
        'SELECT p.slug, p.title FROM grants g JOIN posts p ON p.slug = g.slug WHERE g.username = ? ORDER BY p.updated_at DESC, p.slug'
      ).bind(session.username).all();
      const list = results.map(post => `<li><a href="/posts/${encodeURIComponent(post.slug)}">${escape(post.title)}</a></li>`).join('');
      return html('비공개 글', `${menu}<h1>비공개 글</h1>${list ? `<ul>${list}</ul>` : '<p>공유된 글이 없어요.</p>'}`);
    }

    const match = /^\/posts\/([a-z0-9_-]{1,80})$/.exec(pathname);
    const post = match && await env.DB.prepare(
      'SELECT p.title, p.body FROM posts p JOIN grants g ON g.slug = p.slug WHERE g.username = ? AND p.slug = ?'
    ).bind(session.username, match[1]).first();
    if (!post) return html('글을 찾을 수 없어요', `${menu}<h1>글을 찾을 수 없어요.</h1>`, 404);
    return html(post.title, `${menu}<article><h1>${escape(post.title)}</h1><div class="post">${escape(post.body)}</div></article>`);
  },
};
