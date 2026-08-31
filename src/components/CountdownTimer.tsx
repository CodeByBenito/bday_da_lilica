import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PARTY_CONFIG } from '../config';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export const CountdownTimer: React.FC = () => {
  const calculateTimeLeft = (): TimeLeft => {
    const targetDate = new Date(
      PARTY_CONFIG.targetYear,
      PARTY_CONFIG.targetMonth,
      PARTY_CONFIG.targetDay,
      PARTY_CONFIG.targetHour,
      PARTY_CONFIG.targetMinute
    );
    const now = new Date();
    const difference = targetDate.getTime() - now.getTime();

    if (difference > 0) {
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }

    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeBlocks = [
    { label: "DIAS", value: timeLeft.days },
    { label: "HORAS", value: timeLeft.hours },
    { label: "MINUTOS", value: timeLeft.minutes },
    { label: "SEGUNDOS", value: timeLeft.seconds },
  ];

  return (
    <section className="py-12 px-4 max-w-lg mx-auto text-center font-sans">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card p-6 sm:p-8 rounded-3xl border border-liz-beige-300 shadow-soft-card"
      >
        {/* Title in Portuguese */}
        <h2 className="font-sans text-2xl sm:text-3xl font-bold text-liz-accent-dark tracking-tight mb-1">
          Contagem regressiva para a festa ✨
        </h2>
        <p className="text-[10px] uppercase tracking-widest text-liz-accent-brown/70 font-semibold mb-6">
          {PARTY_CONFIG.fullDateText} às {PARTY_CONFIG.timeText}
        </p>

        {/* Countdown Grid */}
        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          {timeBlocks.map((block, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center p-3 rounded-2xl bg-white/90 border border-liz-pink-200/80 shadow-xs"
            >
              <span className="font-sans text-2xl sm:text-3xl font-bold text-liz-pink-600 tabular-nums">
                {String(block.value).padStart(2, '0')}
              </span>
              <span className="text-[9px] sm:text-[10px] font-semibold tracking-wider uppercase text-liz-accent-brown/70 mt-1">
                {block.label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
