
import { useState } from 'react';
import { validateParticipant } from '../utils/validation.js';

export default function ParticipantForm({
  participant,
  onChange,
  onBack,
  onSubmit,
}) {
  const [errors, setErrors] = useState({});

  function updateField(field, value) {
    onChange({ [field]: value });

    if (errors[field]) {
      setErrors((previous) => ({
        ...previous,
        [field]: '',
      }));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = validateParticipant(
      participant.name,
      participant.email
    );

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      onSubmit({
        name: participant.name.trim(),
        email: participant.email.trim(),
      });
    }
  }

  return (
    <section className="screen form-screen" aria-labelledby="form-title">
      <div className="step-label">
        <span className="step-number">02</span>
        <span>SEBELUM MELIHAT HASIL</span>
      </div>

      <div className="form-layout">
        <div className="form-intro">
          <p className="eyebrow">TINGGAL SELANGKAH LAGI</p>
          <h1 id="form-title">Hasil kuismu sudah siap.</h1>
          <p className="lead-copy">
            Isi nama dan email untuk menampilkan hasil. Informasi ini hanya
            digunakan di halaman hasil dan tidak dikirim ke layanan lain.
          </p>
        </div>

        <form
          className="participant-form"
          onSubmit={handleSubmit}
          noValidate
        >
          <div className="field-group">
            <label htmlFor="participant-name">Nama</label>
            <input
              id="participant-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Nama kamu"
              value={participant.name}
              required
              onChange={(event) =>
                updateField('name', event.target.value)
              }
              aria-invalid={Boolean(errors.name)}
              aria-describedby={
                errors.name ? 'name-error' : undefined
              }
            />

            {errors.name && (
              <p className="field-error" id="name-error" role="alert">
                {errors.name}
              </p>
            )}
          </div>

          <div className="field-group">
            <label htmlFor="participant-email">Email</label>
            <input
              id="participant-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="nama@email.com"
              value={participant.email}
              required
              onChange={(event) =>
                updateField('email', event.target.value)
              }
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? 'email-error' : undefined
              }
            />

            {errors.email && (
              <p className="field-error" id="email-error" role="alert">
                {errors.email}
              </p>
            )}
          </div>

          <p className="privacy-note">
            Tidak ada akun yang perlu dibuat. Data tidak disimpan setelah
            halaman dimuat ulang.
          </p>

          <div className="form-actions">
            <button
              className="button button-text"
              type="button"
              onClick={onBack}
            >
              Kembali
            </button>

            <button className="button button-primary" type="submit">
              Lihat hasilku
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
