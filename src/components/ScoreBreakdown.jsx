import { categories } from '../data/profiles.js';
import { QUESTION_COUNT } from '../data/questions.js';

export default function ScoreBreakdown({ scores, result }) {
  return (
    <section className="score-breakdown" aria-labelledby="score-title">
      <div className="section-heading-row">
        <div>
          <p className="eyebrow">RINGKASAN JAWABAN</p>
          <h2 id="score-title">
            Skor dari {QUESTION_COUNT} pertanyaan
          </h2>
        </div>

        <span className="score-total">
          {QUESTION_COUNT} / {QUESTION_COUNT}
        </span>
      </div>

      <div className="score-list">
        {Object.entries(categories).map(([key, profile]) => {
          const isResult = result === key;
          const percentage =
            (scores[key] / QUESTION_COUNT) * 100;

          return (
            <div className="score-item" key={key}>
              <div className="score-label-row">
                <span
                  className={
                    isResult
                      ? 'score-label is-result'
                      : 'score-label'
                  }
                >
                  {profile.label}
                  {isResult && (
                    <span className="score-result-label">
                      {' '}· Hasil akhir
                    </span>
                  )}
                </span>

                <span className="score-value">
                  {scores[key]} <span>poin</span>
                </span>
              </div>

              <div
                className="score-track"
                role="img"
                aria-label={`${profile.label}: ${scores[key]} dari ${QUESTION_COUNT} poin`}
              >
                <span
                  className={`score-fill ${isResult ? 'is-result' : ''}`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
