export type AnswerFormat = "frequency" | "intensity" | "impact" | "control" | "emotion";

export interface Question {
  id: string;
  text: string;
  format: AnswerFormat;
  options?: { value: number; label: string; emoji?: string }[];
}

export const questions: Question[] = [
  // 1-4. Frekuensi (Frequency)
  {
    id: "q1",
    text: "Seberapa sering kamu dengan sengaja mencari materi atau konten dewasa secara online dalam satu minggu terakhir?",
    format: "frequency",
  },
  {
    id: "q2",
    text: "Ketika kamu mulai mengakses konten tersebut, seberapa sering waktunya berlalu lebih cepat dan lebih lama dari yang kamu perkirakan?",
    format: "frequency",
  },
  {
    id: "q3",
    text: "Seberapa sering kamu merasa bahwa mengakses konten dewasa sudah menjadi bagian rutin (habit) sebelum tidur setiap harinya?",
    format: "frequency",
  },
  {
    id: "q4",
    text: "Seberapa sering kamu menunda suatu tugas penting (sekolah/kuliah/kerja) hanya untuk menonton konten dewasa?",
    format: "frequency",
  },

  // 5-8. Intensitas (Slider 1-10) -> Will be normalized to 0-4
  {
    id: "q5",
    text: "Saat sedang merasa kesepian atau stres, seberapa kuat dorongan mental yang mendadak muncul untuk membuka situs bermuatan konten dewasa?",
    format: "intensity",
  },
  {
    id: "q6",
    text: "Seberapa besar tingkat 'kebutuhan' fisik atau rasa gelisahmu saat kamu sama sekali tidak memiliki akses ke internet secara mendadak?",
    format: "intensity",
  },
  {
    id: "q7",
    text: "Ketika tidak sengaja melihat pemicu (trigger) seperti gambar atau film mainstream, seberapa kuat dorongan untuk beralih ke konten eksplisit dewasa?",
    format: "intensity",
  },
  {
    id: "q8",
    text: "Seberapa intens fantasi atau ingatan mengenai adegan dewasa tertentu mendominasi pikiranmu saat sedang beraktivitas normal?",
    format: "intensity",
  },

  // 9-12. Dampak (Impact)
  {
    id: "q9",
    text: "Apakah kebiasaan menonton konten ini membuatmu merasa lebih lelah atau kehilangan motivasi secara fisik untuk olahraga/kegiatan lain?",
    format: "impact",
  },
  {
    id: "q10",
    text: "Apakah kebiasaan ini perlahan membuatmu merasa kurang tertarik atau canggung untuk berinteraksi dengan orang-orang di dunia nyata?",
    format: "impact",
  },
  {
    id: "q11",
    text: "Apakah pandanganmu mengenai hubungan antarpribadi, cinta, atau kencan saat ini mulai dipengaruhi terlalu banyak oleh ekspektasi dari konten dewasa?",
    format: "impact",
  },
  {
    id: "q12",
    text: "Apakah kamu pernah mengambil risiko (seperti menonton di tempat yang kurang privat/jam kerja) yang bisa berakibat buruk hanya demi konten ini?",
    format: "impact",
  },

  // 13-16. Kontrol Diri (Control)
  {
    id: "q13",
    text: "Ketika kamu baru saja berjanji untuk 'berhenti hari ini', sejauh mana kenyataan kamu mampu mengontrol janji tersebut?",
    format: "control",
  },
  {
    id: "q14",
    text: "Seberapa sering kamu mampu menutup tab/layar browser secara spontan tepat di saat dorongan (urge) itu sedang sangat tinggi?",
    format: "control",
  },
  {
    id: "q15",
    text: "Jika seseorang mulai bertanya atau membahas mengenai batas layar secara umum, bagaimana kontrol reaksi dirimu?",
    format: "control",
  },
  {
    id: "q16",
    text: "Jika kamu memutuskan untuk melakukan jeda dari semua akses konten dewasa besok hari, seberapa yakin kendali dirimu akan berhasil?",
    format: "control",
  },

  // 17-20. Emosi (Emotion - Emoji based)
  {
    id: "q17",
    text: "Apa perasaan yang paling sering dan tajam muncul tepat setelah sesi menonton konten dewasa selesai?",
    format: "emotion",
    options: [
      { value: 0, label: "Netral", emoji: "😐" },
      { value: 1, label: "Sedikit Lelah", emoji: "🥱" },
      { value: 2, label: "Menyesal/Kecewa", emoji: "😬" },
      { value: 3, label: "Kosong & Munafik", emoji: "😔" },
    ],
  },
  {
    id: "q18",
    text: "Ketika kamu tidak bisa mengakses perangkat atau internet sama sekali, apa yang kamu rasakan secara emosional?",
    format: "emotion",
    options: [
      { value: 0, label: "Lebih Fokus", emoji: "🧘" },
      { value: 1, label: "Biasa Saja", emoji: "😐" },
      { value: 2, label: "Bosannya Menyakitkan", emoji: "😩" },
      { value: 3, label: "Cemas/Insecure", emoji: "😰" },
    ],
  },
  {
    id: "q19",
    text: "Apa perasaan utama yang sebenarnya paling sering memicu kamu kembali membuka konten bernuansa dewas/18+?",
    format: "emotion",
    options: [
      { value: 0, label: "Eksplorasi/Keingintahuan", emoji: "🤔" },
      { value: 1, label: "Rasa Bosan Saja", emoji: "🥱" },
      { value: 2, label: "Bad Mood/Stres Sekolah", emoji: "🤯" },
      { value: 3, label: "Kecemasan/Kesepian", emoji: "🫂" },
    ],
  },
  {
    id: "q20",
    text: "Jika kamu membayangkan dirimu sepenuhnya bebas dari dorongan siklus konten dewasa ini setahun ke depan, bagaimana perasaanmu?",
    format: "emotion",
    options: [
      { value: 0, label: "Saya Sudah Baik-Baik Saja", emoji: "🌱" },
      { value: 1, label: "Akan Jauh Lebih Produktif", emoji: "🔋" },
      { value: 2, label: "Melegakan Sekali", emoji: "✨" },
      { value: 3, label: "Seperti Terlahir Kembali", emoji: "🌅" },
    ],
  },
];
