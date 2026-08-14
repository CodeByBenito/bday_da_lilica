import React, { useState, useEffect, useRef } from 'react';
import { BackgroundDecorations } from './components/BackgroundDecorations';
import { MusicPlayer } from './components/MusicPlayer';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { BackToTopButton } from './components/BackToTopButton';
import { HeroSection } from './components/HeroSection';
import { ChildhoodPhoto } from './components/ChildhoodPhoto';
import { InvitationLetter } from './components/InvitationLetter';
import { EventDetails } from './components/EventDetails';
import { BibleVerse } from './components/BibleVerse';
import { CurrentPhoto } from './components/CurrentPhoto';
import { CountdownTimer } from './components/CountdownTimer';
import { RSVPSection } from './components/RSVPSection';
import { GiftSuggestions } from './components/GiftSuggestions';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { EasterEggBadge } from './components/EasterEggBadge';
import { AdminPanel } from './components/AdminPanel';

export function App() {
  const invitationRef = useRef<HTMLDivElement>(null);
  const rsvpRef = useRef<HTMLDivElement>(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Check URL hash for direct #admin access
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#admin') {
        setIsAdminOpen(true);
      }
    };
    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleScrollToNext = () => {
    invitationRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScrollToRSVP = () => {
    const el = document.getElementById('rsvp');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      rsvpRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen selection:bg-liz-pink-300 selection:text-liz-accent-dark overflow-x-hidden font-sans">
      {/* Top Scroll Reading Bar & Motion Utilities */}
      <ScrollProgressBar />
      <BackToTopButton />

      {/* Dynamic Background Floating Elements & Music Player */}
      <BackgroundDecorations />
      <MusicPlayer />

      {/* Admin Panel Modal */}
      <AdminPanel isOpen={isAdminOpen} onClose={() => setIsAdminOpen(false)} />

      {/* Main invitation container (mobile first centered container) */}
      <main className="relative z-20 w-full max-w-xl mx-auto min-h-screen border-x border-liz-beige-300/40 bg-liz-offwhite shadow-2xl">
        
        {/* 1. Hero Section */}
        <HeroSection onScrollToNext={handleScrollToNext} />

        {/* 2. Foto da Liz Criança (mini-liz.jpeg) */}
        <div ref={invitationRef}>
          <ChildhoodPhoto />
        </div>

        <EasterEggBadge text="sim, eu realmente fiz um site pro meu aniversário 💅🏻" rotation={-2} />

        {/* 3. Texto de Boas-Vindas / Carta */}
        <InvitationLetter />

        {/* 4. Informações do Aniversário */}
        <EventDetails />

        <EasterEggBadge text="energia de aniversariante ✨" rotation={2} />

        {/* 5. Versículo em Destaque (Salmos 118:24) */}
        <BibleVerse />

        {/* 6. Foto Atual da Liz (adult-liz.jpeg) */}
        <CurrentPhoto />

        <EasterEggBadge text="dia especial da Liz 💋" rotation={-1} />

        {/* 7. Contagem Regressiva */}
        <CountdownTimer />

        {/* 8. Confirmação de Presença (RSVP) */}
        <div ref={rsvpRef}>
          <RSVPSection id="rsvp" />
        </div>

        <EasterEggBadge text="convidados fofos confirmam presença ✨" rotation={1} />

        {/* 9. Sugestões de Presentes */}
        <GiftSuggestions />

        <EasterEggBadge text="06.09 🎀" rotation={-2} />

        {/* 10. Seção Final / CTA */}
        <FinalCTA onScrollToRSVP={handleScrollToRSVP} />

        {/* 11. Footer com acesso ao Admin */}
        <Footer onOpenAdmin={() => setIsAdminOpen(true)} />
      </main>
    </div>
  );
}

export default App;
