// Projetos exibidos na "Vitrine de landing pages" (seção Projetos).
// O primeiro da lista aparece em destaque (card grande).
//
// Imagens: print da PÁGINA INTEIRA no computador (1440px de largura),
// salvo em public/projetos/ em dois tamanhos:
//   <imagem>-pagina-720.webp e <imagem>-pagina-1200.webp
// Ao passar o mouse, a tela do card "rola" o print de cima a baixo.
//
// url vazia ('') = projeto ainda não publicado: ele não aparece na vitrine.
export const projects = [
    {
        id: "mimo-doceria",
        name: "Mimo Doceria",
        category: "Doceria de festas · São Paulo",
        description:
            "Do Instagram ao pedido no WhatsApp. Uma calculadora sugere quantos doces pedir pelo número de convidados e já monta a mensagem da encomenda.",
        highlights: [
            "Calculadora de doces",
            "WhatsApp com mensagem pronta",
            "Cardápio com preços",
            "SEO local",
        ],
        image: "mimo-doceria",
        url: "https://mimodoceria.vercel.app/",
    },
    {
        id: "raiz-odontologia",
        name: "Raiz Odontologia",
        category: "Clínica odontológica · Curitiba",
        description:
            "Agenda própria ligada ao Google Agenda da clínica: o paciente vê só os horários livres e marca a avaliação em 1 minuto. Copy dentro das regras do CFO e SEO local.",
        highlights: ["Agenda online", "Google Apps Script", "SEO local"],
        image: "raiz-odontologia",
        url: "https://raizodontologia.vercel.app/",
    },
    {
        id: "econowatt",
        name: "EconoWatt",
        category: "Energia solar · Franca/SP",
        description:
            "Simulador de economia: a pessoa informa a conta de luz e vê painéis, economia, parcela e retorno. O seletor Casa, Comércio e Indústria adapta textos e valores.",
        highlights: ["Simulador", "Google Sheets", "Pixels Meta e Google"],
        image: "econowatt",
        url: "https://econowattt.vercel.app/",
    },
];

// Projetos exibidos na "Vitrine de delivery próprio" (seção Delivery).
// Mesmas regras de imagem e url da lista acima. O primeiro aparece em destaque.
// imageCelular (opcional): print da página inteira no celular (390px de largura),
// salvo como public/projetos/<imageCelular>-pagina-celular.jpg. No celular, o card
// mostra esse print numa tela em pé (3:4) no lugar do print do computador.
// (JPG porque a página do celular é alta demais para WebP, que vai até 16383px.)
export const deliveries = [
    {
        id: "fouet-studio",
        name: "Fouet Studio",
        category: "Doceria fictícia · Ribeirão Preto/SP",
        description:
            "Cardápio, carrinho e pagamento no seu próprio site. O pedido chega pronto no WhatsApp, sem comissão de aplicativo.",
        highlights: [
            "Carrinho",
            "Pix e cartão (InfinitePay)",
            "Pedido no WhatsApp",
            "Encomendas com calendário",
        ],
        image: "fouet-studio",
        imageCelular: "fouet-studio",
        url: "https://fouetstudio.pages.dev/",
    },
];
