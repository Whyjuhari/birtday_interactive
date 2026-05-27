import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useNavigation } from '../context/NavigationContext';
import { activities, tagline, footerNote, timeline } from '../data/rundown';
import PageTransition from '../components/PageTransition';

export default function RundownPage() {
  const { navigateTo, direction } = useNavigation();

  const stagger = {
    hidden: {},
    show:   { transition: { staggerChildren: 0.08 } },
  };
  const item = {
    hidden: { opacity: 0, y: 14 },
    show:   { opacity: 1, y: 0, transition: { duration: 0.3 } },
  };

  return (
    <PageTransition dir={direction} className="page-scroll">
      {/* Header */}
      <div className="explore-header">
        <button onClick={() => navigateTo('home')} className="btn-back">
          <ArrowLeft size={18} />
        </button>
        <div>
          <h1 className="font-display font-bold text-warm-text text-xl">📅 Rundown</h1>
          <p className="text-warm-muted text-xs font-sans">Can't wait to share this moment!</p>
        </div>
      </div>

      <motion.div variants={stagger} initial="hidden" animate="show" className="px-5 flex flex-col gap-5 pb-8">
        {/* Agenda card (cream/scalloped) */}
        <motion.div variants={item} className="card-cream">
          {/* Card title */}
          <div className="flex items-center justify-between mb-5">
            <span className="text-2xl">🪩</span>
            <div className="text-center flex-1">
              <p className="font-display font-black text-brown-card text-sm uppercase tracking-widest">
                WHAT ARE WE
              </p>
              <p className="font-display font-black text-brown-card text-sm uppercase tracking-widest">
                GONNA DO?
              </p>
            </div>
            <span className="text-2xl">🪩</span>
          </div>

          {/* Activity list */}
          <div className="flex flex-col gap-4">
            {activities.map((act) => (
              <div key={act.number} className="flex items-center gap-3">
                <span className="font-display font-black text-brown-card text-2xl w-6 shrink-0">
                  {act.number}.
                </span>
                <span className="text-2xl shrink-0">{act.icon}</span>
                <div>
                  <p className="font-display font-black text-brown-card text-sm">{act.title}</p>
                  <p className="text-brown-card/60 font-sans text-xs">{act.subtitle}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Tagline */}
          <div className="mt-6 flex items-center justify-center gap-3">
            <span className="text-brown-card/40 text-lg">✦</span>
            <p className="font-script text-xl text-brown-card">{tagline}</p>
            <span className="text-brown-card/40 text-lg">✦</span>
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div variants={item} className="flex flex-col">
          {timeline.map((t, i) => (
            <div key={t.label} className="flex gap-4">
              {/* Dot + line */}
              <div className="flex flex-col items-center" style={{ width: 20 }}>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2 + i * 0.1, type: 'spring' }}
                  className="w-4 h-4 rounded-full shrink-0 mt-1"
                  style={{ background: t.color, boxShadow: `0 0 8px ${t.color}88` }}
                />
                {i < timeline.length - 1 && (
                  <div className="w-px flex-1 my-1" style={{ background: `${t.color}44` }} />
                )}
              </div>

              {/* Content */}
              <div className={`pb-6 ${i === timeline.length - 1 ? 'pb-0' : ''}`}>
                <p className="text-[10px] font-display font-bold uppercase tracking-widest mb-0.5"
                   style={{ color: t.color }}>
                  {t.label}
                </p>
                <p className="font-display font-bold text-warm-text text-sm">{t.title}</p>
                <p className="text-warm-muted font-sans text-xs mt-0.5 leading-snug">{t.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Footer note */}
        <motion.p variants={item} className="text-center text-warm-muted text-xs font-sans italic">
          ℹ️ {footerNote}
        </motion.p>
      </motion.div>
    </PageTransition>
  );
}
