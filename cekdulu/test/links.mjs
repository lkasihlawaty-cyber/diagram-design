// Memeriksa semua tautan luar. Beberapa situs pemerintah menolak robot atau alamat dari
// luar Indonesia: itu dilaporkan sebagai PERIKSA, buka sendiri di peramban. Hanya 404/410 yang gagal.
import { readdirSync, readFileSync } from 'node:fs';
const dist = new URL('../dist/', import.meta.url);
const urls = new Set();
for (const f of readdirSync(dist).filter((x) => x.endsWith('.html'))) for (const [, u] of readFileSync(new URL(f, dist), 'utf8').matchAll(/href="(https?:[^"]+)"/g)) urls.add(u.replace(/&amp;/g, '&'));
const ua = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130 Safari/537.36';
const res = await Promise.all([...urls].map(async (u) => {
  try { const r = await fetch(u, { headers: { 'user-agent': ua }, signal: AbortSignal.timeout(40000) }); await r.body?.cancel(); return [r.status, u]; } catch (e) { return [e.cause?.code || e.name, u]; }
}));
let bad = 0;
for (const [s, u] of res.sort()) { const st = s === 200 ? 'OK     ' : s === 404 || s === 410 ? (bad++, 'RUSAK  ') : 'PERIKSA'; console.log(st, s, u); }
process.exit(bad ? 1 : 0);
