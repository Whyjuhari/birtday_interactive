import { motion } from 'framer-motion';
import { CalendarDays, Cake } from 'lucide-react';
import { useNavigation } from '../context/NavigationContext';
import { birthdayData } from '../data/birthdayData';
import PageTransition from '../components/PageTransition';

const EXPLORE_ITEMS = [
  {
    id: 'dresscode',
    icon: '👕',
    label: 'Dresscode',
    sub: 'Hitam & Coklat',
    bg: 'linear-gradient(135deg, #3D2A1A, #5C3D20)',
  },
  {
    id: 'photo-dump',
    icon: '📸',
    label: 'Photo Dump',
    sub: 'Kenangan bareng ❤️',
    bg: 'linear-gradient(135deg, #1A2D3D, #1D3A5C)',
  },
  {
    id: 'letter',
    icon: '✉️',
    label: 'Surat Untukmu',
    sub: 'Dari hati paling dalam',
    bg: 'linear-gradient(135deg, #2D1A2D, #4A1A4A)',
  },
  {
    id: 'rundown',
    icon: '📅',
    label: 'Rundown',
    sub: 'Timeline acara spesial',
    bg: 'linear-gradient(135deg, #1A2D1A, #1A4A2A)',
  },
];

function EqualizerBars() {
  return (
    <div className="flex items-end gap-0.5 h-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className="w-1 rounded-sm bg-music-green origin-bottom eq-bar"
          style={{
            height: '100%',
            animation: `eq_bar ${0.6 + i * 0.1}s ease-in-out infinite`,
          }}
        />
      ))}
    </div>
  );
}

// Helper: days until next birthday
function daysUntil(birthDateStr) {
  const today = new Date();
  const bday  = new Date(birthDateStr);
  const next  = new Date(today.getFullYear(), bday.getMonth(), bday.getDate());
  if (next < today) next.setFullYear(today.getFullYear() + 1);
  const diff  = Math.ceil((next - today) / (1000 * 60 * 60 * 24));
  return diff;
}

export default function HomePage() {
  const { navigateTo, direction } = useNavigation();
  const { name, fullName, birthDate, birthDateDisplay, age, heroPhoto, song, dashboard } = birthdayData;

  const days = daysUntil(birthDate);
  const isBirthday = days === 0 || days === 365;

  const stagger = {
    hidden: {},
    show:   { transition: { staggerChildren: 0.07 } },
  };
  const item = {
    hidden: { opacity: 0, y: 16 },
    show:   { opacity: 1, y: 0, transition: { duration: 0.35 } },
  };

  return (
    <PageTransition dir={direction} className="page-scroll">
      {/* ── Header ───────────────────────────────────── */}
      <div className="flex items-center justify-between px-5 pt-12 pb-3">
        <p className="font-script text-2xl text-amber-main">{name}</p>
        <div className="flex items-center gap-2 text-warm-muted text-xs font-mono">
          <CalendarDays size={13} />
          {birthDateDisplay}
          <Cake size={14} className="text-amber-main ml-1" />
        </div>
      </div>

      <motion.div variants={stagger} initial="hidden" animate="show" className="flex flex-col gap-4 px-5 pb-4">
        {/* ── Hero photo ───────────────────────────────── */}
        <motion.div variants={item} className="w-full rounded-3xl overflow-hidden" style={{ aspectRatio: '4/3' }}>
          {heroPhoto ? (
            <img src={heroPhoto} alt={name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full bg-brown-card flex flex-col items-center justify-center gap-2"
                 style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
              <span className="text-6xl">📷</span>
              <span className="text-warm-muted text-xs font-sans">Tambahkan foto di birthdayData.js</span>
            </div>
          )}
        </motion.div>

        {/* ── Greeting card ────────────────────────────── */}
        <motion.div variants={item} className="card-dark">
          <p className="text-xs font-display font-bold text-warm-muted uppercase tracking-widest mb-1">
            {dashboard.birthdayLabel}
          </p>
          <h1 className="font-display font-bold text-warm-text text-2xl leading-snug">
            {dashboard.greeting}
          </h1>

          {/* Countdown */}
          <div className="mt-3 flex items-center gap-3 bg-brown-base rounded-2xl px-4 py-3"
               style={{ border: '1px solid rgba(255,255,255,0.05)' }}>
            <span className="text-2xl">⏳</span>
            <div>
              <p className="text-xs font-display font-bold text-warm-muted uppercase tracking-wider">
                COUNTDOWN
              </p>
              <p className="text-warm-text font-display font-bold text-sm">
                {isBirthday ? '🎂 Happy Birthday!' : `${days} hari lagi 🎂`}
              </p>
              <p className="text-warm-muted text-xs font-mono">{birthDateDisplay}</p>
            </div>
          </div>
        </motion.div>

        {/* ── Stats row ────────────────────────────────── */}
        <motion.div variants={item} className="grid grid-cols-3 gap-3">
          {[
            { top: '❤️', main: '∞',   label: 'LOVE' },
            { top: '⭐', main: String(age), label: 'TAHUN' },
            { top: '🎂', main: '😊',  label: 'HAPPY' },
          ].map((s) => (
            <div key={s.label} className="card-dark flex flex-col items-center gap-1 py-4">
              <span className="text-xl">{s.top}</span>
              <span className="font-display font-bold text-warm-text text-xl leading-none">{s.main}</span>
              <span className="text-warm-muted text-[10px] font-display font-bold uppercase tracking-wider">{s.label}</span>
            </div>
          ))}
        </motion.div>

        {/* ── Mini music player ────────────────────────── */}
        <motion.div variants={item} className="card-dark flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-music-green/20 flex items-center justify-center shrink-0">
            <span className="text-lg">🎵</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-warm-text font-display font-semibold text-sm truncate">{song.title} — {song.artist}</p>
            <p className="text-music-green text-xs font-sans">{song.specialText}</p>
          </div>
          <EqualizerBars />
        </motion.div>

        {/* ── Explore label ────────────────────────────── */}
        <motion.div variants={item} className="flex items-center gap-2 mt-1">
          <span className="text-warm-muted text-xs font-display font-bold uppercase tracking-widest">◎ EXPLORE</span>
        </motion.div>

        {/* ── Explore grid ─────────────────────────────── */}
        <motion.div variants={item} className="grid grid-cols-2 gap-3">
          {EXPLORE_ITEMS.map((ex) => (
            <motion.button
              key={ex.id}
              onClick={() => navigateTo(ex.id)}
              whileTap={{ scale: 0.95 }}
              className="rounded-3xl p-5 text-left flex flex-col gap-3"
              style={{ background: ex.bg, border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <div className="flex items-start justify-between w-full">
                <span className="text-3xl">{ex.icon}</span>
                <div className="w-6 h-6 rounded-lg bg-white/10" />
              </div>
              <div>
                <p className="text-warm-text font-display font-bold text-sm leading-snug">{ex.label}</p>
                <p className="text-warm-muted text-xs font-sans mt-0.5 leading-snug">{ex.sub}</p>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </motion.div>
    </PageTransition>
  );
}
