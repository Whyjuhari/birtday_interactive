import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, X } from 'lucide-react';
import { useNavigation } from '../context/NavigationContext';
import { photos } from '../data/photos';
import PageTransition from '../components/PageTransition';

const ROTATIONS = [-2, 1.5, -1, 2, -1.5, 1];

export default function PhotoDumpPage() {
  const { navigateTo, direction } = useNavigation();
  const [lightbox, setLightbox] = useState(null);

  return (
    <PageTransition dir={direction} className="page-scroll">
      {/* Header */}
      <div className="explore-header">
        <button onClick={() => navigateTo('home')} className="btn-back">
          <ArrowLeft size={18} />
        </button>
        <div>
          <h1 className="font-display font-bold text-warm-text text-xl">📸 Photo Dump</h1>
          <p className="text-warm-muted text-xs font-sans">🔍 Tap foto untuk zoom</p>
        </div>
      </div>

      {/* Grid */}
      <div className="px-4 grid grid-cols-2 gap-4 pb-8">
        {photos.map((photo, i) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            onClick={() => setLightbox(photo)}
            className="cursor-pointer"
            style={{ transform: `rotate(${ROTATIONS[i % ROTATIONS.length]}deg)` }}
          >
            {/* Polaroid card */}
            <div
              className="bg-cream-light flex flex-col"
              style={{
                padding: '8px 8px 24px 8px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.5), 2px 4px 8px rgba(0,0,0,0.3)',
                borderRadius: '4px',
              }}
            >
              <div className="w-full overflow-hidden" style={{ aspectRatio: '4/5' }}>
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className="w-full h-full object-cover"
                />
              </div>
              {photo.caption && (
                <p className="text-center text-brown-card font-script text-xs mt-2 leading-snug px-1">
                  {photo.caption}
                </p>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-6"
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-5 right-5 text-white/60 active:text-white"
            >
              <X size={26} />
            </button>
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-cream-light rounded-lg overflow-hidden max-w-full"
              style={{ maxWidth: 360, boxShadow: '0 20px 60px rgba(0,0,0,0.7)' }}
            >
              <img src={lightbox.src} alt={lightbox.caption} className="w-full" />
              {lightbox.caption && (
                <p className="text-center text-brown-card font-script text-base py-3 px-4">
                  {lightbox.caption}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
