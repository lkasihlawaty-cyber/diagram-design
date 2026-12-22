// Lima modul belajar. [[kunci]] di dalam teks menjadi tautan ke sumber di sources.mjs.
// `figure` merujuk ke fungsi gambar di src/figures.mjs.
export const modules = [
  {
    slug: 'modul-1', file: 'modul-1-mengenal-pinjaman-online.html',
    title: 'Mengenal pinjaman online',
    lead: 'Apa itu pinjaman online, bagaimana cara kerjanya, dan apa beda layanan berizin dengan yang ilegal.',
    minutes: 6,
    goals: [
      'Menjelaskan pinjaman online dengan kata-kata sendiri',
      'Membedakan layanan berizin dan layanan ilegal',
      'Tahu apa yang perlu dipahami sebelum meminjam',
    ],
    sections: [
      { h: 'Apa itu pinjaman online?', html: `
<p>Pinjaman online adalah pinjaman uang yang diajukan lewat internet, biasanya lewat aplikasi di HP. Anda mengisi data, permohonan dinilai, lalu uang dikirim ke rekening Anda.</p>
<p>Uang itu <strong>tetap utang</strong>. Anda harus mengembalikannya, ditambah biaya, dalam waktu yang sudah ditentukan.</p>
<dl class="terms">
<div><dt>Pinjol</dt><dd>Singkatan sehari-hari dari pinjaman online.</dd></div>
<div><dt>Pindar</dt><dd>Singkatan dari pinjaman daring. Istilah ini dipakai untuk layanan yang <strong>berizin</strong> OJK.</dd></div>
<div><dt>OJK</dt><dd>Otoritas Jasa Keuangan, lembaga negara yang mengatur dan mengawasi jasa keuangan.</dd></div>
</dl>` },
      { h: 'Bagaimana cara kerjanya?', figure: 'flow', html: `
<p>Pada pindar berizin, perusahaan mempertemukan orang yang punya dana dengan orang yang butuh pinjaman. Perusahaan itu harus menilai kemampuan bayar Anda dan menjelaskan biaya serta lama pinjaman sebelum Anda setuju. [[seojk19]]</p>` },
      { h: 'Berizin dan ilegal, apa bedanya?', html: `
<p>Tampilan aplikasinya bisa mirip. Bedanya ada pada izin, pengawasan, dan aturan yang harus dipatuhi.</p>
<table class="stack compare"><thead><tr><th scope="col">Yang dilihat</th><th scope="col">Berizin OJK</th><th scope="col">Ilegal</th></tr></thead><tbody>
<tr><th scope="row">Pengawasan</th><td>Diawasi OJK dan bisa diberi sanksi</td><td>Tidak ada yang mengawasi</td></tr>
<tr><th scope="row">Biaya</th><td>Ada batas maksimum dan harus dijelaskan</td><td>Sering tidak jelas atau berubah-ubah</td></tr>
<tr><th scope="row">Akses HP</th><td>Hanya kamera, mikrofon, dan lokasi</td><td>Sering meminta kontak, foto, atau pesan</td></tr>
<tr><th scope="row">Penagihan</th><td>Terikat aturan jam dan cara menagih</td><td>Sering disertai ancaman</td></tr>
<tr><th scope="row">Pengaduan</th><td>Punya layanan pengaduan</td><td>Sulit dihubungi atau tidak ada</td></tr>
</tbody></table>
<p class="small">Diringkas dari [[seojk19]], [[pojk22]], dan [[beda]].</p>
<p><strong>Berizin bukan berarti tanpa risiko.</strong> Pinjaman resmi pun bisa memberatkan bila cicilannya melebihi kemampuan Anda.</p>` },
      { h: 'Mengapa orang memakainya?', html: `
<p>Alasannya sering sangat masuk akal: anak sakit, dagangan butuh modal, atau upah belum turun. Pinjaman online terasa cepat dan tidak perlu datang ke kantor.</p>
<p>Membutuhkan uang bukan hal yang memalukan. Justru saat terdesak, kita perlu cara yang mudah untuk memeriksa tawaran. Itulah gunanya situs ini.</p>` },
      { h: 'Yang perlu dipahami sebelum meminjam', html: `
<ul class="ticks">
<li><strong>Siapa</strong> yang meminjamkan, dan apakah izinnya bisa dicek</li>
<li><strong>Berapa uang yang benar-benar diterima</strong>, setelah potongan</li>
<li><strong>Berapa total yang harus dikembalikan</strong>, dan kapan</li>
<li><strong>Data apa</strong> yang diminta dari HP Anda</li>
<li><strong>Dari mana</strong> uang untuk membayarnya nanti</li>
</ul>
<p>Untuk pindar berizin, peminjam perorangan harus berusia paling sedikit 18 tahun atau sudah menikah, dan berpenghasilan rata-rata paling sedikit Rp3.000.000 per bulan. [[seojk19]] Aturan ini ada supaya orang tidak menanggung utang di luar kemampuannya.</p>` },
    ],
    story: { title: 'Dua aplikasi di HP Bu Rini', html: `
<p>Bu Rini berjualan sayur. Kulkasnya rusak dan ia butuh uang. Di HP-nya muncul dua aplikasi pinjaman. Keduanya berwarna cerah, keduanya menulis “cepat dan aman”.</p>
<p>Bu Rini tidak langsung memilih. Ia mencari nama kedua perusahaan itu di daftar resmi OJK. Satu ada. Satu lagi tidak ditemukan.</p>
<p>Ia lalu menghitung cicilan dari aplikasi yang ada di daftar. Ternyata terlalu berat untuk bulan ini. Akhirnya ia menitipkan sayur di kulkas tetangga sambil menabung untuk servis.</p>`,
      lesson: 'Tampilan aplikasi tidak bisa membuktikan izin. Dan setelah izinnya jelas, kemampuan membayar tetap harus dihitung.' },
    takeaways: [
      'Pinjaman online adalah utang yang harus dikembalikan beserta biayanya.',
      'Pindar berizin diawasi OJK. Pinjol ilegal tidak.',
      'Berizin tidak otomatis berarti cocok untuk keuangan Anda.',
    ],
    quiz: [
      { q: 'Cara paling tepat untuk tahu apakah sebuah pinjaman online berizin adalah...', o: [
        ['Melihat logo OJK di aplikasinya', 0, 'Logo mudah disalin oleh siapa saja, jadi tidak bisa menjadi bukti.'],
        ['Mencari namanya lewat kanal resmi OJK', 1, 'Benar. Daftar resmi dan Kontak 157 berasal langsung dari OJK.'],
        ['Membaca ulasan bintang lima', 0, 'Ulasan bisa dibuat-buat dan tidak menunjukkan izin.']] },
      { q: 'Pinjaman dari layanan berizin...', o: [
        ['Pasti aman untuk semua orang', 0, 'Izin berarti layanannya diawasi, bukan berarti cicilannya pasti sanggup Anda bayar.'],
        ['Tidak perlu dibaca perjanjiannya', 0, 'Perjanjian tetap harus dibaca. Di situlah biaya dan jatuh tempo ditulis.'],
        ['Tetap perlu dihitung kemampuan bayarnya', 1, 'Benar. Pinjaman resmi pun bisa memberatkan bila cicilannya terlalu besar.']] },
      { q: 'Aplikasi pindar berizin boleh meminta akses ke...', o: [
        ['Kamera, mikrofon, dan lokasi', 1, 'Benar. Hanya tiga itu yang diperbolehkan aturan OJK.'],
        ['Daftar kontak dan foto', 0, 'Aturan OJK tidak memperbolehkan pindar mengakses kontak dan galeri foto di HP Anda.'],
        ['Semua isi HP supaya cepat cair', 0, 'Alasan “supaya cepat cair” sering dipakai agar orang tidak berpikir panjang.']] },
    ],
    refs: ['seojk19', 'pojk22', 'beda', 'direktori'],
  },
  {
    slug: 'modul-2', file: 'modul-2-mengenali-tanda-tanda.html',
    title: 'Mengenali tanda-tandanya',
    lead: 'Tujuh tanda yang membuat kita perlu berhenti sebentar dan memeriksa.',
    minutes: 7,
    goals: [
      'Menyebutkan tanda-tanda umum tawaran yang mencurigakan',
      'Memahami bahwa tanda bukan bukti',
      'Tahu cara memeriksa lewat jalur resmi',
    ],
    sections: [
      { h: 'Tanda bukan bukti', html: `
<p>Satu tanda saja belum membuktikan sebuah layanan ilegal. Anggap saja seperti lampu kuning: <strong>berhenti, lalu periksa</strong>.</p>
<p>Sebaliknya, tidak menemukan tanda apa pun juga belum berarti aman. Kepastian soal izin hanya ada di OJK.</p>` },
      { h: 'Contoh: membaca sebuah tawaran', figure: 'message', html: `
<p>Pesan ini kami karang untuk latihan. Bagian yang distabilo adalah tanda yang perlu diperiksa.</p>` },
      { h: 'Tujuh tanda yang perlu diperiksa', html: `
<ol class="signs">
<li><h3>Identitas perusahaan tidak jelas</h3><p>Tidak ada nama perusahaan lengkap, alamat kantor, atau layanan pengaduan. Contoh: hanya ada nomor WhatsApp.</p></li>
<li><h3>Izinnya tidak bisa dicek</h3><p>Mengaku “resmi” atau “diawasi OJK”, tetapi namanya tidak ditemukan di daftar OJK. Perhatikan juga nama yang dibuat mirip dengan perusahaan resmi.</p></li>
<li><h3>Biaya dan jatuh tempo tidak jelas</h3><p>Total pembayaran baru muncul setelah uang cair, atau jawabannya selalu “nanti dijelaskan”.</p></li>
<li><h3>Meminta akses data yang tidak perlu</h3><p>Aplikasi meminta kontak, galeri foto, atau pesan. Pindar berizin hanya boleh mengakses kamera, mikrofon, dan lokasi. [[seojk19]]</p></li>
<li><h3>Menagih dengan ancaman</h3><p>Mengancam menyebar foto, mempermalukan, atau menghubungi teman dan keluarga. OJK melarang penagihan seperti ini, juga untuk perusahaan berizin. [[tagih2026]]</p></li>
<li><h3>Iklan yang menyesatkan</h3><p>Menawarkan lewat SMS atau WhatsApp padahal Anda tidak pernah meminta. OJK mengimbau agar tautan di pesan seperti ini tidak diklik. [[waspada]]</p></li>
<li><h3>Janji yang terlalu indah</h3><p>“Pasti cair”, “tanpa syarat”, “bunga 0% selamanya”. Pemberi pinjaman yang bertanggung jawab akan menilai kemampuan bayar Anda dulu.</p></li>
</ol>` },
      { h: 'Cara memeriksa izin', html: `
<ol class="steps">
<li>Catat <strong>nama perusahaan</strong> dan <strong>nama aplikasinya</strong>, huruf demi huruf.</li>
<li>Buka sendiri situs OJK atau hubungi <strong>Kontak 157</strong>. Jangan lewat tautan dari si penawar.</li>
<li>Cocokkan namanya persis. Beda satu huruf bisa berarti perusahaan yang berbeda.</li>
<li>Kalau tidak ditemukan atau Anda ragu, jangan lanjutkan dulu.</li>
</ol>
<p><a class="btn" href="bantuan.html#cek-izin">Lihat kanal resmi OJK</a></p>` },
    ],
    story: { title: 'Nama yang hampir sama', html: `
<p>Pak Darto, pengemudi ojek, menerima tawaran pinjaman. Nama perusahaannya terasa akrab, seperti yang pernah disebut temannya.</p>
<p>Ketika dicek ke Kontak 157, ternyata yang terdaftar ejaannya beda satu huruf. Pak Darto lalu menghubungi perusahaan resminya lewat nomor di situs OJK. Perusahaan itu tidak pernah mengirim pesan kepadanya.</p>
<p>Pak Darto menghapus pesan itu, memblokir nomornya, dan memberi tahu grup sesama pengemudi.</p>`,
      lesson: 'Orang bisa menyamar sebagai perusahaan resmi. Cocokkan nama dan hubungi perusahaan lewat kontak yang Anda cari sendiri.' },
    takeaways: [
      'Tanda-tanda mengajak kita memeriksa, bukan langsung menuduh.',
      'Izin hanya bisa dipastikan lewat kanal resmi OJK.',
      'Cari sendiri kontak resminya. Jangan pakai tautan dari pengirim pesan.',
    ],
    quiz: [
      { q: 'Anda menemukan satu tanda mencurigakan pada sebuah aplikasi. Apa artinya?', o: [
        ['Aplikasi itu pasti ilegal', 0, 'Belum tentu. Tanda adalah alasan untuk memeriksa, bukan bukti.'],
        ['Perlu diperiksa lewat kanal resmi sebelum lanjut', 1, 'Benar. Berhenti dulu, lalu cek ke OJK.'],
        ['Tidak masalah, kan cuma satu', 0, 'Satu tanda pun cukup menjadi alasan untuk memeriksa dulu.']] },
      { q: 'Pesan WhatsApp menawarkan pinjaman dan menyertakan tautan “cek izin kami di sini”. Sebaiknya...', o: [
        ['Klik tautannya untuk memeriksa', 0, 'Tautan itu bisa menuju situs palsu yang dibuat mirip situs resmi.'],
        ['Balas dan minta foto surat izinnya', 0, 'Foto surat mudah dipalsukan, dan membalas memberi tahu bahwa nomor Anda aktif.'],
        ['Buka sendiri situs OJK atau hubungi 157', 1, 'Benar. Jalur yang Anda buka sendiri tidak bisa diatur oleh pengirim pesan.']] },
      { q: 'Mana yang paling perlu diwaspadai?', o: [
        ['Perusahaan menanyakan penghasilan Anda', 0, 'Ini wajar. Pemberi pinjaman berizin memang harus menilai kemampuan bayar.'],
        ['Aplikasi meminta akses ke seluruh kontak HP', 1, 'Benar. Pindar berizin tidak boleh mengakses kontak Anda.'],
        ['Perusahaan memberi perjanjian tertulis', 0, 'Ini justru baik. Bacalah perjanjiannya sebelum setuju.']] },
    ],
    refs: ['waspada', 'seojk19', 'tagih2026', 'pastiOkt', 'direktori'],
  },
  {
    slug: 'modul-3', file: 'modul-3-memahami-risiko.html',
    title: 'Memahami risikonya',
    lead: 'Apa yang bisa terjadi pada uang, data pribadi, dan ketenangan di rumah.',
    minutes: 6,
    goals: [
      'Melihat bagaimana biaya kecil bisa menumpuk',
      'Memahami risiko data pribadi yang tersebar',
      'Mengenali kapan masalah utang perlu dibicarakan',
    ],
    sections: [
      { h: 'Biaya yang tidak terduga', figure: 'cut', html: `
<p>Uang yang masuk ke rekening bisa lebih kecil dari yang tertulis, karena dipotong biaya di depan. Tetapi yang harus dikembalikan tetap jumlah penuh, ditambah bunga.</p>` },
      { h: 'Utang yang sulit dilunasi', html: `
<p>Kalau jatuh temponya sangat pendek, banyak orang belum gajian ketika harus membayar. Lalu muncul godaan untuk mengambil pinjaman baru demi menutup yang lama.</p>
<p>Cara itu disebut <strong>gali lubang tutup lubang</strong>. Utangnya tidak berkurang, biayanya justru bertambah setiap kali meminjam.</p>
<p>Pada pindar berizin ada pagar pembatas: seluruh biaya ditambah denda tidak boleh melebihi 100% dari nilai pinjaman, dan satu orang tidak boleh meminjam lewat lebih dari tiga penyelenggara. [[seojk19]] Layanan ilegal tidak mengikuti batas ini.</p>` },
      { h: 'Data pribadi yang tersebar', html: `
<p>Aplikasi yang diberi izin membuka kontak dan foto bisa menyalin isinya. Data itu bisa dipakai untuk menekan peminjam, atau untuk penipuan atas nama Anda.</p>
<p>Menghapus aplikasi menghentikan akses selanjutnya, tetapi data yang sudah tersalin tidak ikut terhapus. Karena itu, lebih baik menolak sejak awal.</p>` },
      { h: 'Tekanan di dalam rumah', html: `
<p>Utang yang disembunyikan membuat orang cemas, sulit tidur, dan mudah bertengkar. Banyak yang diam karena malu.</p>
<p>Bila ini terjadi pada Anda atau keluarga, ingat: <strong>Anda tidak sendirian, dan ini bisa dibicarakan.</strong> Mulailah dari satu orang yang Anda percaya, lalu hubungi kanal resmi bersama-sama.</p>` },
      { h: 'Penipuan berkedok pinjaman', html: `
<p>Ada pelaku yang tidak pernah berniat meminjamkan uang. Mereka meminta “biaya admin”, “deposit”, atau “jaminan” lebih dulu, lalu menghilang. Ada juga yang menyamar memakai nama dan logo lembaga lain. [[pastiOkt]]</p>
<p>Bila uang Anda sudah telanjur ditransfer ke penipu, waktu sangat berharga. <a href="bantuan.html#tertipu">Lihat langkah yang perlu segera dilakukan</a>.</p>` },
    ],
    story: { title: 'Tiga minggu Mas Adi', html: `
<p>Mas Adi, buruh harian, meminjam Rp1.000.000 untuk membayar kontrakan. Yang masuk ke rekeningnya hanya Rp750.000. Tujuh hari kemudian ia harus membayar Rp1.100.000.</p>
<p>Uangnya belum ada, jadi ia meminjam lagi di aplikasi kedua untuk menutup yang pertama. Pada minggu ketiga, yang harus ia bayar sudah lebih besar dari upahnya sebulan.</p>
<p>Titik baliknya datang ketika ia bercerita kepada kakaknya. Mereka mencatat semua utang, berhenti mengambil pinjaman baru, menyimpan bukti pesan ancaman, dan menghubungi Kontak 157.</p>`,
      lesson: 'Yang membuat berat bukan hanya bunganya, tetapi potongan di depan dan waktu yang terlalu pendek. Bercerita lebih awal membuka lebih banyak jalan keluar.' },
    takeaways: [
      'Bandingkan uang yang diterima dengan total yang harus dibayar.',
      'Pinjaman baru untuk menutup pinjaman lama biasanya menambah beban.',
      'Data yang sudah tersalin sulit ditarik kembali. Tolak akses sejak awal.',
    ],
    quiz: [
      { q: 'Pinjaman tertulis Rp1.000.000, yang diterima Rp800.000, dan yang harus dibayar Rp1.050.000. Berapa biaya sebenarnya?', o: [
        ['Rp50.000', 0, 'Rp50.000 hanya bunganya. Potongan Rp200.000 di depan juga biaya.'],
        ['Rp200.000', 0, 'Itu baru potongannya. Masih ada bunga Rp50.000.'],
        ['Rp250.000', 1, 'Benar. Rp1.050.000 yang dibayar dikurangi Rp800.000 yang diterima.']] },
      { q: 'Utang sudah jatuh tempo dan uang belum ada. Langkah awal yang lebih aman adalah...', o: [
        ['Mencatat semua utang dan bicara dengan orang yang dipercaya', 1, 'Benar. Gambaran yang jelas dan teman bicara membantu Anda memilih langkah berikutnya.'],
        ['Meminjam di aplikasi lain untuk menutupnya', 0, 'Ini biasanya menambah biaya dan jumlah utang.'],
        ['Mengganti nomor HP dan diam saja', 0, 'Rasanya lega sebentar, tetapi bukti bisa hilang dan masalahnya tetap ada.']] },
      { q: 'Aplikasi mencurigakan sudah dihapus dari HP. Apakah data yang pernah diambil ikut hilang?', o: [
        ['Ya, semuanya terhapus', 0, 'Data yang sudah disalin ke luar HP tidak ikut terhapus.'],
        ['Tidak, data yang sudah tersalin tetap bisa disimpan pihak lain', 1, 'Benar. Karena itu, menolak akses sejak awal sangat penting.'],
        ['Ya, asalkan HP dimatikan', 0, 'Mematikan HP tidak menghapus data yang sudah keluar.']] },
    ],
    refs: ['seojk19', 'pastiOkt', 'pasti', 'iasc'],
  },
  {
    slug: 'modul-4', file: 'modul-4-meminjam-dengan-bijak.html',
    title: 'Meminjam dengan bijak',
    lead: 'Cara membaca syarat, menghitung biaya, dan menimbang apakah pinjaman memang perlu.',
    minutes: 8,
    goals: [
      'Membaca bagian terpenting dari perjanjian pinjaman',
      'Menghitung total yang harus dibayar',
      'Menilai apakah cicilan sanggup dibayar',
    ],
    sections: [
      { h: 'Mulai dari pertanyaan ini', html: `
<p>Sebelum membandingkan pinjaman, tanyakan dulu: <strong>apakah saya harus meminjam?</strong> Coba lihat pilihan lain lebih dulu:</p>
<ul class="ticks">
<li>Menunda pembelian yang belum mendesak</li>
<li>Meminta keringanan atau cicilan langsung ke sekolah, rumah sakit, atau pemilik kontrakan</li>
<li>Bertanya soal bantuan di kelurahan, koperasi yang Anda kenal, atau tempat kerja</li>
<li>Bicara dengan keluarga</li>
</ul>` },
      { h: 'Lima hal yang dicari di perjanjian', figure: 'contract', html: `
<p>Perjanjian sering panjang. Kalau waktunya terbatas, cari lima hal ini dulu. Kalau satu saja tidak ada atau tidak jelas, tanyakan sebelum setuju.</p>` },
      { h: 'Menghitung biaya dengan contoh', html: `
<p>Bunga “0,3% per hari” terdengar kecil. Mari hitung untuk pinjaman Rp1.000.000 selama 30 hari:</p>
<ol class="sum">
<li><span>Bunga sehari</span><span>0,3% × Rp1.000.000</span><b>Rp3.000</b></li>
<li><span>Bunga 30 hari</span><span>Rp3.000 × 30</span><b>Rp90.000</b></li>
<li><span>Biaya admin</span><span>contoh</span><b>Rp50.000</b></li>
<li class="total"><span>Total dibayar</span><span>pokok + bunga + biaya</span><b>Rp1.140.000</b></li>
</ol>
<p>Pada pindar berizin untuk kebutuhan konsumtif, seluruh biaya (bunga, admin, dan biaya sejenis) dibatasi paling tinggi 0,3% per hari untuk pinjaman sampai 6 bulan, dan 0,2% per hari untuk yang lebih lama. Denda, pajak, dan biaya tanda tangan elektronik dihitung terpisah. [[seojk19]] Jadi contoh di atas, yang menambahkan admin di luar bunga 0,3%, sudah melewati batas itu.</p>
<p><a class="btn" href="kalkulator.html">Hitung dengan angka Anda sendiri</a></p>` },
      { h: 'Apakah cicilannya sanggup dibayar?', figure: 'budget', html: `
<p>Hitung dari uang yang <strong>tersisa</strong>, bukan dari penghasilan penuh. Kurangi penghasilan dengan makan, sewa, listrik, sekolah, transportasi, dan cicilan lain.</p>
<p>Sebagai gambaran, sejak 2026 aturan OJK membatasi cicilan semua utang peminjam pindar konsumtif paling tinggi 30% dari penghasilannya. [[seojk19]] Ini batas untuk perusahaan, bukan anjuran untuk berutang sebesar itu. Bila penghasilan Anda tidak tetap, sisakan ruang lebih besar.</p>` },
      { h: 'Beri diri Anda waktu', html: `
<p>“Hanya berlaku hari ini” adalah cara agar orang tidak sempat berpikir. Bila keadaannya bukan darurat, tunggu sampai besok. Tunjukkan perjanjiannya kepada orang yang Anda percaya, lalu putuskan.</p>` },
    ],
    story: { title: 'Dua malam Bu Wati', html: `
<p>Bu Wati, penjual gorengan, ditawari pinjaman Rp2.000.000 untuk mengganti gerobak. Cicilannya Rp400.000 sebulan.</p>
<p>Malam pertama ia mencatat pengeluaran. Setelah semua kebutuhan, sisanya sekitar Rp350.000 sebulan. Cicilan itu ternyata lebih besar dari sisa uangnya.</p>
<p>Malam kedua ia berbicara dengan suaminya. Mereka memutuskan memperbaiki roda gerobak dulu dengan Rp300.000, dan menabung untuk gerobak baru.</p>`,
      lesson: 'Dua malam dan selembar kertas cukup untuk menghindari cicilan yang tidak sanggup dibayar.' },
    takeaways: [
      'Tanyakan dulu apakah pinjaman benar-benar diperlukan.',
      'Lihat total rupiah yang dibayar, bukan hanya persen bunganya.',
      'Hitung kemampuan bayar dari sisa uang setelah kebutuhan pokok.',
    ],
    quiz: [
      { q: 'Bunga 0,3% per hari untuk pinjaman Rp1.000.000 selama 30 hari berarti bunganya...', o: [
        ['Rp3.000', 0, 'Itu bunga untuk satu hari. Kalikan dengan 30 hari.'],
        ['Rp90.000', 1, 'Benar. Rp3.000 per hari dikali 30 hari.'],
        ['Rp30.000', 0, 'Coba hitung lagi: 0,3% dari Rp1.000.000 adalah Rp3.000 per hari.']] },
      { q: 'Kemampuan membayar cicilan paling baik dihitung dari...', o: [
        ['Penghasilan penuh sebulan', 0, 'Penghasilan penuh belum dikurangi kebutuhan rumah tangga.'],
        ['Batas pinjaman yang ditawarkan aplikasi', 0, 'Batas dari aplikasi bukan ukuran keuangan rumah tangga Anda.'],
        ['Sisa uang setelah kebutuhan pokok dan utang lain', 1, 'Benar. Itulah uang yang benar-benar tersedia untuk mencicil.']] },
      { q: 'Penawar berkata, “Harus setuju sekarang, besok hangus.” Sebaiknya...', o: [
        ['Ambil waktu, baca, dan hitung dulu', 1, 'Benar. Keputusan yang baik tidak rusak karena menunggu sehari.'],
        ['Segera setuju supaya tidak rugi', 0, 'Tekanan waktu membuat orang melewatkan biaya dan syarat penting.'],
        ['Setuju dulu, baca belakangan', 0, 'Setelah setuju, Anda terikat dengan isi perjanjian itu.']] },
    ],
    refs: ['seojk19', 'pojk22'],
  },
  {
    slug: 'modul-5', file: 'modul-5-melindungi-diri-dan-keluarga.html',
    title: 'Melindungi diri dan keluarga',
    lead: 'Menjaga data, menyikapi tawaran mencurigakan, dan tahu ke mana mencari bantuan.',
    minutes: 7,
    goals: [
      'Menjaga data pribadi di HP',
      'Tahu langkah saat bertemu pinjol yang mencurigakan',
      'Memilih kanal bantuan yang tepat',
    ],
    sections: [
      { h: 'Jaga data di HP Anda', figure: 'permissions', html: `
<ul class="ticks">
<li><strong>Jangan pernah memberikan kode OTP, PIN, atau kata sandi</strong>, termasuk kepada yang mengaku petugas</li>
<li>Jangan sembarangan mengirim foto KTP dan foto diri sambil memegang KTP</li>
<li>Pasang aplikasi hanya dari toko aplikasi resmi, bukan dari berkas yang dikirim lewat chat</li>
<li>Periksa izin aplikasi di menu Pengaturan HP</li>
</ul>
<p class="small"><strong>OTP</strong> adalah kode sekali pakai yang dikirim ke HP Anda. Kode ini ibarat kunci rumah.</p>` },
      { h: 'Saat ada tawaran yang mencurigakan', html: `
<ol class="steps">
<li><strong>Berhenti.</strong> Jangan klik tautan, jangan membalas.</li>
<li><strong>Simpan bukti.</strong> Ambil tangkapan layar pesan dan nomornya.</li>
<li><strong>Cek.</strong> Cari nama perusahaannya lewat kanal resmi OJK.</li>
<li><strong>Blokir dan ceritakan.</strong> Beri tahu keluarga dan tetangga supaya mereka juga waspada.</li>
</ol>` },
      { h: 'Kalau sudah telanjur meminjam', html: `
<p>Tarik napas dulu. Masih ada langkah yang bisa dilakukan:</p>
<ul class="ticks">
<li>Jangan mengambil pinjaman baru untuk menutup yang lama</li>
<li>Catat tanggal, jumlah yang diterima, jumlah yang dibayar, dan nama aplikasinya</li>
<li>Simpan semua pesan, terutama yang berisi ancaman</li>
<li>Cabut izin akses aplikasi di Pengaturan HP</li>
<li>Beri tahu orang terdekat bahwa mereka mungkin dihubungi</li>
<li>Hubungi Kontak 157 untuk bertanya soal keadaan Anda</li>
</ul>
<p>Kewajiban hukum setiap orang bisa berbeda. Situs ini tidak memberi nasihat hukum. Tanyakan kepada OJK atau lembaga bantuan hukum.</p>` },
      { h: 'Kalau ada yang menagih dengan ancaman', html: `
<p>Lembaga keuangan berizin hanya boleh menagih kepada peminjam sendiri, hari Senin sampai Sabtu di luar hari libur nasional, pukul 08.00 sampai 20.00 waktu setempat, kecuali Anda sudah menyetujui waktu atau tempat lain. Ancaman, kekerasan, dan mempermalukan orang dilarang. [[pojk22]]</p>
<p>Kontak darurat juga tidak boleh ditagih. Mereka hanya boleh dihubungi untuk memastikan keberadaan peminjam. [[seojk19]]</p>
<p>Bila Anda merasa terancam, hubungi polisi di <strong>110</strong>. [[polri110]]</p>` },
      { h: 'Ke mana harus melapor?', figure: 'route', html: `
<p>Setiap masalah punya pintunya sendiri. Penjelasan lengkapnya ada di <a href="bantuan.html">halaman Cari Bantuan</a>.</p>` },
    ],
    story: { title: 'Pesan di grup keluarga', html: `
<p>Suatu malam, Sinta mendapat pesan dari nomor asing: “Sepupu Anda punya utang. Bayar sekarang atau fotonya kami sebar.”</p>
<p>Sinta tidak membayar dan tidak memarahi sepupunya. Ia menyimpan pesan itu, lalu menelepon sepupunya dan bertanya dengan tenang, “Kamu baik-baik saja? Ayo kita urus bersama.”</p>
<p>Berdua mereka mengumpulkan bukti, melapor lewat SIPASTI, dan membuat laporan polisi karena ada ancaman.</p>`,
      lesson: 'Sikap tenang tanpa menghakimi membuat orang berani bercerita. Bukti yang tersimpan memudahkan pelaporan.' },
    takeaways: [
      'OTP, PIN, dan kata sandi tidak boleh diberikan kepada siapa pun.',
      'Simpan bukti sebelum memblokir atau menghapus.',
      'Pinjol ilegal ke SIPASTI. Uang telanjur ditransfer ke penipu ke bank dan IASC. Ancaman ke polisi.',
    ],
    quiz: [
      { q: 'Seseorang mengaku petugas dan meminta kode OTP untuk “membatalkan pinjaman”. Anda sebaiknya...', o: [
        ['Memberikan kodenya supaya cepat selesai', 0, 'Dengan kode itu, orang lain bisa masuk ke akun Anda.'],
        ['Memberikan separuh kodenya', 0, 'Kode OTP tidak boleh diberikan sama sekali, sebagian pun jangan.'],
        ['Menolak dan mengakhiri percakapan', 1, 'Benar. Petugas resmi tidak membutuhkan OTP Anda.']] },
      { q: 'Anda baru sadar telah mentransfer “biaya admin” ke penipu. Langkah yang paling mendesak adalah...', o: [
        ['Menunggu beberapa hari, siapa tahu dikembalikan', 0, 'Uang bisa berpindah dalam hitungan menit. Menunggu mengurangi peluang.'],
        ['Segera menghubungi bank dan melapor ke IASC', 1, 'Benar. Semakin cepat dilaporkan, semakin besar peluang dana ditahan.'],
        ['Mengirim uang lagi supaya pinjaman cair', 0, 'Permintaan berikutnya biasanya terus berdatangan.']] },
      { q: 'Sebelum memblokir nomor yang mengancam, sebaiknya Anda...', o: [
        ['Menyimpan tangkapan layar pesan dan nomornya', 1, 'Benar. Bukti ini diperlukan saat melapor.'],
        ['Menghapus semua percakapan', 0, 'Tanpa percakapan itu, Anda kehilangan bukti.'],
        ['Membalas dengan ancaman juga', 0, 'Ini bisa memperburuk keadaan dan tidak membantu laporan Anda.']] },
    ],
    refs: ['pojk22', 'seojk19', 'tagih2026', 'sipasti', 'iasc', 'iascPalsu', 'polri110'],
  },
];
