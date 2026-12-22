'use client';

import { useState } from 'react';

export type City = { id: string; name: string; region?: string; x: number; y: number; dx: number; dy: number; labelWidth: number; arcs: string[] };

/** Lista de cidades e mapa com a mesma cidade ativa. As coordenadas vêm calculadas do servidor. */
export function CityMap({ cities, outline, width, height }: { cities: City[]; outline: string; width: number; height: number }) {
  const [active, setActive] = useState(cities[0].id);
  const city = cities.find((c) => c.id === active)!;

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
      <svg className="map-svg" viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
        <path className="map-land" d={outline} />
        <g key={active}>{city.arcs.map((d) => <path key={d} className="map-arc" d={d} pathLength={1} />)}</g>
        {cities.map((c) => {
          const size = c.id === active ? 12 : 8;
          const labelX = c.x + c.dx - (c.dx > 0 ? 0 : c.labelWidth);
          return (
            <g key={c.id} className={c.id === active ? 'pin pin--on' : 'pin'} onClick={() => setActive(c.id)}>
              <line x1={c.x} y1={c.y} x2={c.x + c.dx} y2={c.y + c.dy} />
              <rect className="pin-dot" x={c.x - size / 2} y={c.y - size / 2} width={size} height={size} />
              <rect className="pin-label" x={labelX} y={c.y + c.dy - 12} width={c.labelWidth} height={24} />
              <text x={labelX + c.labelWidth / 2} y={c.y + c.dy + 4.6} textAnchor="middle">{c.name}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
