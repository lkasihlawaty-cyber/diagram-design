import { site } from '../content/site.mjs';
import { sources, stats } from '../content/sources.mjs';
import { pageHead, people, founderNote, waShare, refList, reviewed } from '../components.mjs';
import { cite } from '../util.mjs';

const ch = (name, href, note) => `<li><a href="${href}">${name}</a><span>${note}</span></li>`;

const bantuan = {
  file: 'bantuan.html', title: 'Cari bantuan resmi',
  desc: 'Kanal resmi untuk mengecek izin pinjaman online, melaporkan pinjol ilegal, menangani penipuan transfer, dan mengadukan penagihan: OJK 157, SIPASTI, IASC, LAPS SJK, polisi.',
  body: pageHead('Apa yang sedang Anda hadapi?', 'Pilih yang paling sesuai. Kami arahkan ke lembaga resmi yang menanganinya.', `
<ul class="pick">
<li><a href="#cek-izin">Saya mau mengecek izin</a></li><li><a href="#ilegal">Saya menemukan pinjol ilegal</a></li><li><a href="#tertipu">Uang saya telanjur ditransfer ke penipu</a></li><li><a href="#penagihan">Saya ditagih dengan cara yang buruk</a></li><li><a href="#umum">Saya punya pertanyaan lain</a></li></ul>`, 'teal') + cite(`
<div class="wrap pad help-page">
<p class="notice urgent"><strong>Merasa terancam atau dalam bahaya?</strong> Hubungi polisi di <a href="tel:110">110</a>. [[polri110]]</p>

<section id="ojk157" class="card157"><h2>Kontak OJK 157</h2><p>Tempat bertanya yang paling aman untuk memulai, apa pun masalahnya.</p>
<ul class="contact"><li><span>Telepon</span><a href="tel:157">157</a></li><li><span>WhatsApp</span><a href="https://wa.me/6281157157157">081 157 157 157</a></li><li><span>Email</span><a href="mailto:konsumen@ojk.go.id">konsumen@ojk.go.id</a></li><li><span>Portal</span><a href="https://kontak157.ojk.go.id/appkpublicportal/">kontak157.ojk.go.id</a></li></ul>
<p class="small">Kontak diperiksa pada ${site.reviewedText} melalui siaran pers dan situs OJK. [[iascPalsu]]</p></section>

<section id="cek-izin"><h2>Mengecek izin pinjaman online</h2>
<ol class="steps"><li>Catat nama perusahaan dan nama aplikasinya dengan tepat.</li><li>Buka daftar resmi OJK di bawah, atau tanyakan namanya ke Kontak 157.</li><li>Cocokkan ejaannya huruf demi huruf.</li><li>Pastikan yang menghubungi Anda memang perusahaan itu. Hubungi lewat kontak di situs resminya.</li></ol>
<ul class="chan">${ch('Daftar pinjaman daring berizin OJK', sources.direktori.url, 'Buka dokumen dengan bulan terbaru.')}${ch('Situs resmi OJK', 'https://ojk.go.id/', 'Untuk bank, pembiayaan, pergadaian, dan lembaga keuangan lain.')}</ul>
<p>Kami sengaja tidak menyalin daftar itu ke sini. Izin bisa berubah kapan saja, dan salinan yang usang bisa menyesatkan.</p></section>

<section id="ilegal"><h2>Menemukan pinjol yang diduga ilegal</h2>
<p>Laporkan ke <strong>SIPASTI</strong>, sistem pengaduan milik Satgas PASTI. Satgas ini memberantas aktivitas keuangan ilegal. Yang ditangani termasuk pinjol ilegal, investasi ilegal, dan penyamaran sebagai lembaga keuangan. [[sipasti]]</p>
<ul class="chan">${ch('SIPASTI', 'https://sipasti.ojk.go.id/', 'Lapor pinjol ilegal dan aktivitas keuangan ilegal lain.')}${ch('Aduan Konten', 'https://aduankonten.id/', 'Milik Kementerian Komunikasi dan Digital. Lapor situs atau unggahan yang bermasalah.')}</ul>
<p><strong>Siapkan:</strong> nama aplikasi atau situs, tautan atau nomor yang menghubungi Anda, dan tangkapan layar.</p></section>

<section id="tertipu"><h2>Uang telanjur ditransfer ke penipu</h2>
<p>Misalnya Anda membayar “biaya admin” untuk pinjaman yang tidak pernah cair. <strong>Bertindaklah secepat mungkin</strong>, karena uang bisa berpindah dalam hitungan menit.</p>
<ol class="steps"><li><strong>Hubungi bank atau dompet digital Anda</strong> lewat nomor resminya.</li><li><strong>Lapor ke IASC</strong> di iasc.ojk.go.id.</li><li><strong>Buat laporan polisi</strong> di kantor polisi terdekat untuk proses hukum.</li></ol>
<ul class="chan">${ch('IASC (Indonesia Anti-Scam Centre)', 'https://iasc.ojk.go.id/', 'Satu-satunya situs resmi untuk melapor ke IASC.')}</ul>
<div class="split2"><div><h3>Yang dilakukan IASC</h3><p>IASC dipimpin OJK melalui Satgas PASTI. Laporan Anda diteruskan ke bank dan penyedia pembayaran supaya transaksi di rekening penipu bisa ditunda, lalu sisa dananya diupayakan kembali. Uang kembali tidak dijamin. [[iasc]]</p></div>
<div><h3>Yang bukan urusan IASC</h3><p>IASC menangani penipuan transaksi keuangan, bukan semua keluhan soal pinjaman. Untuk pinjol ilegal, pakai SIPASTI. Untuk keluhan bunga atau penagihan dari lembaga resmi, ikuti jalur di bagian berikutnya.</p></div></div>
<p><strong>Siapkan:</strong> KTP, bukti transfer, nomor rekening Anda dan rekening tujuan, tanggal dan jam kejadian, serta tangkapan layar percakapan.</p>
<p class="notice"><strong>Hati-hati situs dan petugas palsu.</strong> Satgas PASTI pernah menemukan situs tiruan IASC. Curigai siapa pun yang menawarkan jasa mengembalikan uang Anda dengan bayaran. [[iascPalsu]]</p></section>

<section id="penagihan"><h2>Ditagih dengan cara yang buruk</h2>
<div class="split2"><div><h3>Kalau perusahaannya berizin</h3><ol class="steps"><li>Sampaikan pengaduan ke layanan resmi perusahaan itu. Simpan nomor laporannya.</li><li>Kalau tidak selesai, adukan ke OJK lewat Kontak 157 atau portalnya.</li><li>Khusus pindar, Anda juga bisa mengadu ke AFPI, asosiasi perusahaan pindar: <a href="mailto:pengaduan@afpi.or.id">pengaduan@afpi.or.id</a>.</li><li>Kalau tetap tidak ada kesepakatan, sengketa bisa dibawa ke LAPS SJK. [[laps]]</li></ol></div>
<div><h3>Kalau perusahaannya ilegal atau ada ancaman</h3><ol class="steps"><li>Simpan bukti: pesan, nomor, rekaman panggilan, tangkapan layar.</li><li>Laporkan ancaman, pemerasan, atau penyebaran data ke polisi terdekat, atau hubungi <a href="tel:110">110</a>.</li><li>Laporkan pinjolnya ke SIPASTI.</li><li>Beri tahu keluarga dan teman supaya mengabaikan pesan ancaman dan menyimpannya sebagai bukti.</li></ol></div></div>
<p>Lembaga keuangan berizin hanya boleh menagih Senin sampai Sabtu di luar hari libur nasional, pukul 08.00 sampai 20.00 waktu setempat, kecuali Anda menyetujui waktu lain. Menagih orang selain peminjam, mengancam, dan mempermalukan tidak diperbolehkan. [[pojk22]]</p>
<ul class="chan">${ch('LAPS SJK', 'https://lapssjk.id/', 'Penyelesaian sengketa dengan lembaga keuangan resmi di luar pengadilan.')}${ch('AFPI', 'https://afpi.or.id/', 'Pengaduan tentang perusahaan pindar anggota asosiasi.')}</ul></section>

<section id="umum"><h2>Pertanyaan umum soal hak konsumen</h2>
<ul class="chan">${ch('Kontak OJK 157', '#ojk157', 'Bank, pinjaman, asuransi, investasi, dan lembaga keuangan lain.')}${ch('Bank Indonesia Bicara 131', 'https://bicara131.bi.go.id/', 'Sistem pembayaran seperti QRIS, dan uang rupiah.')}</ul></section>
<section class="src"><h2>Sumber halaman ini</h2>${refList(['iascPalsu', 'sipasti', 'iasc', 'pojk22', 'laps', 'direktori', 'aduan', 'polri110'])}${reviewed}</section></div>`),
};

const tentang = {
  file: 'tentang.html', title: 'Tentang kami',
  desc: '#CEKDULU adalah proyek edukasi watchout, inisiatif nirlaba yang dijalankan pelajar untuk membantu masyarakat Indonesia terhindar dari pinjaman online ilegal.',
  body: pageHead('Dibuat pelajar, untuk <mark>siapa saja</mark>', 'watchout adalah inisiatif nirlaba yang dijalankan pelajar, di bidang pelindungan keuangan dan pemberdayaan ekonomi. #CEKDULU adalah proyek pertama kami.') + cite(`
<div class="wrap pad about">${founderNote()}${people(`<h2>Visi</h2><p class="huge">Indonesia di mana setiap orang, apa pun keadaan ekonominya, punya pengetahuan dan sumber daya untuk mengambil keputusan keuangan yang tepat.</p>
<h2>Misi</h2><p class="big">Meningkatkan kesadaran dan ketahanan keuangan masyarakat yang kurang terlayani melalui edukasi digital yang mudah diakses, keterlibatan komunitas, dan materi belajar yang praktis.</p>`)}
<div class="rows">
<section><h2>Mengapa pelindungan keuangan?</h2><div class="prose"><p>Layanan keuangan digital kini ada di hampir setiap HP. Penjelasan yang mudah dimengerti belum sebanyak itu. Survei nasional 2026 mencatat indeks literasi keuangan 72,54% di perkotaan dan 64,42% di perdesaan. [[snlik]] Kami ingin membantu memperkecil jarak itu.</p></div></section>
<section><h2>Mengapa mulai dari pinjol ilegal?</h2><div class="prose"><p>Karena masalahnya dekat dan bisa dicegah. Dari 48.047 pengaduan yang diterima Satgas PASTI pada Januari sampai November 2026, 43.229 di antaranya tentang pinjaman online ilegal. [[pasti]] Banyak kerugian bisa dihindari dengan satu kebiasaan sederhana: cek dulu.</p></div></section>
<section><h2>Siapa yang ingin kami bantu?</h2><div class="prose"><ul class="ticks"><li>Keluarga berpenghasilan rendah</li><li>Pekerja informal, seperti buruh harian, pengemudi, dan asisten rumah tangga</li><li>Pedagang kecil</li><li>Siapa pun yang memakai layanan keuangan digital tetapi belum pernah mendapat penjelasannya</li></ul></div></section>
<section><h2>Cara kami mengajar</h2><div class="prose"><p><strong>Berlatih, bukan menghafal.</strong> Setiap modul punya cerita, contoh hitungan, dan soal. <strong>Tanpa menghakimi.</strong> Orang meminjam karena punya kebutuhan nyata, dan kami menghormati itu. <strong>Bisa dibawa pulang.</strong> Ringkasannya <a href="lembar.html">tersedia untuk dicetak</a>.</p></div></section>
<section><h2>Janji kami soal isi</h2><div class="prose"><p>Setiap angka dan aturan disertai sumber yang bisa Anda buka. Kami mengutamakan OJK dan lembaga negara, mencantumkan tanggal pemeriksaan, dan tidak mengarang angka. Kami tidak merekomendasikan pemberi pinjaman mana pun dan tidak menerima bayaran untuk itu.</p></div></section>
<section><h2 id="mitra">Bekerja sama</h2><div class="prose"><p>Kami terbuka bekerja sama dengan sekolah, karang taruna, PKK, koperasi, rumah ibadah, dan organisasi masyarakat. <a href="mitra.html">Lihat contoh sesi belajar bersama</a>.</p></div></section>
<section><h2 id="privasi">Privasi</h2><div class="prose"><p>Tidak ada akun, formulir pendaftaran, iklan, atau pelacak di situs ini. Jawaban kuis, angka kalkulator, dan pesan yang Anda periksa hanya diproses di HP Anda. Tombol “Dengarkan” memakai suara bawaan peramban Anda. Satu-satunya yang disimpan adalah catatan modul yang sudah Anda selesaikan, di peramban Anda sendiri, dan bisa dihapus dari <a href="belajar.html">Pusat belajar</a>.</p></div></section>
<section><h2>Yang perlu diketahui</h2><div class="prose"><p class="notice">Kami bukan lembaga pemerintah, firma hukum, lembaga keuangan, atau penasihat keuangan, dan tidak berafiliasi dengan OJK. Isi situs ini untuk belajar dan tidak menggantikan nasihat profesional atau informasi resmi.</p></div></section>
</div></div>`),
};

const mitra = {
  file: 'mitra.html', title: 'Untuk komunitas dan sekolah',
  desc: 'Contoh sesi belajar satu jam tentang pinjaman online ilegal untuk PKK, karang taruna, sekolah, koperasi, dan rumah ibadah. Materinya gratis dan siap dipakai.',
  body: pageHead('Satu jam, satu RT, <mark>lebih siap.</mark>', 'Untuk PKK, karang taruna, sekolah, koperasi, rumah ibadah, dan organisasi masyarakat. Semua materi boleh dipakai gratis.', '<p class="acts"><a class="btn main" href="lembar.html">Ambil lembar ringkasan</a></p>') + `
<div class="wrap pad"><h2>Contoh sesi untuk 20 sampai 30 warga</h2><p class="under">Ini usulan, bukan aturan. Silakan ubah sesuai waktu dan peserta Anda.</p>
<ol class="hour">
<li><b>10 menit</b><div><h3>Baca satu pesan bersama</h3><p>Tampilkan <a href="skenario.html">skenario pertama</a>. Tanya peserta: apa yang akan Anda lakukan? Belum perlu dijawab.</p></div></li>
<li><b>20 menit</b><div><h3>Kenali tujuh tanda</h3><p>Pakai <a href="modul-2-mengenali-tanda-tanda.html">Modul 2</a>. Minta peserta menyebut kalimat yang pernah mereka dengar sendiri.</p></div></li>
<li><b>15 menit</b><div><h3>Berlatih dalam kelompok kecil</h3><p>Setiap kelompok mendapat satu skenario, lalu menceritakan pilihannya kepada yang lain.</p></div></li>
<li><b>10 menit</b><div><h3>Simpan nomor yang benar</h3><p>Bersama-sama simpan <a href="bantuan.html">Kontak OJK 157</a> dan kenali kapan menghubungi SIPASTI, IASC, atau polisi.</p></div></li>
<li><b>5 menit</b><div><h3>Bawa pulang</h3><p>Bagikan <a href="lembar.html">lembar ringkasan</a> untuk ditempel di rumah.</p></div></li></ol>
<div class="rows">
<section><h2>Yang perlu disiapkan</h2><div class="prose"><ul class="ticks"><li>Satu HP atau laptop, lebih baik dengan proyektor</li><li>Lembar ringkasan yang sudah dicetak, satu per keluarga</li><li>Seseorang yang dikenal warga untuk memandu</li></ul></div></section>
<section><h2>Yang perlu dijaga</h2><div class="prose"><p>Jangan minta peserta menceritakan utangnya di depan umum. Kalau ada yang ingin bercerita, bicaralah berdua setelah acara, lalu arahkan ke <a href="bantuan.html">kanal resmi</a>.</p><p>Jangan mengumpulkan foto KTP, nomor rekening, atau dokumen pinjaman siapa pun.</p></div></section>
<section><h2>Yang kami harapkan dari Anda</h2><div class="prose"><p>Kabar tentang bagian mana yang membingungkan warga. Kami juga mencari praktisi keuangan atau hukum yang bersedia memeriksa isi situs ini.</p>
<p>${site.contactEmail ? `Tulis kepada kami di <a href="mailto:${site.contactEmail}">${site.contactEmail}</a>.` : 'Alamat kontak kemitraan akan kami umumkan di halaman ini. Sementara itu, semua materi boleh langsung dipakai.'}</p></div></section></div></div>`,
};

const sumber = {
  file: 'sumber.html', title: 'Sumber dan data',
  desc: 'Semua sumber yang dipakai #CEKDULU beserta tanggal terbitnya, dan penjelasan apa yang sebenarnya diukur oleh setiap angka.',
  body: pageHead('Sumber dan <mark>data</mark>', 'Dari mana informasi kami berasal, dan cara membaca angkanya dengan benar.') + cite(`
<div class="wrap pad"><h2>Membaca angka dengan hati-hati</h2>
<div class="stats">${stats.map((s) => `<article><p class="num">${s.value}</p><h3>${s.label}</h3><p class="meta">${s.period}</p><p>${s.means}</p><p><strong>Yang tidak ditunjukkan:</strong> ${s.not}</p><p>[[${s.source}]]</p></article>`).join('')}</div>
<h2>Daftar sumber</h2>${refList(Object.keys(sources))}
<h2>Kalau aturannya berubah</h2><p class="prose">Kami memeriksa isi situs terhadap dokumen di atas pada ${site.reviewedText}. Aturan, kontak, dan angka bisa berubah setelah tanggal itu. Kalau ada perbedaan, yang berlaku adalah informasi dari lembaga resminya.</p></div>`),
};

const lembar = (preview) => ({
  file: 'lembar.html', title: 'Lembar ringkasan untuk dicetak', scripts: ['app.js'], cls: 'sheet-page',
  desc: 'Satu lembar ringkasan untuk ditempel di rumah, warung, atau balai warga: langkah cek dulu, daftar periksa, dan kontak resmi.',
  body: pageHead('Lembar untuk dicetak', 'Satu halaman A4. Boleh diperbanyak dan dibagikan gratis.', `<p class="acts">${preview ? '' : `<a class="btn main" href="files/lembar-cekdulu.pdf" download>Unduh PDF</a><button type="button" class="btn line js-only" data-print>Cetak halaman ini</button>`}${waShare('Ada tawaran pinjaman? Cek dulu.\n1. Berhenti. Jangan klik tautan. Jangan kirim uang, KTP, atau kode OTP.\n2. Cek. Tanyakan nama perusahaannya ke OJK 157 atau WhatsApp OJK 081157157157.\n3. Cerita. Bicarakan dengan orang yang Anda percaya sebelum setuju.', 'Kirim lewat WhatsApp', 'btn line')}</p>`) + `
<div class="wrap pad"><article class="sheet"><header><p class="sheet-b">#CEKDULU</p><h2>Ada tawaran pinjaman? Cek dulu.</h2></header>
<ol class="three"><li><b>Berhenti</b><span>Jangan klik tautan. Jangan kirim uang, KTP, atau kode OTP.</span></li><li><b>Cek</b><span>Tanyakan nama perusahaannya ke OJK 157 atau WhatsApp 081 157 157 157.</span></li><li><b>Cerita</b><span>Bicarakan dengan orang yang Anda percaya sebelum setuju.</span></li></ol>
<div class="sheet-2"><section><h3>Sebelum setuju, pastikan:</h3><ul class="boxes">${['Nama dan alamat perusahaan jelas', 'Izinnya sudah dicek ke OJK', 'Yang menghubungi memang perusahaan itu', 'Tahu berapa rupiah yang diterima', 'Tahu berapa rupiah yang harus dibayar', 'Tahu tanggal jatuh temponya', 'Aplikasi tidak meminta kontak atau foto', 'Cicilannya sanggup dibayar dari sisa uang'].map((x) => `<li>${x}</li>`).join('')}</ul></section>
<section><h3>Butuh bantuan?</h3><dl><div><dt>Bertanya atau cek izin</dt><dd>OJK 157</dd></div><div><dt>Lapor pinjol ilegal</dt><dd>sipasti.ojk.go.id</dd></div><div><dt>Uang telanjur ditransfer ke penipu</dt><dd>Bank Anda, lalu iasc.ojk.go.id</dd></div><div><dt>Diancam</dt><dd>Polisi 110</dd></div></dl></section></div>
<footer>Materi edukasi #CEKDULU oleh watchout, inisiatif nirlaba pelajar. Bukan lembaga pemerintah. Sumber: OJK, Satgas PASTI, IASC, Polri. Diperiksa ${site.reviewedText}.</footer></article></div>`,
});

const nf = {
  file: '404.html', title: 'Halaman tidak ditemukan', desc: 'Halaman yang Anda cari tidak ada.',
  body: pageHead('Halaman ini tidak ditemukan', 'Mungkin alamatnya salah ketik atau halamannya sudah pindah.', '<p class="acts"><a class="btn main" href="index.html">Ke beranda</a><a class="btn line" href="bantuan.html">Cari bantuan resmi</a></p>'),
};
export default (preview) => [bantuan, mitra, tentang, sumber, lembar(preview), nf];
