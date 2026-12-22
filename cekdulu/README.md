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

## Test

```bash
npm test             # calculator maths, content rules, internal links, page weight
npm run test:browser # scenarios, quiz scoring, checklist, calculator, keyboard, no-JS, overflow
npm run check:links  # requests every external link
```

`test:browser` needs Playwright with Chromium. Set `AXE=/path/to/axe.min.js` to add an axe-core scan of every page.

## Edit the content

| To change | Edit |
| --- | --- |
| Name, contact address, review date, navigation | `src/content/site.mjs` |
| Modules | `src/content/modules.mjs` |
| Scenarios, quiz, checklist | `src/content/practice.mjs` |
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
