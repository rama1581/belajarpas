import { categories } from '../data/profiles.js';
import ScoreBreakdown from './ScoreBreakdown.jsx';
import { QUESTION_COUNT } from '../data/questions.js';

export default function ResultView({
  participant,
  category,
  scores,
  usedTieBreak,
  onRestart,
}) {
  const profile = categories[category];

  if (!profile) {
    return (
      <section className="screen result-screen" role="alert">
        <p>Hasil belum dapat ditampilkan karena kategori tidak valid.</p>
        <button
          className="button button-primary"
          type="button"
          onClick={onRestart}
        >
          Kembali ke awal
        </button>
      </section>
    );
  }

  return (
    <section className="screen result-screen" aria-labelledby="result-title">
      <div className="result-heading">
        <div className="step-label">
          <span className="step-number">03</span>
          <span>HASIL BELAJARPAS</span>
        </div>

        <p className="result-greeting">
          Halo, {participant.name}.
        </p>

        <p className="result-email">
          Hasil ini ditampilkan untuk {participant.email}
        </p>
      </div>

      <div className="result-hero">
        <div className="result-index" aria-hidden="true">
          BP / {String(QUESTION_COUNT).padStart(2, '0')}
        </div>

        <p className="eyebrow">KECENDERUNGAN BELAJARMU</p>

        <h1 id="result-title">
          {profile.label}
          <span className="brand-period">.</span>
        </h1>

        <p className="result-summary">
          {profile.summary}
        </p>

        <p className="result-description">
          {profile.description}
        </p>
      </div>

      <div className="result-details">
        <section className="tips-section" aria-labelledby="tips-title">
          <p className="eyebrow">BISA KAMU COBA</p>
          <h2 id="tips-title">Beberapa cara untuk belajar</h2>

          <ol className="tips-list">
            {profile.tips.map((tip, index) => (
              <li key={tip}>
                <span className="tip-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{tip}</span>
              </li>
            ))}
          </ol>
        </section>

        <ScoreBreakdown scores={scores} result={category} />
      </div>

      <aside className="result-note">
        <span className="note-mark" aria-hidden="true">i</span>

        <p>
          {usedTieBreak
            ? 'Dua kategori memiliki skor tertinggi yang sama, jadi pilihan tambahanmu digunakan untuk menetapkan hasil akhir tanpa mengubah skor kuis. '
            : ''}
          Hasil ini menggambarkan preferensi yang muncul dari jawabanmu,
          bukan label tetap atau ukuran kemampuan. Kamu tetap bisa
          menggabungkan berbagai cara belajar sesuai materi dan situasi.
        </p>
      </aside>

      <div className="result-footer">
        <span>SELESAI / BELAJARPAS</span>

        <button
          className="button button-primary"
          type="button"
          onClick={onRestart}
        >
          Ulangi kuis
        </button>
      </div>
    </section>
  );
}
