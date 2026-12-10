# João Pedro · Portfólio

[![odevjp.vercel.app](https://img.shields.io/badge/site-odevjp.vercel.app-E4532F?style=flat-square&labelColor=111013)](https://odevjp.vercel.app/)

Site pessoal de desenvolvedor web freelancer: vitrine de landing pages, vitrine de delivery próprio, serviços, processo de trabalho e contato.

## Seções

- **Menu fixo:** "jotap." como marca, links das seções (o da seção na tela fica aceso) e o botão "Orçamento" do WhatsApp. Transparente no topo, com fundo escuro ao rolar. Abaixo de 900px, vira "Menu" com a lista em tela cheia
- **Hero:** título em duas linhas ("Mais clientes para o seu *consultório / restaurante / escritório / comércio / negócio*.") com a palavra sendo digitada, subtítulo com as três ofertas e o botão "Quero mais clientes". Ao lado (a partir de 860px) ou abaixo do texto (celular), a tela de bloqueio de um celular, cortada embaixo, onde caem duas notificações a cada palavra (pedido no WhatsApp, Pix, agendamento, Google…) enquanto o relógio avança, como um dia do negócio
- **01 · Vitrine ("Veja como ficaria no seu negócio"):** cada projeto numa janela de navegador com o print da página inteira, que rola ao passar o mouse (no celular, rola sozinha). No celular, os projetos ficam num carrossel de deslizar. Botões "Ver no ar" e "Quero uma assim" (WhatsApp com mensagem pronta citando o projeto)
- **02 · Delivery próprio ("Seu cardápio. Seu pedido. Seu lucro."):** duas colunas no computador: à esquerda o título, o texto da solução, a conta da comissão do app e os botões; à direita a demonstração da Fouet Studio, na mesma janela de navegador da vitrine. No celular, a tela fica em pé e mostra o print da versão de celular do site. Botões "Ver a demonstração" e "Quero um assim"
- **03 · O que eu resolvo no seu negócio:** cada serviço responde a um objetivo do cliente ("ser encontrado no Google" → site + Google Meu Negócio; "parar de pagar comissão ao app de delivery" → delivery próprio; "que o anúncio vire venda" → landing page; "responder todo mundo no WhatsApp" → atendimento com IA). No celular, a lista abre e fecha
- **04 · Como trabalho ("Do primeiro papo ao site no ar"):** quatro etapas (conversa, proposta, desenvolvimento, no ar), cada uma com uma frase e o objeto que entrega. No computador acendem em sequência; no celular, acompanham a rolagem
- **05 · Dúvidas:** perguntas que abrem e fecham (preço, anúncio, Google, iFood, edição, conselhos profissionais)
- **Contato:** "jotap." grande com a luz laranja, chamada final, WhatsApp e Instagram

Todas as animações respeitam "reduzir movimento" do sistema.

## Marca

- **"jotap."** é a marca do site (menu e contato).
- **Monograma "jp"** (`src/components/Logo.jsx`, `public/favicon.svg`, `public/apple-touch-icon.png`) é o símbolo para espaços pequenos e quadrados: ícone da aba, ícone do iPhone e foto de perfil.

## Tecnologias

- **React** + **Vite**
- **Tailwind CSS v4** (tokens da identidade no `@theme` de `src/index.css`)
- **Framer Motion** (entrada das seções)
- **Fontsource** (fontes hospedadas no próprio site)

## Identidade visual: "Noite de revista"

| Token | Valor | Uso |
|---|---|---|
| `noite` | `#111013` | fundo |
| `noite-linha` | `#2E2B2F` | réguas e divisórias |
| `noite-texto` | `#EFE8DC` | texto principal; fundo dos botões |
| `noite-suave` | `#A39C90` | 1ª parte dos títulos, rótulos, legendas |
| `acento` | `#E4532F` | palavra que muda, pontos, cursor, final dos títulos |
| `luz` | `rgba(228,83,47,.34)` | ponto de luz |

**Tipografia:** Familjen Grotesk (títulos), Instrument Sans (texto e botões) e IBM Plex Mono ("jotap.", rótulos, legendas, rodapé).

## Como editar o conteúdo

O texto fica em `src/data/`:

| Arquivo | Conteúdo |
|---|---|
| `projects.js` | projetos das vitrines: `projects` (landing pages) e `deliveries` (delivery próprio); o primeiro de cada lista aparece em destaque |
| `process.js` | nome e frase das quatro etapas (os objetos de cada uma ficam em `components/Process.jsx`) |
| `services.js` | serviços (objetivo, nome, texto e projetos de exemplo) |
| `faq.js` | perguntas e respostas da seção Dúvidas |
| `hero.js` | palavras que trocam no título do hero e as notificações do celular de cada uma |
| `links.js` | WhatsApp |

**Novo projeto:** tire um print da página inteira no computador (1440px de largura), salve em `public/projetos/` em dois tamanhos, `nome-pagina-720.webp` e `nome-pagina-1200.webp`, e acrescente o projeto em `projects.js`.

**Velocidade da rolagem dos prints:** constante `SEGUNDOS_POR_TELA` no topo de `src/components/Projects.jsx` (maior = mais devagar).

## Rodar localmente

```bash
npm install
npm run dev
```

Acesse em `http://localhost:5173`.

---

Desenvolvido por **João Pedro** · 2026
