import { useEffect, useRef, useState } from 'react';
import { etapas } from '../data/process';
import SectionTitle, { Suave, Acento } from './SectionTitle';
import useCelular from './useCelular';

/*
 * 04 · Como trabalho
 * As quatro etapas acendem uma por vez (ciclo de 8s, 2s cada): o card sobe, ganha borda
 * laranja e um brilho suave, e o ponto ao lado do número acende.
 * Computador: grade, e as etapas acendem sozinhas em sequência.
 * Celular: telas de deslizar para o lado; a etapa em destaque e a linha
 * embaixo acompanham a rolagem (manual e progressiva).
 * A animação só roda com a seção na tela e para com "reduzir movimento".
 */

const Check = () => (
  <span aria-hidden="true" className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-[3px] bg-noite-texto">
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" className="text-noite">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  </span>
);

const Pilula = ({ children }) => <li className="rounded-full border border-noite-linha px-[13px] py-[7px]">{children}</li>;

// O "objeto" que cada etapa entrega, na mesma ordem de data/process.js
const objetos = [
  // 01 Conversa
  <ul key="conversa" className="flex flex-col gap-3 font-mono text-[13px]">
    <li className="flex items-center gap-2.5"><Check />o que você vende</li>
    <li className="flex items-center gap-2.5"><Check />quem é o seu cliente</li>
    <li className="flex items-center gap-2.5 text-noite-suave">
      <span aria-hidden="true" className="h-3 w-3 rounded-[3px] border border-noite-suave" />
      o que quer resolver <span className="sr-only">(a definir)</span>
    </li>
  </ul>,
  // 02 Proposta
  <p key="proposta" className="font-titulo text-[30px] leading-[0.98] font-semibold tracking-[-0.04em] md:text-[clamp(26px,2.2vw,32px)]">
    Marque online em <Acento>1 minuto.</Acento>
    <span aria-hidden="true" className="cursor-piscando ml-[3px] inline-block h-[0.9em] w-[3px] translate-y-[0.08em] bg-acento" />
  </p>,
  // 03 Desenvolvimento
  <ul key="desenvolvimento" className="flex flex-wrap gap-2 text-[13px]">
    <Pilula>WhatsApp</Pilula>
    <Pilula>Google Meu Negócio</Pilula>
    <Pilula>Pix e cartão</Pilula>
    <Pilula>Planilhas</Pilula>
  </ul>,
  // 04 No ar
  <span key="no-ar" className="inline-flex max-w-full items-center gap-2.5 self-start rounded-full border border-noite-linha px-3.5 py-[9px] [overflow-wrap:anywhere] font-mono text-[12.5px] md:px-[15px] md:text-[13px]">
    <span aria-hidden="true" className="brilho relative h-[7px] w-[7px] rounded-full bg-acento" />
    seusiteaqui.com.br
  </span>,
];

export default function Process() {
  const ref = useRef(null);
  const [visivel, setVisivel] = useState(false);
  const trilho = useRef(null);
  const [atual, setAtual] = useState(0);
  const celular = useCelular();

  // Celular: a etapa em destaque é a do card no início da faixa.
  // A linha embaixo progride junto (1/4, 2/4... até 4/4 no "No ar").
  const aoRolar = () => {
    const el = trilho.current;
    const card = el?.querySelector('li');
    if (!el || !card) return;
    const fim = el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
    const i = fim ? etapas.length - 1 : Math.round(el.scrollLeft / (card.offsetWidth + 12)); // card + gap-3
    setAtual(Math.min(etapas.length - 1, i));
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => setVisivel(e.isIntersecting), { threshold: 0.15 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="como-trabalho"
      aria-labelledby="processo-titulo"
      data-visivel={visivel || undefined}
      className="secao processo pt-24 md:pt-32 lg:pt-[140px]"
    >
      <SectionTitle
        id="processo-titulo"
        numero="04"
        rotulo="Como trabalho"
        texto="Quatro passos. Você me conta o que precisa e aprova; o resto é comigo."
      >
        <Suave>Do primeiro papo</Suave>
        <br className="hidden md:inline" /> ao site no <Acento>ar.</Acento>
      </SectionTitle>

      <ol
        ref={trilho}
        onScroll={aoRolar}
        tabIndex={celular ? 0 : undefined}
        aria-label="As quatro etapas"
        className="carrossel relative -mx-5 mt-9 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pt-1.5 pb-5 md:mx-0 md:mt-16 md:grid md:grid-cols-2 md:gap-4 md:overflow-visible md:p-0 lg:grid-cols-4"
      >
        {etapas.map(({ titulo, texto }, i) => (
          <li
            key={titulo}
            style={{ '--atraso': `${i * 2}s` }}
            data-ativo={i === atual || undefined}
            className="passo flex min-h-[280px] w-[300px] shrink-0 snap-start flex-col gap-5 rounded-[14px] border border-noite-linha bg-noite p-6 md:min-h-[300px] md:w-auto md:px-[26px] md:pt-6 md:pb-[26px]"
          >
            <div className="flex items-center justify-between gap-3 md:justify-start">
              <span className="order-2 inline-flex items-center gap-2 font-mono text-[11px] text-noite-suave md:order-none md:text-xs">
                <span aria-hidden="true" className="passo-ponto h-1.5 w-1.5 rounded-full bg-acento shadow-[0_0_10px_3px_rgba(228,83,47,0.55)]" />
                <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span aria-hidden="true" className="md:hidden">/ 0{etapas.length}</span>
              </span>
              <h3 className="text-[19px] font-semibold">
                <span className="sr-only">Etapa {i + 1}: </span>
                {titulo}
              </h3>
            </div>
            <p className="text-[15px] leading-[1.55] text-noite-suave">{texto}</p>
            <div className="mt-auto flex flex-col">{objetos[i]}</div>
          </li>
        ))}
      </ol>

      {/* celular: linha que progride conforme você desliza pelas etapas */}
      <div aria-hidden="true" className="mt-0.5 flex items-center gap-3.5 font-mono text-[10.5px] tracking-[0.14em] text-noite-suave uppercase md:hidden">
        <span className="relative h-px flex-1 bg-noite-linha">
          <span
            className="passo-progresso absolute -top-px left-0 h-[3px] w-full origin-left bg-acento"
            style={{ transform: `scaleX(${(atual + 1) / etapas.length})` }}
          />
        </span>
        Deslize →
      </div>
    </section>
  );
}
