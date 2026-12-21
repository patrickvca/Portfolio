import { Bot, Globe, LayoutDashboard, MessageCircle, ShoppingBag } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import SectionHeading from '../components/SectionHeading';
import { services, whatsappLink } from '../data';
import type { Service } from '../data';

const icons: Record<Service['icon'], typeof Globe> = { site: Globe, store: ShoppingBag, system: LayoutDashboard, bot: Bot };

export default function ServicesSection() {
  return (
    <section id="servicos" className="relative z-10 px-5 py-20 sm:px-8 md:px-10 md:py-28">
      <SectionHeading
        eyebrow="Serviços"
        title="O que posso fazer pelo seu negócio"
        text="Cada projeto é feito sob medida. Você me conta o que precisa e recebe um orçamento sem compromisso."
      />

      <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2">
        {services.map((service, index) => {
          const Icon = icons[service.icon];
          return (
            <FadeIn
              key={service.name}
              delay={index * 0.1}
              className="flex flex-col gap-5 rounded-[32px] border-2 border-mist/30 bg-ink/40 p-6 transition-colors duration-200 hover:border-mist sm:rounded-[40px] sm:p-8"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600/15 text-sky-300">
                <Icon size={28} aria-hidden="true" />
              </span>
              <h3 className="font-medium uppercase text-mist" style={{ fontSize: 'clamp(1.25rem, 2.2vw, 1.9rem)' }}>
                {service.name}
              </h3>
              <p className="font-light leading-relaxed text-mist/90" style={{ fontSize: 'clamp(0.95rem, 1.3vw, 1.1rem)' }}>
                {service.audience}
              </p>
              <p className="flex-1 font-light leading-relaxed text-mist/70">
                <span className="font-medium text-mist">Inclui:</span> {service.includes}
              </p>
              <a
                href={whatsappLink(service.subject)}
                target="_blank"
                rel="noopener"
                className="inline-flex w-fit items-center gap-2 text-sm font-medium uppercase tracking-widest text-sky-300 transition-colors duration-200 hover:text-white"
              >
                <MessageCircle size={18} aria-hidden="true" />
                Pedir orçamento
              </a>
            </FadeIn>
          );
        })}
      </div>
    </section>
  );
}
