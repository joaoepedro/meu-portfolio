import { useEffect, useRef, useState } from 'react';
import { links } from '../data/links';
import { roteiro } from '../data/hero';

/**
 * Hero — "Mais clientes para o seu ___" + o celular de notificações
 * (protótipo em docs/refatoracao/hero-prototipo-notificacoes.html).
 * A palavra do título é digitada e apagada; a cada palavra, duas notificações
 * caem na tela de bloqueio do celular e o relógio avança, como um dia do negócio.
 * Celular: texto, celular (cortado embaixo) e botão, empilhados.
 * A partir de 860px: texto e botão à esquerda, celular à direita, saindo pela régua de baixo.
 * Os estilos ficam em index.css (bloco "Hero"); as palavras e notificações, em data/hero.js.
 * Com "reduzir movimento": a palavra final e as três últimas notificações, paradas.
 */

const rotulo = 'font-mono leading-[normal] uppercase text-noite-suave';
const final = roteiro[roteiro.length - 1];
const MAX_NOTIFS = 7; // as mais antigas já estão na parte escondida do celular

// Ícones genéricos nas cores de cada app (sem logos oficiais)
const Svg = ({ cor = '#fff', children }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke={cor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);
const icones = {
  whats: ['#25D366', <Svg><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z" /></Svg>],
  agenda: ['#3D7BF2', <Svg><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4" /></Svg>],
  pix: ['#32BCAD', <Svg><path d="M12 3l9 9-9 9-9-9z" /><path d="M8.5 12h7" /></Svg>],
  pin: ['#F1EEE8', <Svg cor="#E4402F"><path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z" /><circle cx="12" cy="10" r="2.2" /></Svg>],
  estrela: ['#F1EEE8', <Svg cor="#E7A008"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" /></Svg>],
  site: ['#E4532F', <Svg><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.4 2.4 3.5 5.3 3.5 8.5s-1.1 6.1-3.5 8.5c-2.4-2.4-3.5-5.3-3.5-8.5s1.1-6.1 3.5-8.5z" /></Svg>],
  email: ['#5F6B7A', <Svg><rect x="3.5" y="5.5" width="17" height="13" rx="2" /><path d="M4 7l8 6 8-6" /></Svg>],
  ia: ['#EFE8DC', <Svg cor="#E4532F"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.5 6.5l2 2M15.5 15.5l2 2M6.5 17.5l2-2M15.5 8.5l2-2" /></Svg>],
};

const semMovimento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Estado parado: as três últimas notificações do dia, a mais nova em cima
const ultimas = roteiro
  .flatMap((r) => r.notifs)
  .slice(-3)
  .reverse()
  .map((n, i) => ({ ...n, id: -i - 1 }));

function BotaoWhats({ className = '' }) {
  return (
    <a
      href={links.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex h-14 items-center justify-center gap-2.5 rounded-full bg-noite-texto px-[30px] text-[15px] font-semibold text-noite transition-opacity hover:opacity-85 ${className}`}
    >
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z" />
      </svg>
      Quero mais clientes
      <span className="sr-only"> (abre o WhatsApp)</span>
    </a>
  );
}

/** Tela de bloqueio com as notificações (decorativa). */
function Celular({ hora, notifs }) {
  return (
    <div aria-hidden="true" className="hero-fone-area">
      <div className="hero-fone">
        <div className="hero-tela">
          <span className="hero-ilha" />
          <span className="hero-status">
            <svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" fill="#EFE8DC" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" fill="#EFE8DC" /><rect x="10" y="3" width="3" height="9" rx="1" fill="#EFE8DC" /><rect x="15" y="0" width="3" height="12" rx="1" fill="#EFE8DC" /></svg>
            <svg viewBox="0 0 26 12"><rect x=".5" y=".5" width="22" height="11" rx="3" fill="none" stroke="#EFE8DC" opacity=".5" /><rect x="2" y="2" width="17" height="8" rx="1.6" fill="#EFE8DC" /><rect x="24" y="4" width="1.6" height="4" rx=".8" fill="#EFE8DC" opacity=".5" /></svg>
          </span>
          <p className="hero-data">quarta-feira, 10 de dezembro</p>
          <p className="hero-relogio">{hora}</p>
          <div className="hero-lista">
            {notifs.map((n, i) => {
              const [fundo, icone] = icones[n.ic];
              return (
                <div key={n.id} className={`hero-notif ${n.sai ? 'hero-notif-sai' : ''}`} style={{ '--n': i }}>
                  <span className="hero-notif-ic" style={{ background: fundo }}>
                    {icone}
                  </span>
                  <span className="block min-w-0">
                    <span className="hero-notif-cab">
                      <span>{n.app}</span>
                      <span>{i === 0 ? 'agora' : 'há pouco'}</span>
                    </span>
                    <span className="hero-notif-tit">{n.tit}</span>
                    <span className="hero-notif-txt">{n.txt}</span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const [parado] = useState(semMovimento);
  const [palavra, setPalavra] = useState(parado ? final.palavra : '');
  const [hora, setHora] = useState(parado ? ultimas[0].h : '09:00');
  const [notifs, setNotifs] = useState(parado ? ultimas : []);
  const proximoId = useRef(0);

  useEffect(() => {
    if (parado) return undefined;
    let vivo = true;
    const timers = new Set();
    const espera = (ms) =>
      new Promise((ok) => {
        const t = setTimeout(() => {
          timers.delete(t);
          ok();
        }, ms);
        timers.add(t);
      });

    const chegar = (n) => {
      setHora(n.h);
      proximoId.current += 1;
      const nova = { ...n, id: proximoId.current };
      setNotifs((atuais) => [nova, ...atuais].slice(0, MAX_NOTIFS));
    };
    const digitar = async (texto) => {
      for (let i = 1; i <= texto.length && vivo; i += 1) {
        setPalavra(texto.slice(0, i));
        await espera(55);
      }
    };
    const apagar = async (texto) => {
      for (let i = texto.length - 1; i >= 0 && vivo; i -= 1) {
        setPalavra(texto.slice(0, i));
        await espera(28);
      }
    };

    (async () => {
      await espera(400);
      while (vivo) {
        for (const r of roteiro) {
          const digitando = digitar(r.palavra);
          await espera(500);
          if (!vivo) return;
          chegar(r.notifs[0]);
          await digitando;
          await espera(1300);
          if (!vivo) return;
          chegar(r.notifs[1]);
          await espera(1700);
          if (r !== final) await apagar(r.palavra);
        }
        // fim do dia: a tela limpa e o ciclo recomeça
        await espera(1500);
        if (!vivo) return;
        setNotifs((atuais) => atuais.map((n) => ({ ...n, sai: true })));
        await espera(700);
        if (!vivo) return;
        setNotifs([]);
        await apagar(final.palavra);
      }
    })();

    return () => {
      vivo = false;
      timers.forEach(clearTimeout);
    };
  }, [parado]);

  return (
    <section
      id="topo"
      aria-labelledby="hero-titulo"
      className="hero relative flex h-svh min-h-[600px] flex-col overflow-hidden bg-noite px-5 font-texto text-noite-texto md:px-10 lg:px-16"
    >
      {/* espaço do menu fixo (Navbar.jsx), que fica por cima do hero */}
      <div aria-hidden="true" className="h-16 shrink-0 md:h-[72px]" />

      <div className="hero-palco">
        <div className="hero-texto">
          <h1
            id="hero-titulo"
            className="hero-titulo relative z-0 font-titulo leading-[0.95] font-semibold tracking-[-0.05em] md:leading-[0.92]"
          >
            <span aria-hidden="true">
              <span className="whitespace-nowrap">
                Mais clientes <span className="font-medium text-noite-suave">para o seu</span>
              </span>
              <br />
              <span className="relative inline-block whitespace-nowrap text-acento">
                <span className="hero-luz" />
                {palavra || '​'}
                <span className="hero-cursor" />
              </span>
            </span>
            <span className="sr-only">Mais clientes para o seu {final.palavra}</span>
          </h1>
          <p className="mt-[22px] max-w-[36ch] text-base leading-[1.5] text-pretty text-noite-suave md:max-w-[44ch] md:text-lg min-[860px]:mt-7">
            Site que aparece no Google, página que vende e delivery sem comissão de app. Tudo levando o cliente direto
            para o seu WhatsApp.
          </p>
          <BotaoWhats className="mt-9 hidden min-[860px]:inline-flex" />
        </div>

        <Celular hora={hora} notifs={notifs} />

        <div className="pt-4 pb-[22px] min-[860px]:hidden">
          <BotaoWhats className="w-full md:mx-auto md:max-w-sm" />
        </div>
      </div>

      {/* Rodapé do hero */}
      <div aria-hidden="true" className="h-px bg-noite-linha" />
      <div
        className={`${rotulo} flex justify-center pt-[17px] pb-[26px] text-[10.5px] leading-4 tracking-[0.14em] md:justify-between md:pt-4 md:pb-6 md:text-[11px]`}
      >
        <span className="hidden md:inline">João Pedro · desenvolvedor web</span>
        <a href="#projetos" className="-my-2 inline-block py-2 transition-colors hover:text-noite-texto">
          Role para ver a vitrine <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
