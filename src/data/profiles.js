export const categories = {
  visual: {
    label: 'Visual',
    description:
      'Jawabanmu menunjukkan kecenderungan untuk terbantu oleh informasi yang terlihat, seperti susunan tulisan, diagram, ilustrasi, atau hubungan antarkonsep.',
    summary: 'Kamu cenderung memperhatikan bagaimana informasi disusun dan ditampilkan.',
    tips: [
      'Ubah materi yang panjang menjadi peta konsep atau diagram sederhana.',
      'Gunakan tabel untuk membandingkan istilah, proses, atau karakteristik.',
      'Tandai bagian penting dengan struktur catatan yang konsisten.',
      'Uji pemahaman dengan menjelaskan kembali diagram tanpa melihat catatan.',
    ],
  },
  auditory: {
    label: 'Auditori',
    description:
      'Jawabanmu menunjukkan kecenderungan untuk terbantu oleh penjelasan lisan, diskusi, dan mengolah kembali materi melalui kata-kata.',
    summary: 'Kamu cenderung memahami materi dengan mendengar dan membicarakannya.',
    tips: [
      'Jelaskan materi dengan kata-katamu sendiri seolah sedang mengajar teman.',
      'Diskusikan topik yang sulit dan catat pertanyaan yang belum terjawab.',
      'Coba rekam rangkuman singkat, lalu dengarkan kembali untuk mengulang materi.',
      'Padukan diskusi dengan latihan tertulis agar pemahaman bisa diperiksa.',
    ],
  },
  kinesthetic: {
    label: 'Kinestetik',
    description:
      'Jawabanmu menunjukkan kecenderungan untuk terbantu ketika materi dipelajari melalui praktik, percobaan, simulasi, atau latihan langsung.',
    summary: 'Kamu cenderung ingin mencoba dan menerapkan materi secara langsung.',
    tips: [
      'Mulai dari contoh kecil, lalu kerjakan latihan dengan tingkat kesulitan bertahap.',
      'Gunakan simulasi, eksperimen, atau demonstrasi jika sesuai dengan materinya.',
      'Bagi sesi belajar menjadi beberapa bagian dengan target praktik yang jelas.',
      'Setelah mencoba, tulis apa yang berhasil dan bagian yang masih membingungkan.',
    ],
  },
};

export const tieBreakDescriptions = {
  visual: 'Saya lebih mudah memulai dengan melihat contoh, diagram, atau susunan informasi.',
  auditory: 'Saya lebih mudah memulai dengan mendengarkan penjelasan atau membahasnya.',
  kinesthetic: 'Saya lebih mudah memulai dengan mencoba contoh atau melakukan latihan.',
};
