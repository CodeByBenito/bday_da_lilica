import React, { useState, useEffect, useRef } from 'react';
import { Music, VolumeX, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorIntervalRef = useRef<number | null>(null);

  // Auto-hide tooltip after 6 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowTooltip(false), 7000);
    return () => clearTimeout(timer);
  }, []);

  // Web Audio synth ambient music player for chic romantic atmosphere
  const startAmbientSynth = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      audioContextRef.current = ctx;

      const notes = [261.63, 329.63, 392.00, 493.88, 523.25, 659.25]; // C major 7th relaxing chord progression
      let step = 0;

      const playChordNote = () => {
        if (!ctx || ctx.state === 'closed') return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        const freq = notes[step % notes.length];
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        // Soft envelope
        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 0.8);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 3.2);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 3.3);

        step++;
      };

      playChordNote();
      const interval = window.setInterval(playChordNote, 1600);
      oscillatorIntervalRef.current = interval;
    } catch (e) {
      console.log('Audio Context error:', e);
    }
  };

  const stopAmbientSynth = () => {
    if (oscillatorIntervalRef.current) {
      clearInterval(oscillatorIntervalRef.current);
      oscillatorIntervalRef.current = null;
    }
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      stopAmbientSynth();
      setIsPlaying(false);
    } else {
      startAmbientSynth();
      setIsPlaying(true);
      setShowTooltip(false);
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50">
      <AnimatePresence>
        {showTooltip && !isPlaying && (
          <motion.div
            initial={{ opacity: 0, x: 10, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute right-14 top-1/2 -translate-y-1/2 bg-liz-pink-100/90 text-liz-accent-dark text-xs px-3 py-1.5 rounded-full shadow-md backdrop-blur-md whitespace-nowrap border border-liz-pink-300/60 font-medium flex items-center gap-1.5"
          >
            <span>Música de fundo? 🎵</span>
            <Sparkles className="w-3 h-3 text-liz-pink-600 animate-pulse" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={togglePlay}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className={`relative p-3 rounded-full shadow-lg border transition-all duration-300 backdrop-blur-md flex items-center justify-center ${
          isPlaying
            ? 'bg-liz-pink-500 text-white border-liz-pink-300 shadow-glow-pink ring-2 ring-liz-pink-300/50'
            : 'bg-white/80 text-liz-accent-dark border-liz-pink-200 hover:bg-liz-pink-100'
        }`}
        aria-label={isPlaying ? "Desativar música" : "Ativar música"}
      >
        {isPlaying ? (
          <Music className="w-5 h-5 animate-spin-slow" />
        ) : (
          <VolumeX className="w-5 h-5 opacity-70" />
        )}

        {/* Pulse indicator when playing */}
        {isPlaying && (
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-liz-pink-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-liz-pink-600"></span>
          </span>
        )}
      </motion.button>
    </div>
  );
};
