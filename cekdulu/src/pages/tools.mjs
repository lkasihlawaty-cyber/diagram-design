import { glossary } from '../content/glossary.mjs';
import { pageHead } from '../components.mjs';
import { cite, esc } from '../util.mjs';
import '../static/js/pesan.js';

const { rules } = globalThis.CekPesan;
// Contoh karangan. Domain .example tidak bisa dimiliki siapa pun.
export const samples = [
  ['Tawaran pinjaman', 'Selamat! Anda terpilih dapat pinjaman 5 juta, pasti cair 5 menit tanpa syarat. Resmi OJK. Bunga 0%. Hanya hari ini! Klik cair-kilat.example'],
  ['Biaya di muka', 'Pinjaman Bapak sudah disetujui. Silakan transfer biaya admin Rp350.000 ke rekening pribadi petugas kami, lalu kirim kode OTP. Segera, sebelum hangus.'],
  ['Pesan penagihan', 'Bayar sekarang juga! Kalau tidak, foto KTP Anda kami sebar dan kami hubungi semua kontak di HP Anda.'],
];

const periksa = {
  file: 'periksa-pesan.html', title: 'Periksa Pesan', scripts: ['pesan.js', 'app.js'],
  desc: 'Tempel pesan tawaran pinjaman atau penagihan. Bagian yang perlu diperiksa langsung distabilo dan dijelaskan. Pesan tidak dikirim ke mana pun.',
  body: pageHead('Dapat pesan mencurigakan?', 'Tempel pesannya di sini. Bagian yang perlu diperiksa akan kami stabilo dan jelaskan.', '', 'pesan') + `
<div class="wrap pad"><div class="scan js-only" data-scan>
<form novalidate><label for="pesan">Isi pesan</label>
<textarea id="pesan" rows="7" maxlength="4000" autocomplete="off" aria-describedby="pesan-h"></textarea>
<p class="hint" id="pesan-h">Pesan diperiksa di HP Anda sendiri. Tidak disimpan dan tidak dikirim.</p>
<p class="acts"><button class="btn main">Periksa pesan</button><button type="button" class="btn" data-clear>Kosongkan</button></p>
<p class="try-eg">Belum punya pesan? Coba contoh karangan: ${samples.map(([n, t]) => `<button type="button" class="link" data-sample="${esc(t)}">${n}</button>`).join(' ')}</p></form>
<div class="scan-out" data-eg><h2>Contoh hasil</h2><p class="bubble">Pinjaman <mark>pasti cair<sup>1</sup></mark>! <mark>Transfer biaya admin<sup>2</sup></mark> dulu ya, Kak.</p>
<ol class="found"><li><b>Janji yang terlalu indah</b>Tidak ada pinjaman yang pasti disetujui.</li><li><b>Diminta membayar lebih dulu</b>Jangan kirim uang sebelum pinjaman cair.</li></ol><p class="small">Contoh karangan.</p></div>
<section class="scan-out" data-scan-out tabindex="-1" aria-labelledby="scan-h" hidden><h2 id="scan-h"></h2><p data-lead></p><p class="bubble" data-marked></p><ol class="found" data-found></ol>
<div data-next><h3>Langkah berikutnya</h3><p data-next-t></p><p class="acts"><a class="btn main" href="bantuan.html" data-next-a>Cari bantuan resmi</a></p></div></section>
</div>
<p class="notice scan-note"><strong>Alat ini mencocokkan kata, bukan memeriksa perusahaan.</strong> Pesan tanpa stabilo belum tentu aman, dan pesan dengan stabilo belum tentu ilegal. Izin hanya bisa dipastikan lewat <a href="bantuan.html#cek-izin">kanal resmi OJK</a>.</p>
<h2>Yang kami cari di dalam pesan</h2>
<dl class="rules">${rules.map((r) => `<div><dt>${r.name}<small>Contoh: ${r.eg}</small></dt><dd>${r.why} <a href="${r.link[0]}">${r.link[1]}</a></dd></div>`).join('')}</dl></div>`,
};

const kamus = {
  file: 'kamus.html', title: 'Kamus istilah pinjaman',
  desc: 'Arti istilah pinjaman dalam bahasa sehari-hari: tenor, bunga flat, jatuh tempo, agunan, kode OTP, pindar, dan lainnya.',
  body: pageHead('Kamus istilah', 'Kata-kata yang sering muncul di tawaran dan perjanjian pinjaman, dalam bahasa sehari-hari.', '', 'belajar') + cite(`
<div class="wrap pad"><dl class="gloss">${glossary.map(([t, d]) => `<div id="${t.toLowerCase().replace(/[^a-z]+/g, '-')}"><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>
<div class="next-box"><h2>Masih ada kata yang tidak jelas?</h2><p>Minta pemberi pinjaman menjelaskannya secara tertulis. Kalau mereka tidak mau menjelaskan, jangan setuju dulu.</p><p class="acts"><a class="btn main" href="cek-sebelum-pinjam.html">Cek Sebelum Pinjam</a><a class="btn" href="modul-4-meminjam-dengan-bijak.html">Cara membaca perjanjian</a></p></div></div>`),
};
export default [periksa, kamus];
