'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { CityId } from '@/lib/geo';
import { maquete, type Part } from '@/lib/maquetes';
import { path, tilt, type Point } from '@/lib/tilt';

export type City = { id: CityId; name: string; region?: string; at: Point; side: 1 | -1; labelWidth: number };

/** Espessura da laje, nas unidades do mapa, e tamanho das maquetes. */
const THICK = 30;
const SIZE = 0.56;

const pin = ([x, y]: Point) => path(([[-5, -5], [5, -5], [5, 5], [-5, 5]] as Point[]).map(([dx, dy]) => tilt([x + dx, y + dy]))) + 'Z';

const Parts = ({ parts }: { parts: Part[] }) =>
  parts.map(({ d, fill, stroke, width }, i) => <path key={i} d={d} fill={fill ?? 'none'} stroke={stroke ?? fill} strokeWidth={width ?? 0.3} />);

/** O que se mexe na maquete. Fica parado fora do ecrã e com movimento reduzido. */
function Work({ at }: { at: (second: number) => Part[] }) {
  const [second, setSecond] = useState(0);
  const group = useRef<SVGGElement>(null);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0, last = 0, clock = 0;
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - last < 30) return;
      clock += Math.min(now - last, 100) / 1000;
      last = now;
      setSecond(clock);
    };
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    seen.observe(group.current!.ownerSVGElement!);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return <g ref={group} className="site-work"><Parts parts={at(second)} /></g>;
}

/** Lista de cidades e mapa em 3D. Na cidade ativa sobe da terra a maquete de uma obra em curso. As coordenadas vêm calculadas do servidor. */
export function CityMap({ cities, land }: { cities: City[]; land: Point[] }) {
  const [active, setActive] = useState(cities[0].id);
  const city = cities.find((c) => c.id === active)!;
  const site = maquete(active, city.at, SIZE);
  const top = land.map((p) => tilt(p));
  const base = land.map((p) => tilt(p, -THICK));

  const label = (c: City, x: number, y: number) => (
    <>
      <rect className="pin-label" x={x.toFixed(1)} y={y.toFixed(1)} width={c.labelWidth} height={24} />
      <text x={(x + c.labelWidth / 2).toFixed(1)} y={(y + 16.6).toFixed(1)} textAnchor="middle">{c.name}</text>
    </>
  );

  return (
    <div className="map">
      <ul className="cities">
        {cities.map((c) => (
          <li key={c.id}>
            <button type="button" aria-pressed={c.id === active} onClick={() => setActive(c.id)} onMouseEnter={() => setActive(c.id)}>
              <b>{c.name}</b>{c.region && <span>{c.region}</span>}
            </button>
          </li>
        ))}
      </ul>
      {/* A lista ao lado diz o mesmo que o mapa. */}
      <svg className="map-svg" viewBox="-276 -223 494 515" aria-hidden="true">
        {/* Os lados de trás ficam tapados pelo topo, desenhado a seguir. */}
        {top.slice(1).map((b, i) => {
          const a = top[i];
          const light = 66 + (14 * (b[1] - a[1])) / Math.hypot(b[0] - a[0], b[1] - a[1]);
          const color = `hsl(220 7% ${light.toFixed(0)}%)`;
          return <path key={i} d={path([a, b, base[i + 1], base[i]]) + 'Z'} fill={color} stroke={color} strokeWidth={0.6} />;
        })}
        <path className="map-land" d={path(top) + 'Z'} />
        {cities.filter((c) => c.id !== active).map((c) => {
          const [x, y] = tilt(c.at);
          return (
            <g key={c.id} className="pin" onClick={() => setActive(c.id)}>
              <path className="pin-dot" d={pin(c.at)} />
              {label(c, c.side > 0 ? x + 10 : x - 10 - c.labelWidth, y - 12)}
            </g>
          );
        })}
        <g key={active} className="site" style={{ '--rise': `${site.rise}px` } as CSSProperties}>
          <clipPath id="ground"><path d={site.clip} /></clipPath>
          <path className="site-hole" d={site.hole} />
          <g clipPath="url(#ground)">
            <g className="site-model">
              <Parts parts={site.parts} />
              <Work at={site.work} />
            </g>
          </g>
          <g className="pin pin--on">{label(city, site.foot[0] - city.labelWidth / 2, site.foot[1] + 6)}</g>
        </g>
      </svg>
    </div>
  );
}
