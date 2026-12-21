import { ArrowUpRight, Play } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import SectionHeading from '../components/SectionHeading';
import { GhostButton } from '../components/Buttons';
import { clientProjects } from '../data';

function Detail({ label, children }: { label: string; children: string }) {
  return (
    <div>
      <dt className="text-xs font-medium uppercase tracking-widest text-sky-300">{label}</dt>
      <dd className="mt-1 font-light leading-relaxed text-mist/85">{children}</dd>
    </div>
  );
}

// Projetos em destaque como estudos de caso curtos, em grade de duas colunas.
export default function ProjectsSection() {
  return (
    <section id="projetos" className="relative z-10 scroll-mt-4 rounded-t-[40px] bg-ink px-5 py-20 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-28">
      <SectionHeading eyebrow="Destaques" title="Projetos em destaque" text="Trabalhos no ar para clientes e sistemas próprios prontos para adaptar ao seu negócio." />

      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
        {clientProjects.map((project, index) => (
          <FadeIn
            as="article"
            key={project.id}
            delay={index * 0.1}
            className="flex flex-col overflow-hidden rounded-[32px] border-2 border-mist/30 transition-colors duration-200 hover:border-mist sm:rounded-[40px]"
          >
            <img src={project.image} alt={project.alt} loading="lazy" className={`${project.square ? 'aspect-square' : 'aspect-[16/10]'} w-full object-cover`} />
            <div className="flex flex-1 flex-col gap-5 p-6 sm:p-8">
              <div className="flex flex-col gap-2">
                <p className="text-sm font-light uppercase tracking-widest text-mist/70">{project.tag}</p>
                <h3 className="font-medium uppercase leading-tight text-mist" style={{ fontSize: 'clamp(1.3rem, 2.2vw, 1.9rem)' }}>
                  {project.name}
                </h3>
              </div>
              <dl className="flex flex-1 flex-col gap-4">
                {project.challenge && <Detail label="O desafio">{project.challenge.charAt(0).toUpperCase() + project.challenge.slice(1)}</Detail>}
                <Detail label="O que entreguei">{project.delivered}</Detail>
                {project.result && <Detail label="Resultado">{project.result}</Detail>}
              </dl>
              <div>
                <GhostButton href={project.link.href} external>
                  {project.link.href.includes('youtu') ? <Play size={18} aria-hidden="true" /> : null}
                  {project.link.label}
                  {project.link.href.includes('youtu') ? null : <ArrowUpRight size={18} aria-hidden="true" />}
                </GhostButton>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
