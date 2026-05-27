/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'brown-base':   '#1C0F0A',
        'brown-card':   '#2D1810',
        'brown-hover':  '#3D2010',
        'cream':        '#F5E6D3',
        'cream-light':  '#FDF0E0',
        'amber-main':   '#D4893A',
        'amber-light':  '#E8A84E',
        'warm-text':    '#F5DEB3',
        'warm-muted':   '#8B6347',
        'music-green':  '#1DB954',
        'music-dark':   '#0A1628',
        'love-pink':    '#E8687A',
        'love-glow':    '#FF8FA3',
        'gold-star':    '#F5C842',
      },
      fontFamily: {
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
        script:  ['Dancing Script', 'cursive'],
        mono:    ['Space Mono', 'monospace'],
      },
      maxWidth: {
        mobile: '430px',
      },
      keyframes: {
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%':      { transform: 'translateX(-8px)' },
          '40%':      { transform: 'translateX(8px)' },
          '60%':      { transform: 'translateX(-6px)' },
          '80%':      { transform: 'translateX(6px)' },
        },
        pulse_dot: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0' },
        },
        eq_bar: {
          '0%, 100%': { transform: 'scaleY(0.3)' },
          '50%':      { transform: 'scaleY(1)' },
        },
      },
      animation: {
        shake:    'shake 0.4s ease-in-out',
        eq_bar:   'eq_bar 0.8s ease-in-out infinite',
        pulse_dot:'pulse_dot 1s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
