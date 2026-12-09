import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import FadeIn from '../components/FadeIn';
import { images, navLinks } from '../data';

const linkClass = 'font-medium uppercase tracking-wider text-mist transition-opacity duration-200 hover:opacity-70';

// Logo PO no canto do menu; leva de volta ao topo.
function Logo() {
  return (
    <a href="#inicio" aria-label="Patrick Oliveira, voltar ao início" className="shrink-0 transition-opacity duration-200 hover:opacity-80">
      <img src={images.logo} alt="" width={320} height={248} className="block h-10 w-auto md:h-12" draggable={false} />
    </a>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <nav aria-label="Navegação principal" className="relative px-6 pt-6 md:px-10 md:pt-8">
      <div className="hidden items-center gap-6 sm:flex md:gap-10">
        <Logo />
        <div className="flex flex-1 items-center justify-between">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className={`${linkClass} text-sm md:text-lg lg:text-[1.4rem]`}>
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between sm:hidden">
        <Logo />
        <button
          type="button"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen(!open)}
          className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-mist text-mist"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div id="menu-mobile" className="absolute inset-x-6 top-full mt-3 flex flex-col rounded-3xl border-2 border-mist bg-ink p-3 sm:hidden">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)} className={`${linkClass} px-4 py-3 text-base`}>
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

export default function HeroSection() {
  return (
    <header id="inicio" className="relative flex h-screen flex-col" style={{ height: '100svh', overflowX: 'clip' }}>
      <FadeIn delay={0} y={-20} className="relative z-30">
        <Navbar />
      </FadeIn>

      <FadeIn delay={0.15} y={40}>
        <div className="overflow-hidden">
          <h1 className="hero-heading mt-6 w-full whitespace-nowrap text-center text-[12.4vw] font-black uppercase leading-none tracking-tight sm:mt-4 md:mt-2">
            Oi, sou Patrick
          </h1>
        </div>
      </FadeIn>

      <div className="absolute left-1/2 top-1/2 z-10 w-[280px] -translate-x-1/2 -translate-y-1/2 sm:bottom-0 sm:top-auto sm:w-[360px] sm:translate-y-0 md:w-[440px] lg:w-[520px]">
        <FadeIn delay={0.6} y={30}>
          <img src={images.portrait} alt="Caricatura de Patrick Oliveira" className="block w-full select-none" draggable={false} />
        </FadeIn>
      </div>

      {/* O pedido de orçamento é a cápsula fixa do canto (WhatsAppButton), aberta no topo da página. */}
    </header>
  );
}
