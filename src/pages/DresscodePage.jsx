import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useNavigation } from '../context/NavigationContext';
import { birthdayData } from '../data/birthdayData';
import PageTransition from '../components/PageTransition';

export default function DresscodePage() {
  const { navigateTo, direction } = useNavigation();
  const { dresscode } = birthdayData;
  const [active, setActive] = useState(null);

  return (
    <PageTransition dir={direction} className="page-scroll">
      {/* Header */}
      <div className="explore-header">
        <button onClick={() => navigateTo('home')} className="btn-back">
          <ArrowLeft size={18} />
        </button>
        <div>
          <h1 className="font-display font-bold text-warm-text text-xl">👕 Dresscode</h1>
          <p className="text-warm-muted text-xs font-sans">Look cute, stay coordinated!</p>
        </div>
      </div>

      <div className="px-5 flex flex-col gap-5 pb-8">
        {/* Outfit card (scalloped style) */}
        <div className="card-cream text-center">
          <p className="font-script text-2xl text-brown-card mb-1">dresscode</p>
          <p className="font-script text-xl text-brown-card mb-6">for the day ✨</p>

          {/* Image or placeholder */}
          <div className="rounded-2xl overflow-hidden mb-6 mx-auto" style={{ maxWidth: 280, aspectRatio: '3/4' }}>
            {dresscode.image ? (
              <img src={dresscode.image} alt="dresscode" className="w-full h-full object-contain" />
            ) : (
              <div className="w-full h-full bg-cream-light flex flex-col items-center justify-center gap-2">
                <span className="text-5xl">👗👔</span>
                <span className="text-brown-card/50 text-xs font-sans text-center px-4">
                  Tambahkan gambar outfit<br />di birthdayData.js
                </span>
              </div>
            )}
          </div>

          {/* Color palette dots */}
          <div className="flex justify-center gap-3 mb-4">
            {dresscode.palette.map((c, i) => (
              <div
                key={i}
                className="w-8 h-8 rounded-full shadow-md"
                style={{ background: c, border: '2px solid rgba(0,0,0,0.1)' }}
              />
            ))}
          </div>

          <p className="text-brown-card/60 text-xs font-sans italic">{dresscode.note}</p>
        </div>

        {/* Filter toggles */}
        <div className="flex gap-3 justify-center">
          {dresscode.filters.map((f) => {
            const isActive = active === f.label;
            return (
              <motion.button
                key={f.label}
                onClick={() => setActive(isActive ? null : f.label)}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full font-display font-semibold text-sm transition-colors"
                style={{
                  border: `2px solid ${isActive ? f.color : 'rgba(255,255,255,0.12)'}`,
                  background: isActive ? `${f.color}22` : 'transparent',
                  color: isActive ? '#F5DEB3' : '#8B6347',
                }}
              >
                <span className="w-3 h-3 rounded-full" style={{ background: f.color }} />
                {f.label}
              </motion.button>
            );
          })}
        </div>

        {/* Description */}
        <div className="card-dark">
          <p className="text-xs font-display font-bold text-amber-main uppercase tracking-wider mb-2">
            ✨ Style Note
          </p>
          <p className="text-warm-text font-sans text-sm leading-relaxed">{dresscode.description}</p>
        </div>
      </div>
    </PageTransition>
  );
}
