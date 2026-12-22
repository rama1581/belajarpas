import test from 'node:test';
import assert from 'node:assert/strict';
import { validateParticipant } from '../src/utils/validation.js';

test('nama dan email wajib diisi', () => {
  assert.deepEqual(validateParticipant('', ''), {
    name: 'Nama perlu diisi.',
    email: 'Email perlu diisi.',
  });
});

test('format email yang tidak valid ditolak', () => {
  assert.deepEqual(validateParticipant('Nadia', 'nadia-email'), {
    email: 'Masukkan alamat email dengan format yang benar.',
  });
});

test('input valid memangkas spasi di awal dan akhir', () => {
  assert.deepEqual(validateParticipant(' Nadia ', ' nadia@example.com '), {});
});
