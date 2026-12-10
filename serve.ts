// Server statis kecil untuk folder game/ (Node 22, standard library saja).
// Gunanya supaya entri bisa dimainkan secara lokal tanpa langkah build:
// `node serve.ts` menyajikan game/ di http://localhost:8080.
// Server ini mengirim tipe MIME yang dibutuhkan game browser, menolak path
// apa pun di luar game/, dan selebihnya tidak melakukan hal pintar: ini
// kemudahan untuk pengembangan, bukan server web untuk internet.
import { createReadStream, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

// Folder yang disajikan: game/ di samping file ini.
const gameRoot = resolve(fileURLToPath(new URL('./game', import.meta.url)));

// Port: default 8080, bisa diubah dengan --port <angka>.
const cliArgs = process.argv.slice(2);
const portFlagAt = cliArgs.indexOf('--port');
const wantedPort = portFlagAt === -1 ? 8080 : Number(cliArgs[portFlagAt + 1]);
const port = Number.isInteger(wantedPort) && wantedPort > 0 && wantedPort < 65536
  ? wantedPort
  : 8080;

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json',
  '.bin': 'application/octet-stream',
  '.wasm': 'application/wasm',
  '.wav': 'audio/wav',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
  '.txt': 'text/plain; charset=utf-8',
};

function sendText(response: import('node:http').ServerResponse, status: number, body: string) {
  response.writeHead(status, { 'content-type': 'text/plain; charset=utf-8' });
  response.end(body);
}

createServer((request, response) => {
  const url = new URL(request.url ?? '/', 'http://localhost');
  let pathname: string;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    sendText(response, 400, 'bad request');
    return;
  }

  // Path yang berakhiran '/' berarti index.html di folder itu.
  if (pathname.endsWith('/')) pathname += 'index.html';

  // Selesaikan path terhadap gameRoot dan tolak apa pun yang keluar darinya.
  const file = resolve(join(gameRoot, normalize(pathname)));
  if (file !== gameRoot && !file.startsWith(gameRoot + sep)) {
    sendText(response, 403, 'forbidden');
    return;
  }

  let size: number;
  try {
    const stats = statSync(file);
    if (!stats.isFile()) throw new Error('not a file');
    size = stats.size;
  } catch {
    sendText(response, 404, 'not found');
    return;
  }

  response.writeHead(200, {
    'content-type': MIME_TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream',
    'content-length': size,
    'cache-control': 'no-store',
  });
  createReadStream(file).pipe(response);
}).listen(port, '127.0.0.1', () => {
  console.log(`game/ is on http://localhost:${port}`);
});
