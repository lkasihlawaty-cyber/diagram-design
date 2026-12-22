// Semua sumber yang dikutip situs. Modul dan halaman merujuk lewat kunci.
// `date` = tanggal terbit dokumen; null bila halaman berupa layanan yang terus diperbarui.
const ojk = 'https://ojk.go.id/id';
export const sources = {
  seojk19: {
    org: 'Otoritas Jasa Keuangan',
    title: 'Surat Edaran OJK Nomor 19/SEOJK.06/2025 tentang Penyelenggaraan Layanan Pendanaan Bersama Berbasis Teknologi Informasi',
    date: '2025',
    url: 'https://www.ojk.go.id/id/regulasi/Documents/Pages/SEOJK-19-SEOJK06-2025-Penyelenggaraan-LPBBTI/SEOJK%2019-SEOJK06-2025%20Penyelenggaraan%20Layanan%20Pendanaan%20Bersama%20Berbasis%20Teknologi%20Informasi.pdf',
    use: 'Akses data HP, kontak darurat, usia dan penghasilan minimum, batas biaya, dan batas cicilan pada pinjaman daring berizin.',
  },
  pojk22: {
    org: 'Otoritas Jasa Keuangan',
    title: 'Tanya Jawab POJK Nomor 22 Tahun 2023 tentang Pelindungan Konsumen dan Masyarakat di Sektor Jasa Keuangan',
    date: '2023',
    url: 'https://www.ojk.go.id/id/regulasi/Documents/Pages/Pelindungan-Konsumen-dan-Masyarakat-di-Sektor-Jasa-Keuangan/FAQ%20POJK%2022%20Tahun%202023%20Pelindungan%20Konsumen%20dan%20Masyarakat%20di%20Sektor%20Jasa%20Keuangan.pdf',
    use: 'Tata cara penagihan: jam, hari, dan larangan mengancam atau mempermalukan.',
  },
  tagih2026: {
    org: 'Otoritas Jasa Keuangan',
    title: 'Siaran Pers SP 84/DKPU/OJK/IV/2026 tentang penindakan praktik penagihan yang melanggar hukum',
    date: '28 April 2026',
    url: `${ojk}/berita-dan-kegiatan/siaran-pers/Pages/OJK-Tindak-Praktik-Penagihan-Melanggar-Hukum-dan-Panggil-Indosaku.aspx`,
    use: 'Larangan penagihan yang mengintimidasi dan tanggung jawab perusahaan atas penagih pihak ketiga.',
  },
  waspada: {
    org: 'Otoritas Jasa Keuangan',
    title: 'Waspada! Pinjaman Online Ilegal (infografis)',
    date: 'sekitar 2021',
    url: `${ojk}/berita-dan-kegiatan/info-terkini/Pages/Waspada!-Pinjaman-Online-Ilegal.aspx`,
    use: 'Ciri-ciri pinjaman online ilegal dan cara menghindarinya. Angka di dalamnya sudah lama, jadi kami tidak mengutipnya.',
  },
  beda: {
    org: 'Otoritas Jasa Keuangan',
    title: 'Bahaya Fintech P2PL Ilegal: perbedaan penyelenggara ilegal dan berizin',
    date: null,
    url: 'https://www.ojk.go.id/id/kanal/iknb/data-dan-statistik/direktori/fintech/Documents/P2PL%20legal%20vs%20ilegal.pdf',
    use: 'Perbedaan pengawasan, keterbukaan biaya, dan cara penagihan. Batas biaya di dokumen ini sudah lama; kami memakai SEOJK 19/2025.',
  },
  pasti: {
    org: 'Satgas PASTI, OJK',
    title: 'Siaran Pers SP 22/STPASTI/XII/2026: Satgas PASTI Perkuat Pencegahan dan Percepat Penanganan Aktivitas Keuangan Ilegal serta Penipuan Digital',
    date: '17 Desember 2026',
    url: `${ojk}/berita-dan-kegiatan/info-terkini/Pages/Satgas-Pasti-Perkuat-Pencegahan-dan-Percepat-Penanganan-Aktivitas-Keuangan-Ilegal-Serta-Penipuan-Digital.aspx`,
    use: 'Jumlah pinjol ilegal yang dihentikan, jumlah pengaduan, dan data laporan IASC.',
  },
  pastiOkt: {
    org: 'Satgas PASTI, OJK',
    title: 'Siaran Pers SP-17/STPASTI/X/2026: Satgas PASTI Tindak Aktivitas Keuangan Ilegal, Penipuan Transaksi Keuangan, dan Pergadaian Ilegal',
    date: '27 Oktober 2026',
    url: `${ojk}/berita-dan-kegiatan/info-terkini/Pages/Satgas-PASTI-Tindak-Aktivitas-Keuangan-Ilegal,-Penipuan-Transaksi-Keuangan,-dan-Pergadaian-Ilegal.aspx`,
    use: 'Modus terbaru: pinjaman cepat lewat aplikasi tidak resmi dan penyamaran sebagai lembaga lain.',
  },
  sipasti: {
    org: 'Satgas PASTI, OJK',
    title: 'Kanal Pengaduan Satgas PASTI Berpindah ke SIPASTI',
    date: '24 April 2025',
    url: `${ojk}/berita-dan-kegiatan/info-terkini/Pages/Kanal-Pengaduan-Satgas-PASTI-Berpindah-ke-SIPASTI.aspx`,
    use: 'Kanal resmi untuk melaporkan pinjol ilegal.',
  },
  iasc: {
    org: 'Indonesia Anti-Scam Centre',
    title: 'Situs resmi IASC: tentang IASC dan langkah pelaporan',
    date: null,
    url: 'https://iasc.ojk.go.id/',
    use: 'Peran IASC dan data yang perlu disiapkan sebelum melapor.',
  },
  iascPalsu: {
    org: 'Satgas PASTI, OJK',
    title: 'Siaran Pers SP 3/STPASTI/III/2025: Waspada Penipuan Website Mengatasnamakan IASC',
    date: '28 Maret 2025',
    url: `${ojk}/berita-dan-kegiatan/info-terkini/Pages/Waspada-Penipuan-Website-Mengatasnamakan-Indonesia-Anti-Scam-Centre-IASC.aspx`,
    use: 'Laporan ke IASC hanya lewat iasc.ojk.go.id. Memuat kontak resmi OJK.',
  },
  direktori: {
    org: 'Otoritas Jasa Keuangan',
    title: 'Direktori Layanan Pendanaan Bersama Berbasis Teknologi Informasi (LPBBTI)',
    date: null,
    url: `${ojk}/kanal/iknb/data-dan-statistik/direktori/fintech/default.aspx`,
    use: 'Daftar resmi pinjaman daring yang berizin. OJK memperbaruinya secara berkala.',
  },
  laps: {
    org: 'Otoritas Jasa Keuangan',
    title: 'Lembaga Alternatif Penyelesaian Sengketa (LAPS SJK)',
    date: null,
    url: `${ojk}/kanal/edukasi-dan-perlindungan-konsumen/Pages/Lembaga-Alternatif-Penyelesaian-Sengketa.aspx`,
    use: 'Jalur sengketa dengan lembaga keuangan resmi setelah pengaduan ke lembaga itu tidak selesai.',
  },
  snlik: {
    org: 'OJK, LPS, dan BPS',
    title: 'Siaran Pers Bersama: Hasil Survei Nasional Literasi dan Inklusi Keuangan (SNLIK) Tahun 2026',
    date: '11 Agustus 2026',
    url: `${ojk}/berita-dan-kegiatan/siaran-pers/Pages/Hasil-SNLIK-Tahun-2026.aspx`,
    use: 'Tingkat literasi dan inklusi keuangan nasional, perkotaan, dan perdesaan.',
  },
  aduan: {
    org: 'Kementerian Komunikasi dan Digital',
    title: 'Aduan Konten',
    date: null,
    url: 'https://aduankonten.id/',
    use: 'Kanal pelaporan konten negatif, serta rujukan resmi ke SIPASTI dan IASC.',
  },
  polri110: {
    org: 'Kepolisian Negara Republik Indonesia',
    title: '110 hotline service to be accessible across the country (bahasa Inggris)',
    date: null,
    url: 'https://inp.polri.go.id/artikel/110-hotline-service-to-be-accessible-across-the-country',
    use: 'Layanan darurat kepolisian 110.',
  },
};

// Setiap angka: nilai, apa yang diukur, apa yang TIDAK diukur, sumber.
export const stats = [
  {
    id: 'aduan', value: '43.229', label: 'pengaduan tentang pinjol ilegal',
    period: '1 Januari sampai 30 November 2026', source: 'pasti',
    means: 'Jumlah pengaduan masyarakat tentang pinjaman online ilegal yang diterima Satgas PASTI, dari total 48.047 pengaduan. Artinya sekitar 9 dari 10 pengaduan.',
    not: 'Ini jumlah pengaduan, bukan jumlah korban. Satu orang bisa mengadu lebih dari sekali, dan banyak orang tidak melapor.',
  },
  {
    id: 'henti', value: '1.199', label: 'pinjol ilegal dihentikan',
    period: '1 Januari sampai 30 November 2026', source: 'pasti',
    means: 'Jumlah pinjaman online ilegal yang dihentikan Satgas PASTI pada periode itu.',
    not: 'Ini bukan jumlah semua pinjol ilegal yang ada. Layanan yang belum ditemukan tidak terhitung, dan nama baru bisa muncul kapan saja.',
  },
  {
    id: 'literasi', value: '64,42%', label: 'indeks literasi keuangan di perdesaan',
    period: 'Survei 26 Januari sampai 18 Februari 2026', source: 'snlik',
    means: 'Hasil survei nasional OJK, LPS, dan BPS. Di perkotaan 72,54%, secara nasional 69,57%. Survei ini mengukur pengetahuan, keterampilan, keyakinan, sikap, dan perilaku keuangan.',
    not: 'Ini hasil survei atas 75.000 responden berusia 15 sampai 79 tahun, bukan sensus. Survei ini tidak mengukur pinjol ilegal secara khusus.',
  },
  {
    id: 'iasc', value: '780.706', label: 'laporan penipuan diterima IASC',
    period: '22 November 2024 sampai 30 November 2026', source: 'pasti',
    means: 'Jumlah laporan penipuan transaksi keuangan yang masuk ke Indonesia Anti-Scam Centre sejak mulai beroperasi.',
    not: 'Angka ini mencakup semua jenis penipuan transaksi, bukan hanya yang terkait pinjaman.',
  },
];
