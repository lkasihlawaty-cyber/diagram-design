import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
// calc.js adalah skrip klasik; muat isinya sebagai CommonJS.
const mod = { exports: {} };
new Function('module', 'exports', readFileSync(new URL('../src/static/js/calc.js', import.meta.url), 'utf8'))(mod, mod.exports);
const C = mod.exports;
const base = { pokok: 1000000, bunga: 0.3, bungaPer: 'hari', biaya: 50000, cara: 'potong', lama: 30, lamaUnit: 'hari', sisa: null };
const run = (o) => C.compute({ ...base, ...o });

test('membaca rupiah', () => {
  for (const s of ['1000000', '1.000.000', 'Rp1.000.000', 'Rp 1.000.000,00', '1,000,000', 'Rp. 1.000.000,-']) assert.equal(C.parseRupiah(s), 1000000, s);
  for (const s of ['abc', '1.00', '1.0000', '-5', '1e6', '10,5']) assert.ok(Number.isNaN(C.parseRupiah(s)), s);
  assert.equal(C.parseRupiah('  '), null);
});
test('membaca persen', () => {
  assert.equal(C.parsePercent('0,3'), 0.3); assert.equal(C.parsePercent('0.3 %'), 0.3); assert.equal(C.parsePercent('10'), 10);
  assert.ok(Number.isNaN(C.parsePercent('-1'))); assert.ok(Number.isNaN(C.parsePercent('a'))); assert.equal(C.parsePercent(''), null);
});
test('biaya dipotong di depan', () => {
  const r = run({});
  assert.deepEqual([r.bunga, r.terima, r.total, r.biaya, r.per100, r.cicilan], [90000, 950000, 1090000, 140000, 14737, null]);
  assert.ok(Math.abs(r.perDayPct - 0.46667) < 1e-4);
});
test('biaya ditambah ke tagihan: total cocok dengan contoh di Modul 4', () => {
  const r = run({ cara: 'tambah' });
  assert.deepEqual([r.terima, r.total, r.biaya], [1000000, 1140000, 140000]);
});
test('satuan waktu', () => {
  assert.equal(run({ bunga: 2, bungaPer: 'bulan', lama: 3, lamaUnit: 'bulan' }).bunga, 60000);
  assert.equal(run({ bunga: 12, bungaPer: 'tahun', lama: 12, lamaUnit: 'bulan' }).bunga, 120000);
  assert.equal(run({ bunga: 36.5, bungaPer: 'tahun', lama: 100 }).bunga, 100000);
  assert.equal(run({ bunga: 3, bungaPer: 'bulan', lama: 15 }).bunga, 15000);
  assert.equal(run({ bunga: 0.1, lama: 2, lamaUnit: 'bulan' }).bunga, 60000);
  assert.equal(run({ bunga: 0, biaya: 0 }).biaya, 0);
});
test('cicilan hanya muncul mulai dua bulan', () => {
  assert.equal(run({ lama: 1, lamaUnit: 'bulan' }).cicilan, null);
  assert.equal(run({ bunga: 0, biaya: 0, lama: 4, lamaUnit: 'bulan' }).cicilan, 250000);
});
test('validasi', () => {
  const v = (o) => Object.keys(C.validate({ ...base, ...o }));
  assert.deepEqual(v({}), []);
  assert.deepEqual(v({ pokok: null }), ['pokok']); assert.deepEqual(v({ pokok: 0 }), ['pokok']); assert.deepEqual(v({ pokok: 2e9 }), ['pokok']);
  assert.deepEqual(v({ biaya: 1000000 }), ['biaya']); assert.deepEqual(v({ biaya: 1000000, cara: 'tambah' }), []);
  assert.deepEqual(v({ bunga: null }), ['bunga']); assert.deepEqual(v({ bunga: NaN }), ['bunga']); assert.deepEqual(v({ bunga: 1001 }), ['bunga']);
  assert.deepEqual(v({ lama: 0 }), ['lama']); assert.deepEqual(v({ lama: 361, lamaUnit: 'bulan' }), ['lama']); assert.deepEqual(v({ lama: null }), ['lama']);
  assert.deepEqual(v({ sisa: 0 }), []); assert.deepEqual(v({ sisa: NaN }), ['sisa']);
});
test('format rupiah', () => { assert.equal(C.rp(1234567.4), 'Rp1.234.567'); assert.equal(C.rp(999), 'Rp999'); });
