'use client';

import Image from 'next/image';
import { useState, type PointerEvent } from 'react';
import before from '@/img/casa-famalicao-antes.webp';
import after from '@/img/casa-famalicao-depois.webp';

export function BeforeAfter({ label, caption }: { label: string; caption?: string }) {
  const [pos, setPos] = useState(50);

  const follow = (e: PointerEvent<HTMLDivElement>) => {
    if (e.type === 'pointerdown') e.currentTarget.setPointerCapture(e.pointerId);
    else if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const box = e.currentTarget.getBoundingClientRect();
    setPos(Math.min(98, Math.max(2, ((e.clientX - box.left) / box.width) * 100)));
  };

  return (
    <figure className="ba-fig">
      <div className="ba" data-rv="" style={{ '--pos': `${pos}%` } as React.CSSProperties} onPointerDown={follow} onPointerMove={follow}>
        <Image src={after} alt="" sizes="(max-width: 900px) 170vw, 90vw" draggable={false} />
        <Image className="ba-before" src={before} alt="" sizes="(max-width: 900px) 170vw, 90vw" draggable={false} />
        <input type="range" min={2} max={98} value={Math.round(pos)} aria-label={label} onChange={(e) => setPos(Number(e.target.value))} />
        <span className="ba-line" aria-hidden="true"><svg className="ico" viewBox="0 0 24 24"><path d="M8 6l-6 6 6 6M16 6l6 6-6 6" /></svg></span>
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
