export const CATEGORY_KEYS = ['visual', 'auditory', 'kinesthetic'];

export function createEmptyScores() {
  return { visual: 0, auditory: 0, kinesthetic: 0 };
}

export function calculateScores(answers) {
  const scores = createEmptyScores();

  for (const answer of Object.values(answers)) {
    if (!CATEGORY_KEYS.includes(answer)) {
      throw new Error(`Kategori jawaban tidak dikenal: ${answer}`);
    }
    scores[answer] += 1;
  }

  return scores;
}

export function getOutcome(scores) {
  const highestScore = Math.max(...CATEGORY_KEYS.map((key) => scores[key]));
  const leaders = CATEGORY_KEYS.filter((key) => scores[key] === highestScore);

  if (leaders.length === 1) {
    return { type: 'winner', category: leaders[0], tiedCategories: [] };
  }

  if (leaders.length === 2) {
    return { type: 'tie', category: null, tiedCategories: leaders };
  }

  throw new Error('Hasil kuis belum valid. Pastikan seluruh 8 pertanyaan sudah dijawab.');
}

export function getFinalCategory(outcome, tieBreakChoice) {
  if (outcome.type === 'winner') return outcome.category;

  if (outcome.type === 'tie' && outcome.tiedCategories.includes(tieBreakChoice)) {
    return tieBreakChoice;
  }

  throw new Error('Pilihan pemecah seri tidak sesuai dengan kategori yang seri.');
}
