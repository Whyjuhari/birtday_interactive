# Page Flow

## Linear Flow (wajib berurutan)

### 1. Passcode / PIN Page
- Tampilan: card dengan cute cat sticker, judul "our favorite day ✨", 4 dot indicator, numpad 0-9
- Aksi: user input 4 digit PIN → jika benar lanjut, jika salah animasi shake
- Tidak bisa skip

### 2. Kuis Nyebelin
- Tampilan: satu pertanyaan per slide, progress bar + counter (1/7 dst), 4 pilihan A/B/C/D
- Aksi: user pilih jawaban → highlight pilihan → otomatis next setelah 1 detik
- Tag: "Kuis Nyebelin~" di pojok kiri atas
- Tagline bawah: "Jawab jujur ya... kalau berani lol"
- Tidak ada tombol back

### 3. Hasil Kuis
- Tampilan: trophy icon, "Selesai juga! 🎊", skor besar (mis. 7/7 ⭐), pesan dinamis berdasarkan skor
- Tombol: "Ada Lagi Nih..." → navigasi ke halaman berikutnya

### 4. Love Meter
- Tampilan: judul "LOVE METER", "Seberapa Sayang Kamu Aku?", heart besar, persentase (mulai 0%)
- Aksi: hold button "Tahan buktiin cintamu" → heart isi dari 0% ke 100%, floating hearts animasi
- Setelah 100%: teks "Aku tau kamu sayang aku banget ❤️", tombol lanjut

### 5. Music Player
- Tampilan: dark green theme (Spotify-inspired), vinyl record animasi berputar, tonearm
- Info lagu: "Loml — Taylor Swift", "SEKARANG LAGI MEMUTAR"
- Kontrol: shuffle, prev, play/pause, next, repeat
- Progress bar + timestamp + durasi lagu
- Equalizer bars animasi
- Tombol: "Skip ke Kejutan" → ke halaman berikutnya
- Lagu autoplay saat masuk halaman

### 6. Birthday Party Invitation
- Tampilan: dark brown bg, confetti animasi, "YOU'RE INVITED TO", "Birthday Party" (bold besar)
- Cake animasi dengan lilin, "Virna 22th Birthday" (cursive), confetti jatuh
- Tombol: "Let's Go Inside! 🎉" → ke Home Dashboard
- Ada loading/fade animasi sebelum masuk

### 7. Home Dashboard
- Tampilan: scrollable page, nama + tanggal di header kanan, birthday icon
- Hero: foto besar orang (rounded corners)
- Card: "22TH BIRTHDAY", "Happy Birthday, Sayang! ❤️"
- Countdown widget: ikon hourglass, "COUNTDOWN", "Happy Birthday!", tanggal lahir
- 3 stat card: LOVE (∞ + hati), TAHUN (nomor + bintang), HAPPY (kue + smiley)
- Mini music player card: nama lagu, artis, equalizer animasi, ikon speaker
- EXPLORE section: 4 app-icon card (Dresscode, Photo Dump, Surat Untukmu, Rundown)

---

## Free Explore (setelah Dashboard, bisa diakses bebas)

### 8a. Dresscode
- Header: "👕 Dresscode", "Look cute, stay coordinated!"
- Card scalloped: ilustrasi outfit couple, warna palet, note dress code
- Filter toggle: "Hitam" | "Coklat"
- Deskripsi: teks tentang kombinasi warna

### 8b. Photo Dump
- Header: "📸 Photo Dump", "Tap foto untuk zoom"
- Grid 2 kolom, polaroid-style cards
- Setiap foto ada caption romantis di bawah
- Tap foto → lightbox zoom

### 8c. Surat Untukmu
- Header: "✉️ Surat Untukmu", "Dari hati yang paling dalam"
- Card surat: "KEPADA YTH.", nama penerima + emoji, isi surat panjang
- Typewriter animation saat teks muncul (opsional)
- Heart icon di pojok kanan card

### 8d. Rundown
- Header: "📅 Rundown", "Can't wait to share this moment!"
- Card scalloped: "WHAT ARE WE GONNA DO?" + disco ball icon
- Numbered list dengan icon per aktivitas
- Timeline section bawah: dot-connected timeline dengan warna berbeda per item
- Note: "rundown bisa berubah sewaktu-waktu"

---

## Navigation Rules
- Halaman 1–6: tidak ada tombol back, progress linear
- Halaman 7 (Dashboard): tombol back tidak kembali ke flow linear (disable history / replace state)
- Halaman 8a–8d: ada tombol back (←) ke Dashboard
- Refresh protection: simpan flag di `sessionStorage` bahwa user sudah selesai flow linear
