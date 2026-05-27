import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Delete } from 'lucide-react';
import { useNavigation } from '../context/NavigationContext';
import { birthdayData } from '../data/birthdayData';
import PageTransition from '../components/PageTransition';

const NUM_KEYS = ['1','2','3','4','5','6','7','8','9'];

export default function PasscodePage() {
  const { nextInFlow, direction } = useNavigation();
  const [input,  setInput]  = useState('');
  const [shake,  setShake]  = useState(false);
  const [success, setSuccess] = useState(false);

  function handleDigit(digit) {
    if (input.length >= 4 || shake || success) return;
    const next = input + digit;
    setInput(next);

    if (next.length === 4) {
      if (next === birthdayData.pin) {
        setSuccess(true);
        setTimeout(() => nextInFlow(), 600);
      } else {
        setShake(true);
        setTimeout(() => { setInput(''); setShake(false); }, 600);
      }
    }
  }

  function handleDelete() {
    if (shake || success) return;
    setInput((prev) => prev.slice(0, -1));
  }

  return (
    <PageTransition dir={direction} className="page-screen items-center justify-center px-6 select-none">
      {/* Sticker */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
        className="text-7xl mb-5"
      >
        🐱
      </motion.div>

      {/* Hint text */}
      <p className="font-script text-2xl text-warm-text mb-8">
        {birthdayData.pinHint}
      </p>

      {/* Dot indicator */}
      <motion.div
        className="flex gap-4 mb-10"
        animate={shake ? { x: [-10, 10, -8, 8, -4, 4, 0] } : {}}
        transition={{ duration: 0.4 }}
      >
        {[0, 1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className="w-3.5 h-3.5 rounded-full border-2 transition-colors duration-150"
            style={{
              borderColor: i < input.length ? '#D4893A' : '#8B6347',
              backgroundColor: i < input.length
                ? (success ? '#1DB954' : '#D4893A')
                : 'transparent',
            }}
          />
        ))}
      </motion.div>

      {/* Numpad */}
      <div className="grid grid-cols-3 gap-3 w-full" style={{ maxWidth: '280px' }}>
        {NUM_KEYS.map((k) => (
          <button
            key={k}
            onClick={() => handleDigit(k)}
            className="h-16 rounded-2xl bg-brown-card text-warm-text text-2xl font-bold font-display
                       active:scale-90 active:bg-brown-hover transition-all duration-100"
          >
            {k}
          </button>
        ))}

        {/* Bottom row: delete | 0 | spacer */}
        <button
          onClick={handleDelete}
          className="h-16 rounded-2xl bg-brown-card text-warm-muted flex items-center justify-center
                     active:scale-90 active:bg-brown-hover transition-all duration-100"
        >
          <Delete size={22} />
        </button>

        <button
          onClick={() => handleDigit('0')}
          className="h-16 rounded-2xl bg-brown-card text-warm-text text-2xl font-bold font-display
                     active:scale-90 active:bg-brown-hover transition-all duration-100"
        >
          0
        </button>

        {/* Confirm – only visible when 4 digits entered */}
        <AnimatePresence>
          {input.length === 4 && !shake && (
            <motion.button
              key="go"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => {
                if (input === birthdayData.pin) {
                  setSuccess(true);
                  setTimeout(() => nextInFlow(), 600);
                } else {
                  setShake(true);
                  setTimeout(() => { setInput(''); setShake(false); }, 600);
                }
              }}
              className="h-16 rounded-2xl flex items-center justify-center text-2xl
                         active:scale-90 transition-all duration-100"
              style={{ background: 'linear-gradient(135deg, #D4893A, #E8A84E)' }}
            >
              →
            </motion.button>
          )}
          {input.length < 4 && (
            <div key="empty" className="h-16" />
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
}
