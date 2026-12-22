# #CEKDULU oleh watchout

Situs edukasi berbahasa Indonesia tentang pencegahan pinjaman online ilegal.
A static, Indonesian-language site that teaches people to check a loan offer before they accept it.

It has no accounts, forms that send data, trackers, backend or runtime dependencies. This folder is
self-contained and unrelated to the rest of the repository, so it can be moved to its own repository as is.

## Run

Needs Node 20 or newer. There is nothing to install.

```bash
npm start            # build, then serve http://localhost:4173
npm run build        # write the site to dist/
```

`dist/index.html` also opens directly from disk.

## Google Sites edition

Google Sites has no API for creating a site, so the whole site is also built as one block of code to paste in:

```bash
npm run build:google-sites
```

1. Open https://sites.google.com/new and create a blank site.
2. In the **Pages** tab, point at **+** and choose **Full page embed**. Name it `Beranda`.
3. Choose **Add embed**, then **Embed code**. Paste all of `google-sites/kode-google-sites.txt` and insert it.
4. Make it the homepage, remove the empty one, preview on phone and computer, then publish.

If Google Sites refuses the code because of its length, use `google-sites/kode-google-sites-padat.txt`, the same site
compressed. It needs a browser from 2023 or later on iPhone. Printing and the PDF are left out of this edition.
Rebuild and paste again after changing any content.

## Test

```bash
npm test             # calculator maths, message checker, content rules, internal links, page weight
npm run test:browser # scenarios, quiz scoring, checklist, calculator, keyboard, no-JS, overflow
npm run check:links  # requests every external link
```

`test:browser` needs Playwright with Chromium. Set `AXE=/path/to/axe.min.js` to add an axe-core scan of every page.

## Edit the content

| To change | Edit |
| --- | --- |
| Name, contact address, review date, navigation | `src/content/site.mjs` |
| Team photo and founder's note (hidden until filled in) | `team` and `note` in `src/content/site.mjs`; put the photo in `src/static/img/` |
| Modules | `src/content/modules.mjs` |
| Scenarios, quiz, checklist | `src/content/practice.mjs` |
| Glossary | `src/content/glossary.mjs` |
| Words the message checker looks for | `src/static/js/pesan.js` |
| Sources and statistics | `src/content/sources.mjs` |
| Official contacts and complaint routes | `src/pages/info.mjs` |

Cite a source by writing its key in double brackets, for example `[[seojk19]]`. The build turns it into a link
and adds it to the page's reference list. An unknown key fails the build or the tests.

`contactEmail` is `null` until watchout has a partnership address to publish. Set it and the About page shows it.

After changing the printable sheet, rebuild its PDF:

```bash
npm run build && node tools/pdf.mjs && npm run build
```

## Keep it accurate

Every three months, and whenever OJK changes a rule:

1. Run `npm run check:links` and open each source.
2. Compare the cost limits, collection hours, contacts and statistics with the source.
3. Update `reviewed` in `src/content/site.mjs`, but only after actually checking.

Do not add a list of licensed or illegal lenders. It would go out of date; link to OJK instead.

## Publish

Upload `dist/` to any static host. No server configuration is needed, and it works in a subfolder.
Set the address when building so that canonical links, `sitemap.xml` and `robots.txt` are written:

```bash
SITE_URL=https://example.org npm run build
```

## Font

`src/static/fonts` holds Atkinson Hyperlegible Next (SIL Open Font License, see `OFL.txt`), renamed and changed
to have a plain zero so that rupiah amounts read clearly. `tools/plain-zero.py` makes that change.
