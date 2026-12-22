import { site, nav, navOf } from './content/site.mjs';
import { sources } from './content/sources.mjs';
import { esc } from './util.mjs';

const logo = `<svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true"><rect width="40" height="40" rx="9" fill="var(--marker)"/><circle cx="18" cy="18" r="9.5" fill="none" stroke="var(--ink)" stroke-width="4"/><path d="m25 25 8 8" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/><path d="m14 18 3 3 5.500-6" fill="none" stroke="var(--ink)" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const brand = `<a class="brand" href="index.html">${logo}<span>${site.name}<small>oleh ${site.by}</small></span></a>`;

const links = (file) => [...nav, ['bantuan.html', 'Cari Bantuan']].map(([h, t]) => `<li><a${h === 'bantuan.html' ? ' class="help"' : ''} href="${h}"${h === navOf(file) ? ' aria-current="page"' : ''}>${t}</a></li>`).join('');

export const layout = ({ file, title, desc, body, scripts = [], siteUrl, cls = '' }) => {
  const full = file === 'index.html' ? title : `${title} | ${site.name}`;
  return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
${siteUrl ? `<link rel="canonical" href="${siteUrl}/${file === 'index.html' ? '' : file}">\n<meta property="og:url" content="${siteUrl}/${file === 'index.html' ? '' : file}">` : ''}
${file === '404.html' ? '<meta name="robots" content="noindex">' : ''}
<meta name="theme-color" content="#0a4a4e">
<link rel="icon" href="img/ikon.svg" type="image/svg+xml">
<link rel="preload" href="fonts/atkinson-plain-zero.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="css/style.css">
${scripts.map((s) => `<script src="js/${s}" defer></script>`).join('\n')}
</head>
<body class="${cls}">
<a class="skip" href="#isi">Langsung ke isi</a>
<header class="top"><div class="wrap">${brand}
<nav class="wide" aria-label="Menu utama"><ul>${links(file)}</ul></nav>
<a class="help-m" href="bantuan.html">Bantuan</a>
<details class="menu"><summary>Menu</summary><nav aria-label="Menu utama"><ul>${links(file)}</ul></nav></details>
</div></header>
<main id="isi" tabindex="-1">
${body}
</main>
<footer class="foot"><div class="wrap">
<p class="mast"><a href="index.html">${site.name}</a></p><p class="mast-l">${site.tagline}</p>
<nav aria-label="Semua halaman"><ul>${[['periksa-pesan.html', 'Periksa Pesan'], ['kalkulator.html', 'Kalkulator biaya'], ['cek-sebelum-pinjam.html', 'Cek Sebelum Pinjam'], ['belajar.html', 'Lima modul'], ['skenario.html', 'Skenario'], ['kuis.html', 'Kuis'], ['kamus.html', 'Kamus istilah'], ['lembar.html', 'Lembar untuk dicetak'], ['bantuan.html', 'Bantuan resmi'], ['mitra.html', 'Untuk komunitas'], ['tentang.html', 'Tentang kami'], ['sumber.html', 'Sumber dan data'], ['tentang.html#privasi', 'Privasi']].map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul></nav>
<div class="foot-c"><h2>Kontak resmi OJK</h2><p><a href="tel:157">Telepon 157</a><br><a href="https://wa.me/6281157157157">WhatsApp 081 157 157 157</a><br><a href="https://ojk.go.id/">ojk.go.id</a></p></div>
<p class="legal">${site.name} adalah inisiatif edukasi yang dijalankan pelajar. Kami bukan lembaga pemerintah, firma hukum, lembaga keuangan, atau penasihat keuangan, dan tidak berafiliasi dengan OJK. Isi situs diperiksa terakhir pada ${site.reviewedText}.</p>
</div></footer>
</body>
</html>
`;
};

// Kepala halaman. tone: 'sun' untuk alat periksa, 'teal' untuk bantuan, kosong untuk bacaan.
export const pageHead = (h1, lead, extra = '', tone = '') => `<div class="head ${tone}"><div class="wrap"><h1>${h1}</h1><div><p class="lead">${lead}</p>${extra}</div></div></div>`;

// Bagian "siapa kami". Foto dan catatan hanya muncul bila diisi di site.mjs.
export const people = (html) => site.team
  ? `<div class="with-photo"><figure><img src="${site.team.photo}" width="${site.team.width}" height="${site.team.height}" alt="${esc(site.team.alt)}" loading="lazy"><figcaption>${esc(site.team.caption)}</figcaption></figure><div>${html}</div></div>`
  : `<div class="no-photo">${html}</div>`;
export const founderNote = () => (site.note ? `<blockquote class="note">${site.note.text.map((t) => `<p>${esc(t)}</p>`).join('')}<footer>${esc(site.note.name)}, ${esc(site.note.role)}</footer></blockquote>` : '');

// Tautan bagikan ke WhatsApp. Tanpa nomor tujuan: pengguna memilih sendiri penerimanya.
const siteUrl = (process.env.SITE_URL || '').replace(/\/+$/, '');
export const waShare = (text, label = 'Bagikan lewat WhatsApp', cls = 'btn') => `<a class="${cls}" data-wa href="https://wa.me/?text=${encodeURIComponent(`${text}\n\n#CEKDULU oleh watchout${siteUrl ? `\n${siteUrl}` : ''}`)}">${label}</a>`;

export const reviewed = `<p class="reviewed">Terakhir diperiksa: <time datetime="${site.reviewed}">${site.reviewedText}</time>. Aturan bisa berubah. Untuk kepastian, tanyakan ke Kontak OJK 157.</p>`;

export const refList = (keys) => `<ol class="refs">${keys.map((k) => {
  const s = sources[k];
  if (!s) throw new Error(`Sumber tidak dikenal: ${k}`);
  return `<li id="${k}"><a href="${s.url}">${esc(s.title)}</a><span>${esc(s.org)}. ${s.date ? `Terbit ${s.date}.` : 'Halaman resmi yang diperbarui berkala.'}</span><span>Dipakai untuk: ${esc(s.use)}</span></li>`;
}).join('')}</ol>`;

// Satu soal. Tanpa JavaScript, kunci jawaban ada di <details>; app.js mengubahnya menjadi interaktif.
export const question = ({ id, q, o, topic, after = '', label = '' }) => {
  if (o.filter((x) => x[1]).length !== 1) throw new Error(`Soal harus punya tepat satu jawaban benar: ${q}`);
  return `<fieldset class="q" data-q="${id}"${topic ? ` data-topic="${topic}"` : ''}>
<legend>${label ? `<span class="q-n">${label}</span>` : ''}${q}</legend>
${o.map(([t], i) => `<label class="opt"><input type="radio" name="${id}" value="${i}"><span>${t}</span></label>`).join('\n')}
<details class="key"><summary>Lihat jawaban dan penjelasan</summary><ul>${o.map(([t, ok, why]) => `<li data-ok="${ok}"><b>${t}</b> <span>${why}</span></li>`).join('')}</ul>${after}</details>
</fieldset>`;
};
