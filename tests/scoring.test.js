import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateScores, getFinalCategory, getOutcome } from '../src/utils/scoring.js';

const answers = (...categories) => Object.fromEntries(categories.map((category, index) => [index + 1, category]));

test('kategori dengan skor tertinggi tunggal langsung menjadi hasil', () => {
  const scores = calculateScores(answers('visual', 'visual', 'visual', 'visual', 'auditory', 'auditory', 'kinesthetic', 'kinesthetic'));
  const outcome = getOutcome(scores);

  assert.deepEqual(scores, { visual: 4, auditory: 2, kinesthetic: 2 });
  assert.deepEqual(outcome, { type: 'winner', category: 'visual', tiedCategories: [] });
  assert.equal(getFinalCategory(outcome, null), 'visual');
});

test('dua kategori dengan skor tertinggi sama menghasilkan status tie', () => {
  const scores = calculateScores(answers('visual', 'visual', 'visual', 'auditory', 'auditory', 'auditory', 'kinesthetic', 'kinesthetic'));
  const outcome = getOutcome(scores);

  assert.deepEqual(scores, { visual: 3, auditory: 3, kinesthetic: 2 });
  assert.equal(outcome.type, 'tie');
  assert.deepEqual(outcome.tiedCategories, ['visual', 'auditory']);
});

test('jawaban tie-break menentukan hasil tanpa mengubah skor awal', () => {
  const scores = calculateScores(answers('visual', 'visual', 'visual', 'auditory', 'auditory', 'auditory', 'kinesthetic', 'kinesthetic'));
  const snapshot = { ...scores };
  const outcome = getOutcome(scores);

  assert.equal(getFinalCategory(outcome, 'auditory'), 'auditory');
  assert.deepEqual(scores, snapshot);
});

test('kategori yang tidak ikut seri tidak dapat dipilih sebagai tie-break', () => {
  const scores = calculateScores(answers('visual', 'visual', 'visual', 'auditory', 'auditory', 'auditory', 'kinesthetic', 'kinesthetic'));
  const outcome = getOutcome(scores);

  assert.throws(() => getFinalCategory(outcome, 'kinesthetic'), /tidak sesuai/);
});

test('seri tiga kategori ditolak sebagai keadaan yang tidak mungkin untuk delapan jawaban', () => {
  assert.throws(() => getOutcome({ visual: 0, auditory: 0, kinesthetic: 0 }), /belum valid/);
});


test('delapan jawaban tidak pernah menghasilkan seri tiga kategori tertinggi', () => {
  for (let visual = 0; visual <= 8; visual += 1) {
    for (let auditory = 0; auditory <= 8 - visual; auditory += 1) {
      const kinesthetic = 8 - visual - auditory;
      const leaders = [visual, auditory, kinesthetic].filter(
        (score) => score === Math.max(visual, auditory, kinesthetic),
      );
      assert.ok(leaders.length === 1 || leaders.length === 2);
    }
  }
});
