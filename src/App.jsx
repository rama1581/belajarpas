import { useState } from 'react';
import BrandHeader from './components/BrandHeader.jsx';
import IntroView from './components/IntroView.jsx';
import QuestionView from './components/QuestionView.jsx';
import TieBreakView from './components/TieBreakView.jsx';
import ParticipantForm from './components/ParticipantForm.jsx';
import ResultView from './components/ResultView.jsx';
import { questions } from './data/questions.js';
import { calculateScores, createEmptyScores, getFinalCategory, getOutcome } from './utils/scoring.js';

const initialParticipant = { name: '', email: '' };

export default function App() {
  const [screen, setScreen] = useState('intro');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [scores, setScores] = useState(createEmptyScores);
  const [outcome, setOutcome] = useState(null);
  const [tieChoice, setTieChoice] = useState('');
  const [finalCategory, setFinalCategory] = useState('');
  const [participant, setParticipant] = useState(initialParticipant);
  const [appError, setAppError] = useState('');

  const currentQuestion = questions[questionIndex];
  const selectedAnswer = answers[currentQuestion?.id];

  function resetApp() {
    setScreen('intro');
    setQuestionIndex(0);
    setAnswers({});
    setScores(createEmptyScores());
    setOutcome(null);
    setTieChoice('');
    setFinalCategory('');
    setParticipant(initialParticipant);
    setAppError('');
  }

  function startQuiz() {
    setQuestionIndex(0);
    setAnswers({});
    setAppError('');
    setScreen('quiz');
  }

  function chooseAnswer(category) {
    setAnswers((previous) => ({ ...previous, [currentQuestion.id]: category }));
  }

  function completeQuiz() {
    try {
      if (Object.keys(answers).length !== questions.length) {
        setAppError('Masih ada pertanyaan yang belum dijawab. Periksa kembali jawabanmu.');
        return;
      }

      const nextScores = calculateScores(answers);
      const nextOutcome = getOutcome(nextScores);

      setScores(nextScores);
      setOutcome(nextOutcome);
      setTieChoice('');
      setFinalCategory(nextOutcome.type === 'winner' ? nextOutcome.category : '');
      setAppError('');
      setScreen(nextOutcome.type === 'tie' ? 'tieBreak' : 'participantForm');
    } catch {
      setAppError('Jawaban belum dapat dihitung. Silakan periksa kembali dan coba lagi.');
    }
  }

  function goToNextQuestion() {
    if (!selectedAnswer) return;

    if (questionIndex < questions.length - 1) {
      setQuestionIndex((index) => index + 1);
      setAppError('');
      return;
    }

    completeQuiz();
  }

  function goToPreviousQuestion() {
    if (questionIndex > 0) setQuestionIndex((index) => index - 1);
  }

  function continueFromTieBreak() {
    if (!outcome || outcome.type !== 'tie' || !tieChoice) return;

    try {
      setFinalCategory(getFinalCategory(outcome, tieChoice));
      setScreen('participantForm');
      setAppError('');
    } catch {
      setAppError('Pilih salah satu kategori yang memperoleh skor tertinggi.');
    }
  }

  function goBackFromTieBreak() {
    setQuestionIndex(questions.length - 1);
    setScreen('quiz');
  }

  function goBackFromForm() {
    if (outcome?.type === 'tie') {
      setScreen('tieBreak');
    } else {
      setQuestionIndex(questions.length - 1);
      setScreen('quiz');
    }
  }

  function submitParticipant(data) {
    setParticipant(data);
    setScreen('result');
  }

  return (
    <div className="app-shell mx-auto w-full">
      <a className="skip-link" href="#main-content">Lewati ke isi</a>
      <BrandHeader onHome={resetApp} />

      <main id="main-content" className="main-content" tabIndex={-1}>
        {appError && (
          <div className="app-error" role="alert">
            <p>{appError}</p>
            <button className="error-dismiss" type="button" onClick={() => setAppError('')}>Tutup</button>
          </div>
        )}

        {screen === 'intro' && <IntroView onStart={startQuiz} />}

        {screen === 'quiz' && (
          <QuestionView
            question={currentQuestion}
            currentIndex={questionIndex}
            total={questions.length}
            selected={selectedAnswer}
            onSelect={chooseAnswer}
            onBack={goToPreviousQuestion}
            onNext={goToNextQuestion}
          />
        )}

        {screen === 'tieBreak' && outcome?.type === 'tie' && (
          <TieBreakView
            tiedCategories={outcome.tiedCategories}
            scores={scores}
            choice={tieChoice}
            onChoose={setTieChoice}
            onBack={goBackFromTieBreak}
            onContinue={continueFromTieBreak}
          />
        )}

        {screen === 'participantForm' && finalCategory && (
          <ParticipantForm onBack={goBackFromForm} onSubmit={submitParticipant} />
        )}

        {screen === 'result' && finalCategory && (
          <ResultView
            participant={participant}
            category={finalCategory}
            scores={scores}
            usedTieBreak={outcome?.type === 'tie'}
            onRestart={resetApp}
          />
        )}
      </main>

      <footer className="site-footer">
        <span>BelajarPas<span className="brand-period">.</span></span>
        <span>Kenali kebiasaanmu, temukan cara yang bisa dicoba.</span>
      </footer>
    </div>
  );
}
