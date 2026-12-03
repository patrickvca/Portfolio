import type { ReactNode } from 'react';
import WhatsAppIcon from './WhatsAppIcon';

type LinkProps = { href: string; external?: boolean; children: ReactNode };

const externalProps = { target: '_blank', rel: 'noopener' };

// whatsapp: botão azul com o logo do WhatsApp num círculo de vidro, que quebra o texto sem sobrar espaço no celular.
export function ContactButton({ href, external, whatsapp, children }: LinkProps & { whatsapp?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? externalProps : {})}
      className={`inline-flex items-center justify-center gap-3 rounded-full text-xs font-medium uppercase tracking-widest text-white transition-transform duration-200 hover:scale-105 sm:text-sm md:text-base ${
        whatsapp ? 'py-2.5 pl-2.5 pr-6 sm:py-3 sm:pl-3 sm:pr-8 md:pr-10' : 'px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4'
      }`}
      style={{
        background: 'linear-gradient(123deg, #020B1F 7%, #1D4ED8 37%, #1E3A8A 72%, #0284C7 100%)',
        boxShadow: '0px 4px 4px rgba(29, 78, 216, 0.25), inset 4px 4px 12px #1E40AF',
        outline: '2px solid #FFFFFF',
        outlineOffset: '-3px',
      }}
    >
      {whatsapp ? (
        <>
          {/* Círculo de vidro translúcido (liquid glass) para combinar com o azul do botão. */}
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full sm:h-10 sm:w-10"
            style={{
              background: 'linear-gradient(160deg, rgba(255,255,255,0.32) 0%, rgba(255,255,255,0.08) 55%, rgba(125,211,252,0.18) 100%)',
              border: '1px solid rgba(255,255,255,0.4)',
              boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.6), inset 0 -2px 4px rgba(2,11,31,0.35), 0 2px 8px rgba(2,11,31,0.35)',
              backdropFilter: 'blur(6px)',
              WebkitBackdropFilter: 'blur(6px)',
            }}
          >
            <WhatsAppIcon className="h-5 w-5 text-white drop-shadow-[0_1px_1px_rgba(2,11,31,0.45)] sm:h-[22px] sm:w-[22px]" />
          </span>
          <span className="w-min text-left leading-tight sm:w-auto sm:whitespace-nowrap">{children}</span>
        </>
      ) : (
        children
      )}
    </a>
  );
}

export function GhostButton({ href, external, children }: LinkProps) {
  return (
    <a
      href={href}
      {...(external ? externalProps : {})}
      className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-mist px-8 py-3 text-sm font-medium uppercase tracking-widest text-mist transition-colors duration-200 hover:bg-mist/10 sm:px-10 sm:py-3.5 sm:text-base"
    >
      {children}
    </a>
  );
}
