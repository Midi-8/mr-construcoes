'use client';

import Image, { type StaticImageData } from 'next/image';
import { useEffect, useRef, useState } from 'react';

export type Work = {
  src: StaticImageData;
  name: string;
  place: string;
  category: string;
  year: string;
  area: string;
  desc: string;
  scope: string;
  position?: string;
};

type Size = 'big' | 'mid' | 'small';
const RAIL: Record<Size, { cls: string; sizes: string }> = {
  big: { cls: 'rail rail--big', sizes: '(max-width: 900px) 92vw, 78vw' },
  mid: { cls: 'rail rail--mid', sizes: '(max-width: 900px) 78vw, 44vw' },
  small: { cls: 'rail', sizes: '(max-width: 900px) 64vw, 33vw' }
};

type Labels = {
  dialog: string;
  close: string;
  prev: string;
  next: string;
  location: string;
  sectorLabel: string;
  sector: string;
  categoryLabel: string;
  scopeLabel: string;
  yearLabel: string;
  areaLabel: string;
};

/** Faixa contínua: anda sozinha, para com o rato ou o teclado em cima, arrasta-se com rato, dedo ou trackpad. */
type Slot = Work | null;

function Rail({ items, speed, size, open }: { items: Slot[]; speed: number; size: Size; open: (work: Work) => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const row = ref.current!;
    const track = row.firstElementChild as HTMLElement;
    const auto = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : speed;
    let x = 0, half = 0, pace = auto, push = 0, hover = false, frame = 0, last = 0, lastY = scrollY;
    let drag: { id: number; startX: number; lastX: number; vel: number } | null = null;
    let moved = false;
    let hoveredBtn: HTMLButtonElement | null = null;
    let pointerX = -1, pointerY = -1, hasPointer = false;

    const setHoveredBtn = (next: HTMLButtonElement | null) => {
      if (next === hoveredBtn) return;
      hoveredBtn?.classList.remove('is-hover');
      hoveredBtn = next;
      hoveredBtn?.classList.add('is-hover');
    };

    const syncHover = () => {
      if (!hasPointer) return;
      if (drag && moved) {
        setHoveredBtn(null);
        return;
      }
      const r = row.getBoundingClientRect();
      if (pointerX < r.left || pointerX > r.right || pointerY < r.top || pointerY > r.bottom) {
        hover = false;
        setHoveredBtn(null);
        return;
      }
      const el = document.elementFromPoint(pointerX, pointerY);
      // Ignora quando um modal (<dialog>) ou menu está por cima da faixa.
      const btn = el?.closest('button');
      const valid = btn && row.contains(btn) ? (btn as HTMLButtonElement) : null;
      hover = !!valid;
      setHoveredBtn(valid);
    };

    const initBtn = row.querySelector<HTMLButtonElement>('button:hover');
    if (initBtn) {
      hover = true;
      setHoveredBtn(initBtn);
    }

    const move = (dx: number) => {
      if (!half) return;
      x = (((x + dx) % half) + half) % half;
      track.style.transform = `translate3d(${(-x).toFixed(2)}px,0,0)`;
      if (hasPointer) syncHover();
    };
    const tick = (now: number) => {
      const dt = Math.min(36, now - (last || now)) / 16.667;
      last = now;
      if (!drag) {
        const paused = hover || row.querySelector(':focus-visible');
        pace += ((paused ? 0 : auto) - pace) * Math.min(1, 0.08 * dt);
        const pull = push * Math.min(1, 0.13 * dt);
        push -= pull;
        const step = pace * dt + pull;
        if (Math.abs(step) > 0.001) move(step);
      }
      frame = requestAnimationFrame(tick);
    };

    const size = new ResizeObserver(() => { half = track.scrollWidth / 2; move(0); });
    size.observe(track);
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    }, { rootMargin: '140px 0px' });
    seen.observe(row);

    const off = new AbortController();
    const on = { signal: off.signal };
    addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      pointerX = e.clientX;
      pointerY = e.clientY;
      hasPointer = true;
      syncHover();
    }, { passive: true, ...on });
    row.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse') return;
      pointerX = e.clientX;
      pointerY = e.clientY;
      hasPointer = true;
      syncHover();
    }, on);
    row.addEventListener('pointerleave', () => {
      hover = false;
      setHoveredBtn(null);
    }, on);
    document.addEventListener('mouseleave', () => {
      hasPointer = false;
      hover = false;
      setHoveredBtn(null);
    }, on);
    row.addEventListener('pointerdown', (e) => {
      if (e.button) return;
      moved = false;
      push = 0;
      drag = { id: e.pointerId, startX: e.clientX, lastX: e.clientX, vel: 0 };
    }, on);
    row.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (!moved && Math.abs(e.clientX - drag.startX) > 6) {
        moved = true;
        setHoveredBtn(null);
        row.setPointerCapture(e.pointerId);
      }
      const dx = drag.lastX - e.clientX;
      drag.lastX = e.clientX;
      drag.vel = drag.vel * 0.62 + dx * 0.38;
      if (moved) move(dx);
    }, on);
    const drop = (e: PointerEvent) => {
      if (drag && moved) push = drag.vel * 12;
      drag = null;
      if (e.pointerType === 'mouse') {
        pointerX = e.clientX;
        pointerY = e.clientY;
        hasPointer = true;
        syncHover();
      }
    };
    row.addEventListener('pointerup', drop, on);
    row.addEventListener('pointercancel', drop, on);
    // Largar depois de arrastar não abre a fotografia.
    row.addEventListener('click', (e) => { if (moved && e.detail) e.stopPropagation(); }, { capture: true, ...on });
    row.addEventListener('wheel', (e) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      hasPointer = true;
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
      if (!delta) return;
      e.preventDefault();
      push += delta;
      syncHover();
    }, { passive: false, ...on });
    addEventListener('scroll', () => {
      const dy = scrollY - lastY;
      lastY = scrollY;
      if (auto && !hover && !drag && Math.abs(dy) < 220) push += dy * 0.16 * Math.sign(auto);
      if (hasPointer) syncHover();
    }, { passive: true, ...on });

    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      seen.disconnect();
      off.abort();
      setHoveredBtn(null);
    };
  }, [speed]);

  return (
    <div ref={ref} className={RAIL[size].cls}>
      <ul>
        {/* A segunda metade repete a primeira para a faixa não ter fim. */}
        {[...items, ...items].map((work, i) => (
          <li key={i} aria-hidden={!work || i >= items.length || undefined}>
            {work ? (
              <button
                type="button"
                tabIndex={i >= items.length ? -1 : undefined}
                aria-label={`${work.name} — ${work.place}`}
                onClick={() => open(work)}
              >
                <Image src={work.src} alt="" sizes={RAIL[size].sizes} draggable={false} style={work.position ? { objectPosition: work.position } : undefined} />
                <span className="rail-cap" aria-hidden="true">
                  <span className="rail-cap-name">{work.name}</span>
                  <span className="rail-cap-sub">{work.category} · {work.place}</span>
                </span>
              </button>
            ) : (
              <div className="rail-slot">
                <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Works({ rows, labels }: { rows: [Slot[], Slot[], Slot[]]; labels: Labels }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [at, setAt] = useState<number | null>(null);
  const seen = new Set<string>();
  const items = rows.flat().filter((w): w is Work => w !== null && !seen.has(w.src.src) && !!seen.add(w.src.src));
  const go = (step: number) => setAt((i) => ((i ?? 0) + step + items.length) % items.length);
  const open = (work: Work) => {
    setAt(items.findIndex((w) => w.src.src === work.src.src));
    document.documentElement.classList.add('locked');
    dialog.current?.showModal();
  };
  const close = () => {
    dialog.current?.close();
  };
  const current = at === null ? null : items[at];

  return (
    <>
      <div className="wall">
        <Rail items={rows[0]} speed={0.68} size="big" open={open} />
        <Rail items={rows[1]} speed={-0.6} size="small" open={open} />
        <Rail items={rows[2]} speed={0.64} size="mid" open={open} />
      </div>
      <dialog
        ref={dialog}
        className="lb"
        aria-label={labels.dialog}
        onClose={() => {
          setAt(null);
          document.documentElement.classList.remove('locked');
        }}
        onClick={(e) => e.target === e.currentTarget && close()}
        onKeyDown={(e) => { if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1); }}
      >
        {current && (
          <div className="lb-sheet">
            <div className="lb-top">
              <div className="lb-nav">
                <button type="button" aria-label={labels.prev} onClick={() => go(-1)}>
                  <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5M11 5l-7 7 7 7" /></svg>
                </button>
                <span>{at! + 1} / {items.length}</span>
                <button type="button" aria-label={labels.next} onClick={() => go(1)}>
                  <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7" /></svg>
                </button>
              </div>
              <button type="button" className="lb-close" aria-label={labels.close} onClick={close}>
                <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
            </div>

            <div className="lb-split">
              <div className="lb-info" aria-live="polite">
                <h2>{current.name}</h2>
                <div className="lb-cols">
                  <p className="lb-desc">{current.desc}</p>
                  <dl className="lb-meta">
                    <div><dt>{labels.sectorLabel}:</dt> <dd>{labels.sector}</dd></div>
                    <div><dt>{labels.location}:</dt> <dd>{current.place}</dd></div>
                    <div><dt>{labels.categoryLabel}:</dt> <dd>{current.category}</dd></div>
                    <div><dt>{labels.scopeLabel}:</dt> <dd>{current.scope}</dd></div>
                    <div><dt>{labels.yearLabel}:</dt> <dd>{current.year}</dd></div>
                    <div><dt>{labels.areaLabel}:</dt> <dd>{current.area}</dd></div>
                  </dl>
                </div>
              </div>

              <div className="lb-media">
                <Image key={current.src.src} src={current.src} alt={`${current.name}, ${current.place}`} sizes="(max-width: 900px) 100vw, 56vw" />
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
