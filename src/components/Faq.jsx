import { duvidas } from '../data/faq';
import SectionTitle, { Suave, Acento } from './SectionTitle';
import Reveal from './Reveal';

/*
 * 05 · Dúvidas — as objeções respondidas antes do WhatsApp.
 * Cada pergunta abre e fecha (<details>, funciona no teclado); só uma fica aberta por vez.
 * O texto fica em data/faq.js.
 */
// Só uma dúvida aberta por vez. O atributo name="duvidas" já faz isso nos navegadores
// atuais; esta função garante o mesmo nos mais antigos.
function fecharAsOutras(e) {
  const aberta = e.currentTarget;
  if (!aberta.open) return;
  document.querySelectorAll('details[name="duvidas"][open]').forEach((d) => {
    if (d !== aberta) d.open = false;
  });
}

export default function Faq() {
  return (
    <section id="duvidas" aria-labelledby="duvidas-titulo" className="secao pt-24 md:pt-32 lg:pt-40">
      <SectionTitle
        id="duvidas-titulo"
        numero="05"
        rotulo="Dúvidas"
        texto="O que todo mundo pergunta antes de me chamar no WhatsApp."
      >
        <Suave>Antes de</Suave>{' '}
        <br />
        me chamar<Acento>.</Acento>
      </SectionTitle>

      <ul className="mt-9 border-t border-noite-linha md:mt-16">
        {duvidas.map((d) => (
          <Reveal as="li" key={d.pergunta} className="border-b border-noite-linha">
            <details name="duvidas" onToggle={fecharAsOutras} className="duvida group">
              <summary className="grid cursor-pointer list-none grid-cols-[1fr_28px] items-center gap-x-4 py-[22px] md:py-7 [&::-webkit-details-marker]:hidden">
                <span className="font-titulo text-[22px] leading-[1.08] font-medium tracking-[-0.035em] text-noite-suave transition-colors group-open:text-noite-texto md:text-[clamp(1.625rem,2.4vw,2.125rem)]">
                  {d.pergunta}
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-noite-linha text-base transition-colors group-open:border-noite-texto group-open:bg-noite-texto group-open:text-noite"
                >
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <p className="max-w-[62ch] pb-6 text-[15px] leading-[1.6] text-noite-suave md:pb-8 md:text-base">
                {d.resposta}
              </p>
            </details>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
