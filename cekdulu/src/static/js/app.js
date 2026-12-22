// Peningkatan interaktif. Semua isi sudah ada di HTML, jadi halaman tetap berguna tanpa berkas ini.
// Dibungkus sebagai fungsi supaya versi Google Sites bisa menjalankannya lagi setiap ganti halaman.
self.CekMulai = function () {
  'use strict';
  document.documentElement.classList.add('js');
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
  const btn = (text, cls) => { const b = el('button', 'btn ' + (cls || ''), text); b.type = 'button'; return b; };

  /* Pesan yang bisa diperiksa di beranda */
  $$('[data-inspect]').forEach((box) => {
    const notes = $('template', box).content.children, out = $('.clue', box), marks = $$('.mark', box);
    const show = (m) => { marks.forEach((x) => x.removeAttribute('aria-current')); m.setAttribute('aria-current', 'true'); out.replaceChildren(...notes[m.dataset.clue].cloneNode(true).childNodes); };
    marks.forEach((m) => m.addEventListener('click', (e) => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); show(m); }));
    marks[0].setAttribute('aria-current', 'true');
  });

  /* Soal: pilih, periksa, baca penjelasan */
  function setupQuestion(q, onAnswer, retry) {
    const key = $('.key', q), notes = $$('li[data-ok]', key), opts = $$('.opt', q), inputs = $$('input', q);
    const after = $('.after', key), acts = el('p', 'acts'), check = btn('Periksa jawaban', 'main'), again = btn('Coba lagi');
    const fb = el('div'); fb.setAttribute('role', 'status');
    key.hidden = true; check.disabled = true; again.hidden = true;
    acts.append(check, again); q.append(acts, fb);
    const reset = () => {
      q.classList.remove('locked');
      opts.forEach((o) => { o.classList.remove('right', 'wrong'); const t = $('.tag', o); if (t) t.remove(); });
      inputs.forEach((i) => { i.checked = false; i.disabled = false; });
      check.disabled = true; check.hidden = false; again.hidden = true; fb.className = ''; fb.replaceChildren();
    };
    // Peramban bisa mengingat pilihan lama setelah halaman dimuat ulang.
    reset();
    q.addEventListener('change', () => { check.disabled = false; });
    check.addEventListener('click', () => {
      const pick = inputs.findIndex((i) => i.checked);
      if (pick < 0) return;
      const right = notes.findIndex((n) => n.dataset.ok === '1'), ok = pick === right;
      q.classList.add('locked');
      inputs.forEach((i) => { i.disabled = true; });
      const tag = (i, cls, text) => { opts[i].classList.add(cls); $('span', opts[i]).append(el('span', 'tag', text)); };
      tag(right, 'right', ok ? 'Pilihan Anda, tepat' : 'Jawaban yang lebih tepat');
      if (!ok) tag(pick, 'wrong', 'Pilihan Anda');
      fb.className = 'fb' + (ok ? ' good' : '');
      const say = (lead, i) => { const p = el('p'); p.append(el('strong', '', lead + ' '), $('span', notes[i]).textContent); return p; };
      fb.append(say(ok ? 'Tepat.' : 'Belum tepat.', pick));
      if (!ok) fb.append(say('Jawaban yang lebih tepat:', right));
      if (after) fb.append(after.cloneNode(true));
      check.hidden = true; again.hidden = !retry;
      if (retry) again.focus({ preventScroll: true });
      onAnswer(ok, q);
    });
    again.addEventListener('click', () => { reset(); inputs[0].focus(); });
    return reset;
  }

  /* Catatan modul selesai, hanya di peramban ini */
  const KEY = 'cekdulu:modul-selesai';
  const load = () => { try { const v = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(v) ? v : []; } catch { return []; } };
  const save = (v) => { try { v.length ? localStorage.setItem(KEY, JSON.stringify(v)) : localStorage.removeItem(KEY); } catch { /* penyimpanan dimatikan: tidak apa-apa */ } };
  function paint() {
    const done = load(), items = $$('[data-mod]');
    items.forEach((li) => { $('.done', li).hidden = !done.includes(li.dataset.mod); });
    const note = $('[data-progress]');
    if (note) {
      const n = items.filter((li) => done.includes(li.dataset.mod)).length;
      note.hidden = !n;
      $('span', note).textContent = `${n} dari ${items.length} modul sudah dipelajari. Catatan ini hanya ada di peramban ini.`;
    }
  }
  paint();
  const wipe = $('[data-progress] button');
  if (wipe) wipe.addEventListener('click', () => { save([]); paint(); $('#isi').focus(); });

  $$('[data-module-quiz]').forEach((box) => {
    const seen = new Set(), qs = $$('.q', box);
    qs.forEach((q) => setupQuestion(q, () => {
      seen.add(q);
      if (seen.size < qs.length) return;
      const done = load(), id = box.dataset.moduleQuiz;
      if (!done.includes(id)) save(done.concat(id));
      paint();
    }, true));
  });

  /* Skenario dan kuis: satu langkah per layar */
  $$('[data-steps]').forEach((box) => {
    const steps = $$('[data-step]', box), end = $('[data-end]', box), isQuiz = box.hasAttribute('data-quiz'), noun = box.dataset.steps;
    let at = 0, answers = [];
    const prog = el('div', 'prog'); prog.append(el('i'));
    prog.setAttribute('role', 'progressbar'); prog.setAttribute('aria-label', 'Kemajuan'); prog.setAttribute('aria-valuemin', '0'); prog.setAttribute('aria-valuemax', String(steps.length));
    steps[0].before(prog);
    const nav = el('p', 'acts stepnav'), back = btn('Sebelumnya'), next = btn('', 'main');
    nav.append(back, next); end.before(nav);

    const resets = steps.map((s, i) => setupQuestion($('.q', s), (ok, q) => {
      answers[i] = { ok, topic: q.dataset.topic }; draw(); next.focus({ preventScroll: true });
    }, false));

    function draw() {
      const over = at === steps.length;
      steps.forEach((s, i) => { s.hidden = i !== at; });
      end.hidden = !over; nav.hidden = over;
      const n = answers.filter(Boolean).length;
      prog.setAttribute('aria-valuenow', String(n)); prog.firstChild.style.setProperty('--p', n / steps.length);
      back.hidden = at === 0;
      next.hidden = !over && !answers[at];
      next.textContent = at === steps.length - 1 ? 'Lihat hasil' : `${noun} berikutnya`;
    }
    function go(i) {
      at = i; if (at === steps.length) finish(); draw();
      const s = steps[at] || end, h = $('h2,legend', s);
      h.tabIndex = -1; h.focus({ preventScroll: true });
      box.scrollIntoView({ block: 'start' });
    }
    function finish() {
      const good = answers.filter((a) => a.ok).length, total = steps.length;
      if (!isQuiz) { $('[data-score]', end).textContent = `Pada ${good} dari ${total} skenario, pilihan pertama Anda adalah yang paling aman.`; return; }
      $('[data-score]', end).textContent = `${good} dari ${total} jawaban tepat`;
      const weak = [];
      $$('[data-topic]', $('.topics', end)).forEach((li) => {
        const mine = answers.filter((a) => a.topic === li.dataset.topic), ok = mine.filter((a) => a.ok).length, full = ok === mine.length;
        li.className = full ? 'strong' : 'weak';
        $('[data-r]', li).textContent = full ? 'Sudah dipahami' : ok ? 'Sebagian dipahami' : 'Perlu dipelajari lagi';
        $('a', li).hidden = full;
        if (!full) weak.push($('b', li).textContent.toLowerCase());
      });
      const list = weak.length > 1 ? `${weak.slice(0, -1).join(', ')} dan ${weak[weak.length - 1]}` : weak[0];
      $('[data-verdict]', end).textContent = !weak.length
        ? 'Anda bisa mengenali tanda, menghitung biaya, dan memilih kanal bantuan. Langkah berikutnya: ceritakan kepada satu orang di rumah atau di tempat kerja.'
        : good >= 7
          ? `Anda sudah punya bekal yang kuat. Yang masih bisa diperdalam: ${list}.`
          : good >= 4
            ? `Anda sudah memahami sebagian dasarnya. Supaya lebih siap menghadapi tawaran sungguhan, pelajari lagi: ${list}.`
            : `Ini titik awal yang baik. Pelajari modulnya pelan-pelan, mulai dari yang paling atas: ${list}. Setelah itu, coba lagi.`;
    }
    next.addEventListener('click', () => go(at + 1));
    back.addEventListener('click', () => go(at - 1));
    $('[data-restart]', end).addEventListener('click', () => { answers = []; resets.forEach((r) => r()); go(0); });
    draw();
  });

  /* Daftar periksa */
  $$('[data-check]').forEach((form) => {
    const sets = $$('.ck', form), err = $('[data-err]', form), res = $('[data-result]');
    const val = (f) => { const c = $('input:checked', f); return c && c.value; };
    const paintWhy = (f) => { const v = val(f); $('.why', f).hidden = !v || v === 'ya'; $('.why b', f).textContent = 'Yang bisa dilakukan:'; };
    form.reset(); sets.forEach(paintWhy);
    form.addEventListener('change', (e) => { paintWhy(e.target.closest('.ck')); err.hidden = true; res.hidden = true; });
    form.addEventListener('reset', () => setTimeout(() => { sets.forEach(paintWhy); err.hidden = true; res.hidden = true; }));
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const empty = sets.filter((f) => !val(f));
      if (empty.length) {
        err.textContent = `Masih ada ${empty.length} pertanyaan yang belum dijawab. Pilih “Tidak yakin” kalau ragu.`; err.hidden = false;
        $('input', empty[0]).focus(); return;
      }
      const todo = sets.filter((f) => val(f) !== 'ya'), key = todo.filter((f) => f.hasAttribute('data-key'));
      const [cls, title, msg] = key.length
        ? ['stop', 'Sebaiknya jangan setuju dulu', `Ada ${todo.length} hal yang belum jelas, dan ${key.length} di antaranya sangat menentukan. Lengkapi dulu sebelum memberi data atau menandatangani apa pun.`]
        : todo.length
          ? ['wait', 'Hampir lengkap', `Hal-hal utama sudah Anda periksa. Masih ada ${todo.length} hal yang sebaiknya diperjelas sebelum memutuskan.`]
          : ['fine', 'Informasi Anda sudah lengkap', 'Anda sudah memeriksa hal-hal penting. Ini tidak berarti layanannya pasti aman atau legal. Simpan salinan perjanjian, dan ingat bahwa Anda tetap boleh berkata tidak.'];
      res.className = 'result ' + cls; $('h2', res).textContent = title; $('[data-msg]', res).textContent = msg;
      const ul = el('ul');
      key.concat(todo.filter((f) => !key.includes(f))).forEach((f) => {
        const li = el('li'), a = $('.why a', f);
        li.append(el('b', '', $('legend', f).textContent.replace(/^\d+\.\s*/, '')), $('.why span', f).textContent);
        if (a) li.append(' ', a.cloneNode(true));
        ul.append(li);
      });
      $('[data-todo]', res).replaceChildren(...(todo.length ? [el('h3', '', 'Yang perlu dilengkapi'), ul] : []));
      res.hidden = false; res.focus({ preventScroll: true }); res.scrollIntoView({ block: 'start' });
    });
  });

  /* Kalkulator */
  $$('[data-calc]').forEach((form) => {
    const C = self.CekCalc, out = $('[data-out]'), ids = ['pokok', 'bunga', 'biaya', 'lama', 'sisa'];
    const f = (id) => $('#' + id);
    const num = (n, d) => n.toLocaleString('id-ID', { maximumFractionDigits: d });
    const read = () => ({
      pokok: C.parseRupiah(f('pokok').value), biaya: C.parseRupiah(f('biaya').value || '0'), sisa: C.parseRupiah(f('sisa').value),
      bunga: C.parsePercent(f('bunga').value), lama: C.parseRupiah(f('lama').value),
      bungaPer: f('bungaPer').value, lamaUnit: f('lamaUnit').value, cara: $('input[name=cara]:checked', form).value,
    });
    function run(focus) {
      const v = read(), errs = C.validate(v);
      // Pesan salah baru muncul setelah "Hitung" ditekan. Kalau muncul saat pindah isian,
      // tombolnya bergeser tepat ketika ditekan dan ketukannya meleset.
      ids.forEach((id) => { if (errs[id] && !focus) return; $(`#${id}-e`).textContent = errs[id] || ''; f(id).setAttribute('aria-invalid', String(!!errs[id])); });
      const bad = ids.filter((id) => errs[id]);
      out.classList.toggle('stale', bad.length > 0);
      if (bad.length) { $('[data-say]').replaceChildren(el('li', 'warn', 'Ada isian yang perlu diperbaiki. Tekan “Hitung” untuk melihat yang mana.')); if (focus) f(bad[0]).focus(); return; }
      const r = C.compute(v), top = Math.max(r.total, r.terima);
      for (const k of ['terima', 'total', 'biaya']) $(`[data-v=${k}]`).textContent = C.rp(r[k]);
      for (const k of ['terima', 'total']) $(`[data-b=${k}]`).style.setProperty('--w', `${(r[k] / top) * 100}%`);
      const say = [el('li', '', `Untuk setiap Rp100.000 yang Anda terima, biayanya sekitar ${C.rp(r.per100)}.`),
        el('li', '', `Rata-rata biayanya ${num(r.perDayPct, 3)}% dari jumlah pinjaman per hari.`)];
      if (r.cicilan) say.push(el('li', '', `Kalau dicicil rata setiap bulan, sekitar ${C.rp(r.cicilan)} per bulan.`));
      if (v.sisa !== null) {
        const need = r.cicilan || r.total, over = need > v.sisa, what = r.cicilan ? 'Cicilan per bulan' : 'Total yang harus dibayar';
        say.push(el('li', over ? 'warn' : '', over ? `${what} ${C.rp(need - v.sisa)} lebih besar dari sisa uang Anda sebulan. Pinjaman ini kemungkinan memberatkan.`
          : `${what} masih di bawah sisa uang Anda. Setelah membayar, sisanya ${C.rp(v.sisa - need)}. Pikirkan juga keperluan mendadak.`));
      }
      $('[data-say]').replaceChildren(...say);
      const row = (a, b) => { const tr = el('tr'), th = el('th', '', a); th.scope = 'row'; tr.append(th, el('td', '', b)); return tr; };
      const lama = v.bungaPer === v.lamaUnit ? `${v.lama} ${v.lamaUnit}` : `${num(r.periods, 2)} ${v.bungaPer}`;
      $('[data-steps-t]').replaceChildren(row(`Bunga: ${num(v.bunga, 4)}% × ${C.rp(v.pokok)} × ${lama}`, C.rp(r.bunga)),
        row(v.cara === 'potong' ? 'Biaya tambahan, dipotong di depan' : 'Biaya tambahan, masuk ke tagihan', C.rp(v.biaya)));
    }
    form.addEventListener('submit', (e) => { e.preventDefault(); run(true); if (matchMedia('(max-width:860px)').matches && !out.classList.contains('stale')) out.scrollIntoView({ block: 'start' }); });
    form.addEventListener('change', () => run(false));
    ['pokok', 'biaya', 'sisa'].forEach((id) => f(id).addEventListener('blur', () => { const n = C.parseRupiah(f(id).value); if (n !== null && !Number.isNaN(n)) f(id).value = C.rp(n).slice(2); }));
    $('[data-reset]', form).addEventListener('click', () => { form.reset(); run(false); });
    run(false);
  });

  /* Periksa pesan */
  $$('[data-scan]').forEach((box) => {
    const { rules, scan } = self.CekPesan, form = $('form', box), ta = $('textarea', box), out = $('[data-scan-out]', box);
    const eg = $('[data-eg]', box), clear = () => { out.hidden = true; eg.hidden = false; };
    function run() {
      const text = ta.value.trim();
      if (!text) { clear(); ta.focus(); return; }
      const hits = scan(text), order = [...new Set(hits.map((h) => h.rule))].sort((a, b) => a - b), marked = $('[data-marked]', out);
      marked.replaceChildren(); let at = 0;
      hits.forEach((h) => {
        const m = el('mark', '', text.slice(h.start, h.end)); m.append(el('sup', '', String(order.indexOf(h.rule) + 1)));
        marked.append(text.slice(at, h.start), m); at = h.end;
      });
      marked.append(text.slice(at));
      $('h2', out).textContent = order.length ? `Ada ${order.length} hal yang perlu diperiksa` : 'Tidak ada kata yang kami kenali';
      $('[data-lead]', out).textContent = order.length ? 'Angka pada stabilo cocok dengan penjelasan di bawah.' : 'Ini tidak berarti pesannya aman. Penipu bisa memakai kata-kata lain.';
      $('[data-found]', out).replaceChildren(...order.map((k) => {
        const li = el('li'), a = el('a', '', rules[k].link[1]); a.href = rules[k].link[0];
        li.append(el('b', '', rules[k].name), rules[k].why + ' ', a); return li;
      }));
      const has = (id) => order.some((k) => rules[k].id === id), a = $('[data-next-a]', out);
      const [t, href] = has('ancam') ? ['Simpan pesan ini sebagai bukti. Kalau Anda merasa terancam, hubungi polisi di 110.', 'bantuan.html#penagihan']
        : has('dulu') || has('rahasia') ? ['Jangan kirim uang, kode, atau data. Kalau sudah telanjur, segera hubungi bank Anda.', 'bantuan.html#tertipu']
          : ['Jangan balas dulu. Tanyakan nama perusahaannya ke OJK 157 atau WhatsApp 081 157 157 157.', 'bantuan.html#cek-izin'];
      $('[data-next-t]', out).textContent = t; a.href = href;
      out.hidden = false; eg.hidden = true; out.focus({ preventScroll: true });
      if (matchMedia('(max-width:860px)').matches) out.scrollIntoView({ block: 'start' });
    }
    form.addEventListener('submit', (e) => { e.preventDefault(); run(); });
    ta.addEventListener('input', clear);
    $('[data-clear]', form).addEventListener('click', () => { ta.value = ''; clear(); ta.focus(); });
    $$('[data-sample]', form).forEach((b) => b.addEventListener('click', () => { ta.value = b.dataset.sample; run(); }));
  });

  /* Dengarkan: hanya muncul bila perangkat punya suara bahasa Indonesia */
  const synth = self.speechSynthesis;
  if (synth) synth.cancel();
  $$('[data-read]').forEach((art) => {
    if (!synth || !self.SpeechSynthesisUtterance) return;
    const voice = () => { const v = synth.getVoices().filter((x) => /^(id|in)([-_]|$)/i.test(x.lang)); return v.find((x) => x.localService) || v[0]; };
    const bar = el('div', 'listen'), play = btn('Dengarkan modul ini', 'main'), stop = btn('Berhenti'); let made = false, run = 0, at = 0, on = false;
    const parts = $$('h2,h3,p,li,dt,dd', art).filter((n) => !n.closest('.quiz,.src,.acts,figure,nav,table') && !$('p,li,h3', n));
    const mark = (n) => { $$('.reading', art).forEach((x) => x.classList.remove('reading')); if (n) n.classList.add('reading'); };
    const label = () => { play.textContent = on ? 'Jeda' : at ? 'Lanjutkan' : 'Dengarkan modul ini'; stop.hidden = !on && !at; };
    const halt = (zero) => { run++; on = false; if (zero) at = 0; synth.cancel(); mark(); label(); };
    function speak() {
      if (at >= parts.length) { halt(true); return; }
      const id = run, n = parts[at], c = n.cloneNode(true); $$('.cite', c).forEach((x) => x.remove());
      const u = new SpeechSynthesisUtterance(c.textContent.replace(/Rp([\d.]+)/g, (_, d) => `${d.replace(/\./g, '')} rupiah`).trim());
      u.voice = voice(); u.lang = 'id-ID'; u.rate = 0.95;
      u.onend = () => { if (id === run) { at++; speak(); } };
      u.onerror = () => { if (id === run) halt(false); };
      mark(n); const r = n.getBoundingClientRect();
      if (r.top < 0 || r.bottom > innerHeight) n.scrollIntoView({ block: 'center' });
      synth.speak(u);
    }
    play.addEventListener('click', () => { if (on) { halt(false); return; } run++; on = true; label(); speak(); });
    stop.addEventListener('click', () => { halt(true); play.focus(); });
    const show = () => { if (made || !voice()) return; made = true; bar.append(play, stop); label(); art.prepend(bar); };
    show(); synth.addEventListener?.('voiceschanged', show);
    addEventListener('pagehide', () => synth.cancel());
  });

  $$('[data-print]').forEach((b) => b.addEventListener('click', () => window.print()));
};
self.CekMulai();
