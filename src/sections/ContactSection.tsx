import FadeIn from '../components/FadeIn';
import { ContactButton, GhostButton } from '../components/Buttons';
import { contact, location, whatsappLink } from '../data';

export default function ContactSection() {
  return (
    <section id="contato" className="relative z-10 flex flex-col items-center gap-8 px-5 py-24 text-center sm:px-8 md:gap-10 md:px-10 md:py-32">
      <FadeIn delay={0} y={20}>
        <p className="text-sm font-medium uppercase tracking-widest text-sky-300">Contato</p>
      </FadeIn>
      <FadeIn delay={0.1} y={40}>
        <h2 className="hero-heading max-w-4xl font-bold uppercase leading-tight tracking-tight" style={{ fontSize: 'clamp(2rem, 5.5vw, 72px)' }}>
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
          Chamar no WhatsApp
        </ContactButton>
        <GhostButton href={contact.email}>Enviar e-mail</GhostButton>
      </FadeIn>
      <p className="text-sm font-light uppercase tracking-widest text-mist/60">{location}</p>
    </section>
  );
}
