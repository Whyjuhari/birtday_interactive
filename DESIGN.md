# Design System

## Color Palette

```
Background utama:   #1C0F0A  (very dark brown)
Background card:    #2D1810  (dark brown card)
Surface cream:      #F5E6D3  (warm beige/cream untuk scalloped cards)
Surface light:      #FDF0E0  (lighter cream)
Accent amber:       #D4893A  (golden amber, tombol utama)
Accent amber light: #E8A84E  (hover state)
Text on dark:       #F5DEB3  (wheat, teks di bg gelap)
Text on cream:      #2D1810  (dark brown, teks di card cream)
Text muted:         #8B6347  (brown muted)
Green (music):      #1DB954  (Spotify green)
Green dark:         #0A1628  (bg music player)
Pink (love):        #E8687A  (love meter heart)
Pink glow:          #FF8FA3  (love meter glow)
Gold highlight:     #F5C842  (bintang, angka tahun)
```

---

## Typography

```
Font 1 (heading bold): 'Space Grotesk'    — weight 700/800
Font 2 (body):         'Inter'            — weight 400/500/600
Font 3 (cursive):      'Dancing Script'   — untuk nama & tagline spesial
Font 4 (mono/number):  'Space Mono'       — untuk timer/countdown

Google Fonts import:
  Space Grotesk:700,800
  Inter:400,500,600
  Dancing Script:700
  Space Mono:400

Ukuran:
  Hero title:     clamp(2rem, 6vw, 3rem)
  Section title:  1.5rem  / 600
  Card title:     1.125rem / 700
  Body:           0.9rem  / 400
  Caption/label:  0.7rem  / 500, letter-spacing: 0.1em, text-transform: uppercase
```

---

## Layout

- Mobile-first, max-width: 430px, centered (`margin: 0 auto`)
- Safe area padding: 16px kiri-kanan
- Page height: `100dvh` (dynamic viewport height)
- Overflow: `hidden` per page screen, internal scroll hanya di konten panjang
- Root stacking: setiap "halaman" adalah `div.page` dengan `position: absolute; inset: 0`

---

## Card Styles

### Scalloped Card (Rundown, Dresscode)
```css
background: #F5E6D3;
/* Scalloped border via radial-gradient mask atau SVG border-image */
border-radius: 24px;
box-shadow: 0 4px 20px rgba(0,0,0,0.3);
padding: 24px;
```
Teknik scalloped: gunakan `border-image` dengan inline SVG, atau `clip-path` polygon bergelombang.

### Dark Card (Dashboard widgets)
```css
background: #2D1810;
border-radius: 16px;
border: 1px solid rgba(255,255,255,0.06);
padding: 16px;
```

### Polaroid Card (Photo Dump)
```css
background: #FFF8F0;
padding: 8px 8px 28px 8px;
box-shadow: 0 4px 12px rgba(0,0,0,0.4), 2px 4px 8px rgba(0,0,0,0.2);
transform: rotate(Xdeg); /* ±2deg random per card */
border-radius: 4px;
```
Caption area di bawah foto: font cursive, centered, warna cream-dark.

### Quiz Option Card
```css
background: #2D1810;
border: 1.5px solid #4a2c1e;
border-radius: 12px;
padding: 14px 16px;
/* Selected state: */
border-color: #D4893A;
background: #3d2010;
```

---

## Buttons

### Primary (amber pill)
```css
background: linear-gradient(135deg, #D4893A, #E8A84E);
border-radius: 100px;
padding: 16px 32px;
font-weight: 700;
font-size: 1rem;
color: #fff;
box-shadow: 0 4px 16px rgba(212,137,58,0.4);
border: none;
```

### Hold Button (Love Meter)
```css
/* sama dengan primary */
/* active state: */
transform: scale(0.96);
box-shadow: 0 0 20px rgba(232,104,122,0.6);
```

### Numpad Key
```css
background: #2D1810;
border-radius: 16px;
width: 72px;
height: 64px;
font-size: 1.5rem;
font-weight: 700;
color: #F5DEB3;
border: 1px solid rgba(255,255,255,0.08);
```

---

## Animations

| Element | Teknik | Durasi |
|---------|--------|--------|
| Page transition | `opacity` + `translateY(20px)` fade-in | 300ms ease-out |
| Confetti | 20–30 `div`, `@keyframes` fall + rotate, random delay | infinite |
| Vinyl record | `transform: rotate(360deg)` | 3s linear infinite (pause saat stop) |
| Heart fill | `clip-path: inset(X% 0 0 0)` dari bawah | transition saat hold |
| Equalizer bars | `@keyframes` `scaleY` 0.3–1.0, 5–8 bars, random `animation-delay` | 0.6–1.2s ease-in-out infinite |
| Floating hearts | `translateY(-100vh)` + `opacity: 0` | 2–4s ease-in infinite |
| Quiz progress bar | `width` transition | 300ms ease |
| Countdown | `setInterval` 1000ms update DOM | — |
| Typewriter | Append char per 40–60ms + cursor blink | — |
| Sparkle ✨ | `scale(0) → scale(1) → scale(0)` + opacity | 1s ease infinite |
| PIN shake | `@keyframes shake` translateX | 400ms ease |
| Love meter % counter | `requestAnimationFrame` increment | durasi hold |

---

## Icons & Emojis

Gunakan Unicode emoji langsung — tidak perlu library icon eksternal.

| Halaman | Emoji |
|---------|-------|
| Photo Dump | 📸 |
| Dresscode | 👕 |
| Surat Untukmu | ✉️ |
| Rundown | 📅 |
| Love Meter | 💗 |
| Music | 🎵 |
| Invitation | 🎂 |
| Quiz | 🔥 |
| Stat Love | ❤️ + ∞ |
| Stat Age | ⭐ |
| Stat Happy | 🎂 + 😊 |
| Disco ball | 🪩 |
| Countdown | ⏳ |

---

## Mobile Specifics

- Touch-friendly: min tap target `44×44px`
- Hold gesture: `touchstart` / `touchend` + `mousedown` / `mouseup` (prevent context menu)
- No horizontal scroll: `overflow-x: hidden` on `body`
- Smooth scroll: `scroll-behavior: smooth`
- Prevent pinch-zoom: `<meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no">`
- Safe area inset (notch): `padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)`
- Prevent text selection saat hold: `user-select: none` pada hold button
