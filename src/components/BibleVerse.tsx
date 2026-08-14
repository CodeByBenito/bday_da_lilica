import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export const BibleVerse: React.FC = () => {
  return (
    <section className="py-16 px-4 max-w-lg mx-auto text-center my-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        className="relative py-10 px-6 sm:px-10 rounded-3xl bg-gradient-to-b from-liz-pink-50/90 via-liz-offwhite to-liz-beige-50/80 border border-liz-pink-200/60 shadow-soft-card overflow-hidden"
      >
        {/* Subtle Background Floral Pattern Accent */}
        <div className="absolute top-3 left-4 text-2xl opacity-60 select-none animate-float-slow">🌸</div>
        <div className="absolute bottom-3 right-4 text-2xl opacity-60 select-none animate-float-medium">🌸</div>
        
        {/* Sparkle Icon */}
        <div className="flex justify-center mb-4 text-liz-pink-500">
          <Sparkles className="w-5 h-5 animate-pulse" />
        </div>

        {/* Bible Verse Quote */}
        <blockquote className="font-serif text-2xl sm:text-3xl font-medium text-liz-accent-dark italic leading-relaxed tracking-tight mb-4">
          “Este é o dia que o Senhor fez; regozijemo-nos e alegremo-nos nele.”
        </blockquote>

        {/* Verse Reference */}
        <div className="flex items-center justify-center gap-2">
          <span className="h-[1px] w-8 bg-liz-pink-300" />
          <cite className="font-sans text-xs sm:text-sm font-semibold uppercase tracking-widest text-liz-accent-rose not-italic">
            Salmos 118:24
          </cite>
          <span className="h-[1px] w-8 bg-liz-pink-300" />
        </div>

        {/* Decorative corner ribbons */}
        <div className="absolute top-0 right-0 w-16 h-16 bg-liz-pink-100/40 rounded-bl-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-16 h-16 bg-liz-beige-100/40 rounded-tr-full pointer-events-none" />
      </motion.div>
    </section>
  );
};
