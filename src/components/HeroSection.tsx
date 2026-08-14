import React from 'react';
import { motion } from 'framer-motion';
import { PARTY_CONFIG } from '../config';
import { ChevronDown, Sparkles, Heart } from 'lucide-react';

interface HeroSectionProps {
  onScrollToNext: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onScrollToNext }) => {
  return (
    <section className="relative min-h-[90vh] md:min-h-screen flex flex-col items-center justify-between px-4 py-8 max-w-lg mx-auto text-center overflow-hidden font-sans">
      {/* Top Tag Accent */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="mt-6 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-liz-pink-100/80 border border-liz-pink-200/80 backdrop-blur-sm text-liz-accent-rose text-xs font-semibold uppercase tracking-widest"
      >
        <Sparkles className="w-3.5 h-3.5 text-liz-pink-500 animate-spin-slow" />
        <span>Guarde esta data</span>
        <span className="text-xs">🎀</span>
      </motion.div>

      {/* Main Headline */}
      <div className="my-auto flex flex-col items-center justify-center w-full space-y-4">
        
        {/* Ribbon icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.4 }}
          className="text-4xl select-none"
        >
          🎀
        </motion.div>

        {/* Main Title - Portuguese Minimalist & Cute */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="space-y-1"
        >
          <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-liz-accent-dark leading-tight">
            Aniversário da Liz
          </h1>
          <p className="font-script text-3xl sm:text-4xl text-liz-pink-600 -mt-1 transform -rotate-2">
            celebre comigo ✨
          </p>
        </motion.div>

        {/* Date & Time Pill */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="flex items-center justify-center gap-6 py-2.5 px-6 rounded-2xl bg-white/90 border border-liz-beige-300/80 shadow-xs backdrop-blur-sm"
        >
          <div className="flex flex-col items-center">
            <span className="text-[10px] uppercase tracking-widest text-liz-accent-brown/70 font-semibold">Data</span>
            <span className="font-sans text-2xl font-bold text-liz-accent-dark">{PARTY_CONFIG.dateText}</span>
          </div>

          <div className="h-6 w-[1px] bg-liz-pink-200" />

          <div className="flex flex-col items-center">
            <span className="text-[10px] uppercase tracking-widest text-liz-accent-brown/70 font-semibold">Horário</span>
            <span className="font-sans text-2xl font-bold text-liz-accent-dark">{PARTY_CONFIG.timeText}</span>
          </div>
        </motion.div>

        {/* Fun Tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="pt-1"
        >
          <p className="inline-block font-medium text-xs sm:text-sm text-liz-accent-brown px-4 py-2 rounded-xl bg-liz-pink-50/80 border border-liz-pink-200/50">
            Sim, temos um site oficial. 💋
          </p>
        </motion.div>

        {/* Floating stickers */}
        <motion.div 
          className="flex items-center gap-3 pt-1 text-xl select-none"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
        >
          <span className="animate-float-slow">🌸</span>
          <span className="text-liz-pink-400">✨</span>
          <Heart className="w-3.5 h-3.5 text-liz-pink-500 fill-liz-pink-400 animate-pulse" />
          <span className="text-liz-pink-400">✨</span>
          <span className="animate-float-medium">💗</span>
        </motion.div>

      </div>

      {/* Action Scroll Button */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="mb-4 w-full flex justify-center"
      >
        <button
          onClick={onScrollToNext}
          className="group flex items-center gap-2 px-8 py-3.5 rounded-full bg-liz-accent-dark hover:bg-black text-white font-medium text-xs uppercase tracking-widest transition-all duration-300 transform active:scale-95 shadow-xs"
        >
          <span>Ver convite</span>
          <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform duration-300" />
        </button>
      </motion.div>
    </section>
  );
};
