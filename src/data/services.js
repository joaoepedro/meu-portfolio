// Seção "O que eu resolvo": cada serviço responde a um objetivo do cliente ("Você quer…").
// A ordem importa: primeiro o que serve a qualquer negócio local (Google), depois o delivery
// e, por último, o que depende de anúncio (landing page).
// exemplos: ids de projetos das vitrines (projects e deliveries em data/projects.js), mostrados como link
// para a página no ar. Texto solto (sem id correspondente) aparece sem link.
export const services = [
  {
    objetivo: 'ser encontrado no Google',
    titulo: 'Site + Google Meu Negócio',
    texto:
      'Quando alguém da sua cidade pesquisa o que você faz, os primeiros do mapa levam o cliente. Eu monto o seu site e deixo o seu Google Meu Negócio completo: categorias, serviços, fotos, horários, WhatsApp e um jeito fácil de pedir avaliações. Para você ter mais chances de aparecer e ser escolhido.',
    exemplos: ['raiz-odontologia'],
  },
  {
    objetivo: 'parar de pagar comissão ao app de delivery',
    titulo: 'Delivery próprio',
    texto:
      'O iFood fica com 12% a 23% de cada pedido. No seu delivery próprio, o cliente monta o pedido, paga por Pix ou cartão e o pedido chega pronto no seu WhatsApp, sem comissão por pedido. Use o iFood para ser descoberto e o seu site para o cliente que volta.',
    exemplos: ['fouet-studio'],
  },
  {
    objetivo: 'que o anúncio vire venda',
    titulo: 'Landing page',
    texto:
      'Seu anúncio traz a visita. A página traz o cliente. Um objetivo só: transformar o clique em conversa no WhatsApp, agendamento ou venda, com Pixel e GA4 para você saber de onde vem cada cliente.',
    exemplos: ['mimo-doceria', 'econowatt'],
  },
  {
    objetivo: 'responder todo mundo no WhatsApp',
    titulo: 'Atendimento com IA',
    texto:
      'Um assistente que conhece o seu negócio: responde preço, horário e endereço na hora, agenda e chama você quando a conversa pede uma pessoa. Inclusive às 23h de sábado.',
    exemplos: [],
  },
];
