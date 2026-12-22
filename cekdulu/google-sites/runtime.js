// Pemindah halaman untuk versi satu berkas. Semua halaman ada di <template>, jadi tidak perlu hosting.
// Bingkai Google Sites bisa membatasi formulir, riwayat, dan penyimpanan; tidak satu pun wajib di sini.
(function () {
  const main = document.getElementById('isi'), menu = document.querySelector('.menu');
  const page = (f) => document.querySelector('template[data-page="' + f + '"]');
  function show(file, hash) {
    const t = page(file); if (!t) return;
    document.body.className = t.dataset.cls; main.replaceChildren(t.content.cloneNode(true));
    const on = file.startsWith('modul-') ? 'belajar.html' : file;
    document.querySelectorAll('.top nav a').forEach((a) => { if (a.getAttribute('href') === on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    menu.open = false; self.CekMulai();
    const at = hash && document.getElementById(hash);
    if (at) at.scrollIntoView(); else { scrollTo(0, 0); main.focus({ preventScroll: true }); }
  }
  let now = 'index.html';
  const open = (file, hash) => { now = file; show(file, hash); try { history.pushState({ file, hash }, ''); } catch { /* riwayat dibatasi: menu tetap berfungsi */ } };
  addEventListener('popstate', (e) => { const s = e.state || { file: 'index.html' }; now = s.file || 'index.html'; show(now, s.hash); });
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (a) {
      const u = a.getAttribute('href');
      if (/^(https?:|mailto:|tel:)/.test(u)) { a.target = '_blank'; a.rel = 'noopener'; return; }
      if (e.defaultPrevented) return; // sudah ditangani, misalnya stabilo di beranda
      e.preventDefault();
      const [f, h] = u.split('#');
      if (!f || f === now) { const n = h && document.getElementById(h); if (n) { n.scrollIntoView(); if (n === main) main.focus(); } else scrollTo(0, 0); } else open(f, h);
      return;
    }
    // Bingkai tanpa izin formulir tidak mengirim "submit", jadi kirim sendiri.
    const b = e.target.closest('form button:not([type]),form button[type=submit]');
    if (b) { e.preventDefault(); b.form.dispatchEvent(new Event('submit', { cancelable: true })); }
  });
})();
