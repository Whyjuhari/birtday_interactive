export const quizQuestions = [
  {
    id: 1,
    icon: '👻',
    question: 'Be real... berapa lama kamu ghosting seseorang dan pura-pura HP mati?',
    options: [
      { label: 'A', text: 'Nggak pernah (bohong banget)' },
      { label: 'B', text: '2-3 hari doang' },
      { label: 'C', text: 'Seminggu lebih, sori bukan sori' },
      { label: 'D', text: 'Sampai orangnya nyerah sendiri 💀' },
    ],
  },
  {
    id: 2,
    icon: '😬',
    question: 'Seberapa sering kamu bilang "iya iya" padahal nggak dengerin sama sekali?',
    options: [
      { label: 'A', text: 'Nggak pernah, aku selalu dengerin' },
      { label: 'B', text: 'Sesekali kalau lagi distracted' },
      { label: 'C', text: 'Sering banget, ini skill' },
      { label: 'D', text: 'Ini hidup aku sehari-hari' },
    ],
  },
  {
    id: 3,
    icon: '🧠',
    question: 'Pernah typing "..." di chat tapi akhirnya delete semua dan kirim "oke" doang?',
    options: [
      { label: 'A', text: 'Nggak pernah, aku berani' },
      { label: 'B', text: 'Sekali dua kali...' },
      { label: 'C', text: 'SANGAT sering, ini healing aku' },
      { label: 'D', text: 'Lebih sering dari napas' },
    ],
  },
  {
    id: 4,
    icon: '🚗',
    question: '"Bentar lagi sampai" — padahal masih dimana?',
    options: [
      { label: 'A', text: 'Udah di depan pintu, jujur' },
      { label: 'B', text: 'Masih di jalan, 5 menit lagi (30 menit)' },
      { label: 'C', text: 'Masih di rumah belom mandi' },
      { label: 'D', text: 'Bahkan belom bangun dari kasur 💀' },
    ],
  },
  {
    id: 5,
    icon: '📱',
    question: 'Pernah buka HP terus lupa mau ngapain, buka lagi, lupa lagi?',
    options: [
      { label: 'A', text: 'Nggak pernah, aku produktif' },
      { label: 'B', text: 'Kadang-kadang' },
      { label: 'C', text: 'Ini rutinitas harian' },
      { label: 'D', text: 'Udah 47 kali hari ini' },
    ],
  },
  {
    id: 6,
    icon: '😴',
    question: 'Seberapa sering kamu bilang "bentar lagi tidur" tapi masih scrolling 2 jam kemudian?',
    options: [
      { label: 'A', text: 'Nggak pernah, disiplin' },
      { label: 'B', text: 'Paling 30 menit doang' },
      { label: 'C', text: 'Jam 3 pagi masih "bentar lagi"' },
      { label: 'D', text: 'Ini bukan kebiasaan, ini lifestyle' },
    ],
  },
  {
    id: 7,
    icon: '🍕',
    question: 'Kalau lagi diet, seberapa kuat imanmu?',
    options: [
      { label: 'A', text: 'Kuat banget, nggak tergoyahkan' },
      { label: 'B', text: 'Hari pertama semangat, hari kedua...' },
      { label: 'C', text: 'Diet mulai besok, hari ini makan dulu' },
      { label: 'D', text: 'Diet? Sini coba ejaannya' },
    ],
  },
];

// Skor = jumlah jawaban yang bukan 'A' (jawaban jujur / admit kebiasaan)
export function calcScore(answers) {
  return answers.filter((a) => a !== 'A').length;
}

export function getScoreMessage(score) {
  if (score === 7) return 'Valid semua, kamu menang hidup! 🤭';
  if (score >= 5)  return 'Lumayan jujur juga ternyata~';
  if (score >= 3)  return 'Setengah-setengah nih jawabannya 😏';
  return 'Banyak yang disembunyiin ya? 👀';
}
