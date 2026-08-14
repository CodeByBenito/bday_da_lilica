import React from 'react';
import { motion } from 'framer-motion';

const EMOJI_ITEMS = [
  { emoji: "🎀", top: "5%", left: "4%", delay: 0, duration: 7, scale: 1.2 },
  { emoji: "✨", top: "12%", right: "6%", delay: 1, duration: 6, scale: 1 },
  { emoji: "💋", top: "28%", left: "6%", delay: 2, duration: 8, scale: 1.1 },
  { emoji: "🌸", top: "42%", right: "5%", delay: 0.5, duration: 7.5, scale: 1.3 },
  { emoji: "🍓", top: "58%", left: "5%", delay: 1.5, duration: 6.5, scale: 1.1 },
  { emoji: "💅🏻", top: "72%", right: "7%", delay: 2.5, duration: 7, scale: 1.2 },
  { emoji: "💗", top: "86%", left: "6%", delay: 1, duration: 8, scale: 1 },
  { emoji: "✨", top: "94%", right: "5%", delay: 0.2, duration: 6, scale: 1.1 },
];

export const BackgroundDecorations: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {EMOJI_ITEMS.map((item, index) => (
        <motion.div
          key={index}
          className="absolute select-none opacity-65 md:opacity-85 text-2xl md:text-3xl filter drop-shadow-sm"
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
          }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{
            opacity: [0.4, 0.85, 0.4],
            y: [0, -18, 0],
            rotate: [0, index % 2 === 0 ? 12 : -12, 0],
            scale: [item.scale, item.scale * 1.1, item.scale],
          }}
          transition={{
            duration: item.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: item.delay,
          }}
        >
          {item.emoji}
        </motion.div>
      ))}

      {/* Subtle glowing ambient circles */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-96 h-96 bg-liz-pink-200/30 rounded-full blur-3xl -z-10" />
      <div className="absolute top-[35%] right-0 w-80 h-80 bg-liz-beige-200/40 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-liz-pink-300/25 rounded-full blur-3xl -z-10" />
    </div>
  );
};
