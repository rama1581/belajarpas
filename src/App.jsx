
import BrandHeader from './components/BrandHeader.jsx';
import IntroView from './components/IntroView.jsx';
import QuestionView from './components/QuestionView.jsx';
import TieBreakView from './components/TieBreakView.jsx';
import ParticipantForm from './components/ParticipantForm.jsx';
import ResultView from './components/ResultView.jsx';
import { questions, QUESTION_COUNT } from './data/questions.js';
import useQuiz from './hooks/useQuiz.js';

export default function App() {
  const quiz = useQuiz();

  return (
    <div className="app-shell mx-auto w-full">
      <a className="skip-link" href="#main-content">
        Lewati ke isi
      </a>

      <BrandHeader onHome={quiz.resetApp} />

      <main id="main-content" className="main-content" tabIndex={-1}>
        {quiz.appError && (
          <div className="app-error" role="alert">
            <p>{quiz.appError}</p>
            <button
              className="error-dismiss"
              type="button"
              onClick={() => quiz.setAppError('')}
            >
              Tutup
            </button>
          </div>
        )}

        {quiz.screen === 'intro' && (
          <IntroView onStart={quiz.startQuiz} />
        )}

        {quiz.screen === 'quiz' && quiz.currentQuestion && (
          <QuestionView
            question={quiz.currentQuestion}
            currentIndex={quiz.questionIndex}
            total={QUESTION_COUNT}
            selected={quiz.selectedAnswer}
            onSelect={quiz.chooseAnswer}
            onBack={quiz.goToPreviousQuestion}
            onNext={quiz.goToNextQuestion}
          />
        )}

        {quiz.screen === 'tieBreak' && quiz.outcome?.type === 'tie' && (
          <TieBreakView
            tiedCategories={quiz.outcome.tiedCategories}
            scores={quiz.scores}
            choice={quiz.tieChoice}
            onChoose={quiz.setTieChoice}
            onBack={quiz.goBackFromTieBreak}
            onContinue={quiz.continueFromTieBreak}
          />
        )}

        {quiz.screen === 'participantForm' && quiz.finalCategory && (
          <ParticipantForm
            participant={quiz.participant}
            onChange={quiz.updateParticipant}
            onBack={quiz.goBackFromForm}
            onSubmit={quiz.submitParticipant}
          />
        )}

        {quiz.screen === 'result' && quiz.finalCategory && (
          <ResultView
            participant={quiz.participant}
            category={quiz.finalCategory}
            scores={quiz.scores}
            usedTieBreak={quiz.outcome?.type === 'tie'}
            onRestart={quiz.resetApp}
          />
        )}
      </main>
    </div>
  );
}
