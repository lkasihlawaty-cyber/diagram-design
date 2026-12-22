import { modules } from '../content/modules.mjs';
import { scenarios } from '../content/practice.mjs';
import { heroMessage, figures, warung } from '../figures.mjs';
import { cite } from '../util.mjs';

export default {
  file: 'index.html',
  title: '#CEKDULU: kenali dan hindari pinjaman online ilegal',
  desc: 'Belajar mengenali pinjaman online ilegal, mengecek izin lewat kanal resmi OJK, menghitung biaya pinjaman, dan mencari bantuan. Gratis, tanpa daftar akun.',
  scripts: ['app.js'], cls: 'home',
  body: cite(`
<section class="hero"><div class="wrap">
<div class="hero-t"><h1>Jangan Sampai Terjebak Pinjaman Ilegal.</h1>
<p>Kenali risiko pinjaman online ilegal, pahami hak Anda sebagai konsumen, dan pelajari cara melindungi diri serta keluarga dari praktik keuangan yang merugikan.</p>
<p class="acts"><a class="btn main" href="belajar.html">Mulai Belajar</a><a class="btn line" href="modul-2-mengenali-tanda-tanda.html">Kenali Tanda-Tandanya</a></p></div>
${heroMessage()}
</div></section>

<section class="strip"><div class="wrap"><div><h2>Baru dapat pesan tawaran pinjaman?</h2><p>Tempel pesannya. Bagian yang mencurigakan langsung distabilo.</p></div><a class="btn main" href="periksa-pesan.html">Periksa pesan</a></div></section>

<section class="band"><div class="wrap two">
<h2>Apa itu pinjaman online ilegal?</h2>
<div class="prose"><p class="big">Layanan yang meminjamkan uang lewat internet <mark>tanpa izin</mark> dari Otoritas Jasa Keuangan (OJK), lembaga negara yang mengawasi jasa keuangan.</p>
<p>Tidak semua pinjaman online ilegal. Ada yang berizin dan diawasi. Masalahnya, dari luar keduanya bisa tampak sama. Karena itu, sebelum memberi data atau menerima uang, <strong>cek dulu</strong>.</p></div>
</div></section>

<section class="band mist"><div class="wrap">
<h2>Mengapa berbahaya?</h2>
<div class="danger">${figures.cut()}
<ul class="risks">
<li><h3>Biayanya mengejutkan</h3><p>Dipotong di depan, ditagih penuh di belakang.</p></li>
<li><h3>Data pribadi bisa tersebar</h3><p>Kontak dan foto di HP dipakai untuk menekan peminjam.</p></li>
<li><h3>Utang terus bertambah</h3><p>Waktu yang pendek mendorong orang meminjam lagi.</p></li>
<li><h3>Rumah ikut tertekan</h3><p>Ancaman bisa sampai ke keluarga dan teman.</p></li>
</ul></div>
<p class="fact"><b>43.229</b><span>pengaduan tentang pinjaman online ilegal diterima Satgas PASTI pada 1 Januari sampai 30 November 2026. Ini jumlah pengaduan, bukan jumlah korban. [[pasti]]</span></p>
</div></section>

<section class="band"><div class="wrap two">
<div><h2>Tujuh tanda untuk berhenti dan memeriksa</h2><p>Satu tanda belum tentu berarti ilegal. Tetapi satu tanda sudah cukup untuk mengecek dulu.</p><p><a class="btn" href="modul-2-mengenali-tanda-tanda.html">Pelajari setiap tanda</a></p></div>
<ol class="seven">${['Identitas perusahaan tidak jelas', 'Izinnya tidak bisa dicek', 'Biaya dan jatuh tempo tidak jelas', 'Meminta akses data yang tidak perlu', 'Menagih dengan ancaman', 'Iklan yang menyesatkan', 'Janji yang terlalu indah'].map((t, i) => `<li><a href="modul-2-mengenali-tanda-tanda.html#tanda-${i + 1}">${t}</a></li>`).join('')}</ol>
</div></section>

<section class="band teal"><div class="wrap">
<h2>Belajar pelan-pelan, lima modul</h2>
<ol class="mods">${modules.map((m) => `<li><a href="${m.file}"><b>${m.title}</b><span>${m.lead}</span><em>${m.minutes} menit</em></a></li>`).join('')}</ol>
</div></section>

<section class="band"><div class="wrap">
<h2>Latihan sebelum kejadian sungguhan</h2>
<div class="try"><a class="try-main" href="skenario.html"><span class="bubble">${scenarios[2].msg[1]}</span><b>Apa yang akan Anda lakukan?</b><span>Enam skenario, dari yang mudah sampai yang menjebak. Setiap pilihan dijelaskan alasannya.</span><i class="go">Coba skenario</i></a>
<ul class="try-list">
<li><a href="kuis.html"><b>Kuis 10 soal</b><span>Lihat topik yang sudah Anda kuasai dan yang perlu diulang.</span></a></li>
<li><a href="cek-sebelum-pinjam.html"><b>Cek Sebelum Pinjam</b><span>Sembilan pertanyaan sebelum menyetujui pinjaman.</span></a></li>
<li><a href="kalkulator.html"><b>Kalkulator biaya</b><span>Lihat uang yang diterima dan total yang harus dibayar.</span></a></li>
</ul></div>
</div></section>

<section class="band sun"><div class="wrap two">
<div><h2>Butuh bantuan sekarang?</h2><p>Kami membantu Anda menemukan kanal resmi yang tepat. Kalau bingung mulai dari mana, hubungi <strong>Kontak OJK 157</strong>.</p><p><a class="btn main" href="bantuan.html">Buka halaman bantuan</a></p></div>
<ul class="routes">
<li><a href="bantuan.html#cek-izin"><span>Saya mau</span><b>mengecek izin</b></a></li>
<li><a href="bantuan.html#ilegal"><span>Saya mau</span><b>melaporkan pinjol ilegal</b></a></li>
<li><a href="bantuan.html#tertipu"><span>Uang saya</span><b>telanjur ditransfer ke penipu</b></a></li>
<li><a href="bantuan.html#penagihan"><span>Saya</span><b>ditagih dengan ancaman</b></a></li>
</ul></div></section>

<section class="band"><div class="wrap who">${warung}
<div><h2>Dibuat pelajar, untuk siapa saja</h2><p>#CEKDULU adalah proyek pertama watchout, inisiatif nirlaba yang dijalankan pelajar. Kami percaya pedagang, buruh harian, dan ibu rumah tangga berhak mendapat penjelasan keuangan yang mudah dimengerti.</p><p><a class="btn" href="tentang.html">Kenalan dengan kami</a></p></div>
</div></section>`),
};
