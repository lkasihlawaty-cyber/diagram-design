// Membangun situs statis ke dist/. Tanpa dependensi.
//   SITE_URL=https://contoh.id npm run build   -> menambah canonical, sitemap, dan robots
//   PREVIEW=1 npm run build                    -> tanpa tombol cetak/PDF (untuk pratinjau dalam bingkai)
import { rm, mkdir, writeFile, cp } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { layout } from './src/components.mjs';
import { site } from './src/content/site.mjs';
import home from './src/pages/home.mjs';
import learn from './src/pages/learn.mjs';
import practice from './src/pages/practice.mjs';
import tools from './src/pages/tools.mjs';
import info from './src/pages/info.mjs';

const root = fileURLToPath(new URL('.', import.meta.url));
const preview = !!process.env.PREVIEW;
const out = `${root}${preview ? 'dist-preview' : 'dist'}`;
const siteUrl = (process.env.SITE_URL || '').replace(/\/+$/, '');
export const pages = [home, ...learn, ...practice, ...tools, ...info(preview)];

export { layout };

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp(`${root}src/static`, out, { recursive: true, filter: (p) => !(preview && p.endsWith('.pdf')) });
for (const p of pages) await writeFile(`${out}/${p.file}`, layout({ ...p, siteUrl }));
if (siteUrl) {
  const urls = pages.filter((p) => p.file !== '404.html').map((p) => `<url><loc>${siteUrl}/${p.file === 'index.html' ? '' : p.file}</loc><lastmod>${site.reviewed}</lastmod></url>`);
  await writeFile(`${out}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
  await writeFile(`${out}/robots.txt`, `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`);
}
console.log(`${pages.length} halaman dibuat di ${out}`);
