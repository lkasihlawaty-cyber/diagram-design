// Membuat ulang PDF lembar cetak. Perlu Playwright: npm run build && node tools/pdf.mjs
import { createRequire } from 'node:module';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = fileURLToPath(new URL('..', import.meta.url));
await mkdir(`${root}src/static/files`, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(`file://${root}dist/lembar.html`);
await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: `${root}src/static/files/lembar-cekdulu.pdf`, preferCSSPageSize: true, printBackground: true, tagged: true });
await browser.close();
