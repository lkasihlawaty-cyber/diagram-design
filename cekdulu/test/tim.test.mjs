import test from 'node:test';
import assert from 'node:assert/strict';
import { site } from '../src/content/site.mjs';
import { people, founderNote } from '../src/components.mjs';

test('foto tim dan catatan pendiri hanya muncul bila diisi', () => {
  const { team, note } = site;
  site.team = site.note = null;
  assert.doesNotMatch(people('<p>isi</p>'), /<img|<figure/); assert.equal(founderNote(), '');
  site.team = { photo: 'img/tim.jpg', width: 1200, height: 900, alt: 'Tim "watchout"', caption: 'Di posyandu' };
  site.note = { text: ['Satu', 'Dua'], name: 'Nama', role: 'Pendiri' };
  assert.match(people('<p>isi</p>'), /src="img\/tim\.jpg".*alt="Tim &quot;watchout&quot;"/); assert.match(founderNote(), /<p>Satu<\/p><p>Dua<\/p><footer>Nama, Pendiri/);
  Object.assign(site, { team, note });
});
