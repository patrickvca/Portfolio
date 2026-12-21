import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Github, Play } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import SectionHeading from '../components/SectionHeading';
import { catalog, catalogFilters } from '../data';

type FilterId = (typeof catalogFilters)[number]['id'];

function linkIcon(href: string) {
  if (href.includes('youtu')) return Play;
  if (href.includes('github.com')) return Github;
  return ArrowUpRight;
}

// Catálogo com os demais projetos, filtrável por categoria.
export default function CatalogSection() {
  const [filter, setFilter] = useState<FilterId>('todos');
  const reduce = useReducedMotion();
  const visible = filter === 'todos' ? catalog : catalog.filter((project) => project.category === filter);

  return (
    <section id="catalogo" className="relative z-10 bg-ink px-5 py-20 sm:px-8 md:px-10 md:py-28">
      <SectionHeading
        eyebrow="Catálogo"
        title="Mais projetos"
        text="Sites, aplicativos e automações que desenvolvi. Filtre por tipo e veja cada um funcionando."
      />

      <FadeIn className="mx-auto mb-10 flex max-w-6xl flex-wrap justify-center gap-3" y={16}>
        <div role="group" aria-label="Filtrar projetos por tipo" className="flex flex-wrap justify-center gap-3">
          {catalogFilters.map((item) => {
            const active = filter === item.id;
            const count = item.id === 'todos' ? catalog.length : catalog.filter((project) => project.category === item.id).length;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(item.id)}
                className={
                  'inline-flex items-center gap-2 rounded-full border-2 px-5 py-2 text-sm font-medium uppercase tracking-widest transition-colors duration-200 ' +
                  (active ? 'border-mist bg-mist text-ink' : 'border-mist/30 text-mist hover:border-mist')
                }
              >
                {item.label}
                <span className={active ? 'text-ink/60' : 'text-mist/50'}>{count}</span>
              </button>
            );
          })}
        </div>
      </FadeIn>

      <motion.ul layout={!reduce} className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project) => (
            <motion.li
              key={project.id}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col overflow-hidden rounded-[32px] border-2 border-mist/30 transition-colors duration-200 hover:border-mist"
            >
              <img src={project.image} alt={project.alt} loading="lazy" className="aspect-[16/10] w-full object-cover" />
              <div className="flex flex-1 flex-col gap-3 p-6">
                <p className="text-xs font-medium uppercase tracking-widest text-sky-300/80">{project.tag}</p>
                <h3 className="font-medium uppercase leading-tight text-mist" style={{ fontSize: 'clamp(1.2rem, 1.8vw, 1.5rem)' }}>
                  {project.name}
                </h3>
                <p className="flex-1 font-light leading-relaxed text-mist/80">{project.description}</p>
                <div className="mt-2 flex flex-wrap gap-x-6 gap-y-3">
                  {project.links.map((link) => {
                    const Icon = linkIcon(link.href);
                    return (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener"
                        className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-sky-300 transition-colors duration-200 hover:text-white"
                      >
                        <Icon size={18} aria-hidden="true" />
                        {link.label}
                        <span className="sr-only"> de {project.name} (abre em nova aba)</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  );
}
