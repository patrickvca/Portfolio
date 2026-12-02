import FadeIn from '../components/FadeIn';
import { ContactButton, GhostButton } from '../components/Buttons';
import { contact, location, whatsappLink } from '../data';

export default function ContactSection() {
  return (
    <section id="contato" className="relative z-10 flex flex-col items-center gap-8 bg-ink px-5 pb-28 pt-10 text-center sm:px-8 md:gap-10 md:px-10 md:pb-32">
      <FadeIn delay={0} y={20}>
        <p className="font-medium uppercase tracking-widest text-mist">Contato</p>
      </FadeIn>
      <FadeIn delay={0.1} y={40}>
        <h2 className="hero-heading max-w-5xl font-black uppercase leading-none tracking-tight" style={{ fontSize: 'clamp(2.25rem, 7vw, 100px)' }}>
          {contact.heading}
        </h2>
      </FadeIn>
      <FadeIn delay={0.15} y={20}>
        <p className="max-w-xl font-light leading-relaxed text-mist/80" style={{ fontSize: 'clamp(1rem, 1.6vw, 1.25rem)' }}>
          {contact.text}
        </p>
      </FadeIn>
      <FadeIn delay={0.2} y={20} className="flex flex-wrap items-center justify-center gap-3">
        <ContactButton href={whatsappLink()} external whatsapp>
          Solicitar orçamento
        </ContactButton>
        <GhostButton href={contact.email}>E-mail</GhostButton>
        <GhostButton href={contact.linkedin} external>
          LinkedIn
        </GhostButton>
        <GhostButton href={contact.github} external>
          GitHub
        </GhostButton>
      </FadeIn>
      <p className="text-sm font-light uppercase tracking-widest text-mist/60">{location}</p>
    </section>
  );
}
