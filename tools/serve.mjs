/* Local preview server for the Masjid As-Siddiq site (no dependencies).
   From the project folder:  node tools/serve.mjs   then open http://localhost:8080
   Optional port:            node tools/serve.mjs 3000                                  */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { gzipSync } from 'node:zlib';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.argv[2]) || 8080;
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml',
  '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.ico': 'image/x-icon', '.txt': 'text/plain',
};

createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p.endsWith('/')) p += 'index.html';
    const file = path.join(ROOT, p);
    /* only serve files inside the project, and never the tools or node_modules folders */
    if (!file.startsWith(ROOT + path.sep) || /[\\/](node_modules|tools|\.git)[\\/]/.test(file.slice(ROOT.length))) throw 0;
    if (!(await stat(file)).isFile()) throw 0;
    const type = TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream';
    let body = await readFile(file);
    const headers = { 'Content-Type': type, 'Cache-Control': 'no-cache' };
    /* compress text files, as Cloudflare Pages does, so local tests match the live site */
    if (/text|javascript|json|svg/.test(type) && /gzip/.test(req.headers['accept-encoding'] || '')) {
      body = gzipSync(body); headers['Content-Encoding'] = 'gzip'; headers.Vary = 'Accept-Encoding';
    }
    res.writeHead(200, headers);
    res.end(body);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not found');
  }
}).listen(PORT, () => console.log(`Masjid As-Siddiq preview: http://localhost:${PORT}  (Ctrl+C to stop)`));
