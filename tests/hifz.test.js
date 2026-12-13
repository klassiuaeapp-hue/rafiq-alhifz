// Run: node tests/hifz.test.js
const assert = require('assert');
const { compare } = require('../hifz.js');
const S = require('../simple.json');
const ref = (s, a, b) => { const r = []; for (let i = a; i <= b; i++) r.push({ ayah: i, text: S[s - 1][i - 1] }); return r; };
let n = 0; const ok = (name, fn) => { fn(); n++; console.log('✓', name); };

const IKHLAS = 'قُلْ هُوَ اللَّهُ أَحَدٌ اللَّهُ الصَّمَدُ لَمْ يَلِدْ وَلَمْ يُولَدْ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ';

ok('full correct recitation scores 100', () => {
  const r = compare(ref(112, 1, 4), IKHLAS);
  assert.strictEqual(r.hifz_pct, 100); assert.strictEqual(r.errors.length, 0); assert.strictEqual(r.words_total, 15);
});
ok('model spelling without vowels still matches', () => {
  const r = compare(ref(1, 2, 2), 'الحمد لله رب العالمين');
  assert.strictEqual(r.hifz_pct, 100);
});
ok('missing word', () => {
  const r = compare(ref(112, 1, 4), IKHLAS.replace('الصَّمَدُ ', ''));
  assert.strictEqual(r.errors.length, 1);
  assert.deepStrictEqual([r.errors[0].kind, r.errors[0].ayah, r.errors[0].word], ['word_missing', 2, 2]);
  assert.strictEqual(r.hifz_pct, Math.round(100 * 14 / 15));
});
ok('added word', () => {
  const r = compare(ref(112, 1, 1), 'قُلْ هُوَ اللَّهُ الْعَظِيمُ أَحَدٌ');
  assert.strictEqual(r.errors.length, 1); assert.strictEqual(r.errors[0].kind, 'word_added'); assert.strictEqual(r.hifz_pct, 100);
});
ok('wrong word', () => {
  const r = compare(ref(112, 1, 1), 'قُلْ هُوَ اللَّهُ الصَّمَدُ');
  assert.strictEqual(r.errors[0].kind, 'word_wrong'); assert.strictEqual(r.errors[0].word, 4); assert.strictEqual(r.hifz_pct, 75);
});
ok('one letter different', () => {
  const r = compare(ref(1, 2, 2), 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمُونَ');
  assert.strictEqual(r.errors.length, 1); assert.strictEqual(r.errors[0].kind, 'letter');
  const r3 = compare(ref(1, 2, 2), 'الْحَمْدُ لِلَّهِ رَبِّ النَّاسِ');
  assert.strictEqual(r3.errors[0].kind, 'word_wrong');
  const r2 = compare(ref(112, 2, 2), 'اللَّهُ الصَّمَتُ');
  assert.strictEqual(r2.errors[0].kind, 'letter');
});
ok('skipped ayah', () => {
  const r = compare(ref(112, 1, 4), IKHLAS.replace('لَمْ يَلِدْ وَلَمْ يُولَدْ ', ''));
  const sk = r.errors.filter(e => e.kind === 'skipped_ayah');
  assert.strictEqual(sk.length, 1); assert.strictEqual(sk[0].ayah, 3);
  assert.strictEqual(r.errors.length, 1); assert.strictEqual(r.hifz_pct, Math.round(100 * 11 / 15));
});
ok('words out of order', () => {
  const r = compare(ref(112, 3, 3), 'لَمْ يُولَدْ وَلَمْ يَلِدْ');
  assert.ok(r.errors.length >= 1 && r.errors.every(e => e.kind === 'order'));
  assert.ok(r.hifz_pct < 100);
});
ok('nothing recited', () => {
  const r = compare(ref(112, 1, 2), '');
  assert.strictEqual(r.hifz_pct, 0); assert.strictEqual(r.errors.length, 2); assert.ok(r.errors.every(e => e.kind === 'skipped_ayah'));
});
ok('error text and notes are capped', () => {
  const r = compare(ref(2, 282, 282), 'كلمة');
  assert.ok(r.errors.length <= 300); assert.ok(r.errors.every(e => e.text.length <= 200 && e.note_ar.length <= 200));
});
ok('stopping early marks the rest missing at the end (not scattered)', () => {
  const r = compare(ref(112, 1, 4), 'قل هو الله أحد');
  assert.deepStrictEqual(r.errors.map(e => e.ayah + ':' + e.kind), ['2:skipped_ayah', '3:skipped_ayah', '4:skipped_ayah']);
  const r2 = compare(ref(112, 1, 4), 'قل هو الله احد الله الصمد ولم يكن له كفوا احد');
  assert.deepStrictEqual(r2.errors.map(e => e.ayah + ':' + e.kind), ['3:skipped_ayah']);
});
console.log(`${n} tests passed`);
