import React from 'react';
import { motion } from 'framer-motion';

export const ChildhoodPhoto: React.FC = () => {
  return (
    <section className="py-12 px-4 max-w-lg mx-auto flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 35, rotate: -2 }}
        whileInView={{ opacity: 1, y: 0, rotate: -2 }}
        viewport={{ once: true, margin: "-40px" }}
        whileHover={{ y: -6, rotate: -3, scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="relative w-full max-w-xs sm:max-w-sm cursor-pointer select-none"
      >
        {/* Washi Tape Top Right */}
        <div className="absolute -top-3 right-6 w-24 h-7 bg-liz-pink-200/80 backdrop-blur-sm transform rotate-6 z-20 shadow-xs border-dashed border-l border-r border-liz-pink-400/40 pointer-events-none" />

        {/* Washi Tape Bottom Left */}
        <div className="absolute -bottom-3 left-4 w-20 h-6 bg-liz-beige-200/80 backdrop-blur-sm transform -rotate-12 z-20 shadow-xs border-dashed border-l border-r border-liz-beige-400/40 pointer-events-none" />

        {/* Polaroid Card Frame */}
        <div className="polaroid-frame p-4 pb-6 rounded-2xl bg-white relative overflow-hidden group border border-liz-beige-200 shadow-polaroid">
          {/* Photo Container */}
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-liz-pink-50">
            <img
              src="/images/mini-liz.jpg.jpeg"
              alt="Liz criança - mini liz"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            {/* Soft vintage filter overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-liz-pink-900/10 via-transparent to-amber-100/10 pointer-events-none" />
          </div>

          {/* Polaroid Handwritten Caption */}
          <div className="mt-4 text-center">
            <p className="font-script text-3xl text-liz-accent-dark tracking-wide">
              Liz pequenininha 🎀
            </p>
            <p className="text-[10px] uppercase tracking-widest text-liz-accent-brown/70 font-semibold font-sans mt-0.5">
              onde tudo começou...
            </p>
          </div>
        </div>

        {/* Floating sticker */}
        <motion.div
          animate={{ y: [0, -6, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-4 -right-3 text-3xl filter drop-shadow-sm select-none"
        >
          🍓
        </motion.div>
      </motion.div>
    </section>
  );
};
