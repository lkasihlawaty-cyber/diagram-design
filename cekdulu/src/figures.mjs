// Gambar penjelas. Semuanya HTML/SVG biasa supaya ringan dan tetap terbaca tanpa JavaScript.
export const clues = [
  ['pasti cair 5 menit', 'Janji yang terlalu indah', 'Pemberi pinjaman yang bertanggung jawab menilai kemampuan bayar dulu.', 7],
  ['Bunga 0%', 'Terlalu murah untuk jadi kenyataan', 'Tanyakan total rupiah yang harus dibayar, termasuk potongan dan denda.', 6],
  ['biaya dijelaskan setelah cair', 'Biaya tidak jelas', 'Semua biaya seharusnya dijelaskan sebelum Anda setuju.', 3],
  ['izinkan akses kontak & foto', 'Meminta data yang tidak perlu', 'Pindar berizin hanya boleh mengakses kamera, mikrofon, dan lokasi.', 4],
  ['pinjam-yuk.example', 'Tautan dari orang asing', 'Jangan diklik. Cari sendiri nama perusahaannya lewat kanal resmi OJK.', 2],
];
const e = (s) => s.replace('&', '&amp;');
const m = (i, link) => link
  ? `<a class="mark" data-clue="${i}" href="modul-2-mengenali-tanda-tanda.html#tanda-${clues[i][3]}">${e(clues[i][0])}</a>`
  : `<mark>${e(clues[i][0])}<sup>${i + 1}</sup></mark>`;
const bubble = (link) => `
<div class="phone"><p class="phone-from">Nomor tidak dikenal<span>Contoh pesan karangan</span></p>
<p class="bubble">Halo Kak! Butuh uang? Pinjaman RESMI, ${m(0, link)}. ${m(1, link)}, ${m(2, link)}.</p>
<p class="bubble">Pasang aplikasinya, lalu ${m(3, link)} ya. Hanya hari ini! Klik ${m(4, link)}</p></div>`;

export const heroMessage = () => `
<div class="inspect" data-inspect>${bubble(true)}
<div class="clue" role="status"><p class="clue-t">${clues[0][1]}</p><p>${clues[0][2]}</p></div>
<p class="clue-hint">Ada 5 bagian yang distabilo. Ketuk untuk tahu alasannya.</p>
<template>${clues.map((c) => `<div><p class="clue-t">${c[1]}</p><p>${c[2]}</p></div>`).join('')}</template></div>`;

const fig = (cls, cap, body) => `<figure class="fig ${cls}">${body}<figcaption>${cap}</figcaption></figure>`;
const icon = {
  people: '<circle cx="24" cy="17" r="8"/><path d="M8 42c1-10 8-15 16-15s15 5 16 15z"/>',
  phone: '<rect x="13" y="4" width="22" height="40" rx="4"/><path class="cut" d="M17 10h14v24H17z"/><circle class="cut" cx="24" cy="39" r="1.8"/>',
  shop: '<path d="M6 8h36l3 12H3z"/><path d="M8 23h32v19H8z"/><path class="cut" d="M13 28h10v8H13zM28 28h7v14h-7z"/>',
};
const ic = (n) => `<svg viewBox="0 0 48 48" width="56" height="56" aria-hidden="true">${icon[n]}</svg>`;

export const figures = {
  flow: () => fig('flow', 'Alur pada pinjaman daring berizin. Anda menerima uang sekali, lalu mengembalikan pokok dan biayanya.', `
<ol><li>${ic('people')}<b>Pemberi dana</b><span>Orang atau lembaga yang menyediakan uang</span></li>
<li>${ic('phone')}<b>Perusahaan pindar</b><span>Berizin OJK. Menilai, menyalurkan, dan mencatat pinjaman</span></li>
<li>${ic('shop')}<b>Peminjam</b><span>Menerima uang, lalu membayar kembali beserta biaya</span></li></ol>`),

  message: () => fig('msg', 'Tidak satu pun dari lima tanda ini membuktikan layanannya ilegal. Bersama-sama, semuanya memberi alasan kuat untuk memeriksa.', `
<div class="msg-grid">${bubble(false)}<ol class="clues">${clues.map((c) => `<li><b>${c[1]}.</b> ${c[2]}</li>`).join('')}</ol></div>`),

  cut: () => fig('cutfig', 'Contoh karangan untuk belajar. Biaya sebenarnya Rp350.000, yaitu selisih antara yang dibayar dan yang diterima.', `
<dl class="bars"><div><dt>Tertulis di aplikasi</dt><dd><i style="--w:90.9%"></i><b>Rp1.000.000</b></dd></div>
<div><dt>Yang masuk ke rekening</dt><dd><i class="low" style="--w:68.2%"></i><b>Rp750.000</b></dd></div>
<div><dt>Yang harus dibayar 7 hari kemudian</dt><dd><i class="hot" style="--w:100%"></i><b>Rp1.100.000</b></dd></div></dl>`),

  contract: () => fig('contract', 'Contoh perjanjian karangan. Bagian yang distabilo adalah lima hal yang perlu Anda temukan.', `
<div class="paper"><p class="paper-h">Perjanjian Pinjaman</p><dl>
<div><dt>1. Uang yang diterima</dt><dd><mark>Rp950.000</mark> setelah potongan Rp50.000</dd></div>
<div><dt>2. Total yang dibayar</dt><dd><mark>Rp1.040.000</mark></dd></div>
<div><dt>3. Tanggal jatuh tempo</dt><dd><mark>30 hari</mark> sejak uang diterima</dd></div>
<div><dt>4. Denda bila terlambat</dt><dd><mark>Jumlah per hari</mark> dan batas paling tingginya</dd></div>
<div><dt>5. Tempat mengadu</dt><dd><mark>Nomor dan email</mark> layanan pengaduan</dd></div></dl></div>`),

  budget: () => fig('budget', 'Contoh karangan: penghasilan Rp3.500.000 sebulan. Yang tersedia untuk cicilan baru hanya Rp300.000.', `
<div class="split" role="img" aria-label="Penghasilan 3.500.000: makan dan rumah 2.200.000, sekolah dan transportasi 800.000, cicilan lain 200.000, sisa 300.000">
<span style="flex:22">Makan dan rumah</span><span style="flex:8">Sekolah, transpor</span><span style="flex:2"></span><span class="left" style="flex:3"></span></div>
<ul class="legend"><li>Makan dan rumah <b>Rp2.200.000</b></li><li>Sekolah dan transportasi <b>Rp800.000</b></li><li>Cicilan lain <b>Rp200.000</b></li><li class="left">Sisa <b>Rp300.000</b></li></ul>`),

  permissions: () => fig('perm', 'Tiga akses di atas diperbolehkan untuk pindar berizin. Akses lain ke isi HP Anda tidak diperbolehkan.', `
<ul class="perms">${[['Kamera', 1], ['Mikrofon', 1], ['Lokasi', 1], ['Kontak', 0], ['Foto dan berkas', 0], ['Pesan', 0]].map(([n, ok]) => `<li class="${ok ? 'yes' : 'no'}"><span>${n}</span><b>${ok ? 'Boleh diminta' : 'Tolak'}</b></li>`).join('')}</ul>`),

  route: () => fig('route', 'Kalau masih bingung memilih, mulai dari Kontak OJK 157.', `
<ul class="routes">${[
    ['Menemukan pinjol ilegal', 'SIPASTI', 'ilegal'],
    ['Uang telanjur ditransfer ke penipu', 'Bank Anda, lalu IASC', 'tertipu'],
    ['Diancam saat ditagih', 'Polisi 110', 'penagihan'],
    ['Masalah dengan lembaga resmi', 'Perusahaannya, lalu OJK 157', 'penagihan'],
  ].map(([a, b, c]) => `<li><a href="bantuan.html#${c}"><span>${a}</span><b>${b}</b></a></li>`).join('')}</ul>`),
};

// Warung: ilustrasi untuk bagian "siapa kami".
export const warung = `<svg class="warung" viewBox="0 0 560 360" role="img" aria-label="Ilustrasi warung kecil dengan papan bertuliskan cek dulu">
<rect width="560" height="360" fill="var(--marker)"/><circle cx="462" cy="78" r="40" fill="#fff"/>
<path fill="var(--teal-2)" d="M0 292h560v68H0z"/>
<path fill="#fff" d="M92 140h336v160H92z"/><path fill="var(--teal)" d="M92 226h336v74H92z"/>
<path fill="var(--ink)" d="M112 152h296v74H112z"/>
${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path fill="${i % 2 ? '#fff' : 'var(--clay)'}" d="M${76 + i * 52.6} 92h52.6v50a26.3 20 0 0 1-52.6 0z"/>`).join('')}
<path fill="var(--ink)" d="M76 84h368v12H76z"/>
<g fill="var(--marker)"><rect x="128" y="196" width="26" height="30" rx="4"/><rect x="160" y="186" width="20" height="40" rx="4"/></g>
<g fill="#fff"><rect x="190" y="200" width="30" height="26" rx="3"/><rect x="352" y="190" width="18" height="36" rx="4"/><rect x="376" y="198" width="22" height="28" rx="4"/></g>
<circle cx="284" cy="184" r="20" fill="#d9936a"/><path fill="var(--clay)" d="M248 226c0-20 16-26 36-26s36 6 36 26z"/><path fill="var(--teal-2)" d="M262 186c-2-20 8-28 22-28s24 8 22 28c-3-10-10-14-22-14s-19 4-22 14z"/>
<rect x="150" y="242" width="220" height="42" rx="4" fill="var(--marker)"/><text x="260" y="271" text-anchor="middle" font-size="24" font-weight="800" fill="var(--ink)" font-family="inherit">cek dulu, ya!</text>
<g fill="var(--ink)"><path d="M462 250h54v10h-54z"/><path d="M468 260h7v44h-7zM503 260h7v44h-7z"/></g><g fill="var(--clay)"><circle cx="478" cy="241" r="10"/><circle cx="498" cy="241" r="10"/></g></svg>`;

// Gambar di kepala halaman. Bentuk datar, satu bagian selalu distabilo kuning.
const sheet = (inner) => `<rect x="70" y="14" width="150" height="192" rx="14" fill="#fff"/>${inner}`;
const line = (x, y, w, c = 'var(--line)', h = 11) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${c}"/>`;
const tick = (x, y, c = 'var(--teal)') => `<path d="m${x} ${y} 8 8 15-17" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
const lens = (x, y) => `<circle cx="${x}" cy="${y}" r="34" fill="var(--mist)" fill-opacity=".35" stroke="var(--marker)" stroke-width="11"/><path d="m${x + 26} ${y + 26} 27 27" stroke="var(--marker)" stroke-width="15" stroke-linecap="round"/>`;
const art = {
  pesan: `<path d="M28 30a14 14 0 0 1 14-14h176a14 14 0 0 1 14 14v96a14 14 0 0 1-14 14H76l-34 30v-30a14 14 0 0 1-14-14z" fill="#fff"/>${line(50, 42, 130)}${line(50, 66, 96, 'var(--marker)', 18)}${line(50, 98, 74)}${lens(206, 128)}`,
  belajar: `<path d="M150 50C122 28 78 26 36 36v136c42-10 86-8 114 14 28-22 72-24 114-14V36c-42-10-86-8-114 14z" fill="#fff"/><path d="M150 50v136" stroke="var(--line)" stroke-width="5"/>${line(58, 68, 66)}${line(58, 92, 70, 'var(--marker)', 18)}${line(58, 124, 52)}${line(176, 68, 66)}${line(176, 92, 48)}${line(176, 116, 60)}`,
  skenario: `<rect x="40" y="16" width="104" height="188" rx="18" fill="#fff"/><rect x="54" y="42" width="76" height="46" rx="8" fill="var(--marker)"/>${line(54, 104, 60)}${line(54, 126, 44)}<circle cx="92" cy="180" r="9" fill="var(--line)"/><path d="M156 76h30c18 0 18-32 40-32M156 144h30c18 0 18 32 40 32" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="246" cy="44" r="24" fill="var(--ok-2)"/>${tick(235, 44, 'var(--ok)')}<circle cx="246" cy="176" r="24" fill="var(--clay-2)"/><path d="m237 167 18 18m0-18-18 18" stroke="var(--clay)" stroke-width="6" stroke-linecap="round"/>`,
  kuis: sheet([44, 92, 140].map((y, i) => `<circle cx="102" cy="${y}" r="12" fill="${i === 1 ? 'var(--teal)' : 'var(--mist)'}" stroke="var(--teal)" stroke-width="4"/>${line(126, y - 7, [70, 74, 52][i], i === 1 ? 'var(--marker)' : 'var(--line)', 15)}`).join('') + '<circle cx="222" cy="172" r="34" fill="var(--marker)"/>' + `<path d="m207 173 11 11 21-24" fill="none" stroke="var(--ink)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`),
  cek: sheet('<rect x="112" y="4" width="66" height="26" rx="8" fill="var(--marker)"/>' + [58, 98, 138].map((y, i) => `<rect x="90" y="${y - 13}" width="28" height="28" rx="6" fill="var(--mist)"/>${i < 2 ? tick(92, y + 1) : ''}${line(130, y - 5, [66, 54, 62][i], i === 2 ? 'var(--marker)' : 'var(--line)', 13)}`).join('')),
  kalkulator: `<rect x="76" y="12" width="138" height="196" rx="18" fill="#fff"/><rect x="94" y="30" width="102" height="42" rx="8" fill="var(--ink)"/><text x="186" y="59" text-anchor="end" font-family="inherit" font-size="22" font-weight="800" fill="var(--marker)">Rp ?</text>${[0, 1, 2].map((r) => [0, 1, 2].map((c) => `<rect x="${94 + c * 36}" y="${88 + r * 36}" width="28" height="26" rx="6" fill="${r === 2 && c === 2 ? 'var(--marker)' : 'var(--mist)'}"/>`).join('')).join('')}`,
  bantuan: `<rect x="96" y="12" width="112" height="196" rx="20" fill="#fff"/><rect x="110" y="40" width="84" height="66" rx="10" fill="var(--marker)"/><text x="152" y="84" text-anchor="middle" font-family="inherit" font-size="34" font-weight="800" fill="var(--ink)">157</text>${line(118, 124, 68)}${line(118, 144, 46)}<circle cx="152" cy="184" r="10" fill="var(--teal)"/><path d="M74 78c-16 20-16 44 0 64M230 78c16 20 16 44 0 64" fill="none" stroke="var(--marker)" stroke-width="8" stroke-linecap="round"/>`,
  risiko: `${[[52, 60, '#fff'], [112, 96, 'var(--marker)'], [172, 146, '#d8735a']].map(([x, h, c]) => `<rect x="${x}" y="${196 - h}" width="46" height="${h}" rx="6" fill="${c}"/>`).join('')}<path d="m54 106 58-34 52-44" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="m142 26 24 0 0 24" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
  jaga: `<path d="M150 12 230 40v60c0 54-34 88-80 106-46-18-80-52-80-106V40z" fill="#fff"/><path d="M150 36 208 56v44c0 40-24 64-58 80-34-16-58-40-58-80V56z" fill="var(--marker)"/><path d="m124 106 20 20 36-42" fill="none" stroke="var(--ink)" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`,
};
export const headArt = (n) => {
  if (!art[n]) throw new Error(`Gambar kepala tidak dikenal: ${n}`);
  return `<svg class="art" viewBox="0 0 300 220" aria-hidden="true">${art[n]}</svg>`;
};
