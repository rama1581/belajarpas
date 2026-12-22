import AnswerOption from './AnswerOption.jsx';
import QuizProgress from './QuizProgress.jsx';

export default function QuestionView({ question, currentIndex, total, selected, onSelect, onBack, onNext }) {
  return (
    <section className="screen quiz-screen" aria-labelledby="question-title">
      <QuizProgress current={currentIndex + 1} total={total} />

      <div className="question-layout">
        <div className="question-index" aria-hidden="true">
          <span>PERTANYAAN</span>
          <strong>{String(currentIndex + 1).padStart(2, '0')}</strong>
        </div>

        <div className="question-content">
          <p className="eyebrow question-kicker">PILIH YANG PALING MENGGAMBARKAN DIRIMU</p>
          <h1 id="question-title" className="question-title">{question.prompt}</h1>
          <p className="question-helper">Tidak ada jawaban benar atau salah. Pilih satu jawaban yang paling mendekati kebiasaanmu.</p>

          <div className="answer-list" role="group" aria-label="Pilihan jawaban">
            {question.options.map((option, index) => (
              <AnswerOption
                key={`${question.id}-${option.category}`}
                option={option}
                index={index}
                selected={selected === option.category}
                onSelect={() => onSelect(option.category)}
              />
            ))}
          </div>

          <div className="question-actions">
            <button className="button button-text" type="button" onClick={onBack} disabled={currentIndex === 0}>
              Kembali
            </button>
            <button className="button button-primary" type="button" onClick={onNext} disabled={!selected}>
              {currentIndex === total - 1 ? 'Selesaikan kuis' : 'Pertanyaan berikutnya'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
