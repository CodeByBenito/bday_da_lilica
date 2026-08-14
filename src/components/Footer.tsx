import React from 'react';
import { Heart, Lock } from 'lucide-react';

interface FooterProps {
  onOpenAdmin?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdmin }) => {
  return (
    <footer className="py-8 px-4 text-center border-t border-liz-pink-200/60 bg-white/40 backdrop-blur-sm space-y-3">
      <p className="text-xs sm:text-sm font-medium text-liz-accent-brown/80 flex items-center justify-center gap-1.5">
        <span>Made with love for Liz’s birthday</span>
        <Heart className="w-3.5 h-3.5 text-liz-pink-500 fill-liz-pink-400 inline" />
      </p>

      {onOpenAdmin && (
        <div>
          <button
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-liz-accent-brown/80 hover:text-liz-pink-700 transition-colors py-1.5 px-3.5 rounded-full bg-liz-pink-50/80 border border-liz-pink-200/60 hover:bg-liz-pink-100"
          >
            <Lock className="w-3 h-3 text-liz-pink-600" />
            <span>Painel da Aniversariante (Ver Lista) 🔒</span>
          </button>
        </div>
      )}

      <p className="text-[10px] text-liz-accent-brown/50 uppercase tracking-widest">
        06.09 • Convite Oficial 🎀
      </p>
    </footer>
  );
};
