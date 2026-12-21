import { Check } from 'lucide-react';
import AnimatedText from '../components/AnimatedText';
import FadeIn from '../components/FadeIn';
import SectionHeading from '../components/SectionHeading';
import { about } from '../data';

// Sobre: como é trabalhar comigo. Depoimentos entram abaixo quando houver.
export default function AboutSection() {
  return (
    <section id="sobre" className="relative z-10 px-5 py-20 sm:px-8 md:px-10 md:py-28">
      <SectionHeading eyebrow="Sobre" title={about.heading} />
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-10 text-center">
        <AnimatedText text={about.text} className="font-medium leading-relaxed text-mist [font-size:clamp(1.05rem,2vw,1.35rem)]" />
        <FadeIn delay={0.1} y={20}>
          <ul className="flex flex-wrap justify-center gap-3">
            {about.highlights.map((item) => (
              <li key={item} className="inline-flex items-center gap-2 rounded-full border-2 border-mist/30 px-5 py-2.5 text-sm font-medium uppercase tracking-wider text-mist">
                <Check size={16} aria-hidden="true" className="text-sky-300" />
                {item}
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </section>
  );
}
