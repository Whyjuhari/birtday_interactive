# Implementation Tasks

## Tech Stack
- **Vanilla HTML + CSS + JS** — no framework, no build tool, no npm
- Satu `index.html` sebagai entry point, routing via JS (show/hide page div)
- CSS custom properties untuk semua design tokens
- HTML Audio API bawaan browser
- `sessionStorage` untuk track progress flow linear

## Struktur Folder

```
d:\WebDev\Birrday_\
├── index.html            ← entry point, semua page div ada di sini
├── config.js             ← semua data yang bisa diganti (edit ini saja)
├── style.css             ← global styles, CSS variables, shared components
├── app.js                ← router + shared utilities (navigateTo, animasi transisi)
├── pages/
│   ├── passcode.js       ← halaman 1
│   ├── quiz.js           ← halaman 2
│   ├── result.js         ← halaman 3
│   ├── lovemeter.js      ← halaman 4
│   ├── music.js          ← halaman 5
│   ├── invitation.js     ← halaman 6
│   ├── dashboard.js      ← halaman 7
│   ├── dresscode.js      ← halaman 8a
│   ├── photodump.js      ← halaman 8b
│   ├── letter.js         ← halaman 8c
│   └── rundown.js        ← halaman 8d
└── assets/
    ├── audio/            ← loml.mp3 (diisi user)
    ├── photos/           ← hero.jpg, 1.jpg – 6.jpg (diisi user)
    ├── dresscode/        ← outfit.png (diisi user)
    └── sticker/          ← cat.png (diisi user)
```

---

## FASE 0 — Setup & Foundation

- [ ] Buat struktur folder lengkap
- [ ] Buat `index.html` dengan semua `div.page` kosong + script imports
- [ ] Buat `style.css` dengan CSS custom properties (semua color + font tokens)
- [ ] Buat `config.js` dengan struktur data lengkap (semua placeholder)
- [ ] Buat `app.js` dengan fungsi `navigateTo(pageId)` + fade transition
- [ ] Import Google Fonts: Space Grotesk, Inter, Dancing Script, Space Mono
- [ ] Buat placeholder images (warna solid) untuk foto yang belum ada
- [ ] Test routing dasar (klik tombol → pindah halaman)

---

## FASE 1 — Halaman Linear (urut, prioritas utama)

### 1.1 Passcode Page (`pages/passcode.js`)
- [ ] Layout: card dengan sticker di atas, judul hint, 4 dot indicator
- [ ] Numpad 3×4 (1-9, backspace, 0, submit)
- [ ] Logic: append digit ke input, update dots, validasi saat 4 digit
- [ ] Animasi shake (`@keyframes shake`) jika PIN salah + clear input
- [ ] Navigasi ke Quiz jika PIN benar + set `sessionStorage.flowStarted = true`

### 1.2 Kuis Nyebelin (`pages/quiz.js`)
- [ ] Render pertanyaan dari `CONFIG.quiz.questions[currentIndex]`
- [ ] Progress bar: `width = (currentIndex / total) * 100%`
- [ ] Counter: "1 / 7" di pojok kanan
- [ ] Klik pilihan → highlight amber + simpan jawaban ke array
- [ ] Auto-next setelah 800ms
- [ ] Hitung skor (jumlah bukan A = jujur)
- [ ] Navigasi ke Result setelah soal terakhir

### 1.3 Hasil Kuis (`pages/result.js`)
- [ ] Tampilkan skor dari sessionStorage
- [ ] Lookup pesan dari `CONFIG.quiz.score_messages`
- [ ] Trophy icon + skor besar + pesan
- [ ] Tombol "Ada Lagi Nih..." → navigasi ke Love Meter

### 1.4 Love Meter (`pages/lovemeter.js`)
- [ ] Layout: label LOVE METER, judul, heart SVG besar
- [ ] Heart kosong (stroke only) → terisi dari bawah saat hold
- [ ] Persentase counter 0% → 100%
- [ ] Hold logic: `mousedown`/`touchstart` start timer, `mouseup`/`touchend` cancel
- [ ] `requestAnimationFrame` untuk smooth fill animation
- [ ] Floating hearts particles saat hold (createElement + animate)
- [ ] Saat 100%: ganti teks, munculkan tombol lanjut
- [ ] Tombol lanjut → Music Player

### 1.5 Music Player (`pages/music.js`)
- [ ] Layout: dark green bg, vinyl record animasi
- [ ] HTML `<audio>` element, autoplay attempt
- [ ] Vinyl berputar saat playing, berhenti saat pause
- [ ] Tonearm animasi (CSS rotate)
- [ ] Play/pause toggle
- [ ] Progress bar real-time via `audio.timeupdate`
- [ ] Timestamp: `currentTime` + `duration`
- [ ] Equalizer bars: 8 bar, `@keyframes scaleY`, random delay
- [ ] Tombol "Skip ke Kejutan" → Invitation (audio tetap lanjut)
- [ ] Simpan audio element di window agar bisa lanjut di halaman lain

### 1.6 Birthday Invitation (`pages/invitation.js`)
- [ ] Layout: dark brown bg, "YOU'RE INVITED TO" + "Birthday Party"
- [ ] Birthday cake: CSS-drawn atau SVG, lilin dengan animasi api
- [ ] Confetti: 30 div, random `left`, `animation-delay`, `animation-duration`
- [ ] Entrance animation: judul fade-in sequentially
- [ ] Tombol "Let's Go Inside!" → Dashboard
- [ ] Set `sessionStorage.linearDone = true`

### 1.7 Home Dashboard (`pages/dashboard.js`)
- [ ] Header: nama kiri, tanggal + birthday icon kanan
- [ ] Hero photo: `img` rounded, full width
- [ ] Birthday label + greeting card
- [ ] Countdown: `setInterval` hitung selisih ke tanggal ulang tahun berikutnya, format "XX hari lagi" atau "Happy Birthday! 🎂"
- [ ] 3 stat cards (grid 3 kolom)
- [ ] Mini music player card: nama lagu + equalizer animasi + ikon volume
- [ ] 4 explore grid cards (2×2): icon + label + subtitle, tap → navigate
- [ ] Disable history back ke flow linear (`history.replaceState`)

---

## FASE 2 — Halaman Explore

### 2.1 Dresscode (`pages/dresscode.js`)
- [ ] Back button (←) → Dashboard
- [ ] Scalloped card dengan gambar outfit
- [ ] Filter toggle: klik "Hitam" / "Coklat" → aktif state border amber
- [ ] 4 color palette dots dari `CONFIG.dresscode.color_palette`
- [ ] Teks note + deskripsi

### 2.2 Photo Dump (`pages/photodump.js`)
- [ ] Back button (←) → Dashboard
- [ ] Grid 2 kolom, render dari `CONFIG.photo_dump.photos`
- [ ] Polaroid card style: gambar + caption di bawah, random rotation
- [ ] Lightbox: tap foto → full-screen overlay dengan foto besar
- [ ] Tap overlay atau × → tutup lightbox

### 2.3 Surat Untukmu (`pages/letter.js`)
- [ ] Back button (←) → Dashboard
- [ ] Card surat: "KEPADA YTH." + nama + heart icon
- [ ] Typewriter animation: render karakter satu per satu saat halaman dibuka
- [ ] Scrollable content dalam card jika surat panjang
- [ ] Cursor blink `|` di akhir teks yang sedang diketik

### 2.4 Rundown (`pages/rundown.js`)
- [ ] Back button (←) → Dashboard
- [ ] Scalloped card agenda: disco ball + "WHAT ARE WE GONNA DO?"
- [ ] Numbered list dengan icon + title + subtitle per item
- [ ] Tagline cursive di bawah list
- [ ] Timeline section: vertical line + colored dots + label + judul + deskripsi
- [ ] Footer note italic

---

## FASE 3 — Polish & QA

- [ ] Page transitions smooth (semua navigasi pakai `navigateTo()`)
- [ ] Cek responsive di Chrome DevTools: iPhone SE (375px), iPhone 14 (390px), Samsung (360px)
- [ ] Audio autoplay fallback: jika browser block → tampilkan tombol play manual
- [ ] sessionStorage guard: jika user refresh di tengah flow → kembali ke PIN
- [ ] Meta tags: `<title>`, `<meta description>`, `<meta og:*>` untuk share
- [ ] Favicon: emoji 🎂 sebagai favicon via SVG
- [ ] Test hold gesture di mobile nyata (touch events)
- [ ] Cek semua animasi tidak lag di low-end device (reduce motion jika butuh)
- [ ] Ganti semua placeholder data di `config.js` dengan data asli
- [ ] Upload foto asli, audio asli, gambar dresscode asli ke `assets/`

---

## Estimasi Waktu

| Fase | Task | Estimasi |
|------|------|----------|
| Fase 0 | Setup & Foundation | 1 jam |
| Fase 1 | Linear pages (7 halaman) | 6–8 jam |
| Fase 2 | Explore pages (4 halaman) | 3–4 jam |
| Fase 3 | Polish & QA | 2–3 jam |
| **Total** | | **~12–16 jam** |

---

## Catatan Penting

- **Audio autoplay**: browser modern blokir autoplay tanpa gesture. Terpenuhi otomatis karena Music Player diakses setelah user klik "Ada Lagi Nih..." di Result page.
- **sessionStorage guard**: simpan flag saat selesai tiap step. Jika user refresh di halaman tengah → redirect ke PIN (bukan langsung ke dashboard).
- **History manipulation**: di Dashboard, pakai `history.replaceState` agar tombol Back browser tidak balik ke Invitation/Music Player.
- **Asset placeholder**: saat development, gunakan `https://placehold.co/400x400/2D1810/F5DEB3` untuk foto yang belum ada.
- **File lokal**: tidak perlu server — cukup buka `index.html` langsung di browser. Tapi untuk audio, mungkin perlu local server (CORS) — gunakan VS Code Live Server atau `npx serve .`
