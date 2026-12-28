'use client';

import Image from 'next/image';
import { useState, type PointerEvent } from 'react';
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

  const follow = (e: PointerEvent<HTMLDivElement>) => {
    if (e.type === 'pointerdown') {
      e.currentTarget.setPointerCapture(e.pointerId);
      setDragging(true);
    } else if (!e.currentTarget.hasPointerCapture(e.pointerId)) {
      return;
    }
    const box = e.currentTarget.getBoundingClientRect();
    setPos(Math.min(98, Math.max(2, ((e.clientX - box.left) / box.width) * 100)));
  };

  const release = () => setDragging(false);

  return (
    <figure className="ba-fig">
      <div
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
        <span className={`ba-tag ba-tag--before${pos < 18 ? ' is-hidden' : ''}`} aria-hidden="true">{beforeLabel}</span>
        <span className={`ba-tag ba-tag--after${pos > 82 ? ' is-hidden' : ''}`} aria-hidden="true">{afterLabel}</span>
        <input type="range" min={2} max={98} value={Math.round(pos)} aria-label={label} onChange={(e) => setPos(Number(e.target.value))} />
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
