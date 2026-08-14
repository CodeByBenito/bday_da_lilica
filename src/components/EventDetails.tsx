import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, ExternalLink } from 'lucide-react';
import { PARTY_CONFIG } from '../config';

export const EventDetails: React.FC = () => {
  return (
    <section className="py-12 px-4 max-w-lg mx-auto font-sans">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-8"
      >
        <h2 className="font-sans text-3xl sm:text-4xl font-bold text-liz-accent-dark tracking-tight">
          Anota aí <span className="inline-block animate-bounce">💅🏻</span>
        </h2>
        <p className="text-[10px] uppercase tracking-widest text-liz-accent-brown/70 mt-1 font-semibold">
          Os Detalhes ✨
        </p>
      </motion.div>

      {/* Cards Grid */}
      <div className="space-y-4">
        {/* Card 1: Data */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-card p-5 rounded-2xl flex items-center gap-4 border border-liz-beige-300 shadow-soft-card hover:border-liz-pink-300 transition-all duration-300 group"
        >
          <div className="w-12 h-12 rounded-xl bg-liz-pink-100 flex items-center justify-center text-liz-pink-600 shrink-0">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-liz-accent-brown/70">Data</span>
            <h3 className="font-sans text-xl sm:text-2xl font-bold text-liz-accent-dark">
              {PARTY_CONFIG.fullDateText}
            </h3>
          </div>
        </motion.div>

        {/* Card 2: Horário */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass-card p-5 rounded-2xl flex items-center gap-4 border border-liz-beige-300 shadow-soft-card hover:border-liz-pink-300 transition-all duration-300 group"
        >
          <div className="w-12 h-12 rounded-xl bg-liz-beige-100 flex items-center justify-center text-liz-accent-brown shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-liz-accent-brown/70">Horário</span>
            <h3 className="font-sans text-xl sm:text-2xl font-bold text-liz-accent-dark">
              {PARTY_CONFIG.timeText}
            </h3>
          </div>
        </motion.div>

        {/* Card 3: Local */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="glass-card p-5 rounded-2xl border border-liz-beige-300 shadow-soft-card hover:border-liz-pink-300 transition-all duration-300"
        >
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-liz-pink-100 flex items-center justify-center text-liz-pink-700 shrink-0 mt-0.5">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-liz-accent-brown/70">Local</span>
              <h3 className="font-sans text-xl font-bold text-liz-accent-dark">
                {PARTY_CONFIG.location.address}
              </h3>
              <p className="text-xs font-semibold text-liz-pink-700 mt-0.5">
                {PARTY_CONFIG.location.complement}
              </p>
            </div>
          </div>

          {/* Minimalist Button: Como Chegar */}
          <a
            href={PARTY_CONFIG.location.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 px-4 rounded-xl bg-liz-accent-dark hover:bg-black text-white font-medium text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors active:scale-98"
          >
            <MapPin className="w-4 h-4" />
            <span>Como chegar</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-70" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};
