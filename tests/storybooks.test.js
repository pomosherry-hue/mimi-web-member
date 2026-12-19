const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { catalog, prepare } = require('../tools/hedgehog');
const { episodes } = catalog();
const hedgehog = episodes.filter(e => e.series === 'little-hedgehog');
const doudou = episodes.filter(e => e.series === 'doudou-oops');
const local = file => path.resolve(__dirname, '..', file);

test('both picture book series keep eight illustrated pages and bilingual lyrics', () => {
  for (const books of [hedgehog, doudou]) {
    assert.equal(books.length, 12);
    for (const book of books) {
      const pages = book.pages || book.words;
      assert.equal(pages.length, 8);
      pages.forEach((p, i) => {
        assert.equal(p.page, i + 1);
        assert.equal(p.start, i ? pages[i-1].end : 0);
        assert.ok(p.end > p.start);
        assert.ok(p.image.endsWith('/images/s' + p.page + '.jpg'));
        assert.ok(fs.existsSync(local(p.image)), p.image);
        assert.ok(book.lyrics.some(l => l.en && l.zh && l.start >= p.start && l.start < p.end), book.id);
      });
    }
  }
});

test('Hedgehog import separates pages from words and preserves all other episodes', () => {
  const books = hedgehog.map(ep => ({
    book: ep.no,
    words: Array.from({ length: ep.no <= 8 ? 7 : 6 }, (_, i) => ({
      word: 'fixture-' + ep.no + '-' + i, slug: 'fixture-' + ep.no + '-' + i,
      zh: '测试', ipa: '/test/', page: i+1, x: 30, y: 60, place: 'above'
    }))
  }));
  const result = prepare(episodes, books);
  result.forEach((ep, i) => {
    const old = episodes[i];
    if (ep.series !== 'little-hedgehog') return assert.equal(ep, old);
    assert.equal(ep.pages, old.pages || old.words);
    assert.equal(ep.lyrics, old.lyrics);
    for (const w of ep.words) {
      const p = ep.pages[w.page - 1];
      assert.deepEqual([w.start,w.end,w.image], [p.start,p.end,p.image]);
      assert.equal(w.audio, 'series/little-hedgehog/words/audio/' + w.slug + '.mp3');
    }
  });
  const first = books[0].words[0];
  for (const change of [{ ipa: '' }, { page: 9 }, { x: -1 }, { slug: '../invalid' },
    { word: doudou[0].words[0].en }, { word: books[1].words[0].word }]) {
    books[0].words[0] = { ...first, ...change };
    assert.throws(() => prepare(episodes, books));
  }
});

for (const [books, count] of [[doudou,83], [hedgehog,80]]) {
  const manifest = local('series/' + books[0].series + '/words/vocabulary.json');
  test(books[0].series + ' matches the vocabulary manifest and standalone audio', {
    skip: books === hedgehog && !fs.existsSync(manifest) && books.every(e => !e.pages)
      ? 'Awaiting original Hedgehog bundle' : false
  }, () => {
    const data = JSON.parse(fs.readFileSync(manifest, 'utf8'));
    if (books === hedgehog) assert.deepEqual(prepare(episodes, data.books), episodes);
    const words = books.flatMap(e => e.words);
    assert.equal(words.length, count);
    assert.equal(new Set(words.map(w => w.en.toLowerCase())).size, count);
    for (const w of words) {
      assert.ok(w.zh && w.ipa && w.page && w.x && w.y, w.en);
      assert.ok(fs.statSync(local(w.audio)).size > 0);
    }
  });
}
