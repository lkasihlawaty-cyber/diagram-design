// Uji perilaku di peramban sungguhan. Perlu Playwright. Selesai dalam beberapa detik.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { scenarios, quiz, checklist } from '../src/content/practice.mjs';
import { modules } from '../src/content/modules.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const dist = new URL('../dist/', import.meta.url);
const port = 4199, base = `http://127.0.0.1:${port}/`;
const server = spawn(process.execPath, [new URL('../serve.mjs', import.meta.url).pathname], { env: { ...process.env, PORT: port } });
await once(server.stdout, 'data');
const browser = await chromium.launch();
const errors = [];
const open = async (ctx, f) => { const p = await ctx.newPage(); p.on('pageerror', (e) => errors.push(`${f}: ${e.message}`)); p.on('requestfailed', (r) => errors.push(`${f}: ${r.url()}`)); p.on('request', (r) => { if (!r.url().startsWith(base)) errors.push(`${f}: permintaan ke luar ${r.url()}`); }); await p.goto(base + f); return p; };
const right = (q) => q.o.findIndex((o) => o[1]);
const wrong = (q) => q.o.findIndex((o) => !o[1]);
const ctx = () => browser.newContext({ viewport: { width: 390, height: 800 }, reducedMotion: 'reduce' });
const answer = async (box, i) => { await box.locator('.opt').nth(i).click(); await box.getByRole('button', { name: 'Periksa jawaban' }).click(); };

const tests = {
  async 'skenario: setiap pilihan di setiap skenario dijelaskan'() {
    const c = await ctx();
    const most = Math.max(...scenarios.map((s) => s.o.length));
    for (let k = 0; k < most; k++) {
      const p = await open(c, 'skenario.html'); let good = 0;
      for (const [i, s] of scenarios.entries()) {
        const step = p.locator('[data-step]').nth(i), pick = Math.min(k, s.o.length - 1), ok = pick === right(s);
        assert.equal(await p.locator('[data-step]:visible').count(), 1);
        assert.equal(await p.locator('.stepnav .main').isVisible(), false);
        await answer(step, pick); good += ok;
        const fb = await step.locator('.fb').innerText();
        assert.ok(fb.startsWith(ok ? 'Tepat.' : 'Belum tepat.')); assert.ok(fb.includes(s.o[pick][2]) && fb.includes(s.o[right(s)][2]) && fb.includes(s.safer)); for (const x of s.signs) assert.ok(fb.includes(x));
        await p.locator('.stepnav .main').click();
      }
      assert.match(await p.locator('[data-score]').innerText(), new RegExp(`^Pada ${good} dari 6 skenario`));
      await p.getByRole('button', { name: 'Ulangi skenario' }).click();
      assert.equal(await p.locator('[data-step]').first().isVisible(), true); assert.equal(await p.locator('.fb').count(), 0);
      await p.close();
    }
  },
  async 'kuis: nilai, topik, dan ulangi'() {
    const c = await ctx(), p = await open(c, 'kuis.html');
    const play = async (choose) => { for (const [i, q] of quiz.entries()) { await answer(p.locator('[data-step]').nth(i), choose(q, i)); await p.locator('.stepnav .main').click(); } };
    await play(right);
    assert.equal(await p.locator('[data-score]').innerText(), '10 dari 10 jawaban tepat'); assert.equal(await p.locator('.topics .strong').count(), 5); assert.equal(await p.locator('.topics a:visible').count(), 0);
    await p.getByRole('button', { name: 'Ulangi kuis' }).click(); await play(wrong);
    assert.equal(await p.locator('[data-score]').innerText(), '0 dari 10 jawaban tepat'); assert.equal(await p.locator('.topics a:visible').count(), 5);
    await p.getByRole('button', { name: 'Ulangi kuis' }).click(); await play((q, i) => (i === 0 || q.topic === 'hitung' ? wrong(q) : right(q)));
    assert.equal(await p.locator('[data-score]').innerText(), '7 dari 10 jawaban tepat');
    assert.match(await p.locator('.topics li[data-topic=dasar]').innerText(), /Sebagian/); assert.match(await p.locator('.topics li[data-topic=hitung]').innerText(), /Perlu dipelajari/);
    assert.match(await p.locator('[data-verdict]').innerText(), /dasar pinjaman online dan menghitung dan menimbang/);
  },
  async 'kuis: kembali ke soal sebelumnya tidak mengubah jawaban'() {
    const c = await ctx(), p = await open(c, 'kuis.html');
    await answer(p.locator('[data-step]').nth(0), right(quiz[0])); await p.locator('.stepnav .main').click();
    await p.getByRole('button', { name: 'Sebelumnya' }).click();
    assert.equal(await p.locator('[data-step]').nth(0).locator('.fb').isVisible(), true); assert.equal(await p.locator('[data-step]').nth(0).locator('input:enabled').count(), 0);
  },
  async 'daftar periksa: belum lengkap, berhenti, hampir, lengkap'() {
    const c = await ctx(), p = await open(c, 'cek-sebelum-pinjam.html'), go = () => p.getByRole('button', { name: 'Lihat hasil' }).click();
    const set = (id, v) => p.locator(`[data-id=${id}] label:has([value=${v}])`).click();
    await go(); assert.match(await p.locator('[data-err]').innerText(), /9 pertanyaan/); assert.equal(await p.locator('[data-result]').isVisible(), false);
    for (const x of checklist) await set(x.id, 'ya');
    await go(); assert.match(await p.locator('[data-result]').innerText(), /sudah lengkap[\s\S]*tidak berarti layanannya pasti aman/);
    await set('waktu', 'ragu'); assert.equal(await p.locator('[data-result]').isVisible(), false); await go(); assert.match(await p.locator('[data-result]').innerText(), /Hampir lengkap/);
    await set('izin', 'belum'); await go(); assert.match(await p.locator('[data-result]').innerText(), /jangan setuju dulu/); assert.equal(await p.locator('[data-result] li').count(), 2);
    await p.getByRole('button', { name: 'Kosongkan' }).click(); await p.waitForTimeout(50); assert.equal(await p.locator('.ck input:checked').count(), 0); assert.equal(await p.locator('.why:visible').count(), 0);
  },
  async 'kalkulator: hitungan, salah isi, pulih'() {
    const c = await ctx(), p = await open(c, 'kalkulator.html'), go = () => p.getByRole('button', { name: 'Hitung' }).click(), v = (k) => p.locator(`[data-v=${k}]`).innerText();
    assert.equal(await v('biaya'), 'Rp140.000');
    await p.fill('#pokok', '2000000'); await p.fill('#bunga', '2'); await p.selectOption('#bungaPer', 'bulan'); await p.fill('#lama', '6'); await p.selectOption('#lamaUnit', 'bulan'); await p.fill('#sisa', '300.000'); await go();
    assert.deepEqual([await v('terima'), await v('total'), await v('biaya')], ['Rp1.950.000', 'Rp2.240.000', 'Rp290.000']);
    assert.match(await p.locator('[data-say]').innerText(), /Rp373.333 per bulan[\s\S]*Rp73.333 lebih besar/);
    await p.fill('#pokok', 'satu juta'); await p.fill('#lama', ''); await go();
    assert.match(await p.locator('#pokok-e').innerText(), /angka saja/); assert.match(await p.locator('#lama-e').innerText(), /Isi lama/); assert.equal(await p.evaluate(() => document.activeElement.id), 'pokok');
    await p.getByRole('button', { name: 'Kembalikan contoh' }).click(); assert.equal(await v('biaya'), 'Rp140.000'); assert.equal(await p.locator('[aria-invalid=true]').count(), 0);
  },
  async 'modul: soal, coba lagi, catatan selesai, hapus catatan'() {
    const c = await ctx();
    for (const m of modules) {
      const p = await open(c, m.file);
      for (const [i, q] of m.quiz.entries()) { const box = p.locator('.q').nth(i); await answer(box, wrong(q)); await box.getByRole('button', { name: 'Coba lagi' }).click(); await answer(box, right(q)); assert.match(await box.locator('.fb').innerText(), /^Tepat\./); }
      await p.close();
    }
    const p = await open(c, 'belajar.html'); assert.equal(await p.locator('.mod-list .done:visible').count(), 5);
    await p.getByRole('button', { name: 'Hapus catatan' }).click(); assert.equal(await p.locator('.mod-list .done:visible').count(), 0);
  },
  async 'beranda: menu HP dan pesan yang bisa diperiksa'() {
    const c = await ctx(), p = await open(c, 'index.html');
    await p.locator('.menu summary').click(); assert.equal(await p.locator('.menu a:visible').count(), 5); await p.locator('.menu summary').click();
    const seen = new Set(); for (let i = 0; i < 5; i++) { await p.locator('.mark').nth(i).click(); seen.add(await p.locator('.clue').innerText()); } assert.equal(seen.size, 5);
    await p.fill('#pesan', 'Selamat, pinjaman pasti cair! Transfer biaya admin dulu'); await p.getByRole('button', { name: 'Periksa pesan' }).click();
    const out = p.locator('[data-scan-out]'); assert.ok(await out.locator('mark').count() >= 2); assert.equal(await p.locator('.phone').isVisible(), false);
    await p.getByRole('button', { name: 'Kosongkan' }).click(); assert.equal(await out.isVisible(), false); assert.ok(await p.locator('.phone').isVisible());
  },
  async 'periksa pesan: stabilo, penjelasan, langkah berikutnya, kode HTML tidak dijalankan'() {
    const c = await ctx(), p = await open(c, 'periksa-pesan.html'), go = () => p.getByRole('button', { name: 'Periksa pesan' }).click(), out = p.locator('[data-scan-out]');
    await go(); assert.equal(await out.isVisible(), false);
    for (const [i, re] of [/OJK 157/, /hubungi bank Anda/, /polisi di 110/].entries()) { await p.locator('[data-sample]').nth(i).click(); assert.match(await out.locator('[data-next-t]').innerText(), re); assert.ok(await out.locator('mark').count() >= 2); assert.match(await out.locator('h2').innerText(), new RegExp(`Ada ${await out.locator('li').count()} hal`)); }
    await p.fill('#pesan', '<img src=x onerror=alert(1)> Besok arisan ya'); assert.equal(await out.isVisible(), false); await go();
    assert.match(await out.innerText(), /tidak berarti pesannya aman/); assert.equal(await out.locator('img').count(), 0); assert.match(await out.locator('[data-marked]').innerText(), /<img src=x/);
  },
  async 'dengarkan: membaca berurutan, jeda, berhenti; tersembunyi tanpa suara Indonesia'() {
    for (const lang of ['id-ID', 'en-US']) {
      const c = await ctx();
      await c.addInitScript((l) => { const said = []; let cur; window.said = said; window.fin = () => cur.onend(); window.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; } }; Object.defineProperty(window, 'speechSynthesis', { value: { cancel() {}, getVoices: () => [{ lang: l, localService: true }], speak(u) { cur = u; said.push(u.text); }, addEventListener() {} } }); }, lang);
      const p = await open(c, modules[0].file), b = p.locator('.listen button');
      if (lang === 'en-US') { assert.equal(await b.count(), 0); continue; }
      await b.first().click(); await p.evaluate(() => fin()); assert.equal(await p.evaluate(() => said.length), 2); assert.equal(await p.locator('.reading').count(), 1); assert.equal(await b.first().innerText(), 'Jeda');
      await b.first().click(); assert.equal(await p.locator('.reading').count(), 0); await b.first().click(); assert.ok(await p.evaluate(() => said[2] === said[1]));
      await p.evaluate(() => { for (let i = 0; i < 400 && document.querySelector('.reading'); i++) fin(); }); assert.equal(await b.first().innerText(), 'Dengarkan modul ini');
      assert.ok(await p.evaluate(() => said.every((t) => t.trim()) && !said.some((t) => /Periksa jawaban|WhatsApp|Lihat jawaban/.test(t))));
    }
  },
  async 'berbagi WhatsApp: tautan utuh'() {
    const c = await ctx();
    for (const f of [...modules.map((m) => m.file), 'lembar.html']) { const p = await open(c, f), t = new URL(await p.locator('[data-wa]').getAttribute('href')).searchParams.get('text'); assert.ok(t.length > 80 && t.includes('#CEKDULU') && !/[<>]|undefined|\\n/.test(t), f); await p.close(); }
  },
  ...Object.fromEntries(['', '-padat'].map((v) => [`Google Sites${v}: satu kode berfungsi di bingkai yang sangat dibatasi`, async () => {
    const code = readFileSync(new URL(`../google-sites/kode-google-sites${v}.txt`, import.meta.url), 'utf8'), c = await ctx(), h = await c.newPage(), errs = [];
    h.on('pageerror', (e) => errs.push(e.message)); await h.route('https://fonts.*/**', (r) => r.abort());
    await h.setContent('<iframe sandbox="allow-scripts allow-popups" style="width:100%;height:760px;border:0"></iframe>');
    await h.evaluate((x) => { document.querySelector('iframe').srcdoc = x; }, code);
    const f = h.frameLocator('iframe'), menu = async (n) => { await f.locator('.menu summary').click(); await f.locator('.menu nav').getByRole('link', { name: n, exact: true }).click(); }, foot = (n) => f.locator('.foot nav').getByRole('link', { name: n, exact: true }).click();
    await foot('Kuis'); for (const [i, q] of quiz.entries()) { await answer(f.locator('[data-step]').nth(i), right(q)); await f.locator('.stepnav .main').click(); } assert.equal(await f.locator('[data-score]').innerText(), '10 dari 10 jawaban tepat');
    await foot('Kalkulator biaya'); await f.locator('#pokok').fill('2000000'); await f.getByRole('button', { name: 'Hitung' }).click(); assert.equal(await f.locator('[data-v=biaya]').innerText(), 'Rp230.000');
    await foot('Periksa Pesan'); await f.locator('#pesan').fill('pasti cair'); await f.getByRole('button', { name: 'Periksa pesan' }).click(); assert.equal(await f.locator('[data-marked] mark').count(), 1);
    await f.locator('[data-found] a').click(); assert.match(await f.locator('h1').innerText(), /tanda-tanda/i); assert.ok(await f.locator('#tanda-7').isVisible());
    await menu('Belajar'); const n = await f.locator('.mod-list h2 a').count(); assert.equal(n, 5);
    for (const t of await f.locator('template[data-page]').evaluateAll((x) => x.map((e) => e.dataset.page))) { await f.locator('body').evaluate((_, u) => { const a = document.createElement('a'); a.href = u; document.body.append(a); a.click(); a.remove(); }, t); assert.equal(await f.locator('h1').count(), 1, t); }
    assert.deepEqual(errs, []);
  }])),
  async 'papan ketik: soal bisa dijawab tanpa tetikus'() {
    const c = await ctx(), p = await open(c, 'kuis.html');
    await p.locator('input').first().focus(); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Tab'); await p.keyboard.press('Enter');
    assert.match(await p.locator('.fb').innerText(), /^Tepat\./); assert.equal(await p.evaluate(() => document.activeElement.textContent), 'Soal berikutnya');
  },
  async 'tanpa JavaScript: isi, kunci jawaban, dan menu tetap ada'() {
    const c = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 800 } });
    const s = await open(c, 'skenario.html'); assert.equal(await s.locator('.scen:visible').count(), 6); await s.locator('.key summary').first().click(); assert.ok(await s.locator('.after').first().isVisible());
    const k = await open(c, 'kuis.html'); assert.equal(await k.locator('.q:visible').count(), 10);
    const l = await open(c, 'cek-sebelum-pinjam.html'); assert.equal(await l.locator('.why:visible').count(), 9); assert.equal(await l.getByRole('button', { name: 'Lihat hasil' }).count(), 0);
    const m = await open(c, 'index.html'); await m.locator('.menu summary').click(); assert.equal(await m.locator('.menu a:visible').count(), 5);
    const q = await open(c, 'periksa-pesan.html'); assert.equal(await q.locator('textarea:visible').count(), 0); assert.ok(await q.locator('.rules > div:visible').count() >= 9);
  },
};
for (const w of [320, 390, 768, 1024, 1280, 1920]) tests[`lebar ${w}: tidak ada yang meluber`] = async () => {
  const c = await browser.newContext({ viewport: { width: w, height: 800 } }), p = await c.newPage();
  for (const f of readdirSync(dist).filter((x) => x.endsWith('.html'))) {
    await p.goto(base + f);
    const bad = await p.evaluate(() => [...document.querySelectorAll('body *')].filter((e) => { if (e.closest('svg,.skip,thead,.split')) return false; const r = e.getBoundingClientRect(); return r.width && (r.right > innerWidth + 1 || r.left < -1); }).slice(0, 3).map((e) => e.tagName + '.' + e.className));
    assert.deepEqual(bad, [], f);
  }
};
// Pemeriksaan aksesibilitas otomatis, bila AXE menunjuk ke axe.min.js (paket npm axe-core).
if (process.env.AXE && existsSync(process.env.AXE)) tests['aksesibilitas (axe): semua halaman dan keadaan setelah menjawab'] = async () => {
  const src = readFileSync(process.env.AXE, 'utf8'), c = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
  const scan = async (p, n) => { await p.evaluate(src); const v = await p.evaluate(async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice'] })).violations.map((x) => `${x.id}: ${x.nodes.slice(0, 3).map((y) => y.target).join(' | ')}`)); assert.deepEqual(v, [], n); };
  for (const f of readdirSync(dist).filter((x) => x.endsWith('.html'))) { const p = await open(c, f); await scan(p, f); await p.close(); }
  for (const f of ['skenario.html', 'kuis.html']) for (const i of [0, 2]) { const p = await open(c, f); await answer(p.locator('[data-step]').first(), i); await scan(p, `${f} jawaban ${i}`); await p.close(); }
  const p = await open(c, 'cek-sebelum-pinjam.html'); for (const x of checklist) await p.locator(`[data-id=${x.id}] label:has([value=belum])`).click(); await p.getByRole('button', { name: 'Lihat hasil' }).click(); await scan(p, 'hasil daftar periksa');
  const z = await open(c, 'periksa-pesan.html'); await z.locator('[data-sample]').first().click(); await scan(z, 'hasil periksa pesan');
  const k = await open(c, 'kalkulator.html'); await k.fill('#pokok', 'x'); await k.getByRole('button', { name: 'Hitung' }).click(); await scan(k, 'kalkulator salah isi');
};
let failed = 0;
await Promise.all(Object.entries(tests).map(async ([n, fn]) => { try { await fn(); console.log('ok   ', n); } catch (e) { failed++; console.log('GAGAL', n, '\n', e.message); } }));
if (errors.length) { failed++; console.log('GAGAL kesalahan halaman\n', [...new Set(errors)].join('\n')); }
await browser.close();
server.kill();
process.exit(failed ? 1 : 0);
