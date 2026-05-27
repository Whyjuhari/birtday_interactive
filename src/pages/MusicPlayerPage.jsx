import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, SkipBack, SkipForward, Shuffle, Repeat } from 'lucide-react';
import { useNavigation } from '../context/NavigationContext';
import { birthdayData } from '../data/birthdayData';
import PageTransition from '../components/PageTransition';

function fmtTime(secs) {
  const m = Math.floor(secs / 60);
  const s = String(Math.floor(secs % 60)).padStart(2, '0');
  return `${m}:${s}`;
}

export default function MusicPlayerPage() {
  const { nextInFlow, direction } = useNavigation();
  const { song }  = birthdayData;
  const audioRef  = useRef(null);
  const [playing, setPlaying]   = useState(false);
  const [current, setCurrent]   = useState(0);
  const [duration, setDuration] = useState(song.durationSecs);

  // If real audio file provided, wire up the audio element
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onTime  = () => setCurrent(audio.currentTime);
    const onLoad  = () => setDuration(audio.duration);
    audio.addEventListener('timeupdate', onTime);
    audio.addEventListener('loadedmetadata', onLoad);
    return () => {
      audio.removeEventListener('timeupdate', onTime);
      audio.removeEventListener('loadedmetadata', onLoad);
    };
  }, []);

  function togglePlay() {
    const audio = audioRef.current;
    if (!audio || !song.audioFile) {
      setPlaying((p) => !p);
      return;
    }
    if (audio.paused) { audio.play(); setPlaying(true); }
    else              { audio.pause(); setPlaying(false); }
  }

  const progress = duration > 0 ? (current / duration) * 100 : 0;

  return (
    <PageTransition dir={direction} className="page-screen items-center justify-between px-6 py-14"
      style={{ background: 'linear-gradient(180deg, #0A1628 0%, #0d1f1a 100%)' }}
    >
      {/* Hidden audio element */}
      {song.audioFile && <audio ref={audioRef} src={song.audioFile} preload="metadata" />}

      {/* Now playing label */}
      <div className="flex items-center gap-2 mb-6">
        <span className="w-2 h-2 rounded-full bg-music-green" />
        <p className="text-xs font-display font-bold tracking-[0.2em] text-music-green uppercase">
          {song.nowPlayingText}
        </p>
      </div>

      {/* Vinyl record */}
      <motion.div
        className="relative mb-8"
        style={{ width: 220, height: 220 }}
      >
        {/* Disc */}
        <motion.div
          className="w-full h-full rounded-full flex items-center justify-center"
          style={{
            background: 'radial-gradient(circle at center, #1a1a1a 0%, #111 40%, #222 100%)',
            boxShadow: '0 0 40px rgba(29,185,84,0.2)',
          }}
          animate={{ rotate: playing ? 360 : 0 }}
          transition={playing ? { duration: 3, ease: 'linear', repeat: Infinity } : { duration: 0.5 }}
        >
          {/* Grooves */}
          {[0.72, 0.58, 0.44].map((r, i) => (
            <div
              key={i}
              className="absolute rounded-full border border-white/5"
              style={{ width: `${r * 100}%`, height: `${r * 100}%` }}
            />
          ))}
          {/* Center hub */}
          <div className="w-12 h-12 rounded-full bg-music-green flex items-center justify-center z-10">
            <div className="w-4 h-4 rounded-full bg-music-dark" />
          </div>
        </motion.div>

        {/* Tonearm */}
        <motion.div
          className="absolute top-2 right-0 origin-top-right"
          animate={{ rotate: playing ? 28 : 18 }}
          transition={{ duration: 0.5 }}
          style={{ width: 70, height: 4 }}
        >
          <div className="w-full h-full bg-white/30 rounded-full" />
          <div className="absolute right-0 top-0 w-4 h-4 rounded-full bg-white/40 -mt-[6px] -mr-1" />
        </motion.div>
      </motion.div>

      {/* Track info */}
      <div className="text-center mb-6">
        <h2 className="text-3xl font-display font-bold text-white mb-1">{song.title}</h2>
        <p className="text-white/50 font-sans text-sm">{song.artist}</p>
        <p className="text-music-green text-xs font-sans mt-1">{song.specialText}</p>
      </div>

      {/* Progress bar */}
      <div className="w-full mb-2">
        <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-music-green rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between mt-1.5">
          <span className="text-xs font-mono text-white/40">{fmtTime(current)}</span>
          <span className="text-xs font-mono text-white/40">{fmtTime(duration)}</span>
        </div>
      </div>

      {/* Equalizer bars */}
      <div className="flex items-end gap-1 h-8 mb-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="w-1.5 rounded-sm bg-music-green origin-bottom eq-bar"
            style={{
              height: '100%',
              animation: playing ? `eq_bar ${0.6 + i * 0.05}s ease-in-out infinite` : 'none',
              transform: playing ? undefined : 'scaleY(0.3)',
            }}
          />
        ))}
      </div>

      {/* Controls */}
      <div className="flex items-center gap-7 mb-10">
        <button className="text-white/30 active:text-white transition-colors">
          <Shuffle size={20} />
        </button>
        <button className="text-white/50 active:text-white transition-colors">
          <SkipBack size={22} />
        </button>
        <motion.button
          onClick={togglePlay}
          whileTap={{ scale: 0.9 }}
          className="w-16 h-16 rounded-full flex items-center justify-center"
          style={{ background: '#1DB954' }}
        >
          {playing
            ? <Pause size={26} fill="white" color="white" />
            : <Play  size={26} fill="white" color="white" className="ml-1" />}
        </motion.button>
        <button className="text-white/50 active:text-white transition-colors">
          <SkipForward size={22} />
        </button>
        <button className="text-white/30 active:text-white transition-colors">
          <Repeat size={20} />
        </button>
      </div>

      {/* Skip button */}
      <button
        onClick={nextInFlow}
        className="flex items-center gap-2 text-white/40 font-display text-sm font-medium
                   active:text-white/70 transition-colors border border-white/10 px-5 py-2.5 rounded-full"
      >
        <SkipForward size={14} /> {song.skipText ?? 'Skip ke Kejutan'}
      </button>
    </PageTransition>
  );
}
