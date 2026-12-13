// Run: node tests/tajweed.test.js
const assert = require('assert');
const T = require('../tajweed.js');
const U = require('../uthmani.json');
let n = 0; const ok = (name, fn) => { fn(); n++; console.log('✓', name); };
const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
global.atob = s => Buffer.from(s, 'base64').toString('binary');
global.escape = global.escape || (s => s);

ok('empty or broken rubric gives the default (memorization only, out of 100)', () => {
  for (const x of ['', 'not-base64!!', null, b64('x')]) {
    const r = T.parseRubric(x);
    assert.deepStrictEqual([r.out_of, r.weights.hifz, r.weights.tajweed, r.rules.length, r.proctor], [100, 100, 0, 0, null]);
  }
});
ok('valid base64url rubric is read', () => {
  const r = T.parseRubric(b64({ v: 1, out_of: 10, weights: { hifz: 70, tajweed: 30 }, rules: ['qalqalah', 'iqlab'], pass: 6 }));
  assert.deepStrictEqual([r.out_of, r.weights.hifz, r.weights.tajweed, r.rules, r.pass], [10, 70, 30, ['qalqalah', 'iqlab'], 6]);
});
ok('bad values are ignored: out_of range, weights not 100, unknown rules', () => {
  const r = T.parseRubric({ out_of: 500, weights: { hifz: 50, tajweed: 30 }, rules: ['qalqalah', 'hack', 7, 'qalqalah'], pass: 900 });
  assert.deepStrictEqual([r.out_of, r.weights.hifz, r.rules, r.pass], [100, 100, ['qalqalah'], null]);
});
ok('proctor settings are clamped and defaulted', () => {
  const r = T.parseRubric({ proctor: { on: true, away_sec: 999, faces_max: 0, leave: 'x' } });
  assert.deepStrictEqual(r.proctor, { on: true, camera: true, away_sec: 3, away_max: 5, leave: 'flag', faces_max: 1 });
  assert.strictEqual(T.parseRubric({ proctor: { on: 'yes' } }).proctor, null);
});
ok('score: memorization only, rounded to the nearest half mark', () => {
  const rb = T.parseRubric({ out_of: 10 });
  assert.strictEqual(T.score(rb, { hifz_pct: 73 }, []).score, 7.5);
  assert.strictEqual(T.score(rb, { hifz_pct: 100 }, []).score, 10);
  assert.strictEqual(T.score(rb, { hifz_pct: 0 }, []).score, 0);
});
ok('score: rules with confidence below 0.6 are not counted', () => {
  const rb = T.parseRubric({ out_of: 20, weights: { hifz: 60, tajweed: 40 }, rules: ['qalqalah'] });
  const low = T.score(rb, { hifz_pct: 90 }, [{ rule: 'qalqalah', checked: 4, correct: 0, confidence: 0.3 }]);
  assert.deepStrictEqual([low.pct, low.tajweed_pct, low.score], [90, null, 18]);
  const hi = T.score(rb, { hifz_pct: 90 }, [{ rule: 'qalqalah', checked: 4, correct: 2, confidence: 0.9 }]);
  assert.deepStrictEqual([hi.tajweed_pct, hi.pct, hi.score], [50, 74, 15]); // 0.6*90+0.4*50 = 74 → 14.8 → 15
});
ok('rule locator finds known places in al-Ikhlas and al-Falaq', () => {
  const v = (s, a, b) => { const r = []; for (let i = a; i <= b; i++) r.push({ ayah: i, text: U[s - 1][i - 1] }); return r; };
  const w = T.locate(v(112, 1, 4));
  assert.ok(w.qalqalah.some(x => x.ayah === 1)); // أَحَدٌ at a stop
  assert.ok(w.lafz_jalala.length >= 2);
  assert.strictEqual(w.madd_lazim.length, 0);
  const f = T.locate(v(113, 1, 5));
  assert.ok(f.ikhfa_haqiqi.some(x => x.ayah === 2 || x.ayah === 3)); // مِن شَرِّ
});
console.log(`${n} tests passed`);
