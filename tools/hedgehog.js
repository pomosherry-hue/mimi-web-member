// node tools/hedgehog.js <unpacked bundle with reviewed IPA and anchors>
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const app = path.join(root, 'v2/app.js');
const series = 'little-hedgehog';
const dir = 'series/' + series + '/words';

function catalog(source = fs.readFileSync(app, 'utf8')) {
  const start = source.indexOf('module.exports = [', source.indexOf('modules["data/episodes"]')) + 'module.exports = '.length;
  const end = source.indexOf(';\n', start);
  return { start, end, episodes: JSON.parse(source.slice(start, end)) };
}

function prepare(episodes, books) {
  const seen = new Set(episodes.filter(e => e.series !== series)
    .flatMap(e => e.words || []).map(w => w.en.toLowerCase().trim()));
  assert.equal(books.length, 12);
  const slugs = new Set();
  const updated = episodes.map(ep => {
    if (ep.series !== series) return ep;
    const pages = ep.pages || ep.words;
    assert.equal(pages.length, 8);
    const book = books.find(b => b.book === ep.no);
    assert.ok(book && book.words.length >= 6 && book.words.length <= 8, ep.id);
    const words = book.words.map(w => {
      const { word: en, slug, zh, ipa, page, x, y, place } = w;
      const key = en.trim().toLowerCase();
      assert.ok(key && !seen.has(key), 'Duplicate word: ' + en);
      seen.add(key);
      assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      assert.ok(!slugs.has(slug), slug);
      slugs.add(slug);
      assert.match(zh || '', /\p{Script=Han}/u);
      assert.match(ipa || '', /^\/[^/]+\/$/, en);
      assert.ok([x,y].every(n => Number.isFinite(n) && n > 0 && n < 100), en);
      assert.ok(['above','below','left','right'].includes(place), en);
      const p = pages.find(p => p.page === page);
      assert.ok(p, en);
      return { en, zh, ipa, start: p.start, end: p.end, image: p.image, page, x, y, place,
        audio: dir + '/audio/' + slug + '.mp3', slug };
    });
    return { ...ep, pages, words };
  });
  assert.equal(slugs.size, 80);
  return updated;
}

if (require.main === module) {
  const input = path.resolve(process.argv[2]);
  const source = fs.readFileSync(app, 'utf8');
  const { start, end, episodes } = catalog(source);
  const data = JSON.parse(fs.readFileSync(path.join(input, 'vocabulary.json'), 'utf8'));
  const updated = prepare(episodes, data.books);
  const words = updated.filter(e => e.series === series).flatMap(e => e.words);
  const files = ['vocabulary.md', ...words.map(w => 'audio/' + w.slug + '.mp3')];
  for (const f of files) assert.ok(fs.statSync(path.join(input, f)).size > 0, f);
  const dest = path.join(root, dir);
  fs.mkdirSync(path.join(dest, 'audio'), { recursive: true });
  for (const f of files) fs.copyFileSync(path.join(input, f), path.join(dest, f));
  const bySlug = new Map(words.map(w => [w.slug, w.audio]));
  for (const b of data.books) for (const w of b.words) w.audio = bySlug.get(w.slug);
  data.words = data.books.flatMap(b => b.words);
  fs.writeFileSync(path.join(dest, 'vocabulary.json'), JSON.stringify(data, null, 2) + '\n');
  fs.writeFileSync(app, source.slice(0, start) + JSON.stringify(updated) + source.slice(end));
}
module.exports = { catalog, prepare };
