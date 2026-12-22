import { sources } from './content/sources.mjs';

export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Mengganti [[kunci]] dengan tautan sumber; gagal saat build bila kuncinya tidak dikenal.
export const cite = (html) => html.replace(/\[\[(\w+)\]\]/g, (_, k) => {
  const s = sources[k];
  if (!s) throw new Error(`Sumber tidak dikenal: ${k}`);
  const year = s.date ? `, ${s.date.match(/\d{4}/)[0]}` : '';
  return `<a class="cite" href="sumber.html#${k}">${esc(s.org.replace('Otoritas Jasa Keuangan', 'OJK').replace('Kepolisian Negara Republik Indonesia', 'Polri').replace('Indonesia Anti-Scam Centre', 'IASC'))}${year}</a>`;
});
