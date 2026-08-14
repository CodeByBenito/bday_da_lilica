export const PARTY_CONFIG = {
  name: "Liz",
  title: "Liz's Birthday",
  subtitle: "Aniversário da Liz",
  dateText: "06.09",
  fullDateText: "06 de Setembro",
  timeText: "19h",
  fullTimeText: "19:00h",
  
  // Contagem regressiva - Ano atual ou próximo (alterável em constante)
  targetYear: new Date().getMonth() >= 8 && new Date().getDate() > 6 
    ? new Date().getFullYear() + 1 
    : new Date().getFullYear(),
  targetMonth: 8, // Setembro (0-indexed: 8 é Setembro)
  targetDay: 6,
  targetHour: 19,
  targetMinute: 0,

  location: {
    address: "Rua Rio Sergy Mirim, 1",
    complement: "Casa da Liz 💗",
    city: "São Paulo, SP", // Ajustável
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Rua Rio Sergy Mirim, 1")
  },

  // Número para onde a confirmação via WhatsApp será enviada (Opcional - se vazio, abre tela de compartilhamento)
  whatsappNumber: "5511999999999", // Subtitua pelo número real da Liz com DDD

  giftSuggestions: [
    { icon: "👠", title: "Calçados em geral", detail: "Tamanho 37 / 38" },
    { icon: "👗", title: "Vestidos, blusas e etc.", detail: "Tamanho P" },
    { icon: "👖", title: "Shorts e calças", detail: "Tamanho 38" },
    { icon: "✨", title: "Acessórios", detail: "Brincos, colares, pulseiras, anéis (Prata ou Dourados)" },
    { icon: "👜", title: "Bolsas", detail: "Pequenas (de preferência preta ou branca)" },
    { icon: "🌸", title: "Produtos de cabelo", detail: "Shampoos, máscaras, óleos finalizadores" },
    { icon: "💋", title: "Perfumes", detail: "Fragrâncias doces e marcantes" },
    { icon: "💗", title: "Hidratantes", detail: "Loções corporais cheirosas" },
  ]
};
