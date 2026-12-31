// Local preview. Run "npm run dev", then open http://localhost:4321
// It follows the redirects in vercel.json, so it behaves like the real site.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = fileURLToPath(new URL('.', import.meta.url)), pub = join(here, 'public');
const { redirects } = JSON.parse(await readFile(join(here, 'vercel.json'), 'utf8'));
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.pdf': 'application/pdf', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8' };
const server = createServer(async (req, res) => {
  let path;
  try { path = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { res.writeHead(400).end(); return; }
  const go = (to) => { res.writeHead(308, { Location: to }).end(); };
  if (path.length > 1 && path.endsWith('/')) return go(path.slice(0, -1).replace(/^\/+/, '/'));
  for (const r of redirects) {
    const m = path.match(new RegExp('^' + r.source.replace(':slug', '([^/]+)') + '$'));
    if (m) return go(r.destination.replace(':slug', m[1] ?? ''));
  }
  const file = join(pub, normalize(path));
  for (const f of [file, join(file, 'index.html')]) {
    if (!f.startsWith(pub)) break;
    try { if ((await stat(f)).isFile()) { res.writeHead(200, { 'Content-Type': types[extname(f)] ?? 'application/octet-stream', 'Cache-Control': 'no-store' }).end(await readFile(f)); return; } } catch {}
  }
  res.writeHead(404, { 'Content-Type': types['.html'] }).end(await readFile(join(pub, '404.html')));
});
let port = Number(process.env.PORT) || 4321;
server.on('error', (e) => { if (e.code === 'EADDRINUSE' && port < 4340) server.listen(++port, '127.0.0.1'); else throw e; });
server.on('listening', () => console.log('\n  Your site is running at http://localhost:' + port + '\n  Keep this window open. Press Control and C to stop.\n'));
server.listen(port, '127.0.0.1');
