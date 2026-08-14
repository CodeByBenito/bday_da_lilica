import React from 'react';
import { motion } from 'framer-motion';

interface EasterEggBadgeProps {
  text: string;
  rotation?: number;
  className?: string;
}

export const EasterEggBadge: React.FC<EasterEggBadgeProps> = ({
  text,
  rotation = 0,
  className = "",
}) => {
  return (
    <div className={`w-full flex justify-center py-4 my-2 ${className}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        style={{ rotate: `${rotation}deg` }}
        className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-liz-pink-100/70 border border-liz-pink-300/50 shadow-sm text-xs font-semibold text-liz-accent-rose font-mono select-none"
      >
        <span>{text}</span>
      </motion.div>
    </div>
  );
};
