import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Lock, Check, Copy, Download, Trash2, Search, AlertCircle, Cloud, RefreshCw } from 'lucide-react';
import { RSVPFormData } from './RSVPSection';
import { subscribeRSVPs, deleteRSVPFromCloud, isFirebaseConfigured, generateDocId } from '../firebase';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ isOpen, onClose }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState('');
  const [rsvps, setRsvps] = useState<RSVPFormData[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'yes' | 'no'>('all');
  const [copied, setCopied] = useState(false);

  // Admin access PIN
  const ADMIN_PIN = "0609";

  // Load RSVPs from localStorage fallback
  const loadLocalRSVPs = () => {
    try {
      const data = JSON.parse(localStorage.getItem('liz_bday_rsvps') || '[]');
      setRsvps(data);
    } catch (e) {
      console.error("Erro ao ler RSVPs:", e);
    }
  };

  useEffect(() => {
    if (!isOpen) return;

    // Load initial local data
    loadLocalRSVPs();

    // Subscribe to cloud updates if configured
    if (isFirebaseConfigured) {
      const unsubscribe = subscribeRSVPs((cloudList) => {
        if (cloudList && cloudList.length > 0) {
          setRsvps(cloudList);
          // Sync to localStorage
          localStorage.setItem('liz_bday_rsvps', JSON.stringify(cloudList));
        }
      });
      return () => unsubscribe();
    }
  }, [isOpen]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.trim() === ADMIN_PIN || pin.trim().toLowerCase() === 'liz') {
      setIsAuthenticated(true);
      setPinError('');
    } else {
      setPinError('Senha incorreta. Tente novamente.');
    }
  };

  const handleClearAll = () => {
    if (window.confirm("Tem certeza que deseja apagar todas as confirmações salvas localmente?")) {
      localStorage.removeItem('liz_bday_rsvps');
      setRsvps([]);
    }
  };

  const handleDeleteOne = async (indexToDelete: number) => {
    const target = rsvps[indexToDelete];
    if (!target) return;

    if (window.confirm(`Remover "${target.fullName}" da lista?`)) {
      // 1. Delete from Firestore if available
      const docId = target.id || generateDocId(target.fullName);
      if (docId && isFirebaseConfigured) {
        await deleteRSVPFromCloud(docId);
      }

      // 2. Update local state
      const updated = rsvps.filter((_, idx) => idx !== indexToDelete);
      localStorage.setItem('liz_bday_rsvps', JSON.stringify(updated));
      setRsvps(updated);
    }
  };

  // Filtered RSVPs
  const filteredRsvps = rsvps.filter((r) => {
    const matchesSearch = r.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (r.notes && r.notes.toLowerCase().includes(searchQuery.toLowerCase()));
    if (filterStatus === 'yes') return matchesSearch && r.attending === 'yes';
    if (filterStatus === 'no') return matchesSearch && r.attending === 'no';
    return matchesSearch;
  });

  const totalConfirmedYes = rsvps.filter(r => r.attending === 'yes');
  const totalConfirmedNo = rsvps.filter(r => r.attending === 'no');

  // Copy list formatted for WhatsApp
  const handleCopyFormattedList = () => {
    if (rsvps.length === 0) return;

    let text = `📋 *LISTA DE CONFIRMAÇÕES DE PRESENÇA - ANIVERSÁRIO DA LIZ*\n`;
    text += `TOTAL CONFIRMADOS: ${totalConfirmedYes.length} pessoa(s)\n\n`;

    text += `✅ *PRESENÇA CONFIRMADA (${totalConfirmedYes.length}):*\n`;
    totalConfirmedYes.forEach((r, idx) => {
      text += `${idx + 1}. ${r.fullName}${r.notes ? ` (Obs: ${r.notes})` : ''}\n`;
    });

    if (totalConfirmedNo.length > 0) {
      text += `\n❌ *NÃO PODERÃO IR (${totalConfirmedNo.length}):*\n`;
      totalConfirmedNo.forEach((r, idx) => {
        text += `${idx + 1}. ${r.fullName}${r.notes ? ` (Obs: ${r.notes})` : ''}\n`;
      });
    }

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  // Export CSV
  const handleExportCSV = () => {
    if (rsvps.length === 0) return;
    const headers = "Nome,Comparecer,Observacoes,DataConfirmacao\n";
    const rows = rsvps.map(r => 
      `"${r.fullName}","${r.attending === 'yes' ? 'Sim' : 'Nao'}","${(r.notes || '').replace(/"/g, '""')}","${r.submittedAt || ''}"`
    ).join("\n");

    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `confirmacoes_aniversario_liz_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-liz-accent-dark/60 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="relative w-full max-w-2xl bg-liz-offwhite rounded-3xl border border-liz-beige-300 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col font-sans"
        >
          {/* Header */}
          <div className="px-6 py-4 border-b border-liz-beige-200 flex items-center justify-between bg-white/80">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-liz-pink-100 flex items-center justify-center text-liz-pink-600">
                <Lock className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-serif text-lg font-bold text-liz-accent-dark">
                    Painel de Confirmações
                  </h3>
                  {isFirebaseConfigured ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
                      <Cloud className="w-2.5 h-2.5" />
                      <span>Nuvem Ativa</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-100 text-amber-800 border border-amber-200" title="Cole as chaves do Firebase no arquivo .env para sincronizar em nuvem">
                      <span>Modo Local</span>
                    </span>
                  )}
                </div>
                <p className="text-xs text-liz-accent-brown/70">
                  Gerenciamento oficial de convidados da Liz
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={loadLocalRSVPs}
                title="Recarregar lista"
                className="p-2 rounded-full hover:bg-liz-pink-100 text-liz-accent-dark transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-liz-pink-100 text-liz-accent-dark transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Content area */}
          {!isAuthenticated ? (
            /* PIN Password Screen */
            <div className="p-8 text-center space-y-6 my-auto">
              <div className="w-16 h-16 rounded-full bg-liz-pink-100 text-liz-pink-600 flex items-center justify-center mx-auto text-2xl">
                🔒
              </div>
              <div className="space-y-1">
                <h4 className="font-serif text-xl font-bold text-liz-accent-dark">
                  Acesso da Aniversariante
                </h4>
                <p className="text-xs text-liz-accent-brown">
                  Digite a senha de segurança para visualizar a lista de confirmações.
                </p>
              </div>

              <form onSubmit={handleLogin} className="max-w-xs mx-auto space-y-4">
                <input
                  type="password"
                  placeholder="••••"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  className="w-full text-center tracking-widest px-4 py-3 rounded-xl border border-liz-beige-300 focus:border-liz-pink-500 outline-none text-liz-accent-dark font-mono text-lg"
                  autoFocus
                />

                {pinError && (
                  <p className="text-xs text-rose-600 font-medium flex items-center justify-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{pinError}</span>
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-liz-accent-dark text-white text-xs uppercase tracking-widest font-semibold hover:bg-black transition-colors"
                >
                  Entrar no Painel
                </button>
              </form>
            </div>
          ) : (
            /* Authenticated Admin Dashboard */
            <div className="p-6 overflow-y-auto space-y-6">
              
              {/* Summary Cards */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-4 rounded-2xl bg-white border border-liz-beige-200 text-center shadow-sm">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-liz-accent-brown">Total Respostas</span>
                  <p className="font-serif text-2xl font-bold text-liz-accent-dark mt-1">{rsvps.length}</p>
                </div>
                <div className="p-4 rounded-2xl bg-liz-pink-50 border border-liz-pink-200 text-center shadow-sm">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-liz-pink-700">Confirmados</span>
                  <p className="font-serif text-2xl font-bold text-liz-pink-600 mt-1">{totalConfirmedYes.length}</p>
                  <p className="text-[10px] text-liz-pink-700/80 font-medium mt-0.5">(Convites individuais)</p>
                </div>
                <div className="p-4 rounded-2xl bg-liz-beige-50 border border-liz-beige-300 text-center shadow-sm">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-liz-accent-brown">Ausências</span>
                  <p className="font-serif text-2xl font-bold text-liz-accent-brown mt-1">{totalConfirmedNo.length}</p>
                </div>
              </div>

              {/* Action Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                {/* Search Input */}
                <div className="relative flex-1 min-w-[180px]">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-liz-accent-brown/50" />
                  <input
                    type="text"
                    placeholder="Buscar por nome ou obs..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white border border-liz-beige-300 text-xs text-liz-accent-dark outline-none focus:border-liz-pink-500"
                  />
                </div>

                {/* Filter buttons */}
                <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-liz-beige-300">
                  <button
                    onClick={() => setFilterStatus('all')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      filterStatus === 'all' ? 'bg-liz-accent-dark text-white' : 'text-liz-accent-brown hover:bg-liz-beige-100'
                    }`}
                  >
                    Todos ({rsvps.length})
                  </button>
                  <button
                    onClick={() => setFilterStatus('yes')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      filterStatus === 'yes' ? 'bg-liz-pink-600 text-white' : 'text-liz-pink-700 hover:bg-liz-pink-50'
                    }`}
                  >
                    Sim ({totalConfirmedYes.length})
                  </button>
                  <button
                    onClick={() => setFilterStatus('no')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      filterStatus === 'no' ? 'bg-liz-accent-brown text-white' : 'text-liz-accent-brown hover:bg-liz-beige-100'
                    }`}
                  >
                    Não ({totalConfirmedNo.length})
                  </button>
                </div>
              </div>

              {/* Quick Export Bar */}
              <div className="flex items-center justify-between gap-2">
                <button
                  onClick={handleCopyFormattedList}
                  className="px-4 py-2.5 rounded-xl bg-liz-pink-600 hover:bg-liz-pink-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? "Copiado para o WhatsApp!" : "Copiar Lista Formatada"}</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleExportCSV}
                    className="px-3.5 py-2.5 rounded-xl bg-white border border-liz-beige-300 hover:bg-liz-beige-50 text-liz-accent-dark text-xs font-medium flex items-center gap-1.5 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Baixar Planilha</span>
                  </button>

                  <button
                    onClick={handleClearAll}
                    title="Apagar todas as respostas"
                    className="px-3 py-2.5 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-medium flex items-center gap-1 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Guests List Table */}
              <div className="border border-liz-beige-200 rounded-2xl overflow-hidden bg-white">
                {filteredRsvps.length === 0 ? (
                  <div className="p-8 text-center text-liz-accent-brown/60 text-xs">
                    Nenhuma confirmação encontrada.
                  </div>
                ) : (
                  <div className="divide-y divide-liz-beige-100">
                    {filteredRsvps.map((r, idx) => (
                      <div key={idx} className="p-3.5 flex items-start justify-between gap-3 hover:bg-liz-offwhite/60 transition-colors">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-sm text-liz-accent-dark">{r.fullName}</span>
                            {r.attending === 'yes' ? (
                              <span className="px-2.5 py-0.5 rounded-full bg-liz-pink-100 text-liz-pink-700 text-[10px] font-bold">
                                Confirmado
                              </span>
                            ) : (
                              <span className="px-2.5 py-0.5 rounded-full bg-liz-beige-100 text-liz-accent-brown text-[10px] font-bold">
                                Não irá
                              </span>
                            )}
                          </div>

                          {r.notes && (
                            <p className="text-xs text-liz-accent-brown/80 italic">
                              “{r.notes}”
                            </p>
                          )}

                          <p className="text-[10px] text-liz-accent-brown/50 font-mono">
                            {r.submittedAt ? new Date(r.submittedAt).toLocaleString('pt-BR') : 'Agora pouco'}
                          </p>
                        </div>

                        <button
                          onClick={() => handleDeleteOne(idx)}
                          className="text-liz-accent-brown/40 hover:text-rose-600 p-1 transition-colors"
                          title="Remover"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};


