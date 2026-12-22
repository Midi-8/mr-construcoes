import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  buildGeodesicArc,
  CITIES,
  CITY_BY_ID,
  CityId,
  GERMANY_SVG_PATH,
  labelWidth,
  LangCode,
  MAP_H,
  MAP_W,
  UI_STRINGS
} from './germanyGeo';

function readInitialLang(): LangCode {
  const htmlLang = (document.documentElement.lang || 'pt').toLowerCase();
  if (htmlLang.startsWith('en')) return 'en';
  if (htmlLang.startsWith('de')) return 'de';
  return 'pt';
}

export const GermanyMap: React.FC = () => {
  const [activeCity, setActiveCity] = useState<CityId>('hamburg');
  const [hoveredCity, setHoveredCity] = useState<CityId | null>(null);
  const [lang, setLang] = useState<LangCode>(readInitialLang);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return;
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  // Bidirectional sync with host page city list & PT/EN/DE language switcher
  useEffect(() => {
    const onExternalCity = (e: Event) => {
      const id = (e as CustomEvent<string>).detail as CityId;
      if (id && CITY_BY_ID[id]) setActiveCity(id);
    };
    const onExternalLang = (e: Event) => {
      const l = (e as CustomEvent<string>).detail as LangCode;
      if (l === 'pt' || l === 'en' || l === 'de') setLang(l);
    };
    window.addEventListener('mr:city', onExternalCity);
    window.addEventListener('mr:lang', onExternalLang);
    return () => {
      window.removeEventListener('mr:city', onExternalCity);
      window.removeEventListener('mr:lang', onExternalLang);
    };
  }, []);

  const handleSelectCity = useCallback((id: CityId) => {
    setActiveCity(id);
    window.dispatchEvent(new CustomEvent('mr:map-city', { detail: id }));
  }, []);

  const activeObj = CITY_BY_ID[activeCity];
  const strings = UI_STRINGS[lang];

  const activeArcs = useMemo(
    () =>
      CITIES.filter((c) => c.id !== activeCity).map((target) => ({
        id: `${activeCity}-${target.id}`,
        d: buildGeodesicArc(activeObj, target)
      })),
    [activeCity, activeObj]
  );

  return (
    <div
      className="relative flex flex-col w-full h-[360px] sm:h-[430px] md:h-[620px] bg-transparent select-none"
      role="region"
      aria-label={strings.aria}
    >
      {/* Frameless Smooth 2D Architectural Map */}
      <div className="relative flex-1 w-full min-h-0 flex items-center justify-center py-1 sm:py-2">
        <div className="relative w-full h-full max-w-[330px] sm:max-w-[430px] md:max-w-[540px] flex items-center justify-center">
          <svg
            viewBox={`0 0 ${MAP_W} ${MAP_H}`}
            className="w-full h-full max-h-full overflow-visible"
          >
            <path
              d={GERMANY_SVG_PATH}
              fill="#E6E8EC"
              stroke="rgba(0,0,0,.35)"
              strokeWidth="1"
              aria-hidden="true"
            />

            {/* Arcs from the active city: one-off draw on selection */}
            <g aria-hidden="true">
              {activeArcs.map((arc) => (
                <motion.path
                  key={arc.id}
                  d={arc.d}
                  pathLength={1}
                  strokeDasharray="1"
                  fill="none"
                  stroke="#B84300"
                  strokeWidth="1.5"
                  initial={reducedMotion ? false : { strokeDashoffset: 1, opacity: 0 }}
                  animate={{ strokeDashoffset: 0, opacity: 1 }}
                  transition={{ duration: 0.55, ease: [0.22, 0.7, 0.1, 1] }}
                />
              ))}
            </g>

            {/* City markers + leader lines */}
            {CITIES.map((city) => {
              const isActive = city.id === activeCity;
              const isHov = city.id === hoveredCity;
              const [dx, dy] = city.offset;
              const lx = city.x + dx;
              const ly = city.y + dy;
              const size = isActive ? 12 : 8;

              return (
                <g key={`pin-${city.id}`}>
                  {/* Connector line between city marker and label */}
                  <line
                    x1={city.x}
                    y1={city.y}
                    x2={lx}
                    y2={ly}
                    stroke={isActive ? '#B84300' : '#1A1A1A'}
                    strokeOpacity={isActive ? 0.55 : isHov ? 0.42 : 0.22}
                    strokeWidth={isActive ? 1.1 : 0.85}
                  />

                  <rect
                    x={city.x - size / 2}
                    y={city.y - size / 2}
                    width={size}
                    height={size}
                    fill={isActive ? '#B84300' : '#1A1A1A'}
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                    className="cursor-pointer"
                    onClick={() => handleSelectCity(city.id)}
                    onMouseEnter={() => setHoveredCity(city.id)}
                    onMouseLeave={() => setHoveredCity(null)}
                  />
                </g>
              );
            })}

            {/* Interactive labels (no overlap in pt/en/de) */}
            {CITIES.map((city) => {
              const isActive = city.id === activeCity;
              const isHov = city.id === hoveredCity;
              const [dx, dy] = city.offset;
              const lx = city.x + dx;
              const ly = city.y + dy;
              const label = city.names[lang];
              const boxW = labelWidth(label);
              const boxH = 24;
              const boxX = city.align === 'right' ? lx : lx - boxW;
              const boxY = ly - boxH / 2;

              return (
                <g
                  key={`lbl-${city.id}`}
                  className="cursor-pointer"
                  onClick={() => handleSelectCity(city.id)}
                  onMouseEnter={() => setHoveredCity(city.id)}
                  onMouseLeave={() => setHoveredCity(null)}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isActive}
                  aria-label={label}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectCity(city.id);
                    }
                  }}
                >
                  <rect
                    x={boxX}
                    y={boxY}
                    width={boxW}
                    height={boxH}
                    fill={isActive ? '#B84300' : isHov ? '#FBEEE4' : '#FFFFFF'}
                    stroke={isActive || isHov ? '#B84300' : 'rgba(0,0,0,.3)'}
                    strokeWidth="1"
                  />
                  <text
                    x={boxX + boxW / 2}
                    y={boxY + boxH / 2 + 4.6}
                    textAnchor="middle"
                    fill={isActive ? '#FFFFFF' : '#1A1A1A'}
                    fontSize="13"
                    fontWeight="500"
                    fontFamily="Inter, -apple-system, BlinkMacSystemFont, sans-serif"
                  >
                    {label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

    </div>
  );
};
