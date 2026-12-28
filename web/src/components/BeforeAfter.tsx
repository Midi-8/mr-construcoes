'use client';

import Image from 'next/image';
import { useRef, useState, type PointerEvent } from 'react';
import before from '@/img/casa-famalicao-antes.webp';
import after from '@/img/casa-famalicao-depois.webp';

type Props = {
  label: string;
  beforeLabel: string;
  afterLabel: string;
  caption?: string;
};

export function BeforeAfter({ label, beforeLabel, afterLabel, caption }: Props) {
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const beforeTagRef = useRef<HTMLSpanElement>(null);
  const afterTagRef = useRef<HTMLSpanElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const currentRef = useRef(50);

  const paint = (next: number) => {
    currentRef.current = next;
    boxRef.current?.style.setProperty('--pos', `${next}%`);
    beforeTagRef.current?.classList.toggle('is-hidden', next < 18);
    afterTagRef.current?.classList.toggle('is-hidden', next > 82);
    if (inputRef.current) inputRef.current.value = String(Math.round(next));
  };

  const follow = (e: PointerEvent<HTMLDivElement>) => {
    if (e.type === 'pointerdown') {
      e.currentTarget.setPointerCapture(e.pointerId);
      setDragging(true);
    } else if (!e.currentTarget.hasPointerCapture(e.pointerId)) {
      return;
    }
    const box = e.currentTarget.getBoundingClientRect();
    const next = Math.min(98, Math.max(2, ((e.clientX - box.left) / box.width) * 100));
    paint(next);
  };

  const release = () => {
    setDragging(false);
    setPos(Math.round(currentRef.current));
  };

  return (
    <figure className="ba-fig">
      <div
        ref={boxRef}
        className={`ba${dragging ? ' is-dragging' : ''}`}
        data-rv=""
        style={{ '--pos': `${pos}%` } as React.CSSProperties}
        onPointerDown={follow}
        onPointerMove={follow}
        onPointerUp={release}
        onPointerCancel={release}
      >
        <Image src={after} alt="" sizes="(max-width: 900px) 170vw, 90vw" draggable={false} />
        <Image className="ba-before" src={before} alt="" sizes="(max-width: 900px) 170vw, 90vw" draggable={false} />
        <span ref={beforeTagRef} className={`ba-tag ba-tag--before${pos < 18 ? ' is-hidden' : ''}`} aria-hidden="true">{beforeLabel}</span>
        <span ref={afterTagRef} className={`ba-tag ba-tag--after${pos > 82 ? ' is-hidden' : ''}`} aria-hidden="true">{afterLabel}</span>
        <input
          ref={inputRef}
          type="range"
          min={2}
          max={98}
          defaultValue={Math.round(pos)}
          aria-label={label}
          onChange={(e) => {
            const next = Number(e.target.value);
            paint(next);
            setPos(next);
          }}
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
