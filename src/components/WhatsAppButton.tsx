import { useEffect, useState } from 'react';
import WhatsAppIcon from './WhatsAppIcon';
import { whatsappLink } from '../data';

// Botão fixo no canto da tela para pedir orçamento de qualquer ponto da página.
// Na página inicial ele só aparece depois do hero, que já tem o botão principal.
export default function WhatsAppButton({ afterHero = false }: { afterHero?: boolean }) {
  const [visible, setVisible] = useState(!afterHero);

  useEffect(() => {
    if (!afterHero) return;
    const update = () => setVisible(window.scrollY > window.innerHeight * 0.7);
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [afterHero]);

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener"
      aria-label="Solicitar orçamento pelo WhatsApp"
      title="Solicitar orçamento pelo WhatsApp"
      aria-hidden={!visible}
      tabIndex={visible ? undefined : -1}
      className={`fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full text-white transition-all duration-300 hover:scale-110 sm:bottom-7 sm:right-7 sm:h-16 sm:w-16 ${
        visible ? 'opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
      style={{
        // Vidro com leve tom azul: continua visível no fundo escuro e na seção branca.
        background: 'linear-gradient(160deg, rgba(96,165,250,0.78) 0%, rgba(29,78,216,0.74) 55%, rgba(2,132,199,0.76) 100%)',
        border: '1px solid rgba(255,255,255,0.45)',
        boxShadow:
          'inset 0 1px 2px rgba(255,255,255,0.65), inset 0 -3px 8px rgba(2,11,31,0.35), 0 8px 24px rgba(2,11,31,0.45), 0 0 18px rgba(37,99,235,0.35)',
        backdropFilter: 'blur(12px) saturate(140%)',
        WebkitBackdropFilter: 'blur(12px) saturate(140%)',
      }}
    >
      <WhatsAppIcon className="h-8 w-8 drop-shadow-[0_1px_2px_rgba(2,11,31,0.5)] sm:h-9 sm:w-9" />
    </a>
  );
}
