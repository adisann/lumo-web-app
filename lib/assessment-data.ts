export interface Question {
  id: number;
  text: string;
  dimension: 'Frequency' | 'Control' | 'Escalation' | 'Impact' | 'Trigger';
}

export const AT_RISK_ARCHETYPES = ['Night Scroller', 'Stress Escaper', 'Dopamine Drifter'] as const;
export const ADDICTIVE_ARCHETYPES = ['Habitual Loop', 'Escalating Seeker'] as const;
export const HEALTHY_ARCHETYPES = ['Curious Observer', 'Occasional Explorer', 'Conscious User'] as const;

export type Archetype =
  | typeof AT_RISK_ARCHETYPES[number]
  | typeof ADDICTIVE_ARCHETYPES[number]
  | typeof HEALTHY_ARCHETYPES[number];

export type HabitLevel = 'Healthy Pattern' | 'At-Risk Pattern' | 'Addictive Pattern';

export const LIKERT_OPTIONS = [
  { value: 1, label: 'Tidak pernah' },
  { value: 2, label: 'Jarang' },
  { value: 3, label: 'Kadang' },
  { value: 4, label: 'Sering' },
  { value: 5, label: 'Sangat sering' },
];

export const ASSESSMENT_QUESTIONS: Question[] = [
  { id: 1, text: 'Seberapa sering kamu mengakses konten pornografi dalam seminggu?', dimension: 'Frequency' },
  { id: 2, text: 'Ketika mengaksesnya, berapa lama biasanya kamu menghabiskan waktu?', dimension: 'Frequency' },
  { id: 3, text: 'Apakah kebiasaan ini terasa menjadi bagian dari rutinitas harianmu?', dimension: 'Frequency' },
  { id: 4, text: 'Dibanding beberapa bulan lalu, apakah frekuensi ini meningkat?', dimension: 'Frequency' },

  { id: 5, text: 'Seberapa sering kamu mengatakan pada diri sendiri bahwa kamu ingin berhenti?', dimension: 'Control' },
  { id: 6, text: 'Seberapa sulit menahan dorongan ketika keinginan muncul?', dimension: 'Control' },
  { id: 7, text: 'Apakah kamu sering melakukannya lebih lama dari yang direncanakan?', dimension: 'Control' },
  { id: 8, text: 'Jika mencoba berhenti, seberapa sulit mempertahankannya?', dimension: 'Control' },

  { id: 9, text: 'Apakah kamu merasa membutuhkan waktu lebih lama untuk merasa puas?', dimension: 'Escalation' },
  { id: 10, text: 'Apakah konten yang dulu terasa menarik sekarang terasa kurang memuaskan?', dimension: 'Escalation' },
  { id: 11, text: 'Apakah kamu merasa dorongan tersebut muncul lebih kuat dibanding sebelumnya?', dimension: 'Escalation' },

  { id: 12, text: 'Apakah kebiasaan ini pernah mengganggu fokus atau produktivitasmu?', dimension: 'Impact' },
  { id: 13, text: 'Apakah kebiasaan ini mempengaruhi kualitas tidurmu?', dimension: 'Impact' },
  { id: 14, text: 'Apakah kamu merasa bersalah atau menyesal setelah melakukannya?', dimension: 'Impact' },
  { id: 15, text: 'Apakah kebiasaan ini mempengaruhi kepercayaan diri atau hubunganmu?', dimension: 'Impact' },

  { id: 16, text: 'Seberapa sering kamu membuka konten tersebut ketika merasa bosan?', dimension: 'Trigger' },
  { id: 17, text: 'Seberapa sering hal ini terjadi ketika kamu sedang stres?', dimension: 'Trigger' },
  { id: 18, text: 'Apakah kamu lebih sering melakukannya ketika sendirian?', dimension: 'Trigger' },
  { id: 19, text: 'Apakah kebiasaan ini biasanya muncul ketika kamu merasa lelah secara mental?', dimension: 'Trigger' },
  { id: 20, text: 'Jika tidak ada batasan atau rasa bersalah, seberapa sering kamu merasa ingin melakukannya?', dimension: 'Trigger' },
];

export const ARCHETYPE_INSIGHTS: Record<Archetype, string> = {
  'Curious Observer': 'Kamu masih dalam tahap eksplorasi dan sadar penuh. Pertahankan kesadaran ini.',
  'Occasional Explorer': 'Kebiasaan masih terkendali, tapi tetap perhatikan pemicu agar tidak meningkat.',
  'Conscious User': 'Kesadaran tinggi, kontrol baik. Terus jaga pola positif dan rutinitas sehatmu.',
  'Night Scroller': 'Kebiasaan ini kemungkinan muncul ketika energi mental menurun pada malam hari. Banyak orang dengan pola ini menggunakan stimulus cepat untuk melepas kelelahan setelah hari yang panjang.',
  'Stress Escaper': 'Stres menjadi pemicu utama. Tubuh mencari pelarian cepat, dan kebiasaan ini menjadi coping mekanisme jangka pendek.',
  'Dopamine Drifter': 'Kebosanan dan kebiasaan otomatis mendorong siklus ini. Kesadaran saat pemicu muncul adalah kunci.',
  'Habitual Loop': 'Kebiasaan sudah sangat otomatis dan sulit dikontrol. Dibutuhkan intervensi terstruktur dan rutinitas pengganti.',
  'Escalating Seeker': 'Toleransi meningkat, dibutuhkan stimulasi lebih kuat. Ini bisa menjadi sinyal untuk segera mencari strategi pemulihan terpadu.'
};
