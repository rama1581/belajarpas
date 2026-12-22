import { questions, QUESTION_COUNT } from '../data/questions.js';

export const CATEGORY_KEYS = [
  'visual',
  'auditory',
  'kinesthetic',
];

const VALID_QUESTION_IDS = new Set(
  questions.map((question) => question.id)
);

export function createEmptyScores() {
  return {
    visual: 0,
    auditory: 0,
    kinesthetic: 0,
  };
}

export function calculateScores(answers) {
  if (
    !answers ||
    typeof answers !== 'object' ||
    Array.isArray(answers)
  ) {
    throw new Error('Format jawaban tidak valid.');
  }

  const answerEntries = Object.entries(answers);

  if (answerEntries.length !== QUESTION_COUNT) {
    throw new Error(
      `Seluruh ${QUESTION_COUNT} pertanyaan harus dijawab.`
    );
  }

  const scores = createEmptyScores();
  const answeredIds = new Set();

  for (const [questionId, category] of answerEntries) {
    if (!VALID_QUESTION_IDS.has(questionId)) {
      throw new Error(`ID pertanyaan tidak dikenal: ${questionId}.`);
    }

    if (answeredIds.has(questionId)) {
      throw new Error(`Pertanyaan ${questionId} dijawab lebih dari sekali.`);
    }

    if (!CATEGORY_KEYS.includes(category)) {
      throw new Error(`Kategori jawaban tidak dikenal: ${category}.`);
    }

    answeredIds.add(questionId);
    scores[category] += 1;
  }

  if (answeredIds.size !== QUESTION_COUNT) {
    throw new Error('Masih terdapat pertanyaan yang belum dijawab.');
  }

  return scores;
}

export function getOutcome(scores) {
  const isValidScores = CATEGORY_KEYS.every(
    (category) =>
      Number.isInteger(scores?.[category]) &&
      scores[category] >= 0
  );

  if (!isValidScores) {
    throw new Error('Data skor tidak valid.');
  }

  const totalScore = CATEGORY_KEYS.reduce(
    (total, category) => total + scores[category],
    0
  );

  if (totalScore !== QUESTION_COUNT) {
    throw new Error(
      `Total skor harus berjumlah ${QUESTION_COUNT}.`
    );
  }

  const highestScore = Math.max(
    ...CATEGORY_KEYS.map((category) => scores[category])
  );

  const leaders = CATEGORY_KEYS.filter(
    (category) => scores[category] === highestScore
  );

  if (leaders.length === 1) {
    return {
      type: 'winner',
      category: leaders[0],
      tiedCategories: [],
    };
  }

  if (leaders.length === 2) {
    return {
      type: 'tie',
      category: null,
      tiedCategories: leaders,
    };
  }

  throw new Error('Hasil kuis tidak dapat ditentukan.');
}

export function getFinalCategory(outcome, tieBreakChoice) {
  if (outcome?.type === 'winner') {
    return outcome.category;
  }

  if (
    outcome?.type === 'tie' &&
    Array.isArray(outcome.tiedCategories) &&
    outcome.tiedCategories.length === 2 &&
    outcome.tiedCategories.includes(tieBreakChoice)
  ) {
    return tieBreakChoice;
  }

  throw new Error(
    'Pilihan pemecah seri tidak sesuai dengan kategori yang seri.'
  );
}
