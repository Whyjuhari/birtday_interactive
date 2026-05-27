import { motion } from 'framer-motion';
import { useNavigation } from '../context/NavigationContext';
import { quizQuestions, getScoreMessage } from '../data/quizQuestions';
import PageTransition from '../components/PageTransition';

export default function QuizResultPage() {
  const { nextInFlow, direction, quizScore } = useNavigation();
  const total   = quizQuestions.length;
  const message = getScoreMessage(quizScore);

  return (
    <PageTransition dir={direction} className="page-screen items-center justify-center px-6 text-center">
      {/* Trophy */}
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.1, type: 'spring', stiffness: 180 }}
        className="w-20 h-20 rounded-3xl bg-brown-card flex items-center justify-center text-4xl mb-6"
        style={{ border: '1px solid rgba(255,255,255,0.08)' }}
      >
        🏆
      </motion.div>

      {/* Label */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-xs font-display font-bold text-warm-muted uppercase tracking-widest mb-3"
      >
        Kuis Nyebelin~
      </motion.p>

      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-3xl font-display font-bold text-warm-text mb-3"
      >
        Selesai juga! 🎊
      </motion.h1>

      {/* Score */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, type: 'spring' }}
        className="flex items-baseline gap-2 mb-4"
      >
        <span className="font-display font-bold text-gold-star" style={{ fontSize: '4rem', lineHeight: 1 }}>
          {quizScore}/{total}
        </span>
        <span className="text-3xl">⭐</span>
      </motion.div>

      {/* Message */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="text-warm-muted font-sans text-base mb-12 max-w-xs leading-relaxed"
      >
        {message}
      </motion.p>

      {/* CTA */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65 }}
        onClick={nextInFlow}
        className="btn-primary text-lg"
      >
        Ada Lagi Nih... 💗
      </motion.button>
    </PageTransition>
  );
}
