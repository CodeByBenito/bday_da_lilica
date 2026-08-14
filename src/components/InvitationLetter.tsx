import React from 'react';
import { motion } from 'framer-motion';

export const InvitationLetter: React.FC = () => {
  return (
    <section className="py-12 px-4 max-w-lg mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8 }}
        className="relative glass-card p-6 sm:p-8 rounded-3xl border border-liz-pink-200 shadow-soft-card overflow-hidden"
      >
        {/* Top Paper Stamp / Badge */}
        <div className="flex items-center justify-between border-b border-liz-pink-200/80 pb-4 mb-6">
          <div className="flex items-center gap-2">
            <span className="text-2xl">💋</span>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-liz-accent-dark tracking-tight">
              Um recadinho antes de tudo...
            </h2>
          </div>
          <span className="font-script text-2xl text-liz-pink-500 font-bold">Liz</span>
        </div>

        {/* Letter Body Text */}
        <div className="space-y-4 text-liz-accent-dark leading-relaxed text-sm sm:text-base">
          <p>
            Oi, seja bem-vindo(a) ao site do meu aniversário!<br />
            <span className="text-xs sm:text-sm text-liz-accent-brown/70 italic">(Sim, tô performática assim mesmo).</span>
          </p>

          {/* Highlighted Quote 1 */}
          <div className="p-3.5 my-3 rounded-2xl bg-liz-pink-100/70 border-l-4 border-liz-pink-500 font-medium text-liz-accent-rose shadow-sm">
            “Se você recebeu esse link, significa que sua presença é importante.”
          </div>

          <p>
            Abaixo tem todas as informações que você vai precisar, então tenha atenção pra ler tudo e siga as instruções pra confirmar sua presença.
          </p>

          {/* Highlighted Quote 2 */}
          <div className="p-3.5 my-3 rounded-2xl bg-liz-beige-100/90 border-l-4 border-liz-pink-400 font-semibold text-liz-accent-brown shadow-sm">
            “Caso você não confirme, vou entender que você não vai.”
          </div>

          <div className="pt-2 text-right">
            <p className="font-medium text-liz-accent-dark">Beijos no coração!</p>
            <p className="font-serif text-lg font-bold text-liz-pink-600">Até dia 06! 💋</p>
          </div>
        </div>

        {/* Paper Corner Ribbon */}
        <div className="absolute -bottom-6 -right-6 w-20 h-20 bg-liz-pink-200/50 rounded-full blur-xl pointer-events-none" />
      </motion.div>
    </section>
  );
};
