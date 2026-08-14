import React from 'react';
import { motion } from 'framer-motion';

export const CurrentPhoto: React.FC = () => {
  return (
    <section className="py-12 px-4 max-w-lg mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        whileHover={{ scale: 1.01, y: -4 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="relative rounded-3xl overflow-hidden shadow-polaroid border-2 border-white bg-white p-3 sm:p-4 group cursor-pointer select-none"
      >
        {/* Main Photo Wrapper */}
        <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-liz-pink-100">
          <img
            src="/images/adult-liz.jpeg"
            alt="Liz hoje - adult liz"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />

          {/* Elegant Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-liz-accent-dark/75 via-transparent to-transparent pointer-events-none" />

          {/* Editorial Overlay Text */}
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[10px] font-semibold uppercase tracking-wider mb-1">
              A Aniversariante ✨
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-white drop-shadow-md">
              Liz hoje 💋
            </h3>
          </div>

          {/* Floating Sticker with motion */}
          <motion.div
            animate={{ rotate: [0, 8, 0], y: [0, -5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-3 right-3 text-3xl filter drop-shadow-lg select-none"
          >
            🎀
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};
