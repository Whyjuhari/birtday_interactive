import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { useNavigation } from '../context/NavigationContext';
import { birthdayData } from '../data/birthdayData';
import PageTransition from '../components/PageTransition';

// Confetti colors matching brand palette
const CONFETTI_COLORS = ['#D4893A', '#E8A84E', '#F5C842', '#E8687A', '#F5E6D3', '#8B5E3C'];

export default function InvitationPage() {
  const { nextInFlow, direction } = useNavigation();
  const { invitation } = birthdayData;
  const fired = useRef(false);

  useEffect(() => {
    if (fired.current) return;
    fired.current = true;

    // Initial burst after short delay
    setTimeout(() => {
      confetti({
        particleCount: 80,
        spread: 80,
        origin: { y: 0.4, x: 0.5 },
        colors: CONFETTI_COLORS,
        startVelocity: 35,
      });
    }, 400);

    // Second burst
    setTimeout(() => {
      confetti({
        particleCount: 50,
        spread: 100,
        origin: { y: 0.3, x: 0.3 },
        colors: CONFETTI_COLORS,
      });
      confetti({
        particleCount: 50,
        spread: 100,
        origin: { y: 0.3, x: 0.7 },
        colors: CONFETTI_COLORS,
      });
    }, 800);
  }, []);

  return (
    <PageTransition dir={direction} className="page-screen items-center justify-center px-6 text-center">
      {/* Top label */}
      <motion.p
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-warm-muted text-xs font-display font-bold uppercase tracking-[0.2em] mb-3 flex items-center gap-2"
      >
        <span className="text-gold-star">★</span>
        {invitation.invited_text ?? 'YOU\'RE INVITED TO'}
        <span className="text-gold-star">★</span>
      </motion.p>

      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 160 }}
        className="font-display font-black text-warm-text leading-tight mb-8"
        style={{ fontSize: 'clamp(2.5rem, 10vw, 3.5rem)' }}
      >
        Birthday<br />Party
      </motion.h1>

      {/* Cake */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.35, type: 'spring', stiffness: 180 }}
        className="mb-6 relative"
      >
        {/* Candle flame */}
        <motion.div
          animate={{ scaleY: [1, 1.3, 0.9, 1.2, 1], rotate: [-3, 3, -2, 2, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-1/2 -translate-x-1/2 text-2xl"
          style={{ top: -30 }}
        >
          🔥
        </motion.div>

        {/* Cake emoji */}
        <div className="text-8xl">🎂</div>
      </motion.div>

      {/* Sub text */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="font-script text-2xl text-amber-main mb-12"
      >
        {invitation.subText}
      </motion.p>

      {/* Enter button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65 }}
        onClick={() => {
          confetti({ particleCount: 60, spread: 90, origin: { y: 0.7 }, colors: CONFETTI_COLORS });
          setTimeout(nextInFlow, 500);
        }}
        className="btn-primary text-lg"
      >
        🎉 {invitation.enterText}
      </motion.button>
    </PageTransition>
  );
}
