import { useEffect, useRef, useState } from 'react';
import { links } from '../data/links';
import { Balao } from './Icones';

/*
 * Menu fixo no topo. Em cima do hero fica transparente; ao rolar, ganha fundo
 * escuro translúcido. A marca é só o "jotap." (o monograma "jp" fica para ícones e avatar). O link da seção que está na tela fica aceso (aria-current).
 * Abaixo de 900px: logo, botão do WhatsApp e "Menu", que abre a lista em tela cheia.
 */
const itens = [
  { id: 'projetos', nome: 'Projetos' },
  { id: 'delivery', nome: 'Delivery' },
  { id: 'servicos', nome: 'Serviços' },
  { id: 'como-trabalho', nome: 'Como funciona' },
  { id: 'duvidas', nome: 'Dúvidas' },
];

export default function Navbar() {
  const [rolou, setRolou] = useState(false);
  const [aberto, setAberto] = useState(false);
  const [atual, setAtual] = useState(null);
  const botaoMenu = useRef(null);
  const painel = useRef(null);

  // fundo só depois de sair do topo
  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 8);
    aoRolar();
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => window.removeEventListener('scroll', aoRolar);
  }, []);

  // seção na tela = a que cruza a faixa do meio da janela
  useEffect(() => {
    const secoes = itens.map((i) => document.getElementById(i.id)).filter(Boolean);
    const obs = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (e.isIntersecting) setAtual(e.target.id);
          else if (e.target.id === atual) setAtual(null);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    secoes.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, [atual]);

  // menu aberto: foco no primeiro link, trava a rolagem da página e fecha com Esc
  // (o foco volta para o botão "Menu") ou ao ir para o computador
  useEffect(() => {
    if (!aberto) return undefined;
    painel.current?.querySelector('a')?.focus();
    const fechar = (e) => {
      if (e.key !== 'Escape') return;
      setAberto(false);
      botaoMenu.current?.focus();
    };
    const telaGrande = window.matchMedia('(min-width: 900px)');
    const aoMudar = () => telaGrande.matches && setAberto(false);
    document.documentElement.style.overflow = 'hidden';
    window.addEventListener('keydown', fechar);
    telaGrande.addEventListener('change', aoMudar);
    return () => {
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', fechar);
      telaGrande.removeEventListener('change', aoMudar);
    };
  }, [aberto]);

  const fundo = rolou || aberto;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        fundo ? 'bg-noite/85 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Principal"
        className="mx-5 flex h-16 items-center justify-between gap-6 border-b border-noite-linha md:mx-10 md:h-[72px] lg:mx-16"
      >
        <a href="#topo" onClick={() => setAberto(false)} className="flex items-center gap-2.5 transition-opacity hover:opacity-85">
          <span className="inline-flex items-baseline font-mono text-[22px] leading-none font-medium tracking-[-0.03em] md:text-2xl">
            jotap
            <span aria-hidden="true" className="hero-ponto" />
          </span>
          <span className="sr-only">, João Pedro, voltar ao início</span>
        </a>

        {/* computador */}
        <ul className="hidden items-center gap-7 min-[900px]:flex">
          {itens.map((i) => (
            <li key={i.id}>
              <a
                href={`#${i.id}`}
                aria-current={atual === i.id ? 'true' : undefined}
                className="inline-flex min-h-11 items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-noite-suave uppercase transition-colors hover:text-noite-texto aria-[current]:text-noite-texto"
              >
                <span
                  aria-hidden="true"
                  className={`h-[5px] w-[5px] rounded-full bg-acento transition-opacity ${atual === i.id ? 'opacity-100' : 'opacity-0'}`}
                />
                {i.nome}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={links.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-noite-texto px-4 text-sm font-semibold text-noite transition-opacity hover:opacity-85"
          >
            <Balao />
            <span className="max-[420px]:sr-only">Orçamento</span>
            <span className="sr-only"> no WhatsApp (abre o WhatsApp)</span>
          </a>
          <button
            ref={botaoMenu}
            type="button"
            aria-expanded={aberto}
            aria-controls="menu-celular"
            onClick={() => setAberto((a) => !a)}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-noite-linha px-4 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors hover:border-noite-suave min-[900px]:hidden"
          >
            {aberto ? 'Fechar' : 'Menu'}
            <span aria-hidden="true" className="relative inline-block h-2.5 w-3.5">
              <span className={`absolute left-0 h-px w-full bg-current transition-transform duration-300 ${aberto ? 'top-1 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 h-px w-full bg-current transition-transform duration-300 ${aberto ? 'top-1 -rotate-45' : 'top-2'}`} />
            </span>
          </button>
        </div>
      </nav>

      {/* celular: lista em tela cheia */}
      <div
        id="menu-celular"
        ref={painel}
        hidden={!aberto}
        className="h-[calc(100svh-4rem)] overflow-y-auto bg-noite px-5 pt-6 pb-10 md:h-[calc(100svh-72px)] md:px-10 min-[900px]:hidden"
      >
        <ul className="border-t border-noite-linha">
          {itens.map((i, n) => (
            <li key={i.id} className="border-b border-noite-linha">
              <a
                href={`#${i.id}`}
                onClick={() => setAberto(false)}
                aria-current={atual === i.id ? 'true' : undefined}
                className="flex items-baseline justify-between py-5 font-titulo text-[32px] leading-none font-semibold tracking-[-0.04em] aria-[current]:text-acento"
              >
                {i.nome}
                <span aria-hidden="true" className="font-mono text-xs font-normal tracking-normal text-noite-suave">
                  0{n + 1}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <a
          href={links.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setAberto(false)}
          className="mt-8 flex h-14 items-center justify-center gap-2.5 rounded-full bg-noite-texto text-[15px] font-semibold text-noite"
        >
          <Balao size={17} />
          Quero mais clientes
          <span className="sr-only"> (abre o WhatsApp)</span>
        </a>
      </div>
    </header>
  );
}
