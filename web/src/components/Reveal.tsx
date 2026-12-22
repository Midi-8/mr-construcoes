'use client';

import { useEffect } from 'react';
import { useSelectedLayoutSegment } from 'next/navigation';

/** Esconde só o que ainda está abaixo do ecrã e mostra-o quando lá chega. Sem JavaScript nada fica escondido. */
export function Reveal() {
  const segment = useSelectedLayoutSegment();

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        (target as HTMLElement).dataset.rv = 'in';
        io.unobserve(target);
      }),
      { rootMargin: '0px 0px -12% 0px' }
    );
    document.querySelectorAll<HTMLElement>('[data-rv]').forEach((el) => {
      if (el.getBoundingClientRect().top < innerHeight * 0.9) return;
      el.dataset.rv = 'wait';
      io.observe(el);
    });
    return () => io.disconnect();
  }, [segment]);

  return null;
}
