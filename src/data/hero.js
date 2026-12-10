// Hero: as palavras que trocam no título ("Mais clientes para o seu ___") e as duas
// notificações que caem no celular junto com cada uma, como um dia do negócio.
// Só palavras masculinas, porque "o seu" fica fixo. A última é a que aparece com
// "reduzir movimento" e a que buscadores e leitores de tela leem.
// h: hora que o relógio da tela de bloqueio mostra quando a notificação chega.
// ic: whats, agenda, pix, pin, estrela, site, email ou ia (desenhados em components/Hero.jsx).
// Nomes e valores são ilustrativos.
export const roteiro = [
  {
    palavra: 'consultório.',
    notifs: [
      { h: '09:12', app: 'Agenda', ic: 'agenda', tit: 'Avaliação marcada', txt: 'Mariana · quarta, 14h' },
      { h: '09:40', app: 'WhatsApp', ic: 'whats', tit: 'Rafael', txt: 'Oi! Queria agendar uma limpeza.' },
    ],
  },
  {
    palavra: 'restaurante.',
    notifs: [
      { h: '12:18', app: 'WhatsApp', ic: 'whats', tit: 'Novo pedido · R$ 58', txt: '2 marmitas + 1 suco natural' },
      { h: '12:19', app: 'Pix', ic: 'pix', tit: 'Pix recebido', txt: 'R$ 58,00 de Camila' },
    ],
  },
  {
    palavra: 'escritório.',
    notifs: [
      { h: '14:05', app: 'Google', ic: 'pin', tit: 'Nova ligação pelo seu perfil', txt: 'Um cliente te achou no Google' },
      { h: '15:30', app: 'Google', ic: 'pin', tit: '5 pessoas pediram rota', txt: 'até o seu endereço hoje' },
    ],
  },
  {
    palavra: 'comércio.',
    notifs: [
      { h: '16:47', app: 'Seu site', ic: 'site', tit: 'Novo orçamento pedido', txt: 'Energia solar · conta de R$ 480' },
      { h: '17:02', app: 'E-mail', ic: 'email', tit: 'Novo contato pelo site', txt: 'Quero saber o valor do serviço' },
    ],
  },
  {
    palavra: 'negócio.',
    notifs: [
      { h: '23:05', app: 'Assistente', ic: 'ia', tit: '14 clientes respondidos', txt: 'enquanto você descansava' },
      { h: '23:20', app: 'Google', ic: 'estrela', tit: 'Nova avaliação de 5 estrelas', txt: 'Seu perfil agora tem nota 4,9' },
    ],
  },
];
