import { categories } from '../data/profiles.js';

export default function ScoreBreakdown({ scores, result }) {
  return (
    <section className="score-breakdown" aria-labelledby="score-title">
      <div className="section-heading-row">
        <div>
          <p className="eyebrow">RINGKASAN JAWABAN</p>
          <h2 id="score-title">Skor dari 8 pertanyaan</h2>
        </div>
        <span className="score-total">8 / 8</span>
      </div>
      <div className="score-list">
        {Object.entries(categories).map(([key, profile]) => (
          <div className="score-item" key={key}>
            <div className="score-label-row">
              <span className={result === key ? 'score-label is-result' : 'score-label'}>{profile.label}</span>
              <span className="score-value">{scores[key]} <span>poin</span></span>
            </div>
            <div className="score-track" role="img" aria-label={`${profile.label}: ${scores[key]} dari 8 poin`}>
              <span className={`score-fill ${result === key ? 'is-result' : ''}`} style={{ width: `${(scores[key] / 8) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
