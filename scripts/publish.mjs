import { createServer } from 'node:http';
import { spawnSync } from 'node:child_process';

const origin = 'https://kanghyuckmoon.github.io';
const repo = 'repos/KanghyuckMoon/KanghyuckMoon.github.io';
function github(args, input) {
  const result = spawnSync('gh', ['api', '--hostname', 'github.com', ...args], {
    input, encoding: 'utf8', timeout: 12000, windowsHide: true
  });
  if (result.status !== 0) throw Error('GitHub request failed');
  return result.stdout.trim();
}

createServer(async (req, res) => {
  const end = code => { res.writeHead(code); res.end(); };
  if (req.headers.host !== '127.0.0.1:49327' || req.headers.origin !== origin ||
      !['/session','/publish'].includes(req.url)) return end(403);
  res.setHeader('Access-Control-Allow-Origin', origin);
  res.setHeader('Access-Control-Allow-Methods', 'POST');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Access-Control-Allow-Private-Network', 'true');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') return end(204);
  if (req.method !== 'POST' || req.headers['content-type'] !== 'application/json') return end(403);
  if (!(Number(req.headers['content-length']) <= 650000)) return end(413);
  try {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const { category, title, body } = JSON.parse(Buffer.concat(chunks).toString());
    if (req.url === '/publish' && (!['dev','guide','journal','engineering','design'].includes(category) ||
        typeof title !== 'string' || !title.trim() || title.length > 150 || /[\r\n]/.test(title) ||
        typeof body !== 'string' || !body.trim() || body.length > 100000)) return end(400);
    if (github(['user','--jq','.id']) !== '76054436') return end(403);
    if (req.url === '/session') return end(204);
    const filename = category + '-' + Date.now() + '.md';
    const content = Buffer.from('# ' + title.trim() + '\n\n' + body + '\n').toString('base64');
    github([repo + '/contents/src/content/blog/' + filename, '-X','PUT','--input','-','--silent'],
      JSON.stringify({branch:'main',message:'Publish ' + filename, content}));
    end(201);
  } catch { end(502); }
}).listen(49327, '127.0.0.1');
