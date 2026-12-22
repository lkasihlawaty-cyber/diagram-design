import { modules } from '../content/modules.mjs';
import { figures } from '../figures.mjs';
import { pageHead, waShare, question, refList, reviewed } from '../components.mjs';
import { cite } from '../util.mjs';

const anchor = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const hub = {
  file: 'belajar.html', title: 'Pusat belajar', scripts: ['app.js'],
  desc: 'Lima modul singkat tentang pinjaman online: cara kerjanya, tanda yang perlu diperiksa, risikonya, cara menghitung biaya, dan cara melindungi keluarga.',
  body: pageHead('Pusat <mark>belajar</mark>', 'Lima modul singkat. Mulai dari yang pertama, atau langsung ke yang Anda butuhkan.') + `
<div class="wrap pad"><ol class="mod-list">${modules.map((m) => `
<li data-mod="${m.slug}"><div><h2><a href="${m.file}">${m.title}</a></h2><p>${m.lead}</p><p class="meta">Sekitar ${m.minutes} menit, ${m.quiz.length} soal latihan <span class="done" hidden>Sudah dipelajari</span></p></div>
<ul class="ticks">${m.goals.map((g) => `<li>${g}</li>`).join('')}</ul></li>`).join('')}</ol>
<p class="progress-note" data-progress hidden><span></span> <button type="button" class="link">Hapus catatan ini</button></p>
<h2 class="after-h">Sudah membaca? Sekarang berlatih.</h2>
<ul class="doors"><li><a href="skenario.html"><b>Enam cerita</b><span>Pilih tindakan, lalu lihat alasannya. Makin lama makin menantang.</span></a></li><li><a href="kuis.html"><b>Kuis 10 soal</b><span>Tahu topik mana yang sudah dikuasai dan mana yang perlu diulang.</span></a></li><li><a href="kamus.html"><b>Kamus istilah</b><span>Tenor, agunan, jatuh tempo, dan kata lain dalam bahasa sehari-hari.</span></a></li><li><a href="lembar.html"><b>Lembar untuk dicetak</b><span>Satu halaman untuk ditempel di rumah atau dibagikan di pertemuan warga.</span></a></li></ul></div>`,
};

const page = (m, i) => {
  const prev = modules[i - 1], next = modules[i + 1];
  const secs = m.sections.map((s) => {
    let html = s.html;
    // Setiap tanda punya alamat sendiri supaya bisa ditautkan dari beranda.
    let n = 0;
    if (html.includes('class="signs"')) html = html.replace(/<li><h3>/g, () => `<li id="tanda-${++n}"><h3>`);
    return `<section id="${anchor(s.h)}"><h2>${s.h}</h2>${html}${s.figure ? figures[s.figure]() : ''}</section>`;
  }).join('\n');
  return {
    file: m.file, title: `Modul ${i + 1}: ${m.title}`, desc: `${m.lead} Bacaan singkat ${m.minutes} menit dalam bahasa sederhana, dengan contoh dan soal latihan.`,
    scripts: ['app.js'], cls: 'module',
    body: pageHead(m.title, m.lead, `<p class="meta">Modul ${i + 1} dari ${modules.length}, sekitar ${m.minutes} menit</p>`) + `
<div class="wrap mod-wrap">
<nav class="side" aria-label="Daftar modul"><ol>${modules.map((x) => `<li data-mod="${x.slug}"><a href="${x.file}"${x === m ? ' aria-current="page"' : ''}>${x.title}</a><span class="done" hidden>Sudah dipelajari</span></li>`).join('')}</ol></nav>
<article class="prose" data-read>
<section class="goals"><h2>Setelah modul ini, Anda bisa</h2><ul class="ticks">${m.goals.map((g) => `<li>${g}</li>`).join('')}</ul></section>
${cite(secs)}
<section class="story"><h2>Cerita: ${m.story.title}</h2>${m.story.html}<p class="lesson"><strong>Yang bisa dipelajari:</strong> ${m.story.lesson}</p><p class="small">Tokoh dan kejadian dalam cerita ini karangan.</p></section>
<section class="take"><h2>Yang perlu diingat</h2><ul>${m.takeaways.map((t) => `<li>${t}</li>`).join('')}</ul><p class="acts">${waShare(`${m.title}\n${m.takeaways.map((t) => `• ${t.replace(/<[^>]+>/g, '')}`).join('\n')}`, 'Kirim ringkasan ini lewat WhatsApp')}</p></section>
<section class="quiz" id="latihan" data-module-quiz="${m.slug}"><h2>Cek pemahaman</h2><p>Tiga soal singkat. Tidak ada nilai, dan boleh diulang.</p>
${m.quiz.map((q, n) => question({ id: `${m.slug}-${n + 1}`, ...q, label: `Soal ${n + 1}` })).join('\n')}</section>
<section class="src"><h2>Sumber modul ini</h2>${refList(m.refs)}${reviewed}<p class="small">Isi modul ini untuk belajar, bukan nasihat hukum atau keuangan.</p></section>
<nav class="pager" aria-label="Pindah modul">${prev ? `<a href="${prev.file}"><span>Sebelumnya</span><b>${prev.title}</b></a>` : `<a href="belajar.html"><span>Kembali ke</span><b>Pusat belajar</b></a>`}${next ? `<a class="nx" href="${next.file}"><span>Berikutnya</span><b>${next.title}</b></a>` : `<a class="nx" href="skenario.html"><span>Berikutnya</span><b>Coba skenario</b></a>`}</nav>
</article></div>`,
  };
};
export default [hub, ...modules.map(page)];
