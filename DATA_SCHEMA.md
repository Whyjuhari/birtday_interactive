# Data Schema

Semua data yang perlu diganti ada di **satu file `config.js`** di root project.
Edit file ini saja — tidak perlu menyentuh kode halaman lainnya.

```javascript
const CONFIG = {

  // ─── IDENTITAS ──────────────────────────────────────────────────────────────
  birthday_person: {
    name: "Virna",                      // nama pendek, tampil di header
    full_name: "Virna Afrilianty",      // nama lengkap
    birth_date: "YYYY-MM-DD",           // ← ISI: format YYYY-MM-DD, contoh "2002-06-15"
    birth_date_display: "DD Bulan YYYY",// ← ISI: tampilan, contoh "15 Juni 2002"
    age: 22,                            // ← ISI: umur saat ini
    hero_photo: "assets/photos/hero.jpg",  // foto utama di dashboard
    nickname: "Sayang",                 // dipakai di "Happy Birthday, [nickname]!"
  },

  // ─── PASSCODE ───────────────────────────────────────────────────────────────
  passcode: {
    pin: "0615",                        // ← ISI: 4 digit PIN
    hint: "our favorite day ✨",        // teks hint di atas numpad
    sticker: "assets/sticker/cat.png", // sticker lucu di atas card
  },

  // ─── KUIS NYEBELIN ──────────────────────────────────────────────────────────
  quiz: {
    title: "Kuis Nyebelin~",
    footer_text: "Jawab jujur ya... kalau berani lol",
    questions: [
      {
        id: 1,
        icon: "👻",
        question: "Be real... berapa lama kamu ghosting seseorang dan pura-pura HP mati?",
        options: [
          { label: "A", text: "Nggak pernah (bohong banget)" },
          { label: "B", text: "2-3 hari doang" },
          { label: "C", text: "Seminggu lebih, sori bukan sori" },
          { label: "D", text: "Sampai orangnya nyerah sendiri 💀" },
        ]
      },
      {
        id: 2,
        icon: "😬",
        question: "Seberapa sering kamu bilang 'iya iya' padahal nggak dengerin sama sekali?",
        options: [
          { label: "A", text: "Nggak pernah, aku selalu dengerin" },
          { label: "B", text: "Sesekali kalau lagi distracted" },
          { label: "C", text: "Sering banget ini skill" },
          { label: "D", text: "Ini hidup aku sehari-hari" },
        ]
      },
      {
        id: 3,
        icon: "🧠",
        question: "Pernah typing \"...\" di chat tapi akhirnya delete semua dan kirim \"oke\" doang?",
        options: [
          { label: "A", text: "Nggak pernah, aku berani" },
          { label: "B", text: "Sekali dua kali..." },
          { label: "C", text: "SANGAT sering ini healing aku" },
          { label: "D", text: "Lebih sering dari napas" },
        ]
      },
      {
        id: 4,
        icon: "🚗",
        question: "\"Bentar lagi sampai\" — padahal masih dimana?",
        options: [
          { label: "A", text: "Udah di depan pintu, jujur" },
          { label: "B", text: "Masih di jalan, 5 menit lagi (30 menit)" },
          { label: "C", text: "Masih di rumah belom mandi" },
          { label: "D", text: "Bahkan belom bangun dari kasur 💀" },
        ]
      },
      {
        id: 5,
        icon: "📱",
        question: "Pernah buka HP terus lupa mau ngapain, buka lagi, lupa lagi?",
        options: [
          { label: "A", text: "Nggak pernah, aku produktif" },
          { label: "B", text: "Kadang-kadang" },
          { label: "C", text: "Ini rutinitas harian" },
          { label: "D", text: "Udah 47 kali hari ini" },
        ]
      },
      {
        id: 6,
        icon: "😴",
        question: "Seberapa sering kamu bilang \"bentar lagi tidur\" tapi masih scrolling 2 jam kemudian?",
        options: [
          { label: "A", text: "Nggak pernah, disiplin" },
          { label: "B", text: "Paling 30 menit doang" },
          { label: "C", text: "Jam 3 pagi masih \"bentar lagi\"" },
          { label: "D", text: "Ini bukan kebiasaan ini lifestyle" },
        ]
      },
      {
        id: 7,
        icon: "🍕",
        question: "Kalau lagi diet, seberapa kuat imanmu?",
        options: [
          { label: "A", text: "Kuat banget, nggak tergoyahkan" },
          { label: "B", text: "Hari pertama semangat, hari kedua..." },
          { label: "C", text: "Diet mulai besok, hari ini makan dulu" },
          { label: "D", text: "Diet? Sini coba ejaannya" },
        ]
      },
    ],
    // Pesan berdasarkan skor (jumlah soal yang dijawab = semua 7)
    // Skor = jumlah jawaban yang BUKAN A (jujur admit kebiasaan)
    score_messages: {
      perfect: { min: 7, max: 7, text: "Valid semua, kamu menang hidup! 🤭" },
      good:    { min: 5, max: 6, text: "Lumayan jujur juga ternyata~" },
      mid:     { min: 3, max: 4, text: "Setengah-setengah nih jawabannya 😏" },
      low:     { min: 0, max: 2, text: "Banyak yang disembunyiin ya? 👀" },
    }
  },

  // ─── LOVE METER ─────────────────────────────────────────────────────────────
  love_meter: {
    title: "Seberapa Sayang Kamu Aku?",
    hold_button_text: "Tahan buktiin cintamu",
    hint_text: "Tekan & tahan buktiin sayangmu...",
    result_text: "Aku tau kamu sayang aku banget ❤️",
    hold_duration_ms: 3000,   // durasi hold penuh untuk mencapai 100%
  },

  // ─── MUSIK ──────────────────────────────────────────────────────────────────
  music: {
    song_title: "Loml",
    artist: "Taylor Swift",
    audio_file: "assets/audio/loml.mp3",  // ← GANTI dengan file mp3 asli
    duration_display: "3:47",             // ← GANTI sesuai durasi lagu
    now_playing_text: "SEKARANG LAGI MEMUTAR",
    special_text: "Diputar spesial untukmu ❤️",
    skip_button_text: "Skip ke Kejutan",
  },

  // ─── INVITATION ─────────────────────────────────────────────────────────────
  invitation: {
    invited_text: "YOU'RE INVITED TO",
    event_name: "Birthday Party",
    sub_text: "Virna 22th Birthday",  // teks cursive di bawah cake
    enter_button_text: "Let's Go Inside! 🎉",
  },

  // ─── DASHBOARD ──────────────────────────────────────────────────────────────
  dashboard: {
    greeting: "Happy Birthday, Sayang! ❤️",
    birthday_label: "22TH BIRTHDAY",     // ← GANTI angkanya
    stats: {
      love:  { icon: "❤️", sub_icon: "∞",  label: "LOVE" },
      age:   { icon: "⭐",  value: 22,      label: "TAHUN" },  // ← GANTI value
      happy: { icon: "🎂",  sub_icon: "😊", label: "HAPPY" },
    },
    countdown: {
      label: "COUNTDOWN",
      title: "🎂 Happy Birthday!",
    }
  },

  // ─── DRESSCODE ──────────────────────────────────────────────────────────────
  dresscode: {
    subtitle: "Look cute, stay coordinated!",
    image: "assets/dresscode/outfit.png",  // ← GANTI dengan gambar outfit
    note: "*please match the dress code colors shown above.",
    description: "Match the color so we look extra in sync and effortlessly elegant together~ Pakai kombinasi hitam & coklat ya!",
    filters: [
      { label: "Hitam", color: "#2C2C2C" },
      { label: "Coklat", color: "#8B5E3C" },
    ],
    color_palette: ["#C4A882", "#8B5E3C", "#C4A882", "#2C2C2C"],
  },

  // ─── PHOTO DUMP ─────────────────────────────────────────────────────────────
  photo_dump: {
    subtitle: "Tap foto untuk zoom",
    photos: [
      // ← GANTI src dengan path foto asli
      { src: "assets/photos/1.jpg", caption: "With you, every moment feels like magic." },
      { src: "assets/photos/2.jpg", caption: "You are my favorite kind of forever." },
      { src: "assets/photos/3.jpg", caption: "Home is not a place, it's you." },
      { src: "assets/photos/4.jpg", caption: "Falling for you every single day." },
      { src: "assets/photos/5.jpg", caption: "Every chapter is better with you." },
      { src: "assets/photos/6.jpg", caption: "My favorite person, always." },
    ]
  },

  // ─── SURAT UNTUKMU ──────────────────────────────────────────────────────────
  letter: {
    subtitle: "Dari hati yang paling dalam",
    to_label: "KEPADA YTH.",
    to_name: "Virna Afrilianty 💛",
    // ← GANTI isi surat sesuai keinginan
    content: `"Sayang, selamat ulang tahun! Hari ini tuh hari yang selalu aku tunggu, karna hari ini hari dimana orang yang paling aku sayang lahir ke dunia. Aku bener-bener bersyukur bisa ketemu kamu, bisa kenal kamu, dan akhirnya bisa bareng sama kamu sampai sekarang.

Rasanya tuh aku beruntung banget punya kamu di hidupku. Kamu yang selalu bikin aku ketawa, bikin aku semangat, bahkan pas hari-hari aku lagi capek banget.

Aku cuma mau bilang terima kasih karena kamu selalu ada..."`,
  },

  // ─── RUNDOWN ────────────────────────────────────────────────────────────────
  rundown: {
    subtitle: "Can't wait to share this moment!",
    agenda_title: "WHAT ARE WE GONNA DO?",
    footer_note: "rundown bisa berubah sewaktu-waktu",
    activities: [
      // ← GANTI/tambah aktivitas sesuai rencana
      { number: 1, icon: "📸", title: "PHOTOBOOTH",          subtitle: "Photo Signature" },
      { number: 2, icon: "🍽️", title: "BIRTHDAY LUNCH",      subtitle: "Mommy'san" },
      { number: 3, icon: "🎁", title: "BIRTHDAY GIFT REVEAL", subtitle: "Mommy'san" },
      { number: 4, icon: "🪧", title: "STROLLING AROUND",     subtitle: "📍 Anwhere" },
    ],
    tagline: "Let's Celebrate Virna!",
    timeline: [
      // ← GANTI/tambah timeline sesuai jadwal
      { label: "REGISTRASI",  title: "Welcome & Check-in 🎀",  desc: "Foto-foto dulu sebelum mulai!",           color: "#F5A623" },
      { label: "ACARA UTAMA", title: "Birthday Celebration 🎂", desc: "Tiup lilin, potong kue, dan doa bersama!", color: "#E8687A" },
      { label: "GAMES",       title: "Sesi Games Seru 🎮",       desc: "Yang kalah nge-treat yang lain ya~",      color: "#F5C842" },
      { label: "SURPRISE",    title: "Kejutan Spesial 🎁",       desc: "Ada sesuatu yang sudah disiapkan untukmu...", color: "#4CAF50" },
    ]
  },

};
```

---

## Checklist Sebelum Launch

- [ ] Isi `birthday_person.birth_date` dengan tanggal lahir asli
- [ ] Isi `birthday_person.birth_date_display` dengan format tampilan
- [ ] Isi `birthday_person.age` dengan umur saat ini
- [ ] Isi `passcode.pin` dengan PIN yang diinginkan
- [ ] Ganti `music.audio_file` dengan file mp3 asli + update `duration_display`
- [ ] Ganti `hero_photo` dengan foto asli
- [ ] Upload semua foto ke `assets/photos/` dan update array `photo_dump.photos`
- [ ] Ganti `dresscode.image` dengan gambar outfit asli
- [ ] Edit `letter.content` dengan isi surat sebenarnya
- [ ] Sesuaikan `rundown.activities` dan `rundown.timeline` dengan jadwal asli
- [ ] Update `dashboard.birthday_label` dan `dashboard.stats.age.value` dengan angka umur
- [ ] Update `invitation.sub_text` dengan format yang diinginkan
