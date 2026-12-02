import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';
import { projects } from '../data';

const TILE = 420 + 12;
const rowOne = projects.map((project) => project.image);
// A segunda linha repete os projetos em ordem inversa; certificados ficam na página própria.
const rowTwo = [...rowOne].reverse();

function Row({ list, rowRef }: { list: string[]; rowRef: RefObject<HTMLDivElement> }) {
  return (
    <div ref={rowRef} className="flex w-max gap-3" style={{ willChange: 'transform' }}>
      {[...list, ...list, ...list].map((src, index) => (
        <img key={index} src={src} alt="" loading="lazy" className="h-[270px] w-[420px] shrink-0 rounded-2xl object-cover" />
      ))}
    </div>
  );
}

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const rowOneRef = useRef<HTMLDivElement>(null);
  const rowTwoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const setOne = rowOne.length * TILE;
    const setTwo = rowTwo.length * TILE;
    const wrap = (value: number, size: number) => ((value % size) + size) % size;
    const SPEED = 40; // pixels por segundo de movimento automático
    let frame = 0;
    let drift = 0;
    let last = performance.now();

    const update = (now: number) => {
      // Limita o salto quando a aba volta de segundo plano.
      drift += (Math.min(now - last, 100) / 1000) * SPEED;
      last = now;
      if (rowOneRef.current && rowTwoRef.current) {
        // Só o tempo move a faixa: a rolagem da página não interfere na velocidade.
        const offset = drift - 200;
        // O deslocamento dá a volta dentro de uma cópia da lista, então a faixa nunca fica vazia.
        rowOneRef.current.style.transform = `translateX(${wrap(offset, setOne) - setOne}px)`;
        rowTwoRef.current.style.transform = `translateX(${-wrap(offset, setTwo)}px)`;
      }
      frame = requestAnimationFrame(update);
    };

    if (reduced) {
      // Quem pediu menos movimento no sistema vê a faixa parada.
      if (rowOneRef.current) rowOneRef.current.style.transform = `translateX(${-setOne}px)`;
      return;
    }

    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section ref={sectionRef} aria-hidden="true" className="flex flex-col gap-3 overflow-hidden bg-ink pb-10 pt-24 sm:pt-32 md:pt-40">
      <Row list={rowOne} rowRef={rowOneRef} />
      <Row list={rowTwo} rowRef={rowTwoRef} />
    </section>
  );
}
