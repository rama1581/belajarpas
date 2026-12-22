export default function BrandHeader({ onHome }) {
  return (
    <header className="brand-header">
      <button className="brand-mark" type="button" onClick={onHome} aria-label="Kembali ke halaman awal BelajarPas">
        <span className="brand-name">BelajarPas<span className="brand-period">.</span></span>
      </button>
      <span className="header-note">RUANG KECIL UNTUK MENGENAL CARA BELAJAR</span>
    </header>
  );
}
