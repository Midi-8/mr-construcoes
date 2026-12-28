import Image, { type StaticImageData } from 'next/image';
import { Fragment, type ReactNode } from 'react';

/** Título em que cada palavra sobe de trás de uma máscara. As palavras entre *asteriscos* ficam em itálico e chegam depois, a inclinar-se. Quebras `\n` criam uma nova linha no mesmo título. */
export function Title({ as: Tag = 'h2', className = '', enter = false, children }: { as?: 'h1' | 'h2' | 'p'; className?: string; enter?: boolean; children: string }) {
  let idx = 0;
  const lines = children.split('\n').map((line) =>
    line
      .split(/\*(.+?)\*/)
      .flatMap((part, i) => part.split(' ').filter(Boolean).map((text) => ({ text, Word: i % 2 ? ('em' as const) : ('span' as const), i: idx++ })))
  );
  return (
    <Tag className={`title ${className}${enter ? ' enter' : ''}`} data-rv={enter ? undefined : ''} style={{ '--n': idx } as React.CSSProperties}>
      {lines.map((words, li) => (
        <Fragment key={li}>
          {li > 0 && <br />}
          {words.map(({ text, Word, i }) => (
            <span key={i + text}><span className="w"><Word style={{ '--i': i } as React.CSSProperties}>{text}</Word></span>{' '}</span>
          ))}
        </Fragment>
      ))}
    </Tag>
  );
}

// `sizes` conta com o corte e com a ampliação de 12% da deriva; menos do que isso deixa a fotografia desfocada.
type PhotoProps = { src: StaticImageData; alt: string; ratio?: string; sizes: string; className?: string; priority?: boolean; position?: string };

export function Photo({ src, alt, ratio, sizes, className = '', priority, position }: PhotoProps) {
  return (
    <figure className={`photo ${className}`}>
      <div className={`frame drift${priority ? ' enter' : ''}`} data-rv={priority ? undefined : ''} style={{ aspectRatio: ratio }}>
        <Image src={src} alt={alt} sizes={sizes} preload={priority} style={{ objectPosition: position }} />
      </div>
    </figure>
  );
}

/** Espaço reservado para fotografia ainda por escolher. */
export function PhotoSlot({ ratio, className = '' }: { ratio: string; className?: string }) {
  return (
    <div className={`photo-slot ${className}`} style={{ aspectRatio: ratio }} aria-hidden="true">
      <svg className="ico" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg>
    </div>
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
