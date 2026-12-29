'use client';

import Image from 'next/image';
import { useEffect, useRef, type PointerEvent } from 'react';
import before from '@/img/casa-famalicao-antes.webp';
import after from '@/img/casa-famalicao-depois.webp';

type Props = {
  label: string;
  beforeLabel: string;
  afterLabel: string;
  caption?: string;
};

export function BeforeAfter({ label, beforeLabel, afterLabel, caption }: Props) {
  const boxRef = useRef<HTMLDivElement>(null);
  const beforeTagRef = useRef<HTMLSpanElement>(null);
  const afterTagRef = useRef<HTMLSpanElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const currentRef = useRef(50);
  const targetRef = useRef(50);
  const rafRef = useRef(0);
  const lastRef = useRef(0);

  const apply = (next: number) => {
    currentRef.current = next;
    const box = boxRef.current;
    if (box) {
      box.style.setProperty('--pos', `${next}%`);
      const w = rectRef.current?.width ?? box.clientWidth;
      box.style.setProperty('--x', `${((next - 50) / 100) * w}px`);
    }
    beforeTagRef.current?.classList.toggle('is-hidden', next < 18);
    afterTagRef.current?.classList.toggle('is-hidden', next > 82);
  };

  const animate = (now: number) => {
    const dt = lastRef.current ? Math.min(32, now - lastRef.current) / 16.667 : 1;
    lastRef.current = now;
    const diff = targetRef.current - currentRef.current;
    if (Math.abs(diff) < 0.04) {
      apply(targetRef.current);
      if (inputRef.current) inputRef.current.value = String(Math.round(targetRef.current));
      rafRef.current = 0;
      lastRef.current = 0;
      return;
    }
    const factor = 1 - Math.exp(-0.32 * dt);
    apply(currentRef.current + diff * factor);
    rafRef.current = requestAnimationFrame(animate);
  };

  const seek = (next: number) => {
    targetRef.current = next;
    if (!rafRef.current) {
      lastRef.current = 0;
      rafRef.current = requestAnimationFrame(animate);
    }
  };

  useEffect(() => {
    const syncX = () => {
      rectRef.current = null;
      apply(currentRef.current);
    };
    syncX();
    addEventListener('resize', syncX, { passive: true });
    return () => {
      removeEventListener('resize', syncX);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const follow = (e: PointerEvent<HTMLDivElement>) => {
    if (e.type === 'pointerdown') {
      e.currentTarget.setPointerCapture(e.pointerId);
      rectRef.current = e.currentTarget.getBoundingClientRect();
      boxRef.current?.classList.add('is-dragging');
    } else if (!e.currentTarget.hasPointerCapture(e.pointerId)) {
      return;
    }
    const box = rectRef.current ?? e.currentTarget.getBoundingClientRect();
    const next = Math.min(98, Math.max(2, ((e.clientX - box.left) / box.width) * 100));
    seek(next);
  };

  const release = () => {
    boxRef.current?.classList.remove('is-dragging');
    rectRef.current = null;
    if (inputRef.current) inputRef.current.value = String(Math.round(targetRef.current));
  };

  return (
    <figure className="ba-fig">
      <div
        ref={boxRef}
        className="ba"
        data-rv=""
        style={{ '--pos': '50%' } as React.CSSProperties}
        onPointerDown={follow}
        onPointerMove={follow}
        onPointerUp={release}
        onPointerCancel={release}
      >
        <Image src={after} alt="" sizes="(max-width: 900px) 170vw, 90vw" draggable={false} />
        <Image className="ba-before" src={before} alt="" sizes="(max-width: 900px) 170vw, 90vw" draggable={false} />
        <span ref={beforeTagRef} className="ba-tag ba-tag--before" aria-hidden="true">{beforeLabel}</span>
        <span ref={afterTagRef} className="ba-tag ba-tag--after" aria-hidden="true">{afterLabel}</span>
        <input
          ref={inputRef}
          type="range"
          min={2}
          max={98}
          defaultValue={50}
          aria-label={label}
          onChange={(e) => seek(Number(e.target.value))}
        />
        <span className="ba-line" aria-hidden="true">
          <span className="ba-handle">
            <svg className="ico" viewBox="0 0 24 24"><path d="M9 7l-5 5 5 5M15 7l5 5-5 5" /></svg>
          </span>
        </span>
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
