import { Fragment } from 'react';
import FadeIn from '../components/FadeIn';
import { intro } from '../data';

// Frase de apresentação logo abaixo do hero; cada área leva aos projetos daquele tipo.
export default function IntroSection() {
  const last = intro.links.length - 1;
  return (
    <section aria-label="O que eu faço" className="px-6 pb-4 pt-20 sm:pt-24 md:px-10 md:pt-28">
      <FadeIn delay={0} y={30}>
        <p
          className="mx-auto max-w-5xl text-center font-light uppercase leading-snug tracking-wide text-mist"
          style={{ fontSize: 'clamp(1.35rem, 3.4vw, 3rem)' }}
        >
          {intro.before}{' '}
          {intro.links.map((link, index) => (
            <Fragment key={link.href}>
              <a
                href={link.href}
                className="font-medium text-sky-300 underline decoration-sky-300/40 decoration-2 underline-offset-[0.18em] transition-colors duration-200 hover:text-white hover:decoration-white"
              >
                {link.label}
              </a>
              {index < last - 1 ? ', ' : index === last - 1 ? ' e ' : ' '}
            </Fragment>
          ))}
          {intro.after}
        </p>
      </FadeIn>
    </section>
  );
}
