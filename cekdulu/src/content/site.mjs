// Identitas situs. Ubah di sini, berlaku di semua halaman.
export const site = {
  name: '#CEKDULU',
  by: 'watchout',
  tagline: 'Pengetahuan keuangan seharusnya bisa diakses semua orang.',
  // Isi alamat email organisasi bila sudah ada. Selama null, situs tidak
  // menampilkan kontak apa pun dan halaman Tentang mengatakannya terus terang.
  contactEmail: null,
  // Foto tim asli dan catatan pendiri. Selama null, situs tidak menampilkan tempat kosong
  // atau orang lain. Minta izin orang tua untuk siapa pun yang di bawah 18 tahun.
  // Contoh: { photo: 'img/tim.jpg', width: 1200, height: 900, alt: 'Empat anggota watchout di depan posyandu', caption: 'Nama depan saja' }
  team: null,
  // Contoh: { text: ['Paragraf satu.', 'Paragraf dua.'], name: 'Nama depan', role: 'Pendiri watchout' }
  note: null,
  // Tanggal terakhir isi diperiksa ke sumber resmi. Ubah HANYA setelah memeriksa ulang.
  reviewed: '2026-12-22',
  reviewedText: '22 Desember 2026',
};

// Menu utama: [halaman, nama, halaman lain yang termasuk di dalamnya].
export const nav = [
  ['periksa.html', 'Periksa Tawaran', ['periksa-pesan.html', 'kalkulator.html', 'cek-sebelum-pinjam.html']],
  ['belajar.html', 'Belajar', ['modul-', 'skenario.html', 'kuis.html', 'kamus.html', 'lembar.html']],
  ['mitra.html', 'Untuk Komunitas', []],
  ['tentang.html', 'Tentang Kami', ['sumber.html']],
];
export const navOf = (file) => (nav.find(([h, , kids]) => h === file || kids.some((k) => file.startsWith(k))) || [file])[0];
