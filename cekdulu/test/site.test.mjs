import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { modules } from '../src/content/modules.mjs';
import { scenarios, quiz, topics, checklist } from '../src/content/practice.mjs';
import { sources, stats } from '../src/content/sources.mjs';

const dist = new URL('../dist/', import.meta.url);
const files = readdirSync(dist).filter((f) => f.endsWith('.html'));
const html = Object.fromEntries(files.map((f) => [f, readFileSync(new URL(f, dist), 'utf8')]));

test('jumlah isi sesuai rancangan', () => {
  assert.equal(modules.length, 5); assert.equal(quiz.length, 10); assert.ok(scenarios.length >= 5);
  for (const m of modules) for (const k of ['goals', 'sections', 'takeaways', 'quiz', 'refs']) assert.ok(m[k].length, `${m.slug}.${k}`);
  for (const m of modules) assert.ok(m.story && m.sections.some((s) => s.figure), m.slug);
  for (const t of Object.keys(topics)) assert.equal(quiz.filter((q) => q.topic === t).length, 2, t);
  assert.ok(checklist.length >= 6);
});
test('setiap soal punya satu jawaban tepat dan penjelasan, posisinya bervariasi', () => {
  const all = [...modules.flatMap((m) => m.quiz), ...scenarios, ...quiz];
  for (const q of all) { assert.equal(q.o.filter((o) => o[1]).length, 1, q.q); for (const o of q.o) assert.ok(o[2].length > 15, o[0]); }
  for (const set of [scenarios, quiz]) assert.ok(new Set(set.map((q) => q.o.findIndex((o) => o[1]))).size >= 3);
});
test('setiap angka punya sumber, periode, arti, dan batasannya', () => {
  for (const s of stats) { assert.ok(sources[s.source]); assert.ok(s.period && s.means && s.not); }
});
test('tautan internal, jangkar, dan berkas semuanya ada', () => {
  for (const [f, h] of Object.entries(html)) for (const [, u] of h.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|tel:|mailto:)/.test(u)) continue;
    const [path, hash] = u.split('#'), target = path || f;
    assert.ok(existsSync(new URL(target, dist)), `${f} -> ${u}`);
    if (hash) assert.match(html[target], new RegExp(`id="${hash}"`), `${f} -> ${u}`);
  }
});
test('judul dan deskripsi unik, satu h1, id tidak ganda, tidak ada isi sementara', () => {
  const seen = new Set();
  for (const [f, h] of Object.entries(html)) {
    const t = h.match(/<title>(.*?)<\/title>/)[1], d = h.match(/name="description" content="(.*?)"/)[1];
    for (const x of [t, d]) { assert.ok(!seen.has(x), `${f}: ${x}`); seen.add(x); }
    assert.equal(h.match(/<h1/g).length, 1, f); assert.match(h, /<html lang="id">/);
    const ids = [...h.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]); assert.equal(new Set(ids).size, ids.length, `id ganda di ${f}`);
    assert.doesNotMatch(h, /[Ll]orem ipsum|\bTODO\b|\bundefined\b|\bNaN\b|\[object|\[\[/, f); assert.doesNotMatch(h, /href="#"/, f);
  }
});
test('modul dan halaman bantuan memuat tanggal pemeriksaan', () => {
  for (const f of [...modules.map((m) => m.file), 'bantuan.html']) assert.match(html[f], /Terakhir diperiksa/, f);
});
test('ringan: setiap halaman beserta css, js, dan font di bawah 150 KB', () => {
  const size = (p) => statSync(new URL(p, dist)).size;
  const shared = size('css/style.css') + size('js/app.js') + Math.max(size('js/calc.js'), size('js/pesan.js')) + size('fonts/atkinson-plain-zero.woff2');
  for (const f of files) assert.ok(shared + size(f) < 150e3, `${f}: ${shared + size(f)}`);
});
