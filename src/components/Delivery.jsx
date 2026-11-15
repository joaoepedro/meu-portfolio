import { deliveries } from '../data/projects';
import SectionTitle, { Suave, Acento } from './SectionTitle';
import { ProjectCard } from './Projects';

/*
 * 02 · Delivery próprio
 * Mesmo card da vitrine de landing pages (janela de navegador com o print da
 * página inteira, que rola no hover; no celular, rola sozinha e usa o print
 * da versão de celular). Os projetos ficam em `deliveries` (data/projects.js).
 */
export default function Delivery() {
  const publicados = deliveries.filter((p) => p.url);
  if (!publicados.length) return null;

  return (
    <section id="delivery" aria-labelledby="delivery-titulo" className="secao pt-24 md:pt-32">
      <SectionTitle
        id="delivery-titulo"
        numero="02"
        rotulo="Vitrine"
      >
        <Suave>Delivery</Suave>{' '}
        <br />
        próprio<Acento>.</Acento>
      </SectionTitle>

      <ul aria-label="Deliveries publicados" className="mt-9 grid gap-5 md:mt-16">
        {publicados.map((p, i) => (
          <li key={p.id}>
            <ProjectCard
              project={p}
              featured={i === 0}
              selo="Demonstração no ar"
              rotuloQuero="Quero um assim"
              mensagem={`Olá, João! Vi o delivery ${p.name} no seu portfólio e quero um delivery próprio para o meu negócio.`}
            />
          </li>
        ))}
      </ul>

      <p aria-hidden="true" className="mt-6 hidden items-center gap-3.5 font-mono text-xs text-noite-suave md:flex">
        <span className="h-px w-8 shrink-0 bg-noite-linha" />
        <span className="dica-mouse">passe o mouse sobre a tela para rolar a página inteira</span>
        <span className="dica-toque">a tela rola sozinha enquanto você passa por ela</span>
      </p>
    </section>
  );
}
