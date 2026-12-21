import FadeIn from './FadeIn';

// Título de seção em tamanho moderado, com texto de apoio opcional.
export default function SectionHeading({ eyebrow, title, text }: { eyebrow?: string; title: string; text?: string }) {
  return (
    <FadeIn delay={0} y={30} className="mx-auto mb-12 flex max-w-3xl flex-col items-center gap-4 text-center md:mb-16">
      {eyebrow && <p className="text-sm font-medium uppercase tracking-widest text-sky-300">{eyebrow}</p>}
      <h2 className="hero-heading font-bold uppercase leading-tight tracking-tight" style={{ fontSize: 'clamp(2rem, 5vw, 64px)' }}>
        {title}
      </h2>
      {text && (
        <p className="max-w-xl font-light leading-relaxed text-mist/80" style={{ fontSize: 'clamp(1rem, 1.6vw, 1.2rem)' }}>
          {text}
        </p>
      )}
    </FadeIn>
  );
}
