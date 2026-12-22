import test from 'node:test';
import assert from 'node:assert/strict';
import { questions } from '../src/data/questions.js';

const expectedCategories = ['visual', 'auditory', 'kinesthetic'];

test('kuis berisi tepat delapan pertanyaan', () => {
  assert.equal(questions.length, 8);
});

test('setiap pertanyaan memiliki satu opsi untuk setiap kategori', () => {
  for (const question of questions) {
    assert.equal(question.options.length, 3, `Jumlah opsi pada pertanyaan ${question.id}`);
    assert.deepEqual(
      question.options.map((option) => option.category).sort(),
      [...expectedCategories].sort(),
    );
    assert.ok(question.options.every((option) => option.label.trim().length > 0));
  }
});
