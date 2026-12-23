'use client';

import { useEffect } from 'react';
import { useSelectedLayoutSegment } from 'next/navigation';
import type { Lang } from '@/lib/i18n';

/** Fora do componente: a mudança de língua volta a montar a página toda. */
let shown: Lang | undefined;

/** Esconde só o que ainda está abaixo do ecrã e mostra-o quando lá chega. Ao mudar de língua, os títulos à vista voltam a entrar. Sem JavaScript nada fica escondido. */
export function Reveal({ lang }: { lang: Lang }) {
  const segment = useSelectedLayoutSegment();

  // Depois da abertura, carrega as restantes fotografias: num scroll rápido já lá estão.
  useEffect(() => {
    const load = () => document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((img) => { img.loading = 'eager'; });
    if (document.readyState === 'complete') load();
    else addEventListener('load', load, { once: true });
    return () => removeEventListener('load', load);
  }, [segment, lang]);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const switched = shown !== undefined && shown !== lang;
    shown = lang;
    const io = new IntersectionObserver(
      (entries) => entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        (target as HTMLElement).dataset.rv = 'in';
        io.unobserve(target);
      }),
      // Para cima não há limite: o que se salta num scroll rápido também aparece. Para baixo, começa antes de entrar no ecrã.
      { rootMargin: '99999px 0px 25% 0px' }
    );
    document.querySelectorAll<HTMLElement>('[data-rv]').forEach((el) => {
      const { top, bottom } = el.getBoundingClientRect();
      if (top < innerHeight) {
        if (switched && bottom > 0 && el.matches('.title')) el.dataset.rv = 'in';
        return;
      }
      el.dataset.rv = 'wait';
      io.observe(el);
    });
    return () => io.disconnect();
  }, [segment, lang]);

  return null;
}
