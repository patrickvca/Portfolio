import { MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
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
      aria-hidden={!visible}
      tabIndex={visible ? undefined : -1}
      className={`fixed bottom-5 right-5 z-40 flex h-14 items-center gap-2 rounded-full bg-[#25D366] px-4 font-medium text-[#0C0C0C] shadow-[0_10px_30px_rgba(0,0,0,0.45)] transition-all duration-300 hover:scale-105 sm:bottom-7 sm:right-7 ${
        visible ? 'opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <MessageCircle size={26} aria-hidden="true" />
      <span className="hidden text-sm uppercase tracking-wider sm:inline">Orçamento</span>
    </a>
  );
}
