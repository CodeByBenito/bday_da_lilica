import React, { useState, useEffect, useRef } from 'react';
import { Music, VolumeX, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);
  const audioContextRef = useRef<AudioContext | null>(null);
  const stepIntervalRef = useRef<number | null>(null);

  // Auto-hide tooltip after 7 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowTooltip(false), 7000);
    return () => clearTimeout(timer);
  }, []);

  // Clean up audio on unmount
  useEffect(() => {
    return () => {
      stopFestiveSynth();
    };
  }, []);

  // Web Audio synth - Festive upbeat melody for celebration
  const startFestiveSynth = async () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      
      let ctx = audioContextRef.current;
      if (!ctx || ctx.state === 'closed') {
        ctx = new AudioCtx();
        audioContextRef.current = ctx;
      }

      // Resume context for mobile iOS/Android browser policies
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }

      // 16-step upbeat celebration progression: C -> G -> Am -> F
      const sequence = [
        // C Major (Steps 0-3)
        { melody: 659.25, arp: 392.00, bass: 130.81, beat: true },  // E5, G4, C3
        { melody: 523.25, arp: 329.63, bass: null, beat: false },   // C5, E4
        { melody: 783.99, arp: 523.25, bass: 130.81, beat: false },  // G5, C5, C3
        { melody: 659.25, arp: 392.00, bass: null, beat: false },   // E5, G4

        // G Major (Steps 4-7)
        { melody: 587.33, arp: 392.00, bass: 98.00, beat: true },   // D5, G4, G2
        { melody: 493.88, arp: 293.66, bass: null, beat: false },   // B4, D4
        { melody: 783.99, arp: 493.88, bass: 98.00, beat: false },  // G5, B4, G2
        { melody: 587.33, arp: 392.00, bass: null, beat: false },   // D5, G4

        // A Minor (Steps 8-11)
        { melody: 523.25, arp: 440.00, bass: 110.00, beat: true },  // C5, A4, A2
        { melody: 440.00, arp: 329.63, bass: null, beat: false },   // A4, E4
        { melody: 659.25, arp: 523.25, bass: 110.00, beat: false },  // E5, C5, A2
        { melody: 523.25, arp: 440.00, bass: null, beat: false },   // C5, A4

        // F Major (Steps 12-15)
        { melody: 698.46, arp: 349.23, bass: 87.31, beat: true },   // F5, F4, F2
        { melody: 523.25, arp: 440.00, bass: null, beat: false },   // C5, A4
        { melody: 880.00, arp: 698.46, bass: 87.31, beat: false },  // A5, F5, F2
        { melody: 659.25, arp: 523.25, bass: null, beat: false },   // E5, C5
      ];

      let step = 0;

      const playStep = () => {
        if (!ctx || ctx.state === 'closed') return;
        const now = ctx.currentTime;
        const noteData = sequence[step % sequence.length];

        // 1. Melody Note (bright triangle wave)
        if (noteData.melody) {
          const oscMelody = ctx.createOscillator();
          const gainMelody = ctx.createGain();

          oscMelody.type = 'triangle';
          oscMelody.frequency.setValueAtTime(noteData.melody, now);

          gainMelody.gain.setValueAtTime(0.001, now);
          gainMelody.gain.exponentialRampToValueAtTime(0.04, now + 0.02);
          gainMelody.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

          oscMelody.connect(gainMelody);
          gainMelody.connect(ctx.destination);

          oscMelody.start(now);
          oscMelody.stop(now + 0.24);
        }

        // 2. Arpeggio / Harmony Note (soft sine wave)
        if (noteData.arp) {
          const oscArp = ctx.createOscillator();
          const gainArp = ctx.createGain();

          oscArp.type = 'sine';
          oscArp.frequency.setValueAtTime(noteData.arp, now);

          gainArp.gain.setValueAtTime(0.001, now);
          gainArp.gain.exponentialRampToValueAtTime(0.025, now + 0.02);
          gainArp.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

          oscArp.connect(gainArp);
          gainArp.connect(ctx.destination);

          oscArp.start(now);
          oscArp.stop(now + 0.2);
        }

        // 3. Upbeat Bass Note (warm sine)
        if (noteData.bass) {
          const oscBass = ctx.createOscillator();
          const gainBass = ctx.createGain();

          oscBass.type = 'sine';
          oscBass.frequency.setValueAtTime(noteData.bass, now);

          gainBass.gain.setValueAtTime(0.001, now);
          gainBass.gain.exponentialRampToValueAtTime(0.06, now + 0.03);
          gainBass.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);

          oscBass.connect(gainBass);
          gainBass.connect(ctx.destination);

          oscBass.start(now);
          oscBass.stop(now + 0.38);
        }

        // 4. Rhythmic Beat Click / Pop (percussion)
        if (noteData.beat) {
          const oscBeat = ctx.createOscillator();
          const gainBeat = ctx.createGain();

          oscBeat.type = 'sine';
          oscBeat.frequency.setValueAtTime(140, now);
          oscBeat.frequency.exponentialRampToValueAtTime(38, now + 0.04);

          gainBeat.gain.setValueAtTime(0.05, now);
          gainBeat.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

          oscBeat.connect(gainBeat);
          gainBeat.connect(ctx.destination);

          oscBeat.start(now);
          oscBeat.stop(now + 0.05);
        }

        step++;
      };

      playStep();
      // ~130 BPM tempo (230ms per step)
      const interval = window.setInterval(playStep, 230);
      stepIntervalRef.current = interval;
    } catch (e) {
      console.log('Audio Context error:', e);
    }
  };

  const stopFestiveSynth = () => {
    if (stepIntervalRef.current) {
      clearInterval(stepIntervalRef.current);
      stepIntervalRef.current = null;
    }
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
  };

  const togglePlay = async () => {
    if (isPlaying) {
      stopFestiveSynth();
      setIsPlaying(false);
    } else {
      await startFestiveSynth();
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
            <span>Música animada de aniversário! 🥳🎵</span>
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
          <Music className="w-5 h-5 animate-spin-slow text-white" />
        ) : (
          <VolumeX className="w-5 h-5 opacity-70" />
        )}

        {/* Pulse indicator when playing */}
        {isPlaying && (
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-liz-pink-300 opacity-80"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-liz-pink-600"></span>
          </span>
        )}
      </motion.button>
    </div>
  );
};

