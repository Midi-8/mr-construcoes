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

export const WhatsAppIcon = ({ size }: { size: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
);
