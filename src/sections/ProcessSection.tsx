import FadeIn from '../components/FadeIn';
import SectionHeading from '../components/SectionHeading';
import { ContactButton } from '../components/Buttons';
import { steps, whatsappLink } from '../data';

export default function ProcessSection() {
  return (
    <section id="como-funciona" className="relative z-10 px-5 py-20 sm:px-8 md:px-10 md:py-28">
      <SectionHeading eyebrow="Passo a passo" title="Como funciona" />

      <ol className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <FadeIn as="li" key={step.name} delay={index * 0.1} className="flex flex-col gap-4 rounded-[32px] border-2 border-mist/30 p-6 sm:p-7">
            <span aria-hidden="true" className="font-black leading-none text-sky-300" style={{ fontSize: 'clamp(2.5rem, 5vw, 64px)' }}>
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="font-medium uppercase text-mist" style={{ fontSize: 'clamp(1.15rem, 1.8vw, 1.5rem)' }}>
              {step.name}
            </h3>
            <p className="font-light leading-relaxed text-mist/80">{step.description}</p>
          </FadeIn>
        ))}
      </ol>

      <div className="mt-12 flex justify-center md:mt-16">
        <ContactButton href={whatsappLink()} external whatsapp>
          Pedir orçamento
        </ContactButton>
      </div>
    </section>
  );
}
