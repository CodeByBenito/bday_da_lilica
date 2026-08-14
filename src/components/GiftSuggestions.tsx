import React from 'react';
import { motion } from 'framer-motion';
import { PARTY_CONFIG } from '../config';
import { Sparkles, Heart } from 'lucide-react';

export const GiftSuggestions: React.FC = () => {
  return (
    <section className="py-12 px-4 max-w-lg mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card p-6 sm:p-8 rounded-3xl border border-liz-pink-200 shadow-soft-card"
      >
        {/* Title */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-liz-pink-100 text-liz-pink-600 mb-2">
            <Sparkles className="w-6 h-6" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-liz-accent-dark tracking-tight">
            Presentinhos? 👀🎀
          </h2>
          <p className="text-sm text-liz-accent-brown mt-2 leading-relaxed">
            Pra facilitar a vida de quem quiser me presentear, aqui vão algumas coisas que eu gosto e que podem ajudar na escolha:
          </p>
        </div>

        {/* Gift Grid Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          {PARTY_CONFIG.giftSuggestions.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="p-3.5 rounded-2xl bg-white/90 border border-liz-pink-200/80 shadow-sm flex items-start gap-3 hover:border-liz-pink-300 transition-all group"
            >
              <span className="text-2xl select-none group-hover:scale-110 transition-transform">
                {item.icon}
              </span>
              <div>
                <h3 className="font-semibold text-sm text-liz-accent-dark">
                  {item.title}
                </h3>
                <p className="text-xs text-liz-accent-rose font-medium mt-0.5">
                  {item.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Highlight Note */}
        <div className="text-center p-4 rounded-2xl bg-liz-pink-50 border border-liz-pink-200/70">
          <p className="font-serif text-base font-semibold text-liz-accent-dark flex items-center justify-center gap-1.5">
            <span>Mas, claro, são só sugestões!</span>
            <Heart className="w-4 h-4 text-liz-pink-500 fill-liz-pink-400 inline" />
          </p>
        </div>
      </motion.div>
    </section>
  );
};
