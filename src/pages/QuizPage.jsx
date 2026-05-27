import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigation } from '../context/NavigationContext';
import { quizQuestions, calcScore } from '../data/quizQuestions';
import PageTransition from '../components/PageTransition';

export default function QuizPage() {
  const { nextInFlow, direction, setQuizAnswers, setQuizScore } = useNavigation();
  const [current,  setCurrent]  = useState(0);
  const [answers,  setAnswers]  = useState([]);
  const [selected, setSelected] = useState(null);

  const q     = quizQuestions[current];
  const total = quizQuestions.length;

  function handleOption(label) {
    if (selected !== null) return;
    setSelected(label);

    setTimeout(() => {
      const newAnswers = [...answers, label];
      setAnswers(newAnswers);
      setSelected(null);

      if (current + 1 < total) {
        setCurrent((c) => c + 1);
      } else {
        const score = calcScore(newAnswers);
        setQuizAnswers(newAnswers);
        setQuizScore(score);
        nextInFlow();
      }
    }, 900);
  }

  const progress = ((current) / total) * 100;

  return (
    <PageTransition dir={direction} className="page-screen px-5 pt-14 pb-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <span className="text-xs font-display font-bold text-amber-main uppercase tracking-widest
                         bg-brown-card px-3 py-1.5 rounded-full">
          🔥 Kuis Nyebelin~
        </span>
        <span className="text-xs font-mono text-warm-muted">
          {current + 1} / {total}
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full h-1.5 bg-brown-card rounded-full mb-8 overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: 'linear-gradient(90deg, #D4893A, #E8A84E)' }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.4 }}
        />
      </div>

      {/* Question card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.25 }}
          className="flex-1 flex flex-col"
        >
          {/* Icon + question */}
          <div className="card-dark mb-6">
            <div className="w-12 h-12 rounded-2xl bg-amber-main/20 flex items-center justify-center text-2xl mb-4">
              {q.icon}
            </div>
            <p className="text-warm-text font-display font-semibold text-base leading-relaxed">
              Q{q.id}. {q.question}
            </p>
          </div>

          {/* Options */}
          <div className="flex flex-col gap-3">
            {q.options.map((opt) => {
              const isSelected = selected === opt.label;
              return (
                <motion.button
                  key={opt.label}
                  onClick={() => handleOption(opt.label)}
                  whileTap={{ scale: 0.97 }}
                  className="w-full text-left flex items-center gap-3 px-4 py-3.5 rounded-2xl
                             transition-colors duration-150 select-none"
                  style={{
                    background: isSelected ? 'rgba(212,137,58,0.15)' : '#2D1810',
                    border: `1.5px solid ${isSelected ? '#D4893A' : 'rgba(255,255,255,0.06)'}`,
                  }}
                >
                  <span
                    className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold font-display shrink-0"
                    style={{
                      background: isSelected ? '#D4893A' : 'rgba(255,255,255,0.07)',
                      color: isSelected ? '#fff' : '#8B6347',
                    }}
                  >
                    {opt.label}
                  </span>
                  <span className="text-warm-text font-sans text-sm leading-snug">
                    {opt.text}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Footer hint */}
      <p className="text-center text-warm-muted text-xs mt-6 font-sans">
        😌 Jawab jujur ya... kalau berani lol
      </p>
    </PageTransition>
  );
}
