import { categories } from '../data/profiles.js';
import { QUESTION_COUNT } from '../data/questions.js';

export default function IntroView({ onStart }) {
  const categoryList = Object.entries(categories);

  return (
    <section className="screen intro-screen" aria-labelledby="intro-title">
      <div className="intro-copy">
        <p className="eyebrow intro-eyebrow">
          <span className="eyebrow-rule" />
          KENALI KEBIASAAN BELAJARMU
        </p>

        <h1 id="intro-title">
          Belajar punya banyak cara.{' '}
          <span>Temukan yang dekat denganmu.</span>
        </h1>

        <p className="intro-description">
          Jawab {QUESTION_COUNT} pertanyaan tentang kebiasaanmu saat belajar.
          BelajarPas akan membantu melihat kecenderungan yang paling
          sering muncul.
        </p>

        <button
          className="button button-primary intro-cta"
          type="button"
          onClick={onStart}
        >
          Mulai kuis
        </button>

        <p className="intro-footnote">
          {QUESTION_COUNT} pertanyaan <span aria-hidden="true">·</span>{' '}
          Pilih satu jawaban di setiap pertanyaan
        </p>
      </div>

      <aside
        className="intro-side"
        aria-label="Kategori kecenderungan belajar"
      >
        <div className="side-note-top">
          <span className="eyebrow">CATATAN 01</span>
          <span className="side-index">BP / 01</span>
        </div>

        <h2>Tiga kecenderungan yang akan kamu kenali</h2>

        <ul className="category-preview">
          {categoryList.map(([key, profile], index) => (
            <li key={key}>
              <span className="preview-number">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span>{profile.label}</span>
            </li>
          ))}
        </ul>

        <p className="side-note-bottom">
          Hasilnya adalah titik awal untuk memahami kebiasaanmu,
          bukan batasan cara kamu belajar.
        </p>
      </aside>
    </section>
  );
}
