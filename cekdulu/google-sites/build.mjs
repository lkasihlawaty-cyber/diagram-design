// Membuat google-sites/kode-google-sites.txt: seluruh situs dalam satu kode untuk "Sematkan kode" di Google Sites.
import { readFile, writeFile } from 'node:fs/promises';
process.env.PREVIEW = '1'; // tanpa tombol cetak dan PDF, yang tidak berfungsi di dalam bingkai
const { pages, layout } = await import('../build.mjs');
const { navOf } = await import('../src/content/site.mjs');
const read = (p, enc = 'utf8') => readFile(new URL(p, import.meta.url), enc);
const css = (await read('../src/static/css/style.css'))
  .replace(/url\(\.\.\/fonts\/[^)]+\)/, `url(data:font/woff2;base64,${await read('angka.woff2', 'base64')})`)
  .replace('font-display:swap}', 'font-display:swap;unicode-range:U+30-39}')
  .replace('--font:"Atkinson Next",', '--font:"Atkinson Next","Atkinson Hyperlegible Next",');
const js = (await Promise.all(['../src/static/js/calc.js', '../src/static/js/pesan.js', '../src/static/js/app.js', 'runtime.js'].map((f) => read(f)))).join('\n');
const list = pages.filter((p) => p.file !== '404.html');
let html = layout({ ...list[0], scripts: [] })
  .replace(/<link rel="(icon|preload)"[^>]*>\n/g, '')
  .replace('<link rel="stylesheet" href="css/style.css">', () => `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@200..800&display=swap">\n<style>\n${css}</style>`)
  .replace('</body>', () => `${list.map((p) => `<template data-page="${p.file}" data-cls="${p.cls || ''}" data-nav="${navOf(p.file)}">${p.body}</template>`).join('\n')}\n<script>\n${js}</script>\n</body>`);
// Foto tim (bila ada) ikut ditanam, karena kode ini tidak membawa berkas lain.
for (const src of new Set([...html.matchAll(/src="(img\/[^"]+)"/g)].map((m) => m[1]))) {
  const type = src.split('.').pop().replace('jpg', 'jpeg');
  const data = await read(`../src/static/${src}`, 'base64');
  html = html.replaceAll(`src="${src}"`, `src="data:image/${type};base64,${data}"`);
}
await writeFile(new URL('kode-google-sites.txt', import.meta.url), html);
console.log(`google-sites/kode-google-sites.txt: ${list.length} halaman, ${Math.round(Buffer.byteLength(html) / 1000)} KB`);

// Cadangan bila Google Sites menolak kode yang panjang: isi yang sama, dipadatkan. Perlu peramban dari 2023 atau lebih baru di iPhone.
const { gzipSync } = await import('node:zlib');
const small = `<!DOCTYPE html>
<html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>#CEKDULU</title>
<p id="muat" style="font:18px sans-serif;padding:1rem">Memuat #CEKDULU...</p>
<script>
(async () => {
  try {
    const bytes = Uint8Array.from(atob('${gzipSync(html, { level: 9 }).toString('base64')}'), (c) => c.charCodeAt(0));
    const text = await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
    document.open(); document.write(text); document.close();
  } catch { document.getElementById('muat').textContent = 'Peramban ini terlalu lama untuk membuka halaman. Untuk bantuan, hubungi Kontak OJK 157.'; }
})();
</script></html>
`;
await writeFile(new URL('kode-google-sites-padat.txt', import.meta.url), small);
console.log(`google-sites/kode-google-sites-padat.txt: ${Math.round(Buffer.byteLength(small) / 1000)} KB`);
