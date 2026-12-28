'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter, useSelectedLayoutSegment } from 'next/navigation';
import { areaOf, BASE } from '@/lib/site';
import type { Lang } from '@/lib/i18n';
import { SKETCHES } from './sketches';

const EASE = 'cubic-bezier(.7,0,.2,1)';
/** Tempo desde o clique até o desenho estar completo. */
const DRAWN = 1000;

const pageOf = (pathname: string) => pathname.slice(BASE.length).replace(/^\/(en|de)(?=\/|$)/, '').replace(/\//g, '');
const sketchOf = (page: string) =>
  page === '' || page === 'sobre-nos' ? SKETCHES.empresa : page in SKETCHES ? SKETCHES[page as keyof typeof SKETCHES] : SKETCHES.documento;

/** Mudança de página: um retângulo na cor da área sobe, o desenho dessa área é riscado, o conteúdo troca, o retângulo sai. */
export function Curtain({ lang, names }: { lang: Lang; names: Record<string, string> }) {
  const router = useRouter();
  const segment = useSelectedLayoutSegment();
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(0);
  const guard = useRef(0);
  const [to, setTo] = useState<string | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!started.current || !el) return;
    clearTimeout(guard.current);
    const done = () => { started.current = 0; setTo(null); };
    el.animate([{ transform: 'none' }, { transform: 'translateY(-100%)' }], {
      duration: 650, delay: Math.max(120, started.current + DRAWN - performance.now()), easing: EASE, fill: 'both'
    }).finished.then(done, done);
  }, [segment, lang]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = ref.current;
      const link = (e.target as Element).closest?.('a');
      if (!el || !link || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (link.target || link.origin !== location.origin) return;
      const page = pageOf(link.pathname);
      if (page === pageOf(location.pathname)) return;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      // O Link do Next.js não navega quando o clique já foi cancelado.
      e.preventDefault();
      if (started.current) return;
      started.current = performance.now();
      const url = (link.pathname.slice(BASE.length) || '/') + link.hash;
      setTo(page);
      router.prefetch(url);
      el.animate([{ transform: 'translateY(100%)' }, { transform: 'none' }], {
        duration: 480, easing: EASE, fill: 'both'
      }).finished.then(() => {
        router.push(url);
        guard.current = window.setTimeout(() => location.assign(BASE + url), 6000);
      });
    };
    addEventListener('click', onClick, true);
    return () => removeEventListener('click', onClick, true);
  }, [router]);

  return (
    <div ref={ref} className={`curtain ${areaOf(to ?? '')}`} aria-hidden="true">
      {to !== null && (
        <>
          <svg viewBox="0 0 600 420">
            {sketchOf(to).map((d, i, all) => <path key={i} d={d} pathLength={1} style={{ animationDelay: `${150 + (i / all.length) * 400}ms` }} />)}
          </svg>
          <span>{names[to]}</span>
        </>
      )}
    </div>
  );
}
