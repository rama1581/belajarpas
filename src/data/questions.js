
const option = (category, label) => ({ category, label });

export const questions = [
  {
    id: 'q1',
    prompt: 'Saat mulai mempelajari materi yang benar-benar baru, apa yang biasanya kamu lakukan?',
    options: [
      option('visual', 'Mencari diagram, ilustrasi, atau contoh yang bisa dilihat.'),
      option('auditory', 'Mendengarkan penjelasan atau meminta seseorang menerangkannya.'),
      option('kinesthetic', 'Mencoba contoh atau langsung mengerjakan sesuatu.'),
    ],
  },
  {
    id: 'q2',
    prompt: 'Ketika ingin mengingat kembali materi sebelum ujian, cara mana yang paling sering kamu pilih?',
    options: [
      option('auditory', 'Mengucapkan kembali materi atau mendiskusikannya.'),
      option('kinesthetic', 'Mengerjakan latihan soal atau simulasi.'),
      option('visual', 'Membaca catatan, peta konsep, atau rangkuman.'),
    ],
  },
  {
    id: 'q3',
    prompt: 'Petunjuk tugas terasa kurang jelas. Apa yang paling membantu untuk memahaminya?',
    options: [
      option('kinesthetic', 'Mencoba langkah pertama sambil melihat apa yang terjadi.'),
      option('visual', 'Melihat contoh hasil atau urutan langkah dalam bentuk gambar.'),
      option('auditory', 'Mendengar penjelasan ulang dan bertanya langsung.'),
    ],
  },
  {
    id: 'q4',
    prompt: 'Kamu sedang mempelajari konsep yang cukup rumit. Apa pendekatan yang cenderung kamu gunakan?',
    options: [
      option('visual', 'Menggambar hubungan antarbagian atau membuat bagan.'),
      option('kinesthetic', 'Mencoba kasus sederhana untuk melihat cara kerjanya.'),
      option('auditory', 'Membicarakan konsep itu sampai urutannya terasa masuk akal.'),
    ],
  },
  {
    id: 'q5',
    prompt: 'Dalam sesi belajar bersama, kegiatan mana yang paling membuatmu terlibat?',
    options: [
      option('auditory', 'Mendengarkan penjelasan dan bertukar pendapat.'),
      option('visual', 'Memperhatikan catatan, diagram, atau materi di layar.'),
      option('kinesthetic', 'Mengikuti demonstrasi dan mencoba sendiri.'),
    ],
  },
  {
    id: 'q6',
    prompt: 'Saat mengerjakan tugas kelompok, bagian mana yang paling ingin kamu kerjakan?',
    options: [
      option('kinesthetic', 'Membuat prototipe, praktik, atau menjalankan demonstrasi.'),
      option('auditory', 'Memimpin diskusi atau menyampaikan hasil kelompok.'),
      option('visual', 'Menyusun slide, diagram, atau tata letak informasi.'),
    ],
  },
  {
    id: 'q7',
    prompt: 'Ketika membaca materi yang panjang, apa yang biasanya kamu lakukan agar lebih mudah memahaminya?',
    options: [
      option('visual', 'Menandai bagian penting dan menyusun catatan terstruktur.'),
      option('auditory', 'Membaca beberapa bagian dengan suara atau membahasnya.'),
      option('kinesthetic', 'Berhenti sejenak untuk mencoba contoh yang dibahas.'),
    ],
  },
  {
    id: 'q8',
    prompt: 'Teman meminta bantuan untuk memahami materi. Bagaimana kamu biasanya menjelaskannya?',
    options: [
      option('auditory', 'Menerangkan dengan kata-kata dan mengajak berdiskusi.'),
      option('kinesthetic', 'Mengajak teman mencoba langkah atau contoh langsung.'),
      option('visual', 'Membuat sketsa, bagan, atau contoh tertulis.'),
    ],
  },
];

export const QUESTION_COUNT = questions.length;
