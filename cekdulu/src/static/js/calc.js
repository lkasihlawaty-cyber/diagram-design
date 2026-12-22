// Hitungan murni, tanpa DOM, supaya bisa diuji dari Node (test/calc.test.mjs).
(function (root) {
  // "Rp1.000.000", "1000000", dan "1.000.000,00" diterima. Selain itu NaN; kosong = null.
  function parseRupiah(text) {
    const s = String(text).trim().replace(/^rp\.?\s*/i, '').replace(/\s/g, '').replace(/,00$|,-$/, '');
    if (!s) return null;
    if (/^\d+$/.test(s) || /^\d{1,3}([.,]\d{3})+$/.test(s)) return Number(s.replace(/[.,]/g, ''));
    return NaN;
  }
  // Koma atau titik sebagai tanda desimal: "0,3" dan "0.3".
  function parsePercent(text) {
    const s = String(text).trim().replace('%', '').trim();
    if (!s) return null;
    return /^\d+([.,]\d+)?$/.test(s) ? Number(s.replace(',', '.')) : NaN;
  }

  const DAYS = { hari: 1, bulan: 30, tahun: 365 };
  const rp = (n) => (n < 0 ? '-' : '') + 'Rp' + String(Math.abs(Math.round(n))).replace(/\B(?=(\d{3})+$)/g, '.');

  function validate(v) {
    const e = {};
    const money = (k, min, max, req) => {
      if (v[k] === null) { if (req) e[k] = 'Isi jumlahnya dulu.'; }
      else if (Number.isNaN(v[k])) e[k] = 'Tulis dengan angka saja, misalnya 1.000.000.';
      else if (v[k] < min) e[k] = `Paling sedikit ${rp(min)}.`;
      else if (v[k] > max) e[k] = `Paling banyak ${rp(max)}.`;
    };
    money('pokok', 10000, 1e9, true);
    money('biaya', 0, 1e9, true);
    money('sisa', 0, 1e9, false);
    if (v.bunga === null) e.bunga = 'Isi persen bunganya. Tulis 0 kalau tidak ada.';
    else if (Number.isNaN(v.bunga)) e.bunga = 'Tulis dengan angka saja, misalnya 0,3.';
    else if (v.bunga > 1000) e.bunga = 'Paling besar 1.000%. Periksa lagi angkanya.';
    const max = v.lamaUnit === 'bulan' ? 360 : 3650;
    if (v.lama === null) e.lama = 'Isi lama pinjamannya dulu.';
    else if (!Number.isInteger(v.lama) || v.lama < 1) e.lama = 'Tulis angka bulat, paling sedikit 1.';
    else if (v.lama > max) e.lama = `Paling lama ${String(max).replace(/\B(?=(\d{3})+$)/g, '.')} ${v.lamaUnit}.`;
    if (!e.pokok && !e.biaya && v.cara === 'potong' && v.biaya >= v.pokok) e.biaya = 'Potongan harus lebih kecil dari jumlah pinjaman.';
    return e;
  }

  function compute(v) {
    // Satuan yang sama tidak lewat hari, supaya "1% per bulan × 3 bulan" tepat 3%;
    // 12 bulan dihitung tepat satu tahun.
    const periods = v.bungaPer === v.lamaUnit ? v.lama
      : v.bungaPer === 'tahun' && v.lamaUnit === 'bulan' ? v.lama / 12
        : (v.lama * DAYS[v.lamaUnit]) / DAYS[v.bungaPer];
    const days = v.lama * DAYS[v.lamaUnit];
    const bunga = Math.round((v.pokok * v.bunga * periods) / 100);
    const terima = v.cara === 'potong' ? v.pokok - v.biaya : v.pokok;
    const total = v.pokok + bunga + (v.cara === 'tambah' ? v.biaya : 0);
    const biaya = total - terima;
    const months = days / 30;
    return {
      periods, days, bunga, terima, total, biaya,
      per100: Math.round((biaya / terima) * 100000),
      perDayPct: (biaya / v.pokok / days) * 100,
      // Di bawah dua bulan, tagihan dianggap dibayar sekaligus.
      cicilan: months >= 2 ? Math.round(total / months) : null,
    };
  }
  const api = { parseRupiah, parsePercent, validate, compute, rp };
  if (typeof module === 'object' && module.exports) module.exports = api; else root.CekCalc = api;
})(typeof self !== 'undefined' ? self : globalThis);
