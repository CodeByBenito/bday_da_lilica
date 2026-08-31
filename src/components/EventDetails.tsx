import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, ExternalLink, Car, Instagram, Sparkles, AlertCircle, Home } from 'lucide-react';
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
          Os Detalhes da Comemoração ✨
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

        {/* Card 2: Horário com Alerta de Pontualidade */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass-card p-5 rounded-2xl border border-liz-beige-300 shadow-soft-card hover:border-liz-pink-300 transition-all duration-300 space-y-3"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-liz-beige-100 flex items-center justify-center text-liz-accent-brown shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-liz-accent-brown/70">Horário</span>
              <h3 className="font-sans text-xl sm:text-2xl font-bold text-liz-accent-dark">
                {PARTY_CONFIG.fullTimeText}
              </h3>
            </div>
          </div>

          {/* Aviso de Pontualidade / Reserva */}
          <div className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-50/90 border border-amber-200/80 text-amber-900 text-xs font-medium leading-relaxed">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>
              <strong>Por favor, não se atrase!</strong> Nossa reserva no restaurante é para as <strong>12:00h em ponto</strong> e tem horário estrito.
            </span>
          </div>
        </motion.div>

        {/* Card 3: Local Principal - Restaurante Recanto da Lua Cheia */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="glass-card p-5 rounded-2xl border border-liz-pink-300/80 shadow-soft-card relative overflow-hidden space-y-4"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-liz-pink-100 flex items-center justify-center text-liz-pink-700 shrink-0 mt-0.5">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-liz-pink-100 text-liz-pink-700 text-[10px] font-bold uppercase tracking-wider mb-1">
                  <Sparkles className="w-3 h-3" />
                  <span>Almoço da Liz</span>
                </div>
                <h3 className="font-sans text-lg sm:text-xl font-bold text-liz-accent-dark">
                  {PARTY_CONFIG.location.name}
                </h3>
                <p className="text-xs font-medium text-liz-accent-brown mt-0.5">
                  {PARTY_CONFIG.location.address} • {PARTY_CONFIG.location.city}
                </p>
              </div>
            </div>
          </div>

          {/* Instagram do Restaurante */}
          <a
            href={PARTY_CONFIG.location.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 px-3.5 rounded-xl bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-rose-500/10 hover:from-purple-500/20 hover:via-pink-500/20 hover:to-rose-500/20 border border-pink-200/80 text-liz-accent-dark font-medium text-xs flex items-center justify-between transition-all group"
          >
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 flex items-center justify-center text-white shadow-xs">
                <Instagram className="w-4 h-4" />
              </div>
              <span className="font-semibold text-liz-accent-dark">
                Conheça o local no Instagram ({PARTY_CONFIG.location.instagramHandle})
              </span>
            </div>
            <ExternalLink className="w-3.5 h-3.5 text-liz-pink-600 group-hover:translate-x-0.5 transition-transform" />
          </a>

          {/* Ações: Pedir Uber & Google Maps */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
            {/* Uber Button */}
            <a
              href={PARTY_CONFIG.location.uberUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 px-4 rounded-xl bg-black hover:bg-neutral-900 text-white font-medium text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-98 shadow-sm"
            >
              <Car className="w-4 h-4 text-white" />
              <span>Pedir Uber</span>
              <ExternalLink className="w-3 h-3 opacity-70" />
            </a>

            {/* Google Maps Button */}
            <a
              href={PARTY_CONFIG.location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 px-4 rounded-xl bg-liz-pink-600 hover:bg-liz-pink-700 text-white font-medium text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-98 shadow-sm"
            >
              <MapPin className="w-4 h-4" />
              <span>Como chegar</span>
              <ExternalLink className="w-3 h-3 opacity-70" />
            </a>
          </div>
        </motion.div>

        {/* Card 4: After na Casa da Aniversariante (Opcional) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="glass-card p-5 rounded-2xl border border-liz-beige-300 shadow-soft-card hover:border-liz-pink-300 transition-all duration-300 space-y-3.5"
        >
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-amber-100/80 flex items-center justify-center text-amber-800 shrink-0 mt-0.5">
              <Home className="w-5 h-5" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold uppercase tracking-wider mb-1">
                <span>🥂 {PARTY_CONFIG.afterParty.tag}</span>
              </div>
              <h3 className="font-sans text-lg sm:text-xl font-bold text-liz-accent-dark">
                {PARTY_CONFIG.afterParty.title}
              </h3>
              <p className="text-xs font-medium text-liz-accent-brown mt-0.5">
                {PARTY_CONFIG.afterParty.address} • {PARTY_CONFIG.afterParty.city}
              </p>
            </div>
          </div>

          <p className="text-xs text-liz-accent-brown leading-relaxed bg-white/70 p-3 rounded-xl border border-liz-beige-200">
            Depois de almoçarmos, quem quiser continuar a resenha e comemorar ainda mais está super convidado(a) para esticar o dia na casa da aniversariante! 💗
          </p>

          {/* Ações After: Google Maps & Uber */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-0.5">
            <a
              href={PARTY_CONFIG.afterParty.uberUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3.5 rounded-xl bg-neutral-800 hover:bg-black text-white font-medium text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all active:scale-98"
            >
              <Car className="w-3.5 h-3.5 text-white" />
              <span>Uber para o After</span>
            </a>

            <a
              href={PARTY_CONFIG.afterParty.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3.5 rounded-xl bg-white hover:bg-liz-beige-100 text-liz-accent-dark border border-liz-beige-300 font-medium text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all active:scale-98"
            >
              <MapPin className="w-3.5 h-3.5 text-liz-pink-600" />
              <span>Rota Maps</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

