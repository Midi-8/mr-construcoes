'use client';

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';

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
export function MobileCarousel({ className, count, initialIndex, as = 'div', children }: Props) {
  const trackRef = useRef<HTMLDivElement & HTMLDListElement>(null);
  const lockRef = useRef(0);
  const midIndex = Math.floor((Math.max(1, count) - 1) / 2);
  const start = Math.min(Math.max(0, initialIndex ?? midIndex), Math.max(0, count - 1));
  const [active, setActive] = useState(start);

  const centerItem = (index: number, behavior: ScrollBehavior = 'smooth') => {
    const track = trackRef.current;
    if (!track) return;
    const item = track.children[index] as HTMLElement | undefined;
    if (!item) return;
    const trackRect = track.getBoundingClientRect();
    const itemRect = item.getBoundingClientRect();
    const left = Math.max(0, track.scrollLeft + (itemRect.left - trackRect.left) - (trackRect.width - itemRect.width) / 2);
    setActive(index);
    if (behavior === 'smooth') {
      lockRef.current = performance.now() + 550;
      track.scrollTo({ left, behavior: 'smooth' });
    } else {
      lockRef.current = performance.now() + 120;
      track.scrollLeft = left;
    }
  };

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (matchMedia('(max-width: 900px)').matches) {
      centerItem(start, 'instant');
    }
  }, [start]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const mq = matchMedia('(max-width: 900px)');
    let initRaf = 0;
    const initCenter = () => {
      if (!mq.matches) return;
      cancelAnimationFrame(initRaf);
      initRaf = requestAnimationFrame(() => centerItem(start, 'instant'));
    };
    initCenter();

    let raf = 0;
    const onScroll = () => {
      if (!mq.matches || raf || performance.now() < lockRef.current) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (performance.now() < lockRef.current) return;
        const trackRect = track.getBoundingClientRect();
        const mid = trackRect.left + trackRect.width / 2;
        let best = 0;
        let bestDist = Infinity;
        for (let i = 0; i < track.children.length; i++) {
          const r = (track.children[i] as HTMLElement).getBoundingClientRect();
          const dist = Math.abs(r.left + r.width / 2 - mid);
          if (dist < bestDist) {
            bestDist = dist;
            best = i;
          }
        }
        setActive(best);
      });
    };

    const onScrollEnd = () => {
      lockRef.current = 0;
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    track.addEventListener('scrollend', onScrollEnd, { passive: true });
    mq.addEventListener('change', initCenter);
    return () => {
      cancelAnimationFrame(initRaf);
      track.removeEventListener('scroll', onScroll);
      track.removeEventListener('scrollend', onScrollEnd);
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
