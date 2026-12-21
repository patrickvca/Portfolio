import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import FadeIn from '../components/FadeIn';
import { ContactButton, GhostButton } from '../components/Buttons';
import { hero, images, navLinks, whatsappLink } from '../data';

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
      <div className="hidden items-center gap-6 lg:flex xl:gap-10">
        <Logo />
        <div className="flex flex-1 items-center justify-end gap-6 xl:gap-9">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className={`${linkClass} text-sm xl:text-base`}>
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between lg:hidden">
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
        <div id="menu-mobile" className="absolute inset-x-6 top-full mt-3 flex flex-col rounded-3xl border-2 border-mist bg-ink p-3 lg:hidden">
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
    <header id="inicio" className="relative flex min-h-[100svh] flex-col" style={{ overflowX: 'clip' }}>
      <FadeIn delay={0} y={-20} className="relative z-30">
        <Navbar />
      </FadeIn>

      <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-10 px-6 pb-16 pt-12 md:px-10 lg:grid-cols-[3fr_2fr] lg:gap-12 lg:pb-10 lg:pt-6">
        <div className="flex flex-col items-start gap-6">
          <FadeIn delay={0.1} y={20}>
            <p className="text-xs font-medium uppercase tracking-widest text-sky-300 sm:text-sm">{hero.eyebrow}</p>
          </FadeIn>
          {/* No celular e no tablet a caricatura fica aqui, entre a linha de apoio e o título. */}
          <FadeIn delay={0.15} y={20} className="w-44 self-center sm:w-56 lg:hidden">
            <img src={images.portrait} alt="Caricatura de Patrick Oliveira" className="block w-full select-none" draggable={false} />
          </FadeIn>
          <FadeIn delay={0.2} y={30}>
            <h1 className="font-bold leading-[1.08] tracking-tight text-white" style={{ fontSize: 'clamp(2rem, 4.6vw, 3.9rem)' }}>
              {hero.title}
            </h1>
          </FadeIn>
          <FadeIn delay={0.3} y={20}>
            <p className="max-w-xl font-light leading-relaxed text-mist/85" style={{ fontSize: 'clamp(1rem, 1.5vw, 1.25rem)' }}>
              {hero.text}
            </p>
          </FadeIn>
          <FadeIn delay={0.4} y={20} className="flex flex-wrap items-center gap-3">
            <ContactButton href={whatsappLink()} external whatsapp>
              Pedir orçamento pelo WhatsApp
            </ContactButton>
            <GhostButton href="#projetos">Ver projetos em destaque</GhostButton>
          </FadeIn>
        </div>

        <FadeIn delay={0.45} y={30} className="mx-auto hidden w-full max-w-[400px] lg:block">
          <img src={images.portrait} alt="Caricatura de Patrick Oliveira" className="block w-full select-none" draggable={false} />
        </FadeIn>
      </div>
    </header>
  );
}
