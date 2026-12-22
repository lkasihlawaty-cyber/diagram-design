import { modules } from '../content/modules.mjs';
import { heroMessage, figures } from '../figures.mjs';
import { people } from '../components.mjs';
import { cite } from '../util.mjs';

// Kalimat karangan yang mewakili tiap tanda di Modul 2, dengan urutan yang sama.
const heard = [
  ['Kantornya? Online semua, Kak.', 'Identitas perusahaan tidak jelas'],
  ['Tenang, kami resmi kok.', 'Izinnya tidak bisa dicek'],
  ['Biayanya nanti dijelaskan.', 'Biaya dan jatuh tempo tidak jelas'],
  ['Izinkan akses kontaknya dulu ya.', 'Meminta akses data yang tidak perlu'],
  ['Bayar, atau kami hubungi keluarga Anda.', 'Menagih dengan ancaman'],
  ['Selamat! Nomor Anda terpilih.', 'Iklan yang menyesatkan'],
  ['Pasti cair, bunga 0%.', 'Janji yang terlalu indah'],
];

export default {
  file: 'index.html',
  title: '#CEKDULU: kenali dan hindari pinjaman online ilegal',
  desc: 'Belajar mengenali pinjaman online ilegal, mengecek izin lewat kanal resmi OJK, menghitung biaya pinjaman, dan mencari bantuan. Gratis, tanpa daftar akun.',
  scripts: ['pesan.js', 'app.js'], cls: 'home',
  body: cite(`
<section class="hero sun"><div class="wrap">
<div class="hero-t"><h1>Jangan Sampai Terjebak Pinjaman <mark>Ilegal.</mark></h1>
<p>Kenali risiko pinjaman online ilegal, pahami hak Anda sebagai konsumen, dan pelajari cara melindungi diri serta keluarga dari praktik keuangan yang merugikan.</p>
<p class="acts"><a class="btn main" href="belajar.html">Mulai Belajar</a><a class="btn line" href="modul-2-mengenali-tanda-tanda.html">Kenali Tanda-Tandanya</a></p></div>
<div class="desk" data-scan>
<div data-eg>${heroMessage()}</div>
<section class="scan-out" data-scan-out tabindex="-1" aria-labelledby="scan-h" hidden><h2 id="scan-h"></h2><p data-lead></p><p class="bubble" data-marked></p><ol class="found" data-found></ol>
<div data-next><h3>Langkah berikutnya</h3><p data-next-t></p><p class="acts"><a class="btn main" href="bantuan.html" data-next-a>Cari bantuan resmi</a></p></div></section>
<form class="desk-in js-only" novalidate><label for="pesan">Dapat pesan seperti ini? Tempel di sini.</label>
<textarea id="pesan" rows="2" maxlength="4000" autocomplete="off" aria-describedby="pesan-h"></textarea>
<div class="desk-go"><button class="btn main">Periksa pesan</button><button type="button" class="link" data-clear>Kosongkan</button><p class="hint" id="pesan-h">Tidak disimpan, tidak dikirim.</p></div></form>
</div>
</div></section>

<section class="say-it"><div class="wrap"><h2 class="sr">Apa itu pinjaman online ilegal?</h2>
<p class="huge">Pinjaman online ilegal adalah layanan yang meminjamkan uang lewat internet <mark>tanpa izin OJK.</mark></p>
<p class="aside">OJK, Otoritas Jasa Keuangan, adalah lembaga negara yang mengawasi jasa keuangan. Ada juga pinjaman online yang berizin dan diawasi. Dari luar, keduanya bisa tampak sama. Karena itu, <strong>cek dulu</strong>.</p></div></section>

<section class="money"><div class="wrap"><h2>Pinjam sejuta. Yang masuk Rp750.000.</h2>
${figures.cut()}
<ul class="risks">
<li><h3>Biayanya mengejutkan</h3><p>Dipotong di depan, ditagih penuh di belakang.</p></li>
<li><h3>Data pribadi bisa tersebar</h3><p>Kontak dan foto di HP dipakai untuk menekan peminjam.</p></li>
<li><h3>Utang terus bertambah</h3><p>Waktu yang pendek mendorong orang meminjam lagi.</p></li>
<li><h3>Rumah ikut tertekan</h3><p>Ancaman bisa sampai ke keluarga dan teman.</p></li>
</ul></div></section>

<section class="heard"><div class="wrap"><div class="heard-h"><h2>Kalau dengar kalimat ini, berhenti dulu.</h2><p>Satu tanda belum tentu berarti ilegal, tetapi sudah cukup untuk mengecek. Kalimatnya karangan, tandanya nyata.</p></div>
<ol>${heard.map(([q, t], i) => `<li><a href="modul-2-mengenali-tanda-tanda.html#tanda-${i + 1}"><q>${q}</q><span>${t}</span></a></li>`).join('')}</ol>
<p class="fact"><b>43.229</b> pengaduan tentang pinjaman online ilegal masuk ke Satgas PASTI pada 1 Januari sampai 30 November 2026. Ini jumlah pengaduan, bukan jumlah korban. [[pasti]]</p></div></section>

<section class="start"><div class="wrap"><h2>Enam menit cukup untuk mulai.</h2>
<ol class="mods">${modules.map((m) => `<li><a href="${m.file}"><b>${m.title}</b><span>${m.minutes} menit</span></a></li>`).join('')}</ol>
<p class="then">Sudah paham? Uji diri lewat <a href="skenario.html">enam cerita</a> atau <a href="kuis.html">kuis 10 soal</a>. Sedang ditawari pinjaman? <a href="kalkulator.html">Hitung biayanya</a>, lalu jawab <a href="cek-sebelum-pinjam.html">sembilan pertanyaan</a> sebelum setuju.</p></div></section>

<section class="call teal"><div class="wrap"><div><h2>Bingung harus ke mana? Mulai dari sini.</h2><p>Kontak OJK, tempat bertanya soal pinjaman dan jasa keuangan.</p><a class="n157" href="tel:157">157</a><p>Atau WhatsApp <a href="https://wa.me/6281157157157">081\u00a0157\u00a0157\u00a0157</a></p></div>
<ul>
<li><a href="bantuan.html#cek-izin">Saya mau mengecek izin</a></li>
<li><a href="bantuan.html#ilegal">Saya mau melaporkan pinjol ilegal</a></li>
<li><a href="bantuan.html#tertipu">Uang saya telanjur ditransfer ke penipu</a></li>
<li><a href="bantuan.html#penagihan">Saya ditagih dengan ancaman</a></li>
</ul></div></section>

<section class="us"><div class="wrap">${people(`<h2>Kami pelajar, dan ini proyek pertama kami.</h2>
<p>Kami percaya pedagang, buruh harian, dan ibu rumah tangga berhak mendapat penjelasan keuangan yang mudah dimengerti. Kalau ada yang masih membingungkan di sini, itu tugas kami untuk memperbaikinya, bukan salah Anda.</p>
<p class="sign">watchout</p>
<p class="acts"><a class="btn" href="tentang.html">Kenalan dengan kami</a><a class="btn" href="mitra.html">Ajak kami ke komunitas Anda</a></p>`)}</div></section>`),
};
