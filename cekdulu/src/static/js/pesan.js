// Mencari kata-kata yang perlu diperiksa dalam sebuah pesan. Murni, tanpa DOM, tanpa jaringan
// (diuji di test/pesan.test.mjs). Ini pencocokan kata, bukan penilaian legal atau ilegal.
(function (root) {
  const T = 'modul-2-mengenali-tanda-tanda.html#tanda-';
  const rules = [
    { id: 'ancam', name: 'Ancaman atau mempermalukan', eg: 'sebar foto, hubungi semua kontak, permalukan',
      why: 'Menagih dengan ancaman atau menyebarkan data tidak diperbolehkan, siapa pun penagihnya. Simpan pesannya sebagai bukti.', link: ['bantuan.html#penagihan', 'Langkah kalau diancam'],
      re: /\b(?:(?:kami |saya |akan |di)?(?:sebar(?:kan|luaskan)?|viralkan)\s+(?:\S+\s+){0,2}?(?:foto|data|ktp|aib|wajah|identitas)\S*|(?:foto|data|ktp|aib|wajah|identitas)\s+(?:\S+\s+){0,3}?(?:di)?(?:sebar(?:kan|luaskan)?|viralkan)|(?:hubungi|telepon|kabari|kirim ke|teror)\s+(?:semua|seluruh)\s+(?:kontak|keluarga|teman|tetangga)\S*|(?:di)?permalukan|(?:ku|di)?bunuh|(?:di)?santet|tanggung akibatnya)\b/gi },
    { id: 'dulu', name: 'Diminta membayar lebih dulu', eg: 'transfer biaya admin, bayar deposit, biaya pencairan',
      why: 'Meminta transfer sebelum pinjaman cair adalah pola penipuan yang umum. Jangan kirim uang apa pun.', link: ['bantuan.html#tertipu', 'Kalau uang telanjur dikirim'],
      re: /\b(?:(?:transfer|tf|bayar|kirim|setor)\s+(?:dulu\s+)?(?:\S+\s+){0,2}?(?:biaya|admin|deposit|jaminan|dp|materai|pajak)(?:\s+(?:admin(?:istrasi)?|pencairan|aktivasi|asuransi))?|biaya\s+(?:pencairan|aktivasi|pembukaan blokir)|(?:rekening|rek\.?|norek)\s+(?:\S+\s+){0,2}?pribadi)\b/gi },
    { id: 'rahasia', name: 'Meminta data rahasia', eg: 'kode OTP, PIN, kata sandi, foto KTP',
      why: 'Kode OTP, PIN, dan kata sandi tidak boleh diberikan kepada siapa pun. Foto KTP bisa dipakai orang lain untuk meminjam atas nama Anda.', link: ['modul-5-melindungi-diri-dan-keluarga.html', 'Cara menjaga data pribadi'], guard: true,
      re: /\b(?:(?:kode\s+)?otp|kode\s+(?:verifikasi|rahasia)|pin\s+(?:atm|anda|kamu|kakak|m-?banking)|kata\s+sandi|password|cvv|(?:foto|selfie|kirim)\s+(?:\S+\s+)?(?:ktp|kk|buku tabungan))\b/gi },
    { id: 'akses', name: 'Meminta akses isi HP', eg: 'izinkan akses kontak, buka galeri',
      why: 'Pindar berizin hanya boleh mengakses kamera, mikrofon, dan lokasi. Kontak dan galeri foto tidak perlu untuk menilai pinjaman.', link: [T + 4, 'Pelajari tanda ini'],
      re: /\b(?:(?:izin(?:kan)?|beri(?:kan)?|buka|aktifkan)\s+(?:\S+\s+){0,2}?(?:akses|kontak|galeri)(?:\s+(?:kontak|galeri|foto|sms|pesan))?(?:\s*(?:&|dan|,)\s*(?:kontak|galeri|foto|sms|pesan))*|akses\s+(?:ke\s+)?(?:kontak|galeri|foto|sms))\b/gi },
    { id: 'janji', name: 'Janji yang terlalu indah', eg: 'pasti cair, cair 5 menit, tanpa syarat',
      why: 'Pemberi pinjaman yang bertanggung jawab menilai kemampuan bayar dulu. Tidak ada pinjaman yang pasti disetujui.', link: [T + 7, 'Pelajari tanda ini'],
      re: /\b(?:(?:pasti|dijamin|langsung|auto|100%)\s+(?:cair|acc|disetujui|diterima|lolos)|(?:cair|acc)\s+(?:\S+\s+){0,2}?\d+\s*(?:menit|mnt|jam|detik)|tanpa\s+(?:syarat|survei|survey|verifikasi|bi\s*checking|slik|ribet|tolak)|(?:anda|kamu|kakak|nomor anda)\s+(?:telah\s+)?terpilih|galbay aman)\b/gi },
    { id: 'biaya', name: 'Biaya yang tidak masuk akal atau tidak jelas', eg: 'bunga 0%, tanpa bunga, biaya dijelaskan nanti',
      why: 'Setiap pinjaman punya biaya. Tanyakan total rupiah yang diterima dan total yang harus dibayar, secara tertulis.', link: ['kalkulator.html', 'Hitung biaya sebenarnya'],
      re: /(?:\bbunga\s+(?:hanya\s+|cuma\s+)?0(?:[.,]0+)?\s*%|\b(?:tanpa|bebas|gratis)\s+(?:bunga|biaya)\b|\bbiaya\s+(?:\S+\s+){0,2}?(?:setelah cair|nanti|belakangan)\b)/gi },
    { id: 'resmi', name: 'Mengaku resmi', eg: 'resmi OJK, terdaftar OJK, berizin',
      why: 'Siapa pun bisa menulis “resmi”. Cocokkan nama perusahaannya huruf demi huruf di daftar OJK, atau tanyakan ke 157.', link: ['bantuan.html#cek-izin', 'Cara mengecek izin'],
      re: /\b(?:(?:resmi|terdaftar|berizin|diawasi|legal|izin)\s+(?:(?:di|oleh|dan|dari|resmi|diawasi|terdaftar|berizin)\s+)*ojk|berizin|terdaftar|resmi|legal)\b/gi },
    { id: 'tautan', name: 'Tautan atau aplikasi kiriman', eg: 'klik tautan, pasang aplikasi, berkas .apk',
      why: 'Jangan dibuka, termasuk yang namanya mirip OJK atau bank. Cari sendiri alamat resminya.', link: [T + 6, 'Pelajari tanda ini'],
      re: /(?:https?:\/\/[^\s]+|\b(?:[a-z0-9-]+\.)+(?:com|id|net|org|xyz|top|site|online|link|info|me|ly|app|vip|club|shop|cc|example)\b(?:\/[^\s]*)?|\b[\w-]+\.apk\b|\b(?:klik|pasang|instal|install|unduh|download)\s+(?:(?:link|tautan|aplikasi|apk)(?:nya)?|di\s*sini)\b)/gi },
    { id: 'buru', name: 'Membuat Anda terburu-buru', eg: 'hanya hari ini, segera, kuota terbatas',
      why: 'Tekanan waktu membuat orang tidak sempat memeriksa. Tawaran yang baik masih akan ada besok.', link: [T + 6, 'Pelajari tanda ini'],
      re: /\b(?:(?:hanya|khusus|terakhir|cuma)\s+(?:untuk\s+)?hari ini|hari ini (?:saja|terakhir)|(?:kuota|slot|promo|waktu)\s+(?:sangat\s+)?terbatas|segera|buruan|sekarang juga|sebelum (?:hangus|kehabisan))\b/gi },
  ];
  // "Jangan berikan OTP kepada siapa pun" adalah nasihat baik, bukan permintaan data.
  const advice = /\b(?:jangan|dilarang)\s+(?:pernah\s+)?(?:mem|men|meng)?(?:beri|kirim|girim|bagi|sebut|sebar)\S*\s+(?:[^\s.!?]+\s+){0,5}$/i;

  function scan(text) {
    const hits = [];
    rules.forEach((r, k) => {
      for (const m of text.matchAll(r.re)) {
        if (r.guard && advice.test(text.slice(Math.max(0, m.index - 90), m.index))) continue;
        const end = m.index + m[0].replace(/[.,!?)]+$/, '').length;
        hits.push({ start: m.index, end, rule: k });
      }
    });
    // Bila dua kecocokan tumpang tindih, yang lebih dulu dan lebih panjang dipakai.
    hits.sort((a, b) => a.start - b.start || b.end - a.end || a.rule - b.rule);
    const out = []; let last = 0;
    for (const h of hits) if (h.start >= last) { out.push(h); last = h.end; }
    return out;
  }
  root.CekPesan = { rules, scan };
})(globalThis);
