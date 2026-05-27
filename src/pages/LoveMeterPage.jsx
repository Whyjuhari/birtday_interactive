import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigation } from '../context/NavigationContext';
import PageTransition from '../components/PageTransition';

const HOLD_DURATION = 3000; // ms to reach 100%

export default function LoveMeterPage() {
  const { nextInFlow, direction } = useNavigation();
  const [pct,      setPct]      = useState(0);
  const [holding,  setHolding]  = useState(false);
  const [done,     setDone]     = useState(false);
  const [hearts,   setHearts]   = useState([]);

  const rafRef       = useRef(null);
  const startTimeRef = useRef(null);
  const startPctRef  = useRef(0);
  const heartIdRef   = useRef(0);

  const spawnHeart = useCallback(() => {
    const id = heartIdRef.current++;
    setHearts((prev) => [
      ...prev,
      { id, x: 15 + Math.random() * 70, delay: Math.random() * 0.3 },
    ]);
    setTimeout(() => setHearts((prev) => prev.filter((h) => h.id !== id)), 2000);
  }, []);

  function startHold() {
    if (done) return;
    setHolding(true);
    startPctRef.current = pct;
    startTimeRef.current = performance.now();

    function tick(now) {
      const elapsed    = now - startTimeRef.current;
      const added      = (elapsed / HOLD_DURATION) * 100;
      const newPct     = Math.min(100, startPctRef.current + added);
      setPct(newPct);

      if (Math.random() < 0.08) spawnHeart();

      if (newPct >= 100) {
        setDone(true);
        setHolding(false);
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    }
    rafRef.current = requestAnimationFrame(tick);
  }

  function stopHold() {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setHolding(false);
  }

  const fillColor = done ? '#1DB954' : `hsl(${340 + pct * 0.4}, 75%, ${55 + pct * 0.1}%)`;

  return (
    <PageTransition dir={direction} className="page-screen items-center justify-center px-6 text-center select-none"
      style={{ background: '#150a0a' }}
    >
      {/* Floating hearts */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <AnimatePresence>
          {hearts.map((h) => (
            <motion.div
              key={h.id}
              initial={{ opacity: 1, y: '100vh', x: `${h.x}vw` }}
              animate={{ opacity: 0, y: '-10vh' }}
              transition={{ duration: 1.8, ease: 'easeOut', delay: h.delay }}
              className="absolute text-2xl"
              style={{ bottom: 0 }}
            >
              💗
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Label */}
      <p className="text-xs font-display font-bold tracking-widest uppercase mb-3 flex items-center gap-2"
         style={{ color: '#E8687A' }}>
        💓 LOVE METER 💓
      </p>

      {/* Title */}
      <h1 className="text-2xl font-display font-bold text-warm-text mb-8 leading-snug">
        Seberapa Sayang<br />Kamu Aku?
      </h1>

      {/* Heart SVG with fill */}
      <div className="relative mb-4" style={{ width: 180, height: 170 }}>
        <svg viewBox="0 0 100 95" width="180" height="170">
          <defs>
            <clipPath id="heart-clip">
              <path d="M50 85 C50 85 5 55 5 28 A20 20 0 0 1 50 18 A20 20 0 0 1 95 28 C95 55 50 85 50 85Z" />
            </clipPath>
          </defs>
          {/* Outline */}
          <path
            d="M50 85 C50 85 5 55 5 28 A20 20 0 0 1 50 18 A20 20 0 0 1 95 28 C95 55 50 85 50 85Z"
            fill="none"
            stroke={fillColor}
            strokeWidth="2.5"
            opacity="0.5"
          />
          {/* Fill from bottom */}
          <rect
            x="0" y={95 - (pct / 100) * 95}
            width="100" height="95"
            fill={fillColor}
            clipPath="url(#heart-clip)"
            opacity="0.9"
          />
        </svg>

        {/* Glow behind heart */}
        {pct > 10 && (
          <div
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{
              background: `radial-gradient(circle, ${fillColor}55 0%, transparent 70%)`,
              filter: 'blur(20px)',
              zIndex: -1,
            }}
          />
        )}
      </div>

      {/* Percentage */}
      <motion.p
        className="font-display font-bold text-5xl mb-1"
        style={{ color: fillColor }}
      >
        {Math.round(pct)}%
      </motion.p>

      <p className="text-warm-muted font-sans text-sm mb-10">
        {done
          ? 'Aku tau kamu sayang aku banget ❤️'
          : holding
          ? 'Terus tahan ya...'
          : 'Tekan & tahan buktiin sayangmu...'}
      </p>

      {/* Hold / Continue button */}
      {!done ? (
        <motion.button
          onMouseDown={startHold}
          onMouseUp={stopHold}
          onMouseLeave={stopHold}
          onTouchStart={(e) => { e.preventDefault(); startHold(); }}
          onTouchEnd={stopHold}
          animate={{ scale: holding ? 0.95 : 1 }}
          className="btn-primary text-base"
          style={holding ? { boxShadow: `0 0 30px ${fillColor}88` } : {}}
        >
          💗 Tahan buktiin cintamu
        </motion.button>
      ) : (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          onClick={nextInFlow}
          className="btn-primary text-base"
        >
          Lanjut ✨
        </motion.button>
      )}
    </PageTransition>
  );
}
