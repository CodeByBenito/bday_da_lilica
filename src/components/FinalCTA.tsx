import React from 'react';
import { motion } from 'framer-motion';
import { PARTY_CONFIG } from '../config';
import { Heart } from 'lucide-react';

interface FinalCTAProps {
  onScrollToRSVP: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onScrollToRSVP }) => {
  return (
    <section className="py-16 px-4 max-w-lg mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative py-12 px-6 rounded-3xl bg-gradient-to-b from-liz-pink-100/80 via-liz-pink-50 to-liz-beige-100/60 border border-liz-pink-200/80 shadow-soft-card overflow-hidden"
      >
        {/* Floating emojis accent */}
        <div className="flex items-center justify-center gap-3 text-2xl mb-4 select-none">
          <span className="animate-float-slow">💋</span>
          <span>🎀</span>
          <span className="animate-float-medium">✨</span>
          <span>🌸</span>
        </div>

        {/* Big Heading */}
        <h2 className="font-serif text-4xl sm:text-5xl font-bold text-liz-accent-dark tracking-tight mb-2">
          Te espero dia 06! 💗
        </h2>

        <p className="font-medium text-sm sm:text-base text-liz-pink-700 mb-8">
          {PARTY_CONFIG.timeText} • {PARTY_CONFIG.location.complement}
        </p>

        {/* Scroll Back to RSVP Button - Minimalist */}
        <button
          onClick={onScrollToRSVP}
          className="px-8 py-3.5 rounded-full bg-liz-accent-dark hover:bg-black text-white font-medium text-xs uppercase tracking-widest transition-colors duration-200 transform active:scale-98 inline-flex items-center gap-2 shadow-sm"
        >
          <span>Confirmar presença</span>
          <Heart className="w-3.5 h-3.5 fill-white inline" />
        </button>
      </motion.div>
    </section>
  );
};
