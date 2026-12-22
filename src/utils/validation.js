const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateParticipant(name, email) {
  const errors = {};
  const cleanName = name.trim();
  const cleanEmail = email.trim();

  if (!cleanName) errors.name = 'Nama perlu diisi.';
  if (!cleanEmail) {
    errors.email = 'Email perlu diisi.';
  } else if (!emailPattern.test(cleanEmail)) {
    errors.email = 'Masukkan alamat email dengan format yang benar.';
  }

  return errors;
}
