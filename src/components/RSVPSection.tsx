import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { CheckCircle2, XCircle, Send, MessageSquare, User, Sparkles, Loader2 } from 'lucide-react';
import { PARTY_CONFIG } from '../config';
import { saveRSVPToCloud } from '../firebase';

interface RSVPSectionProps {
  id?: string;
  onRSVPSubmit?: (data: RSVPFormData) => void;
}

export interface RSVPFormData {
  id?: string;
  fullName: string;
  attending: 'yes' | 'no' | '';
  notes: string;
  submittedAt: string;
}

export const RSVPSection: React.FC<RSVPSectionProps> = ({ id = "rsvp", onRSVPSubmit }) => {
  const [formData, setFormData] = useState<RSVPFormData>({
    fullName: '',
    attending: 'yes',
    notes: '',
    submittedAt: '',
  });

  const [submitted, setSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const triggerConfetti = () => {
    const count = 180;
    const defaults = {
      origin: { y: 0.7 },
      colors: ['#F7DDE7', '#F4CBDC', '#ECA5C1', '#D4AF37', '#FFFDF9', '#C97A94'],
    };

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim()) {
      setError('Por favor, informe seu nome completo 💗');
      return;
    }
    if (!formData.attending) {
      setError('Por favor, selecione se você vai comparecer 💗');
      return;
    }

    setError('');
    setIsSubmitting(true);

    const finalData: RSVPFormData = {
      ...formData,
      submittedAt: new Date().toISOString(),
    };

    // 1. Salvar no Firebase Firestore (Nuvem em tempo real)
    try {
      await saveRSVPToCloud(finalData);
    } catch (cloudErr) {
      console.warn("Aviso ao salvar no Firestore:", cloudErr);
    }

    // 2. Backup imediato em LocalStorage
    try {
      const existing: RSVPFormData[] = JSON.parse(localStorage.getItem('liz_bday_rsvps') || '[]');
      const existingIndex = existing.findIndex(
        (item) => item.fullName.trim().toLowerCase() === finalData.fullName.trim().toLowerCase()
      );
      if (existingIndex >= 0) {
        existing[existingIndex] = finalData;
      } else {
        existing.push(finalData);
      }
      localStorage.setItem('liz_bday_rsvps', JSON.stringify(existing));
    } catch (err) {
      console.error("Storage error:", err);
    }

    if (onRSVPSubmit) {
      onRSVPSubmit(finalData);
    }

    setIsSubmitting(false);
    setSubmitted(true);

    if (formData.attending === 'yes') {
      triggerConfetti();
    }
  };

  const handleWhatsAppRedirect = () => {
    const isAttending = formData.attending === 'yes';
    const message = isAttending
      ? `Oii Liz! 💗\nConfirmando minha presença no seu aniversário às 12h no Recanto da Lua Cheia! 🎉\n\n👤 Nome: ${formData.fullName}\n${formData.notes ? `📝 Obs: ${formData.notes}\n` : ''}\nAté dia 06! ✨💋`
      : `Oii Liz! 💗\nPassando pra avisar que infelizmente não vou conseguir ir no seu aniversário. 🥺\n\n👤 Nome: ${formData.fullName}\n${formData.notes ? `📝 Obs: ${formData.notes}\n` : ''}\nBeijos no coração! ✨`;

    const encoded = encodeURIComponent(message);
    const phone = PARTY_CONFIG.whatsappNumber || "5571982441574";
    window.open(`https://api.whatsapp.com/send?phone=${phone}&text=${encoded}`, '_blank');
  };

  return (
    <section id={id} className="py-12 px-4 max-w-lg mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card p-6 sm:p-8 rounded-3xl border border-liz-beige-300 shadow-soft-card relative overflow-hidden"
      >
        {/* Header */}
        <div className="text-center mb-6">
          <span className="text-3xl inline-block mb-1">💗</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-liz-accent-dark tracking-tight">
            Vai mesmo, né? 💗
          </h2>
          <p className="text-xs text-liz-accent-brown mt-1.5 leading-relaxed">
            Confirme sua presença para eu conseguir organizar nossa mesa e reserva direitinho.
          </p>

          <div className="mt-3.5 space-y-1.5">
            <div className="p-2.5 rounded-xl bg-liz-pink-50 border border-liz-pink-200 text-xs font-semibold text-liz-pink-700 flex items-center justify-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-liz-pink-500 shrink-0" />
              <span>Convite individual e intransferível 🎀</span>
            </div>

            <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200/80 text-[11px] font-medium text-amber-900 leading-snug">
              ⚠️ Se não houver confirmação, vou considerar que você não poderá comparecer.
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.form
              key="form"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, y: -10 }}
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              {error && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium text-center">
                  {error}
                </div>
              )}

              {/* Nome Completo */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-liz-accent-brown mb-1 flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-liz-pink-600" />
                  <span>Nome completo *</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Seu nome bonito aqui"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-liz-beige-300 focus:border-liz-pink-500 outline-none text-liz-accent-dark text-sm transition-all shadow-xs"
                />
              </div>

              {/* Você vai? */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-liz-accent-brown mb-1">
                  Você vai? *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, attending: 'yes' })}
                    className={`py-3 px-3 rounded-xl border text-xs font-medium flex items-center justify-center gap-1.5 transition-all ${
                      formData.attending === 'yes'
                        ? 'bg-liz-pink-600 text-white border-liz-pink-600 shadow-xs'
                        : 'bg-white text-liz-accent-dark border-liz-beige-300 hover:bg-liz-pink-50'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Sim, estarei lá 💗</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, attending: 'no' })}
                    className={`py-3 px-3 rounded-xl border text-xs font-medium flex items-center justify-center gap-1.5 transition-all ${
                      formData.attending === 'no'
                        ? 'bg-liz-accent-dark text-white border-liz-accent-dark shadow-xs'
                        : 'bg-white text-liz-accent-dark border-liz-beige-300 hover:bg-liz-beige-100'
                    }`}
                  >
                    <XCircle className="w-4 h-4" />
                    <span>Não vou conseguir 🥺</span>
                  </button>
                </div>
              </div>

              {/* Alguma observação? */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-liz-accent-brown mb-1 flex items-center gap-1">
                  <MessageSquare className="w-3.5 h-3.5 text-liz-pink-600" />
                  <span>Alguma observação? (opcional)</span>
                </label>
                <textarea
                  rows={2}
                  placeholder="Restrição alimentar, recadinho fofo ou avisos..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-liz-beige-300 focus:border-liz-pink-500 outline-none text-liz-accent-dark text-sm transition-all shadow-xs resize-none"
                />
              </div>

              {/* Minimalist Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl bg-liz-pink-600 hover:bg-liz-pink-700 disabled:opacity-75 disabled:cursor-not-allowed text-white font-medium text-xs uppercase tracking-widest transition-colors duration-200 transform active:scale-98 flex items-center justify-center gap-2 border border-liz-pink-600"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Salvando...</span>
                  </>
                ) : (
                  <span>Confirmar presença 💋</span>
                )}
              </button>
            </motion.form>
          ) : (
            /* Success Feedback View */
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-6 space-y-4"
            >
              {formData.attending === 'yes' ? (
                <>
                  <div className="w-14 h-14 bg-liz-pink-100 rounded-full flex items-center justify-center mx-auto text-liz-pink-600 text-2xl">
                    💗
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-liz-accent-dark">
                    Presença confirmada! 💗
                  </h3>
                  <p className="text-sm text-liz-accent-brown font-medium">
                    Agora é só chegar pontualmente às 12h e aproveitar! ✨
                  </p>
                </>
              ) : (
                <>
                  <div className="w-14 h-14 bg-liz-beige-100 rounded-full flex items-center justify-center mx-auto text-liz-accent-brown text-2xl">
                    🥺
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-liz-accent-dark">
                    Obrigada por avisar! 💗
                  </h3>
                  <p className="text-sm text-liz-accent-brown font-medium">
                    Você vai fazer muita falta.
                  </p>
                </>
              )}

              {/* Extra WhatsApp Redirect button */}
              <div className="pt-4 border-t border-liz-beige-200 space-y-2.5">
                <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200/80 text-[11px] font-medium text-emerald-900 leading-snug">
                  ✅ Sua resposta já ficou salva na lista oficial! Você também pode mandar uma mensagem no WhatsApp para avisar a Liz.
                </div>

                <button
                  type="button"
                  onClick={handleWhatsAppRedirect}
                  className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-xs active:scale-98"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Enviar confirmação no WhatsApp (+55 71 98244-1574) 💬</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs text-liz-accent-brown/70 underline hover:text-liz-pink-600 pt-1 block mx-auto font-medium"
                >
                  Alterar minha resposta
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

