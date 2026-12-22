import { useEffect, useState } from 'react';
import { questions, QUESTION_COUNT } from '../data/questions.js';
import {
  calculateScores,
  createEmptyScores,
  getFinalCategory,
  getOutcome,
  CATEGORY_KEYS,
} from '../utils/scoring.js';

const STORAGE_KEY = 'belajarpas-progress-v1';

const initialParticipant = {
  name: '',
  email: '',
};

const validScreens = [
  'intro',
  'quiz',
  'tieBreak',
  'participantForm',
  'result',
];

function createInitialProgress() {
  return {
    screen: 'intro',
    questionIndex: 0,
    answers: {},
    scores: createEmptyScores(),
    outcome: null,
    tieChoice: '',
    finalCategory: '',
    participant: { ...initialParticipant },
  };
}

function loadProgress() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return createInitialProgress();

    const parsed = JSON.parse(saved);

    if (
        !parsed ||
        !validScreens.includes(parsed.screen) ||
        typeof parsed.answers !== 'object' ||
        parsed.answers === null ||
        Array.isArray(parsed.answers)
    ) {
        return createInitialProgress();
    }

    // Jika pengguna sudah kembali ke halaman awal,
    // jangan pulihkan progres kuis sebelumnya.
    if (parsed.screen === 'intro') {
        return createInitialProgress();
    }

    const validQuestionIds = new Set(
      questions.map((question) => String(question.id))
    );

    const answers = Object.fromEntries(
      Object.entries(parsed.answers).filter(
        ([id, category]) =>
          validQuestionIds.has(id) &&
          CATEGORY_KEYS.includes(category)
      )
    );

    const questionIndex = Number.isInteger(parsed.questionIndex)
      ? Math.min(Math.max(parsed.questionIndex, 0), QUESTION_COUNT - 1)
      : 0;

    const participant = {
      name:
        typeof parsed.participant?.name === 'string'
          ? parsed.participant.name
          : '',
      email:
        typeof parsed.participant?.email === 'string'
          ? parsed.participant.email
          : '',
    };

    const progress = {
      ...createInitialProgress(),
      screen: parsed.screen,
      questionIndex,
      answers,
      participant,
    };

    const allAnswered = questions.every(
      (question) => answers[question.id]
    );

    if (allAnswered) {
      const scores = calculateScores(answers);
      const outcome = getOutcome(scores);

      progress.scores = scores;
      progress.outcome = outcome;

      if (outcome.type === 'winner') {
        progress.finalCategory = outcome.category;
      } else if (
        outcome.type === 'tie' &&
        outcome.tiedCategories.includes(parsed.tieChoice)
      ) {
        progress.tieChoice = parsed.tieChoice;
        progress.finalCategory = parsed.tieChoice;
      }

      if (
        !outcome ||
        (progress.screen === 'tieBreak' && outcome.type !== 'tie') ||
        (progress.screen === 'result' && !progress.finalCategory) ||
        (progress.screen === 'participantForm' && !progress.finalCategory)
      ) {
        progress.screen = 'quiz';
        progress.finalCategory = '';
      }
    } else {
      progress.screen = 'quiz';
    }

    return progress;
  } catch {
    return createInitialProgress();
  }
}

export default function useQuiz() {
  const [initialProgress] = useState(loadProgress);

  const [screen, setScreen] = useState(initialProgress.screen);
  const [questionIndex, setQuestionIndex] = useState(
    initialProgress.questionIndex
  );
  const [answers, setAnswers] = useState(initialProgress.answers);
  const [scores, setScores] = useState(initialProgress.scores);
  const [outcome, setOutcome] = useState(initialProgress.outcome);
  const [tieChoice, setTieChoice] = useState(initialProgress.tieChoice);
  const [finalCategory, setFinalCategory] = useState(
    initialProgress.finalCategory
  );
  const [participant, setParticipant] = useState(
    initialProgress.participant
  );
  const [appError, setAppError] = useState('');

  const currentQuestion = questions[questionIndex];
  const selectedAnswer = answers[currentQuestion?.id];

  useEffect(() => {
    const progress = {
      screen,
      questionIndex,
      answers,
      scores,
      outcome,
      tieChoice,
      finalCategory,
      participant,
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      setAppError(
        'Progres belum dapat disimpan di browser ini.'
      );
    }
  }, [
    screen,
    questionIndex,
    answers,
    scores,
    outcome,
    tieChoice,
    finalCategory,
    participant,
  ]);

  function resetApp() {
    try {
        localStorage.removeItem(STORAGE_KEY);
    } catch {
        // State aplikasi tetap di-reset meskipun storage tidak tersedia.
    }

    setScreen('intro');
    setQuestionIndex(0);
    setAnswers({});
    setScores(createEmptyScores());
    setOutcome(null);
    setTieChoice('');
    setFinalCategory('');
    setParticipant({ ...initialParticipant });
    setAppError('');
    }

  function startQuiz() {
    setQuestionIndex(0);
    setAnswers({});
    setScores(createEmptyScores());
    setOutcome(null);
    setTieChoice('');
    setFinalCategory('');
    setParticipant({ ...initialParticipant });
    setAppError('');
    setScreen('quiz');
  }

  function chooseAnswer(category) {
    if (!currentQuestion || !CATEGORY_KEYS.includes(category)) return;

    setAnswers((previous) => ({
      ...previous,
      [currentQuestion.id]: category,
    }));

    setAppError('');
  }

  function completeQuiz() {
    try {
      const allAnswered = questions.every(
        (question) => answers[question.id]
      );

      if (
        !allAnswered ||
        Object.keys(answers).length !== QUESTION_COUNT
      ) {
        setAppError(
          'Masih ada pertanyaan yang belum dijawab. Periksa kembali jawabanmu.'
        );
        return;
      }

      const nextScores = calculateScores(answers);
      const nextOutcome = getOutcome(nextScores);

      setScores(nextScores);
      setOutcome(nextOutcome);
      setTieChoice('');
      setFinalCategory(
        nextOutcome.type === 'winner' ? nextOutcome.category : ''
      );
      setAppError('');

      setScreen(
        nextOutcome.type === 'tie' ? 'tieBreak' : 'participantForm'
      );
    } catch {
      setAppError(
        'Jawaban belum dapat dihitung. Silakan periksa kembali dan coba lagi.'
      );
    }
  }

  function goToNextQuestion() {
    if (!selectedAnswer) return;

    if (questionIndex < QUESTION_COUNT - 1) {
      setQuestionIndex((index) => index + 1);
      setAppError('');
      return;
    }

    completeQuiz();
  }

  function goToPreviousQuestion() {
    if (questionIndex > 0) {
      setQuestionIndex((index) => index - 1);
      setAppError('');
    }
  }

  function continueFromTieBreak() {
    if (!outcome || outcome.type !== 'tie' || !tieChoice) return;

    try {
      const category = getFinalCategory(outcome, tieChoice);

      setFinalCategory(category);
      setScreen('participantForm');
      setAppError('');
    } catch {
      setAppError(
        'Pilih salah satu kategori yang memperoleh skor tertinggi.'
      );
    }
  }

  function goBackFromTieBreak() {
    setQuestionIndex(QUESTION_COUNT - 1);
    setScreen('quiz');
    setAppError('');
  }

  function goBackFromForm() {
    if (outcome?.type === 'tie') {
      setScreen('tieBreak');
    } else {
      setQuestionIndex(QUESTION_COUNT - 1);
      setScreen('quiz');
    }

    setAppError('');
  }

  function updateParticipant(data) {
    setParticipant((previous) => ({
      ...previous,
      ...data,
    }));
  }

  function submitParticipant(data) {
    setParticipant({
      name: data.name.trim(),
      email: data.email.trim(),
    });

    setScreen('result');
    setAppError('');
  }

  return {
    screen,
    questionIndex,
    answers,
    scores,
    outcome,
    tieChoice,
    finalCategory,
    participant,
    appError,
    currentQuestion,
    selectedAnswer,

    setAppError,
    setTieChoice,
    updateParticipant,

    resetApp,
    startQuiz,
    chooseAnswer,
    goToNextQuestion,
    goToPreviousQuestion,
    continueFromTieBreak,
    goBackFromTieBreak,
    goBackFromForm,
    submitParticipant,
  };
}
