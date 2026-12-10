import { deliveries } from '../data/projects';
import { whatsappCom } from '../data/links';
import { Suave, Acento } from './SectionTitle';
import Reveal from './Reveal';
import { BrowserFrame } from './Projects';

/*
 * 02 · Delivery próprio
 * Computador: duas colunas. À esquerda, título e texto da solução juntos, a conta
 * da comissão do app e os botões da demonstração; à direita, a demonstração
 * (janela de navegador com o print da página inteira, que rola no hover).
 * Celular: título e texto, depois a tela (em pé, com o print da versão de celular)
 * e por último os botões.
 * Mostra o primeiro projeto publicado de `deliveries` (data/projects.js).
 */
export default function Delivery() {
  const demo = deliveries.find((p) => p.url);
  if (!demo) return null;

  const quero = whatsappCom(
    `Olá, João! Vi o delivery ${demo.name} no seu site e quero um delivery próprio para o meu negócio.`,
  );

  return (
    <section id="delivery" aria-labelledby="delivery-titulo" className="secao pt-24 md:pt-32 lg:pt-40">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-9 md:gap-12 lg:grid-cols-12 lg:grid-rows-[auto_auto] lg:gap-x-14 lg:gap-y-10">
        {/* título e texto, juntos */}
        <Reveal className="lg:col-span-5 lg:self-end">
          <p className="rotulo mb-[18px] md:mb-[22px]">— 02 · Delivery próprio</p>
          <h2
            id="delivery-titulo"
            className="font-titulo text-[clamp(2.625rem,5vw,4.5rem)] leading-[0.95] font-semibold tracking-[-0.05em] md:leading-[0.92]"
          >
            <Suave>
              Seu cardápio.
              <br />
              Seu pedido.
            </Suave>
            <br />
            Seu <Acento>lucro.</Acento>
          </h2>
          <p className="mt-5 max-w-[46ch] text-base leading-[1.55] text-pretty text-noite-suave md:mt-6 md:text-[17px]">
            Um delivery no seu próprio site: o cliente monta o pedido, paga por Pix ou cartão e o pedido chega pronto no
            seu WhatsApp. Sem comissão por pedido.
          </p>
          <p className="mt-4 max-w-[46ch] border-l-2 border-acento pl-4 text-base leading-[1.5] text-pretty md:text-[17px]">
            De cada <span className="whitespace-nowrap">R$ 1.000</span> vendidos pelo iFood, até{' '}
            <span className="font-semibold whitespace-nowrap text-acento">R$ 262</span> ficam
            com o aplicativo.
          </p>
        </Reveal>

        {/* demonstração */}
        <Reveal className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:self-center">
          <BrowserFrame project={demo} featured />
          <p aria-hidden="true" className="mt-4 hidden items-center gap-3.5 font-mono text-xs text-noite-suave md:flex">
            <span className="h-px w-8 shrink-0 bg-noite-linha" />
            <span className="dica-mouse">passe o mouse sobre a tela para rolar a página inteira</span>
            <span className="dica-toque">a tela rola sozinha enquanto você passa por ela</span>
          </p>
        </Reveal>

        {/* o que a demonstração tem e os botões */}
        <Reveal className="lg:col-span-5 lg:row-start-2 lg:self-start">
          <p className="inline-flex items-center gap-2.5 font-mono text-[10.5px] tracking-[0.14em] uppercase md:text-[11px]">
            <span aria-hidden="true" className="brilho relative h-[7px] w-[7px] rounded-full bg-acento" />
            Demonstração no ar · {demo.name}
          </p>
          <p className="mt-1.5 font-mono text-[10.5px] tracking-[0.14em] text-noite-suave uppercase md:text-[11px]">
            {demo.category}
          </p>
          <ul aria-label="O que tem na demonstração" className="mt-4 flex flex-wrap gap-1.5 text-xs text-noite-suave">
            {demo.highlights.map((h) => (
              <li key={h} className="rounded-full border border-noite-linha px-[11px] py-1">
                {h}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            <a
              href={demo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[46px] items-center justify-center gap-1.5 rounded-full bg-noite-texto px-4 text-sm font-semibold whitespace-nowrap text-noite transition-opacity hover:opacity-85 md:h-11 md:px-[18px]"
            >
              Ver a demonstração
              <span className="sr-only">: {demo.name} (abre em nova aba)</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a
              href={quero}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[46px] items-center justify-center rounded-full border border-noite-suave px-4 text-sm font-semibold whitespace-nowrap transition-colors hover:bg-noite-texto hover:text-noite md:h-11 md:px-[18px]"
            >
              Quero um assim
              <span className="sr-only"> (abre o WhatsApp)</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
