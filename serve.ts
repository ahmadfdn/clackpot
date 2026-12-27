import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, sep } from 'node:path';

const root = fileURLToPath(new URL('./game/', import.meta.url));
const port = Number(process.argv[2] || 8047);
createServer(async (req, res) => {
  try {
    const pathname = new URL(req.url || '/', 'http://localhost').pathname;
    const file = resolve(root, pathname === '/' ? 'index.html' : '.' + pathname);
    if (!file.startsWith(root) || file.includes(sep + '.') || !/\.(html|js|svg)$/.test(file)) {
      res.writeHead(404).end();
      return;
    }
    const bytes = await readFile(file);
    const mime = file.endsWith('.js') ? 'text/javascript' :
      file.endsWith('.svg') ? 'image/svg+xml' : 'text/html';
    res.writeHead(200, {'Content-Type': mime, 'Cache-Control': mime==='image/svg+xml'?'public,max-age=86400':'no-cache'});
    res.end(bytes);
  } catch {
    res.writeHead(404).end();
  }
}).listen(port, '127.0.0.1', () => console.log('CLACKPOT http://127.0.0.1:' + port));
