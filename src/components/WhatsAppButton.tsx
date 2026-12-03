import { useEffect, useState, type MouseEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { whatsappLink } from '../data';

const MOBILE_QUERY = '(max-width: 767px)';

function useMobile() {
  const [mobile, setMobile] = useState(() => window.matchMedia(MOBILE_QUERY).matches);
  useEffect(() => {
    const media = window.matchMedia(MOBILE_QUERY);
    const onChange = () => setMobile(media.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);
  return mobile;
}

// Vidro azul escuro quase opaco: combina com o fundo fluido e não clareia sobre a seção branca.
const glass = {
  background: 'linear-gradient(150deg, rgba(30,64,175,0.86) 0%, rgba(12,18,38,0.92) 55%, rgba(3,105,161,0.86) 100%)',
  border: '1px solid rgba(255,255,255,0.18)',
  boxShadow:
    'inset 0 1px 1px rgba(255,255,255,0.35), inset 0 -2px 6px rgba(2,11,31,0.45), 0 10px 30px rgba(2,11,31,0.55), 0 0 24px rgba(37,99,235,0.28)',
  backdropFilter: 'blur(14px) saturate(150%)',
  WebkitBackdropFilter: 'blur(14px) saturate(150%)',
};

// Pedido de orçamento fixo no canto. É uma cápsula só, que abre e fecha:
// - na página inicial, aberta no topo e fechada no ícone ao rolar;
// - no computador, abre ao passar o mouse e um clique já leva ao WhatsApp;
// - no celular, fechada, o 1º toque abre a mensagem e o 2º leva ao WhatsApp.
export default function WhatsAppButton({ afterHero = false }: { afterHero?: boolean }) {
  const [atTop, setAtTop] = useState(afterHero);
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(false);
  const mobile = useMobile();

  useEffect(() => {
    if (!afterHero) return;
    const update = () => setAtTop(window.scrollY < 40);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [afterHero]);

  // A mensagem aberta pelo toque fecha ao voltar ao topo, com Esc ou ao tocar fora.
  useEffect(() => {
    if (atTop) setOpen(false);
  }, [atTop]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const onPointer = (event: PointerEvent) => {
      if (!(event.target as Element).closest('[data-whatsapp-float]')) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onPointer);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  const expanded = (afterHero && atTop) || open || (!mobile && hover);
  const firstTap = mobile && !expanded;

  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    // Depois de enviar pelo celular, a cápsula volta a ser só o ícone.
    if (!firstTap) {
      if (open) setTimeout(() => setOpen(false), 300);
      return;
    }
    event.preventDefault();
    setOpen(true);
  };

  return (
    <div data-whatsapp-float className="fixed bottom-5 right-5 z-40 md:bottom-8 md:right-8">
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener"
        onClick={onClick}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onFocus={() => setHover(true)}
        onBlur={() => setHover(false)}
        aria-label={firstTap ? 'Abrir pedido de orçamento pelo WhatsApp' : 'Solicitar orçamento pelo WhatsApp'}
        aria-expanded={mobile ? expanded : undefined}
        className="group flex items-center rounded-full p-1.5 text-white transition-transform duration-300 hover:-translate-y-0.5"
        style={glass}
      >
        {/* Texto: a largura anima de zero até o tamanho do conteúdo, então a cápsula cresce para a esquerda. */}
        <span
          aria-hidden={!expanded}
          className={`grid overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${
            expanded ? 'max-w-[15rem] pl-4 pr-3 opacity-100' : 'max-w-0 pl-0 pr-0 opacity-0'
          }`}
        >
          <span className="flex items-center gap-1.5 whitespace-nowrap text-[15px] font-medium leading-tight md:text-base">
            Solicitar orçamento
            <ArrowUpRight
              size={16}
              aria-hidden="true"
              className="text-sky-300 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </span>
          <span className="whitespace-nowrap text-xs font-light leading-tight text-mist/70">Conversa direta no WhatsApp</span>
        </span>

        {/* Ícone padrão do WhatsApp com o ponto vermelho de notificação. */}
        <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#25D366] shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),0_4px_14px_rgba(37,211,102,0.35)] md:h-14 md:w-14">
          <WhatsAppIcon className="h-7 w-7 md:h-8 md:w-8" />
          <span aria-hidden="true" className="absolute -right-0.5 -top-0.5 flex h-4 w-4">
            <span className="absolute inline-flex h-full w-full rounded-full bg-[#FF3B30] opacity-60 motion-safe:animate-ping" />
            <span className="relative inline-flex h-4 w-4 rounded-full bg-[#FF3B30] ring-2 ring-[#0f172a]" />
          </span>
        </span>
      </a>
    </div>
  );
}
