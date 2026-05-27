// ─── Ganti nilai di sini sesuai data asli ────────────────────────────────────
export const birthdayData = {
  // Identitas
  name:             'Virna',
  fullName:         'Virna Afrilianty',
  birthDate:        '2004-12-01',         // ← ISI: format YYYY-MM-DD
  birthDateDisplay: '01 Desember 2004',   // ← ISI: tampilan di UI
  age:              22,                   // ← ISI: umur saat ini
  nickname:         'Sayang',
  heroPhoto:        null,                 // ← ISI: import gambar atau '/assets/hero.jpg'

  // Passcode
  pin:     '0615',                        // ← ISI: 4-digit PIN
  pinHint: 'our favorite day ✨',

  // Lagu
  song: {
    title:          'Loml',
    artist:         'Taylor Swift',
    audioFile:      null,                 // ← ISI: '/assets/audio/loml.mp3'
    durationSecs:   227,                  // ← ISI: durasi lagu dalam detik (3:47 = 227)
    durationDisplay:'3:47',
    nowPlayingText: 'SEKARANG LAGI MEMUTAR',
    specialText:    'Diputar spesial untukmu ❤️',
  },

  // Undangan
  invitation: {
    subText:   'Virna 22th Birthday',     // ← ISI: nama + age di undangan
    enterText: "Let's Go Inside! 🎉",
  },

  // Dashboard
  dashboard: {
    greeting:      'Happy Birthday, Sayang! ❤️',
    birthdayLabel: '22TH BIRTHDAY',       // ← ISI: sesuaikan angka
  },

  // Dresscode
  dresscode: {
    image:       null,                    // ← ISI: '/assets/dresscode/outfit.png'
    note:        '*please match the dress code colors shown above.',
    description: 'Match the color so we look extra in sync and effortlessly elegant together~ Pakai kombinasi hitam & coklat ya!',
    palette:     ['#C4A882', '#8B5E3C', '#C8A882', '#2C2C2C'],
    filters: [
      { label: 'Hitam',  color: '#2C2C2C' },
      { label: 'Coklat', color: '#8B5E3C' },
    ],
  },

  // Surat
  letter: {
    toName:   'Virna Afrilianty 💛',
    subtitle: 'Dari hati yang paling dalam',
    content: `"Sayang, selamat ulang tahun! Hari ini tuh hari yang selalu aku tunggu, karna hari ini hari dimana orang yang paling aku sayang lahir ke dunia. Aku bener-bener bersyukur bisa ketemu kamu, bisa kenal kamu, dan akhirnya bisa bareng sama kamu sampai sekarang.

Rasanya tuh aku beruntung banget punya kamu di hidupku. Kamu yang selalu bikin aku ketawa, bikin aku semangat, bahkan pas hari-hari aku lagi capek banget.

Aku cuma mau bilang terima kasih karena kamu selalu ada untuk aku, di saat apapun, dalam kondisi apapun. Kamu nggak pernah lelah buat dengerin aku, dan itu sesuatu yang nggak bisa aku balas dengan kata-kata.

Semoga di hari ulang tahunmu ini, semua yang kamu impikan bisa terwujud. Tetap jadi kamu yang aku sayang — yang annoying, yang lucu, yang selalu bikin hari aku lebih berwarna.

Happy birthday, sayang. Semoga panjang umur, selalu sehat, dan bahagia terus ya. Aku sayang kamu banget ❤️"`,
  },
};
