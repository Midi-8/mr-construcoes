'use client';

import Image, { type StaticImageData } from 'next/image';
import { useEffect, useRef, useState } from 'react';

export type Work = { src: StaticImageData; name: string; place: string };
type Labels = { dialog: string; close: string; prev: string; next: string };

/** Faixa contínua: anda sozinha, para com o rato ou o teclado em cima, arrasta-se com rato, dedo ou trackpad. */
function Rail({ items, speed, big, near, open }: { items: Work[]; speed: number; big?: boolean; near: boolean; open: (work: Work) => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const row = ref.current!;
    const track = row.firstElementChild as HTMLElement;
    const auto = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : speed;
    let x = 0, half = 0, pace = auto, push = 0, hover = false, frame = 0, last = 0, lastY = scrollY;
    let drag: { id: number; startX: number; lastX: number; vel: number } | null = null;
    let moved = false;

    const move = (dx: number) => {
      if (!half) return;
      x = (((x + dx) % half) + half) % half;
      track.style.transform = `translate3d(${(-x).toFixed(2)}px,0,0)`;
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
    row.addEventListener('pointerenter', (e) => { hover = e.pointerType === 'mouse'; }, on);
    row.addEventListener('pointerleave', () => { hover = false; }, on);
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
        row.setPointerCapture(e.pointerId);
      }
      const dx = drag.lastX - e.clientX;
      drag.lastX = e.clientX;
      drag.vel = drag.vel * 0.62 + dx * 0.38;
      if (moved) move(dx);
    }, on);
    const drop = () => {
      if (drag && moved) push = drag.vel * 12;
      drag = null;
    };
    row.addEventListener('pointerup', drop, on);
    row.addEventListener('pointercancel', drop, on);
    // Largar depois de arrastar não abre a fotografia.
    row.addEventListener('click', (e) => { if (moved && e.detail) e.stopPropagation(); }, { capture: true, ...on });
    row.addEventListener('wheel', (e) => {
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
      if (!delta) return;
      e.preventDefault();
      push += delta;
    }, { passive: false, ...on });
    addEventListener('scroll', () => {
      const dy = scrollY - lastY;
      lastY = scrollY;
      if (auto && !hover && !drag && Math.abs(dy) < 220) push += dy * 0.16 * Math.sign(auto);
    }, { passive: true, ...on });

    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      seen.disconnect();
      off.abort();
    };
  }, [speed]);

  return (
    <div ref={ref} className={big ? 'rail rail--big' : 'rail'}>
      <ul>
        {/* A segunda metade repete a primeira para a faixa não ter fim. */}
        {[...items, ...items].map((work, i) => (
          <li key={i} aria-hidden={i >= items.length || undefined}>
            <button type="button" tabIndex={i >= items.length ? -1 : undefined} onClick={() => open(work)}>
              <Image src={work.src} alt="" sizes={big ? '(max-width: 900px) 94vw, 69vw' : '(max-width: 900px) 72vw, 36vw'} loading={near ? 'eager' : 'lazy'} draggable={false} />
              <span className="rail-cap"><b>{work.name}</b> <span>{work.place}</span></span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Works({ rows, labels }: { rows: [Work[], Work[]]; labels: Labels }) {
  const wall = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [near, setNear] = useState(false);
  const [at, setAt] = useState<number | null>(null);
  const items = rows.flat();
  const go = (step: number) => setAt((i) => ((i ?? 0) + step + items.length) % items.length);
  const open = (work: Work) => { setAt(items.indexOf(work)); dialog.current?.showModal(); };
  const current = at === null ? null : items[at];

  // As fotografias fora do ecrã têm de estar prontas antes de a faixa as trazer.
  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: '900px 0px' });
    io.observe(wall.current!);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <div ref={wall} className="wall">
        <Rail items={rows[0]} speed={0.44} big near={near} open={open} />
        <Rail items={rows[1]} speed={-0.4} near={near} open={open} />
      </div>
      <dialog
        ref={dialog}
        className="lb"
        aria-label={labels.dialog}
        onClose={() => setAt(null)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onKeyDown={(e) => { if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1); }}
      >
        {current && (
          <>
            <Image key={current.src.src} src={current.src} alt={`${current.name}, ${current.place}`} sizes="92vw" />
            <div className="lb-bar">
              <p aria-live="polite"><b>{current.name}</b> {current.place}</p>
              <button type="button" aria-label={labels.prev} onClick={() => go(-1)}><svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5M11 5l-7 7 7 7" /></svg></button>
              <span>{at! + 1} / {items.length}</span>
              <button type="button" aria-label={labels.next} onClick={() => go(1)}><svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7" /></svg></button>
              <button type="button" aria-label={labels.close} onClick={() => dialog.current?.close()}><svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg></button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
