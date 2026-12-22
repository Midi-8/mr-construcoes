import Image, { type StaticImageData } from 'next/image';
import type { ReactNode } from 'react';

/** Título em que cada palavra sobe de trás de uma máscara. */
export function Title({ as: Tag = 'h2', className = '', enter = false, children }: { as?: 'h1' | 'h2'; className?: string; enter?: boolean; children: string }) {
  return (
    <Tag className={`title ${className}${enter ? ' enter' : ''}`} data-rv={enter ? undefined : ''}>
      {children.split(' ').map((word, i) => (
        <span key={i}><span className="w"><span style={{ '--i': i } as React.CSSProperties}>{word}</span></span>{' '}</span>
      ))}
    </Tag>
  );
}

// `sizes` conta com o corte e com a ampliação de 12% da deriva; menos do que isso deixa a fotografia desfocada.
type PhotoProps = { src: StaticImageData; alt: string; ratio?: string; sizes: string; className?: string; caption?: string; priority?: boolean; position?: string };

export function Photo({ src, alt, ratio, sizes, className = '', caption, priority, position }: PhotoProps) {
  return (
    <figure className={`photo ${className}`}>
      <div className={`frame drift${priority ? ' enter' : ''}`} data-rv={priority ? undefined : ''} style={{ aspectRatio: ratio }}>
        <Image src={src} alt={alt} sizes={sizes} preload={priority} style={{ objectPosition: position }} />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/** Abertura de página: faixa na cor da área, com fotografia ou painel a sobrepor o fundo. */
export function Opener({ as, title, lead, actions, children, className = '' }: { as?: 'h1' | 'h2'; title: string; lead?: string; actions?: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <div className={`opener ${className}`}>
      <Title as={as} enter={as === 'h1'}>{title}</Title>
      <div className="opener-text">
        {lead && <p className="lead">{lead}</p>}
        {actions}
      </div>
      {children && <div className="opener-side">{children}</div>}
    </div>
  );
}
