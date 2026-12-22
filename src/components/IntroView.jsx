const categories = ['Visual', 'Auditori', 'Kinestetik'];

export default function IntroView({ onStart }) {
  return (
    <section className="screen intro-screen" aria-labelledby="intro-title">
      <div className="intro-copy">
        <p className="eyebrow intro-eyebrow"><span className="eyebrow-rule" /> KENALI KEBIASAAN BELAJARMU</p>
        <h1 id="intro-title">Belajar punya banyak cara. <span>Temukan yang dekat denganmu.</span></h1>
        <p className="intro-description">Jawab delapan pertanyaan tentang kebiasaanmu saat belajar. BelajarPas akan membantu melihat kecenderungan yang paling sering muncul.</p>
        <button className="button button-primary intro-cta" type="button" onClick={onStart}>Mulai kuis</button>
        <p className="intro-footnote">8 pertanyaan <span aria-hidden="true">·</span> Pilih satu jawaban di setiap pertanyaan</p>
      </div>

      <aside className="intro-side" aria-label="Kategori kecenderungan belajar">
        <div className="side-note-top">
          <span className="eyebrow">CATATAN 01</span>
          <span className="side-index">BP / 01</span>
        </div>
        <h2>Tiga kecenderungan yang akan kamu kenali</h2>
        <ul className="category-preview">
          {categories.map((category, index) => (
            <li key={category}>
              <span className="preview-number">0{index + 1}</span>
              <span>{category}</span>
            </li>
          ))}
        </ul>
        <p className="side-note-bottom">Hasilnya adalah titik awal untuk memahami kebiasaanmu, bukan batasan cara kamu belajar.</p>
      </aside>
    </section>
  );
}
