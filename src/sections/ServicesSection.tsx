import { ArrowDownRight, Bot, Globe, LayoutDashboard, MessageCircle, ShoppingBag } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import { services, whatsappLink } from '../data';
import type { Service } from '../data';

const icons: Record<Service['icon'], typeof Globe> = { site: Globe, store: ShoppingBag, system: LayoutDashboard, bot: Bot };

export default function ServicesSection() {
  return (
    <section id="servicos" className="px-5 pb-24 sm:px-8 md:px-10 md:pb-32">
      <FadeIn delay={0} y={40}>
        <h2 className="hero-heading mb-6 text-center font-black uppercase leading-none tracking-tight" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
          Serviços
        </h2>
      </FadeIn>
      <FadeIn delay={0.1} y={20}>
        <p className="mx-auto mb-14 max-w-xl text-center font-light leading-relaxed text-mist/80 md:mb-20" style={{ fontSize: 'clamp(1rem, 1.6vw, 1.25rem)' }}>
          Soluções sob medida para o seu negócio. Escolha o que precisa e peça um orçamento sem compromisso.
        </p>
      </FadeIn>

      <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2">
        {services.map((service, index) => {
          const Icon = icons[service.icon];
          return (
            <FadeIn
              key={service.name}
              delay={index * 0.1}
              className="flex flex-col gap-5 rounded-[32px] border-2 border-mist/30 p-6 transition-colors duration-200 hover:border-mist sm:rounded-[40px] sm:p-8"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600/15 text-sky-300">
                <Icon size={28} aria-hidden="true" />
              </span>
              <h3 className="font-medium uppercase text-mist" style={{ fontSize: 'clamp(1.25rem, 2.2vw, 1.9rem)' }}>
                {service.name}
              </h3>
              <p className="flex-1 font-light leading-relaxed text-mist/80" style={{ fontSize: 'clamp(0.95rem, 1.3vw, 1.1rem)' }}>
                {service.description}
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href={whatsappLink(service.subject)}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex w-fit items-center gap-2 text-sm font-medium uppercase tracking-widest text-sky-300 transition-colors duration-200 hover:text-white"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  Pedir orçamento
                </a>
                <a
                  href={`#projeto-${service.example}`}
                  className="inline-flex w-fit items-center gap-2 text-sm font-medium uppercase tracking-widest text-mist transition-opacity duration-200 hover:opacity-70"
                >
                  <ArrowDownRight size={18} aria-hidden="true" />
                  Ver exemplos
                </a>
              </div>
            </FadeIn>
          );
        })}
      </div>
    </section>
  );
}
