import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Heart } from 'lucide-react';
import { useNavigation } from '../context/NavigationContext';
import { birthdayData } from '../data/birthdayData';
import PageTransition from '../components/PageTransition';

export default function LetterPage() {
  const { navigateTo, direction } = useNavigation();
  const { letter } = birthdayData;
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping]       = useState(true);

  // Typewriter effect
  useEffect(() => {
    let i = 0;
    setDisplayed('');
    setTyping(true);

    const interval = setInterval(() => {
      i++;
      setDisplayed(letter.content.slice(0, i));
      if (i >= letter.content.length) {
        clearInterval(interval);
        setTyping(false);
      }
    }, 18);

    return () => clearInterval(interval);
  }, [letter.content]);

  return (
    <PageTransition dir={direction} className="page-scroll">
      {/* Header */}
      <div className="explore-header">
        <button onClick={() => navigateTo('home')} className="btn-back">
          <ArrowLeft size={18} />
        </button>
        <div>
          <h1 className="font-display font-bold text-warm-text text-xl">✉️ Surat Untukmu</h1>
          <p className="text-warm-muted text-xs font-sans">{letter.subtitle}</p>
        </div>
      </div>

      <div className="px-5 pb-8">
        {/* Letter card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card-dark"
        >
          {/* Card header */}
          <div className="flex items-start justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-main/20 flex items-center justify-center text-xl">
                ✉️
              </div>
              <div>
                <p className="text-warm-muted text-[10px] font-display font-bold uppercase tracking-widest">
                  KEPADA YTH.
                </p>
                <p className="text-warm-text font-display font-bold text-sm">{letter.toName}</p>
              </div>
            </div>
            <Heart size={18} className="text-love-pink mt-1 shrink-0" fill="#E8687A" />
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-white/5 mb-5" />

          {/* Letter content with typewriter */}
          <div className="font-sans text-warm-text text-sm leading-relaxed whitespace-pre-line">
            {displayed}
            {typing && (
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                className="inline-block w-0.5 h-4 bg-amber-main align-middle ml-0.5"
              />
            )}
          </div>

          {/* Tap to skip typewriter */}
          {typing && (
            <button
              onClick={() => {
                setDisplayed(letter.content);
                setTyping(false);
              }}
              className="mt-5 text-warm-muted text-xs font-sans underline underline-offset-2"
            >
              Tap untuk langsung baca
            </button>
          )}
        </motion.div>
      </div>
    </PageTransition>
  );
}
