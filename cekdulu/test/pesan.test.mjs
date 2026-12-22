import test from 'node:test';
import assert from 'node:assert/strict';
import '../src/static/js/pesan.js';
import { samples } from '../src/pages/tools.mjs';
const { scan, rules } = globalThis.CekPesan;
const ids = (t) => [...new Set(scan(t).map((h) => rules[h.rule].id))].sort();

test('setiap jenis tanda dikenali', () => {
  for (const [t, id] of [
    ['Foto kamu akan kami sebar', 'ancam'], ['kami sebarkan data anda ke teman', 'ancam'], ['Kami hubungi semua kontak di HP', 'ancam'],
    ['tf dulu biaya admin 200rb', 'dulu'], ['Transfer ke rek. a.n. pribadi', 'dulu'], ['Kirim kode OTP ya kak', 'rahasia'], ['kirim foto KTP', 'rahasia'],
    ['izinkan akses kontak & foto', 'akses'], ['PASTI CAIR', 'janji'], ['cair dalam 5 menit', 'janji'], ['tanpa BI checking', 'janji'], ['Selamat, Anda terpilih', 'janji'],
    ['Bunga 0%', 'biaya'], ['biaya dijelaskan setelah cair', 'biaya'], ['resmi terdaftar OJK', 'resmi'], ['cek di bit.ly/abc', 'tautan'], ['pasang pinjam.apk', 'tautan'], ['https://ojk-go.example/x', 'tautan'], ['Hanya hari ini!', 'buru'],
  ]) assert.ok(ids(t).includes(id), `${t}: ${ids(t)}`);
});
test('pesan biasa dan nasihat baik tidak distabilo', () => {
  for (const t of ['Bu, besok arisan jam 4 di rumah Bu Yuni ya.', 'Pak, cicilan motor bulan ini sudah saya bayar.', 'Jangan berikan kode OTP kepada siapa pun.', 'Jangan pernah membagikan PIN Anda kepada siapa pun', 'Hari ini ibu masak apa?', '']) assert.deepEqual(ids(t), [], t);
});
test('potongan teks utuh, berurutan, dan tidak tumpang tindih', () => {
  for (const [, t] of samples) { const h = scan(t); assert.ok(h.length >= 2, t); let last = 0; for (const x of h) { assert.ok(x.start >= last && x.end > x.start && x.end <= t.length); last = x.end; } }
});
test('teks panjang tetap cepat', () => {
  const t0 = performance.now(); for (const s of ['kirim ', 'biaya a ', 'izin ', 'a.', 'resmi di ', 'jangan kirim ']) scan(s.repeat(4000 / s.length)); assert.ok(performance.now() - t0 < 300, String(performance.now() - t0));
});
