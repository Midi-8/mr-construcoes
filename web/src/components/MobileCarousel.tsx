'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

type Props = {
  className: string;
  count: number;
  initialIndex?: number;
  as?: 'div' | 'dl';
  children: ReactNode;
};

/**
 * Em desktop comporta-se exatamente como a grelha/lista original (`className`).
 * Em mobile (<= 900px) transforma-se num carrossel centrado com deslize e setas esquerda/direita.
 */
export function MobileCarousel({ className, count, initialIndex = 0, as = 'div', children }: Props) {
  const trackRef = useRef<HTMLDivElement & HTMLDListElement>(null);
  const start = Math.min(Math.max(0, initialIndex), Math.max(0, count - 1));
  const [active, setActive] = useState(start);

  const centerItem = (index: number, behavior: ScrollBehavior = 'smooth') => {
    const track = trackRef.current;
    if (!track) return;
    const item = track.children[index] as HTMLElement | undefined;
    if (!item) return;
    const left = item.offsetLeft - (track.clientWidth - item.clientWidth) / 2;
    track.scrollTo({ left: Math.max(0, left), behavior });
    setActive(index);
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const mq = matchMedia('(max-width: 900px)');
    const initCenter = () => {
      if (mq.matches) centerItem(start, 'instant');
    };
    initCenter();

    let raf = 0;
    const onScroll = () => {
      if (!mq.matches || raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const mid = track.scrollLeft + track.clientWidth / 2;
        let best = 0;
        let bestDist = Infinity;
        for (let i = 0; i < track.children.length; i++) {
          const el = track.children[i] as HTMLElement;
          const dist = Math.abs(el.offsetLeft + el.clientWidth / 2 - mid);
          if (dist < bestDist) {
            bestDist = dist;
            best = i;
          }
        }
        setActive(best);
      });
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    mq.addEventListener('change', initCenter);
    return () => {
      track.removeEventListener('scroll', onScroll);
      mq.removeEventListener('change', initCenter);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [start]);

  const step = (dir: -1 | 1) => {
    const next = (active + dir + count) % count;
    centerItem(next, 'smooth');
  };

  const Tag = as;

  return (
    <div className="mcar">
      <Tag ref={trackRef} className={`${className} mcar-track`}>
        {children}
      </Tag>
      <div className="mcar-ctrl" aria-hidden="true">
        <button type="button" className="mcar-btn" onClick={() => step(-1)} tabIndex={-1} aria-label="Anterior">
          <svg className="ico" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" /></svg>
        </button>
        <div className="mcar-dots">
          {Array.from({ length: count }, (_, i) => (
            <button
              key={i}
              type="button"
              tabIndex={-1}
              className={i === active ? 'is-on' : undefined}
              onClick={() => centerItem(i, 'smooth')}
              aria-label={`${i + 1} / ${count}`}
            />
          ))}
        </div>
        <button type="button" className="mcar-btn" onClick={() => step(1)} tabIndex={-1} aria-label="Seguinte">
          <svg className="ico" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" /></svg>
        </button>
      </div>
    </div>
  );
}
