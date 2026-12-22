import { categories, tieBreakDescriptions } from '../data/profiles.js';

export default function TieBreakView({ tiedCategories, scores, choice, onChoose, onBack, onContinue }) {
  return (
    <section className="screen tie-screen" aria-labelledby="tie-title">
      <div className="step-label"><span className="step-number">+</span><span>PENENTU HASIL</span></div>

      <div className="tie-layout">
        <div className="tie-intro">
          <p className="eyebrow">DUA KECENDERUNGAN SAMA KUAT</p>
          <h1 id="tie-title">Mana yang lebih sering kamu pilih saat mulai belajar?</h1>
          <p className="lead-copy">Skor tertinggimu sama. Pilih pendekatan yang paling terasa dekat dengan kebiasaanmu. Pilihan ini hanya menentukan hasil akhir, tidak mengubah skor delapan jawaban sebelumnya.</p>
          <p className="tie-score-note">Skor tertinggi sama: {tiedCategories.map((key) => `${categories[key].label} ${scores[key]} poin`).join(' dan ')}. Pilih salah satu untuk menetapkan hasil akhir.</p>
        </div>

        <div className="tie-options" role="group" aria-label="Pilih salah satu kategori yang seri">
          {tiedCategories.map((key, index) => (
            <button
              key={key}
              type="button"
              className={`tie-option ${choice === key ? 'is-selected' : ''}`}
              aria-pressed={choice === key}
              onClick={() => onChoose(key)}
            >
              <span className="tie-option-topline">
                <span className="tie-letter">{String.fromCharCode(65 + index)}</span>
                <span className="tie-choice-state">{choice === key ? 'DIPILIH' : 'PILIHAN'}</span>
              </span>
              <span className="tie-option-title">{categories[key].label}</span>
              <span className="tie-option-description">{tieBreakDescriptions[key]}</span>
              <span className="tie-radio" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>

      <div className="tie-actions">
        <button className="button button-text" type="button" onClick={onBack}>Kembali ke jawaban</button>
        <button className="button button-primary" type="button" disabled={!choice} onClick={onContinue}>Lanjut isi data</button>
      </div>
    </section>
  );
}
