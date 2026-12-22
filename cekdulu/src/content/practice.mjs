// Skenario, kuis akhir, dan daftar periksa. Semua nama orang dan layanan karangan.
// Pilihan jawaban: [teks, benar(1/0), penjelasan]
export const scenarios = [
  { level: 'Dasar', title: 'Pesan yang datang tiba-tiba', from: 'Nomor tidak dikenal', via: 'SMS',
    msg: ['Selamat! Anda terpilih dpt pinjaman 5jt. Cair 5 menit, tanpa syarat. Klik: cair-kilat.example'],
    context: 'Yuni sedang butuh uang untuk bayar sekolah anaknya. Ia tidak pernah mengajukan pinjaman ke mana pun, lalu pesan ini masuk.',
    q: 'Apa yang sebaiknya Yuni lakukan?', o: [
      ['Klik tautannya untuk melihat-lihat dulu', 0, 'Melihat-lihat pun berisiko. Tautan itu bisa meminta data atau memasang aplikasi.'],
      ['Membalas untuk menanyakan bunganya', 0, 'Pertanyaannya bagus, tetapi membalas memberi tahu pengirim bahwa nomor ini aktif.'],
      ['Tidak mengklik, menghapus pesan, dan memblokir nomornya', 1, 'Tepat. Ini juga yang disarankan OJK untuk tawaran lewat SMS atau WhatsApp.']],
    signs: ['Tawaran datang tanpa diminta', 'Tidak ada nama perusahaan', '“Tanpa syarat” dan “cair 5 menit”', 'Biaya tidak disebut sama sekali'],
    safer: 'Yuni bisa menanyakan keringanan atau cicilan langsung ke sekolah. Kalau tetap perlu meminjam, ia sendiri yang mencari perusahaan di daftar resmi OJK.' },
  { level: 'Dasar', title: 'Aplikasi yang ingin tahu segalanya', from: 'Aplikasi pinjaman', via: 'Permintaan izin',
    msg: ['Izinkan aplikasi mengakses KONTAK, FOTO, dan PESAN Anda?', 'Wajib diizinkan agar pinjaman cepat cair.'],
    context: 'Pak Joko, tukang bangunan, memasang aplikasi pinjaman dari toko aplikasi. Sebelum bisa mendaftar, muncul permintaan ini.',
    q: 'Apa pilihan yang paling aman untuk Pak Joko?', o: [
      ['Menolak, menutup aplikasi, lalu mengecek namanya ke OJK', 1, 'Tepat. Permintaan ini di luar yang diperbolehkan, jadi layak diperiksa sebelum lanjut.'],
      ['Mengizinkan, karena aplikasinya ada di toko resmi', 0, 'Ada di toko aplikasi tidak sama dengan berizin OJK. Izinnya tetap harus dicek.'],
      ['Mengizinkan dulu, nanti dicabut setelah uang cair', 0, 'Kontak dan foto bisa tersalin dalam hitungan detik. Mencabut izin tidak menghapus salinannya.']],
    signs: ['Meminta kontak, foto, dan pesan', 'Memaksa dengan alasan “agar cepat cair”'],
    safer: 'Pindar berizin hanya boleh mengakses kamera, mikrofon, dan lokasi. Kalau aplikasi meminta lebih, berhenti dan periksa.' },
  { level: 'Menengah', title: 'Bayar dulu, baru cair', from: 'Admin Pinjaman', via: 'WhatsApp',
    msg: ['Pengajuan Rp10.000.000 Ibu sudah DISETUJUI ✅', 'Mohon transfer biaya admin Rp350.000 ke rek. a.n. pribadi petugas kami. Dana cair 10 menit setelah transfer.'],
    context: 'Bu Lastri mengisi formulir pinjaman di media sosial. Sejam kemudian ia menerima pesan ini, lengkap dengan foto surat persetujuan bermaterai.',
    q: 'Bagaimana Bu Lastri sebaiknya menanggapi?', o: [
      ['Mentransfer, karena sudah ada surat persetujuan', 0, 'Surat dan stempel mudah dibuat. Surat itu tidak membuktikan apa pun.'],
      ['Meminta biayanya dipotong dari pinjaman saja', 0, 'Terdengar cerdas, tetapi Bu Lastri tetap berurusan dengan pihak yang identitasnya belum jelas.'],
      ['Mentransfer separuh dulu sebagai tanda jadi', 0, 'Separuh pun bisa hilang. Biasanya akan muncul permintaan biaya berikutnya.'],
      ['Tidak mentransfer, menyimpan bukti, dan mengecek ke 157', 1, 'Tepat. Permintaan uang di depan ke rekening pribadi adalah tanda kuat penipuan.']],
    signs: ['Diminta membayar sebelum pinjaman cair', 'Rekening tujuan atas nama pribadi', 'Disetujui tanpa penilaian kemampuan bayar'],
    safer: 'Jangan mengirim uang untuk mendapatkan pinjaman. Kalau sudah telanjur transfer, segera hubungi bank dan lapor ke IASC di iasc.ojk.go.id.' },
  { level: 'Menengah', title: 'Namanya ada di daftar OJK', from: 'CS Pinjaman Resmi', via: 'WhatsApp',
    msg: ['Kami perusahaan BERIZIN OJK. Silakan cek nama kami di situs OJK.', 'Untuk proses cepat, pasang aplikasi dari berkas ini: pinjaman-resmi.apk'],
    context: 'Rahmat, kurir paket, mengecek nama itu di situs OJK. Ternyata nama perusahaannya memang ada di daftar.',
    q: 'Apakah Rahmat sudah bisa melanjutkan?', o: [
      ['Ya, namanya sudah terbukti ada di daftar', 0, 'Nama perusahaannya memang ada, tetapi belum tentu pengirim pesan ini benar-benar dari perusahaan itu.'],
      ['Belum. Hubungi perusahaan itu lewat kontak di situs resminya', 1, 'Tepat. Yang perlu dipastikan sekarang adalah apakah pengirimnya asli.'],
      ['Ya, asalkan pengirim mau mengirim foto kartu pegawai', 0, 'Foto kartu pegawai bisa dipalsukan, sama seperti logo.']],
    signs: ['Aplikasi dikirim sebagai berkas .apk lewat chat', 'Menghubungi lebih dulu lewat nomor biasa', 'Memakai nama perusahaan resmi untuk meyakinkan'],
    safer: 'Penyamaran memakai nama dan logo lembaga resmi adalah modus yang ditemukan Satgas PASTI. Cek dua hal: apakah perusahaannya berizin, dan apakah yang menghubungi Anda memang mereka.' },
  { level: 'Lanjutan', title: 'Uang masuk tanpa diminta', from: 'Nomor tidak dikenal', via: 'WhatsApp',
    msg: ['Pinjaman Rp1.500.000 sudah masuk ke rekening Anda.', 'Kalau salah transfer, kembalikan ke rekening ini SEKARANG: a.n. pribadi. Kalau tidak, kena denda harian.'],
    context: 'Dewi mengecek rekeningnya. Benar, ada uang masuk Rp1.500.000 dari pengirim yang tidak ia kenal. Ia tidak merasa mengajukan pinjaman.',
    q: 'Apa langkah yang paling aman?', o: [
      ['Segera mengirim uang ke rekening yang diminta', 0, 'Rekening itu belum tentu milik pengirim yang sebenarnya. Dewi bisa tetap ditagih oleh pihak lain.'],
      ['Memakai uangnya, kan sudah masuk', 0, 'Uang itu bukan milik Dewi. Memakainya bisa menimbulkan masalah baru.'],
      ['Tidak memakai uangnya, menyimpan bukti, dan menghubungi bank lewat nomor resmi', 1, 'Tepat. Bank bisa memeriksa asal uang dan menjelaskan cara penanganan yang tercatat.'],
      ['Memblokir nomornya lalu melupakannya', 0, 'Memblokir saja belum cukup. Uangnya masih di rekening dan bisa dipersoalkan nanti.']],
    signs: ['Pinjaman yang tidak pernah diajukan', 'Diminta mengembalikan ke rekening pribadi', 'Ada tekanan waktu dan ancaman denda'],
    safer: 'Biarkan uangnya, jangan dipakai dan jangan dikirim ke rekening yang disebut lewat chat. Hubungi bank Anda, lalu tanyakan ke Kontak 157 soal pinjaman yang tidak Anda ajukan.' },
  { level: 'Lanjutan', title: 'Resmi, tetapi berat', from: 'Aplikasi pindar', via: 'Notifikasi',
    msg: ['Limit Anda Rp4.000.000 siap dicairkan.', 'Cicilan Rp800.000 per bulan selama 6 bulan. Total dibayar Rp4.800.000.'],
    context: 'Hasan, pedagang kaki lima, sudah memastikan perusahaan ini berizin OJK dan aplikasinya asli. Biayanya tertulis jelas. Setelah kebutuhan pokok dan utang lain, sisa uangnya sekitar Rp500.000 sebulan.',
    q: 'Apa keputusan yang paling masuk akal?', o: [
      ['Mengambilnya, karena resmi dan biayanya jelas', 0, 'Resmi dan jelas itu penting, tetapi cicilannya Rp300.000 lebih besar dari sisa uang Hasan setiap bulan.'],
      ['Mengambilnya, lalu menutup kekurangan dengan pinjaman lain', 0, 'Ini awal dari gali lubang tutup lubang.'],
      ['Tidak mengambil sebesar itu dan menghitung ulang kebutuhannya', 1, 'Tepat. Layanan berizin pun bisa tidak cocok bila cicilannya melebihi kemampuan.']],
    signs: ['Tidak ada tanda layanan ilegal di sini', 'Masalahnya: cicilan Rp800.000, sisa uang Rp500.000'],
    safer: 'Hasan bisa menunda, mencari cara lain, atau menghitung jumlah yang lebih kecil. Limit yang ditawarkan bukan jumlah yang harus diambil.' },
];

export const topics = {
  dasar: ['Dasar pinjaman online', 'modul-1'],
  tanda: ['Tanda yang perlu diperiksa', 'modul-2'],
  risiko: ['Risiko', 'modul-3'],
  hitung: ['Menghitung dan menimbang', 'modul-4'],
  lindung: ['Perlindungan dan bantuan', 'modul-5'],
};

export const quiz = [
  { topic: 'dasar', q: 'Lembaga yang memberi izin dan mengawasi pinjaman daring di Indonesia adalah...', o: [
    ['Bank Indonesia', 0, 'Bank Indonesia mengurus kebijakan moneter dan sistem pembayaran.'],
    ['Toko aplikasi di HP', 0, 'Toko aplikasi hanya tempat mengunduh, bukan pemberi izin usaha keuangan.'],
    ['Otoritas Jasa Keuangan (OJK)', 1, 'OJK memberi izin, mengatur, dan mengawasi pinjaman daring.'],
    ['Asosiasi pemilik aplikasi', 0, 'Asosiasi tidak menerbitkan izin usaha.']] },
  { topic: 'dasar', q: 'Pernyataan mana yang benar tentang pinjaman dari layanan berizin?', o: [
    ['Tetap utang yang harus dibayar beserta biayanya', 1, 'Izin membuat layanannya diawasi, tetapi kewajiban membayar tetap ada.'],
    ['Boleh tidak dikembalikan kalau sedang sulit', 0, 'Kewajiban tetap ada. Bila kesulitan, hubungi perusahaannya lebih awal untuk membahas jalan keluar.'],
    ['Tidak ada biaya sama sekali', 0, 'Layanan berizin tetap mengenakan biaya, tetapi ada batas maksimumnya.'],
    ['Pasti cocok untuk semua orang', 0, 'Cocok atau tidak tergantung kemampuan bayar masing-masing.']] },
  { topic: 'tanda', q: 'Sebuah aplikasi menampilkan logo OJK besar di halaman depannya. Apa artinya?', o: [
    ['Aplikasi itu pasti berizin', 0, 'Logo bisa disalin siapa saja.'],
    ['Belum membuktikan apa pun, namanya tetap harus dicek', 1, 'Izin hanya bisa dipastikan lewat kanal resmi OJK.'],
    ['Aplikasi itu pasti ilegal', 0, 'Belum tentu juga. Periksa dulu lewat kanal resmi.'],
    ['OJK merekomendasikan aplikasi itu', 0, 'Logo di aplikasi bukan rekomendasi dari OJK.']] },
  { topic: 'tanda', q: 'Aplikasi pinjaman meminta akses ke galeri foto dan daftar kontak. Mengapa ini perlu diwaspadai?', o: [
    ['Karena membuat baterai cepat habis', 0, 'Masalah utamanya bukan baterai, tetapi data pribadi Anda.'],
    ['Tidak perlu, semua aplikasi memang begitu', 0, 'Untuk pinjaman daring berizin, aturan OJK tidak memperbolehkannya.'],
    ['Karena kontak dan foto selalu dijual', 0, 'Kita tidak tahu pasti apa yang terjadi. Yang jelas, akses ini di luar yang diperbolehkan.'],
    ['Karena pindar berizin hanya boleh mengakses kamera, mikrofon, dan lokasi', 1, 'Permintaan di luar tiga hal itu adalah alasan kuat untuk berhenti dan memeriksa.']] },
  { topic: 'risiko', q: 'Pinjaman tertulis Rp2.000.000. Uang yang masuk Rp1.700.000. Yang harus dibayar Rp2.100.000. Berapa biaya sebenarnya?', o: [
    ['Rp400.000', 1, 'Rp2.100.000 yang dibayar dikurangi Rp1.700.000 yang diterima.'],
    ['Rp100.000', 0, 'Itu belum menghitung potongan Rp300.000 di depan.'],
    ['Rp300.000', 0, 'Itu baru potongannya. Masih ada Rp100.000 di atas jumlah pinjaman.'],
    ['Rp2.100.000', 0, 'Itu total pembayaran. Biaya adalah selisihnya dengan uang yang diterima.']] },
  { topic: 'risiko', q: 'Mengapa meminjam lagi untuk menutup utang lama berisiko?', o: [
    ['Karena aplikasi akan memblokir nomor Anda', 0, 'Risiko utamanya ada pada biaya yang menumpuk.'],
    ['Karena biaya baru ditambahkan di atas utang yang belum berkurang', 1, 'Setiap pinjaman baru membawa biaya sendiri, sehingga beban terus membesar.'],
    ['Tidak berisiko kalau jumlahnya kecil', 0, 'Jumlah kecil yang berulang pun bisa menumpuk.'],
    ['Karena hanya boleh meminjam sekali seumur hidup', 0, 'Tidak ada aturan seperti itu.']] },
  { topic: 'hitung', q: 'Dua tawaran untuk pinjaman Rp1.000.000 selama 30 hari. A: bunga 0,2% per hari dan biaya admin Rp100.000. B: bunga 0,3% per hari tanpa biaya admin. Mana yang lebih murah?', o: [
    ['A, karena bunganya lebih kecil', 0, 'Biaya A: bunga Rp60.000 + admin Rp100.000 = Rp160.000. Jangan lihat bunganya saja.'],
    ['Sama saja', 0, 'Coba hitung lagi: A Rp160.000 dan B Rp90.000.'],
    ['B, karena total biayanya lebih kecil', 1, 'Biaya B hanya bunga Rp90.000, sedangkan A Rp160.000.'],
    ['Tidak bisa dihitung', 0, 'Bisa. Jumlahkan bunga selama 30 hari dengan biaya admin.']] },
  { topic: 'hitung', q: 'Penghasilan Rp3.500.000, kebutuhan pokok Rp3.000.000, cicilan lain Rp200.000. Cicilan baru Rp500.000 per bulan...', o: [
    ['Masih aman, karena jauh di bawah penghasilan', 0, 'Yang dibandingkan seharusnya sisa uang, bukan penghasilan penuh.'],
    ['Aman kalau membayarnya terlambat sedikit', 0, 'Terlambat bisa menambah denda.'],
    ['Aman, karena aplikasinya sudah menyetujui', 0, 'Persetujuan aplikasi tidak menghitung semua kebutuhan rumah tangga Anda.'],
    ['Melebihi sisa uang yang hanya Rp300.000', 1, 'Sisa: 3.500.000 − 3.000.000 − 200.000 = Rp300.000. Cicilan itu Rp200.000 lebih besar.']] },
  { topic: 'lindung', q: 'Uang Anda telanjur ditransfer ke penipu yang mengaku pemberi pinjaman. Ke mana melapor lebih dulu?', o: [
    ['Bank Anda dan IASC, secepat mungkin', 1, 'IASC mengoordinasikan penundaan transaksi pada rekening penipu. Buat juga laporan polisi.'],
    ['Media sosial, supaya viral', 0, 'Unggahan tidak bisa menahan dana, dan bisa membuka data pribadi Anda.'],
    ['Menunggu penipunya membalas', 0, 'Dana bisa berpindah dalam hitungan menit.'],
    ['Toko aplikasi', 0, 'Toko aplikasi tidak bisa menahan uang di rekening.']] },
  { topic: 'lindung', q: 'Anda menemukan aplikasi yang tampaknya pinjol ilegal, tetapi belum ada uang yang hilang. Kanal pelaporan yang tepat adalah...', o: [
    ['IASC', 0, 'IASC menangani penipuan transaksi, terutama saat uang sudah berpindah.'],
    ['LAPS SJK', 0, 'LAPS SJK menangani sengketa dengan lembaga keuangan resmi.'],
    ['SIPASTI milik Satgas PASTI', 1, 'SIPASTI menerima laporan tentang pinjol ilegal dan aktivitas keuangan ilegal lain.'],
    ['Tidak perlu melapor', 0, 'Laporan Anda membantu melindungi orang lain.']] },
];

// `why` tampil bila jawabannya "belum". `key` = langkah yang menentukan.
export const checklist = [
  { id: 'identitas', key: true, q: 'Apakah Anda sudah memastikan identitas perusahaannya?', hint: 'Nama perusahaan lengkap, alamat kantor, dan layanan pengaduan.',
    why: 'Cari nama perusahaan lengkap, alamat, dan layanan pengaduannya. Kalau hanya ada nomor WhatsApp, jangan lanjutkan dulu.' },
  { id: 'izin', key: true, q: 'Apakah Anda sudah mengecek izinnya lewat kanal resmi OJK?', hint: 'Lewat situs OJK atau Kontak 157, bukan lewat tautan dari si penawar.',
    why: 'Ini langkah yang paling menentukan. Cek nama perusahaan dan nama aplikasinya di daftar OJK atau lewat 157.', link: ['bantuan.html#cek-izin', 'Cara cek izin'] },
  { id: 'kontak', key: true, q: 'Apakah Anda yakin yang menghubungi benar-benar perusahaan itu?', hint: 'Penipu bisa memakai nama perusahaan resmi.',
    why: 'Hubungi perusahaan lewat kontak di situs resminya, lalu tanyakan apakah tawaran itu memang dari mereka.' },
  { id: 'biaya', key: true, q: 'Apakah Anda paham bunga dan semua biaya tambahannya?', hint: 'Bunga, admin, potongan di depan, dan denda.',
    why: 'Minta rincian tertulis. Anda perlu tahu uang yang diterima dan total yang harus dibayar, dalam rupiah.', link: ['kalkulator.html', 'Hitung biayanya'] },
  { id: 'tempo', key: false, q: 'Apakah Anda tahu lama pinjaman dan tanggal jatuh temponya?', hint: 'Bandingkan dengan tanggal Anda menerima penghasilan.',
    why: 'Catat tanggal jatuh temponya. Kalau jatuh sebelum Anda gajian, risikonya terlambat lebih besar.' },
  { id: 'data', key: false, q: 'Apakah Anda tahu data apa saja yang diminta?', hint: 'Pindar berizin hanya boleh mengakses kamera, mikrofon, dan lokasi.',
    why: 'Baca permintaan izin satu per satu. Tolak akses ke kontak, foto, dan pesan.' },
  { id: 'mampu', key: true, q: 'Apakah cicilannya sanggup dibayar dari sisa uang bulanan?', hint: 'Sisa setelah makan, sewa, sekolah, dan utang lain.',
    why: 'Catat pengeluaran sebulan lebih dulu. Kalau cicilan lebih besar dari sisa uang, sebaiknya jangan diambil.', link: ['modul-4-meminjam-dengan-bijak.html', 'Pelajari Modul 4'] },
  { id: 'perlu', key: false, q: 'Apakah Anda sudah mempertimbangkan pilihan selain meminjam?', hint: 'Menunda, meminta keringanan, atau bicara dengan keluarga.',
    why: 'Coba tanyakan keringanan atau cicilan langsung ke pihak yang harus dibayar. Sering kali bisa dibicarakan.' },
  { id: 'waktu', key: false, q: 'Apakah Anda sudah membaca perjanjiannya tanpa terburu-buru?', hint: 'Kalau bisa, minta orang yang dipercaya ikut membaca.',
    why: 'Ambil waktu setidaknya semalam. Tawaran yang baik tidak hilang hanya karena Anda membacanya.' },
];
