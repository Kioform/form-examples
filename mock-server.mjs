import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
const page = await readFile(new URL('./index.html', import.meta.url));
const server = createServer(async (req, res) => {
  const send = (code, message) => { res.writeHead(code, { 'content-type': 'text/plain; charset=utf-8' }); res.end(message); };
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); res.end(page); return;
  }
  if (req.method !== 'POST' || req.url !== '/submit') return send(404, 'Not found');
  if (!req.headers['content-type']?.startsWith('application/x-www-form-urlencoded')) return send(415, 'Unsupported content type');
  let body = '';
  for await (const chunk of req) {
    body += chunk;
    if (Buffer.byteLength(body) > 16384) return send(413, 'Request too large');
  }
  const fields = new URLSearchParams(body);
  if (fields.get('website_url')) return send(400, 'Mock spam rejection');
  if (!fields.get('name')?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.get('email') ?? '') || !fields.get('message')?.trim()) return send(400, 'Missing or invalid fields');
  return send(200, 'Local demo accepted. Nothing was stored or emailed.');
});
const port = Number(process.env.PORT ?? 4173);
if (!Number.isInteger(port) || port < 0 || port > 65535) throw new Error('Invalid PORT');
server.listen(port, '127.0.0.1', () => console.log('Local demo: http://127.0.0.1:' + server.address().port));
