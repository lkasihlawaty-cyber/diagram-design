import { scenarios, quiz, topics, checklist } from '../content/practice.mjs';
import { modules } from '../content/modules.mjs';
import { pageHead, question } from '../components.mjs';
import { cite } from '../util.mjs';

const fileOf = (slug) => modules.find((m) => m.slug === slug).file;

const skenario = {
  file: 'skenario.html', title: 'Skenario: apa yang akan Anda lakukan?', scripts: ['app.js'],
  desc: 'Enam cerita latihan tentang tawaran pinjaman yang mencurigakan. Pilih tindakan, lalu lihat tanda yang perlu diperiksa dan pilihan yang lebih aman.',
  body: pageHead('Apa yang akan <mark>Anda</mark> lakukan?', 'Enam cerita, makin lama makin menantang. Salah pilih tidak apa-apa. Di sini tempatnya berlatih.') + `
<div class="wrap pad" data-steps="Skenario"><p class="small">Semua nama, pesan, dan layanan di halaman ini karangan.</p>
${scenarios.map((s, i) => `<section class="step scen" data-step><h2 tabindex="-1"><small>Skenario ${i + 1} dari ${scenarios.length}, tingkat ${s.level.toLowerCase()}</small>${s.title}</h2>
<div class="scen-grid"><div><p>${s.context}</p><div class="phone"><p class="phone-from">${s.from}<span>${s.via}</span></p>${s.msg.map((m) => `<p class="bubble">${m}</p>`).join('')}</div></div>
${question({ id: `skenario-${i + 1}`, q: s.q, o: s.o, after: `<div class="after"><h3>${s.level === 'Lanjutan' && i === 5 ? 'Yang perlu diperhatikan' : 'Tanda yang perlu diperiksa'}</h3><ul>${s.signs.map((x) => `<li>${x}</li>`).join('')}</ul><h3>Pilihan yang lebih aman</h3><p>${s.safer}</p></div>` })}</div></section>`).join('\n')}
<section class="step end" data-end hidden><h2 tabindex="-1">Enam skenario selesai</h2><p data-score></p>
<p>Pola yang sama muncul berulang kali: <strong>berhenti, cek lewat jalur yang Anda buka sendiri, baru putuskan</strong>. Bahkan setelah semuanya terbukti resmi, tetap hitung kemampuan bayar.</p>
<p class="acts"><a class="btn main" href="kuis.html">Lanjut ke kuis</a><button type="button" class="btn" data-restart>Ulangi skenario</button></p></section></div>`,
};

const kuis = {
  file: 'kuis.html', title: 'Kuis keamanan finansial', scripts: ['app.js'],
  desc: 'Sepuluh soal pilihan ganda tentang pinjaman online, dengan penjelasan langsung dan ringkasan topik yang perlu dipelajari lagi.',
  body: pageHead('Kuis <mark>keamanan</mark> finansial', 'Sepuluh soal. Penjelasan langsung muncul setelah setiap jawaban. Di akhir, Anda tahu topik mana yang perlu diulang.') + `
<div class="wrap pad narrow" data-steps="Soal" data-quiz>
${quiz.map((x, i) => `<section class="step" data-step>${question({ id: `kuis-${i + 1}`, ...x, label: `Soal ${i + 1} dari ${quiz.length}` })}</section>`).join('\n')}
<section class="step end" data-end hidden><h2 tabindex="-1">Hasil belajar Anda</h2><p class="score" data-score></p><p data-verdict></p>
<h3>Pemahaman per topik</h3><ul class="topics">${Object.entries(topics).map(([k, [name, mod]]) => `<li data-topic="${k}"><b>${name}</b><span data-r></span><a href="${fileOf(mod)}">Pelajari modulnya</a></li>`).join('')}</ul>
<p class="acts"><button type="button" class="btn main" data-restart>Ulangi kuis</button><a class="btn" href="cek-sebelum-pinjam.html">Lanjut ke Cek Sebelum Pinjam</a></p>
<p class="small">Hasil ini tidak disimpan dan tidak dikirim ke mana pun.</p></section></div>`,
};

const cek = {
  file: 'cek-sebelum-pinjam.html', title: 'Cek Sebelum Pinjam', scripts: ['app.js'],
  desc: 'Daftar periksa interaktif sebelum menyetujui pinjaman: identitas, izin OJK, biaya, jatuh tempo, data pribadi, dan kemampuan bayar.',
  body: pageHead('<mark>Cek</mark> Sebelum Pinjam', 'Sembilan pertanyaan untuk memastikan Anda punya cukup informasi sebelum menyetujui pinjaman.', '', 'sun') + `
<div class="wrap pad narrow"><p class="notice"><strong>Daftar ini tidak menentukan apakah sebuah layanan legal atau ilegal.</strong> Kepastian izin hanya bisa didapat dari <a href="bantuan.html#cek-izin">kanal resmi OJK</a>.</p>
<form data-check novalidate>
${checklist.map((c, i) => `<fieldset class="ck" data-id="${c.id}"${c.key ? ' data-key' : ''}><legend>${i + 1}. ${c.q}</legend><p class="hint">${c.hint}</p>
<div class="seg">${[['ya', 'Sudah'], ['belum', 'Belum'], ['ragu', 'Tidak yakin']].map(([v, t]) => `<label><input type="radio" name="${c.id}" value="${v}"><span>${t}</span></label>`).join('')}</div>
<p class="why"><b>Kalau belum:</b> <span>${c.why}</span>${c.link ? ` <a href="${c.link[0]}">${c.link[1]}</a>` : ''}</p></fieldset>`).join('\n')}
<p class="acts js-only"><button class="btn main">Lihat hasil</button><button type="reset" class="btn">Kosongkan jawaban</button></p>
<p class="err" data-err role="alert" hidden></p></form>
<section class="result" data-result tabindex="-1" hidden aria-labelledby="hasil"><h2 id="hasil"></h2><p data-msg></p><div data-todo></div><p class="small">Hasil ini berdasarkan jawaban Anda sendiri, bukan pemeriksaan terhadap perusahaannya. Jawaban tidak disimpan dan tidak dikirim.</p></section></div>`,
};

const kalk = {
  file: 'kalkulator.html', title: 'Kalkulator biaya pinjaman', scripts: ['calc.js', 'app.js'],
  desc: 'Hitung uang yang diterima, bunga, biaya tambahan, dan total yang harus dibayar dari sebuah pinjaman. Untuk belajar, dengan penjelasan sederhana.',
  body: pageHead('Berapa yang <mark>sebenarnya</mark> dibayar?', 'Masukkan angka dari tawaran yang Anda terima. Kalkulator ini menunjukkan biaya sebenarnya dalam rupiah.', '', 'sun') + cite(`
<div class="wrap pad"><div class="calc">
<form data-calc novalidate>
<div class="f"><label for="pokok">Jumlah pinjaman</label><div class="in"><span aria-hidden="true">Rp</span><input id="pokok" inputmode="numeric" autocomplete="off" value="1.000.000" aria-describedby="pokok-e"></div><p class="err" id="pokok-e"></p></div>
<div class="f"><label for="bunga">Bunga</label><div class="pair"><div class="in"><input id="bunga" inputmode="decimal" autocomplete="off" value="0,3" aria-describedby="bunga-e"><span aria-hidden="true">%</span></div><select id="bungaPer" aria-label="Bunga dihitung per"><option value="hari">per hari</option><option value="bulan">per bulan</option><option value="tahun">per tahun</option></select></div><p class="err" id="bunga-e"></p></div>
<div class="f"><label for="biaya">Biaya tambahan <small>(admin, layanan, dan lainnya)</small></label><div class="in"><span aria-hidden="true">Rp</span><input id="biaya" inputmode="numeric" autocomplete="off" value="50.000" aria-describedby="biaya-e"></div><p class="err" id="biaya-e"></p>
<div class="seg" role="radiogroup" aria-label="Cara biaya dibayar"><label><input type="radio" name="cara" id="cara-potong" value="potong" checked><span>Dipotong di depan</span></label><label><input type="radio" name="cara" id="cara-tambah" value="tambah"><span>Ditambah ke tagihan</span></label></div></div>
<div class="f"><label for="lama">Lama pinjaman</label><div class="pair"><div class="in"><input id="lama" inputmode="numeric" autocomplete="off" value="30" aria-describedby="lama-e"></div><select id="lamaUnit" aria-label="Satuan lama pinjaman"><option value="hari">hari</option><option value="bulan">bulan</option></select></div><p class="err" id="lama-e"></p></div>
<div class="f"><label for="sisa">Sisa uang Anda per bulan <small>(boleh dikosongkan)</small></label><div class="in"><span aria-hidden="true">Rp</span><input id="sisa" inputmode="numeric" autocomplete="off" aria-describedby="sisa-h sisa-e"></div><p class="hint" id="sisa-h">Penghasilan dikurangi kebutuhan pokok dan cicilan lain.</p><p class="err" id="sisa-e"></p></div>
<p class="acts js-only"><button class="btn main">Hitung</button><button type="button" class="btn" data-reset>Kembalikan contoh</button></p>
<noscript><p class="notice">Kalkulator ini membutuhkan JavaScript. Anda tetap bisa menghitung sendiri dengan rumus di bawah.</p></noscript>
</form>
<section class="out" aria-label="Hasil perhitungan" aria-live="polite" data-out>
<dl class="bars"><div><dt>Uang yang Anda terima</dt><dd><i class="low" data-b="terima" style="--w:87.2%"></i><b data-v="terima">Rp950.000</b></dd></div>
<div><dt>Total yang Anda bayar</dt><dd><i class="hot" data-b="total" style="--w:100%"></i><b data-v="total">Rp1.090.000</b></dd></div></dl>
<p class="cost">Biaya sebenarnya <b data-v="biaya">Rp140.000</b></p>
<ul class="say" data-say><li>Untuk setiap Rp100.000 yang Anda terima, biayanya sekitar Rp14.737.</li></ul>
<table class="steps-t"><caption>Dari mana angkanya?</caption><tbody data-steps-t><tr><th scope="row">Bunga: 0,3% × Rp1.000.000 × 30 hari</th><td>Rp90.000</td></tr><tr><th scope="row">Biaya tambahan, dipotong di depan</th><td>Rp50.000</td></tr></tbody></table>
</section></div>
<div class="calc-info"><h2>Cara menghitungnya</h2><div class="split2"><div>
<ol class="steps"><li><strong>Bunga</strong> = jumlah pinjaman × persen bunga × lama pinjaman.</li>
<li><strong>Uang diterima</strong> = jumlah pinjaman − biaya yang dipotong di depan.</li>
<li><strong>Total dibayar</strong> = jumlah pinjaman + bunga + biaya yang ditambahkan ke tagihan.</li>
<li><strong>Biaya sebenarnya</strong> = total dibayar − uang diterima.</li></ol>
</div><div class="prose"><p>Kalkulator ini memakai <strong>bunga tetap</strong> (disebut juga bunga flat): bunga selalu dihitung dari jumlah pinjaman awal. Satu bulan dianggap 30 hari dan satu tahun 365 hari. Denda keterlambatan tidak dihitung.</p>
<p>Sebagai pembanding, seluruh biaya pinjaman konsumtif di pindar berizin dibatasi paling tinggi 0,3% per hari untuk pinjaman sampai 6 bulan, dan 0,2% per hari untuk yang lebih lama. Denda, pajak, dan biaya tanda tangan elektronik tidak termasuk. [[seojk19]]</p>
<p class="notice"><strong>Hanya untuk belajar.</strong> Biaya yang sebenarnya bergantung pada perjanjian dan ketentuan yang berlaku. Hasil di sini tidak menunjukkan apakah sebuah layanan legal, dan bukan saran untuk meminjam.</p>
<p><a href="modul-4-meminjam-dengan-bijak.html">Pelajari cara membaca perjanjian di Modul 4</a></p></div></div>`),
};
export default [skenario, kuis, cek, kalk];
