import { geoMercator } from 'd3-geo';
import type { Lang } from './i18n';
import type { Point } from './tilt';

export type CityId = 'hamburg' | 'berlin' | 'munich' | 'dusseldorf' | 'dortmund' | 'bremen';

export interface CityDef {
  id: CityId;
  lon: number;
  lat: number;
  names: Record<Lang, string>;
  /** Position on the map, centred on zero. */
  at: Point;
  /** Side of the pin where the label sits: 1 right, -1 left. */
  side: 1 | -1;
}

/** Simplified, faithful GeoJSON polygon ring of Germany ([longitude, latitude]), North up. */
const GERMANY_BORDER_LONLAT: [number, number][] = [
  [8.42, 54.92], [8.96, 54.90], [9.48, 54.83], [9.98, 54.56], [10.16, 54.36],
  [10.72, 54.38], [11.16, 54.44], [10.92, 54.02], [11.46, 53.96], [11.98, 54.18],
  [12.56, 54.44], [13.12, 54.46], [13.68, 54.56], [13.86, 54.18], [14.24, 53.92],
  [14.42, 53.28], [14.14, 52.86], [14.62, 52.42], [14.74, 51.92], [15.03, 51.28],
  [14.82, 50.87], [14.24, 50.88], [13.78, 50.74], [13.32, 50.58], [12.96, 50.42],
  [12.38, 50.28], [12.11, 50.32], [12.48, 49.76], [12.86, 49.38], [13.22, 49.08],
  [13.84, 48.77], [13.48, 48.54], [13.12, 48.24], [12.86, 48.02], [13.02, 47.62],
  [12.54, 47.72], [12.14, 47.68], [11.62, 47.52], [11.12, 47.42], [10.58, 47.54],
  [10.22, 47.27], [9.82, 47.52], [9.46, 47.64], [8.94, 47.68], [8.42, 47.58],
  [7.86, 47.56], [7.59, 47.59], [7.55, 48.12], [7.84, 48.58], [8.22, 48.98],
  [7.66, 49.05], [7.18, 49.14], [6.68, 49.18], [6.36, 49.47], [6.48, 49.84],
  [6.14, 50.14], [6.22, 50.56], [5.95, 50.94], [6.18, 51.42], [6.02, 51.84],
  [6.48, 51.88], [6.74, 51.96], [6.68, 52.32], [7.06, 52.66], [7.18, 53.22],
  [7.22, 53.52], [7.88, 53.68], [8.38, 53.62], [8.64, 53.86], [8.94, 53.94],
  [8.66, 54.36], [8.42, 54.92]
];

const PROJECTION = geoMercator().fitExtent([[-218, -288], [218, 288]], {
  type: 'Polygon',
  coordinates: [GERMANY_BORDER_LONLAT]
});

export const GERMANY: Point[] = GERMANY_BORDER_LONLAT.map((point) => PROJECTION(point)!);

const RAW_CITIES: Omit<CityDef, 'at'>[] = [
  {
    id: 'hamburg',
    lon: 9.9937,
    lat: 53.5511,
    names: { pt: 'Hamburgo', en: 'Hamburg', de: 'Hamburg' },
    side: 1
  },
  {
    id: 'berlin',
    lon: 13.4050,
    lat: 52.5200,
    names: { pt: 'Berlim', en: 'Berlin', de: 'Berlin' },
    side: 1
  },
  {
    id: 'munich',
    lon: 11.5820,
    lat: 48.1351,
    names: { pt: 'Munique', en: 'Munich', de: 'München' },
    side: 1
  },
  {
    id: 'dusseldorf',
    lon: 6.7735,
    lat: 51.2277,
    names: { pt: 'Düsseldorf', en: 'Düsseldorf', de: 'Düsseldorf' },
    side: -1
  },
  {
    id: 'dortmund',
    lon: 7.4653,
    lat: 51.5136,
    names: { pt: 'Dortmund', en: 'Dortmund', de: 'Dortmund' },
    side: 1
  },
  {
    id: 'bremen',
    lon: 8.8017,
    lat: 53.0793,
    names: { pt: 'Brémen', en: 'Bremen', de: 'Bremen' },
    side: -1
  }
];

/** Label box width: estimated Inter 500 13px text width + 12px each side */
export function labelWidth(label: string): number {
  let text = 0;
  for (const ch of label) {
    text += 'mM'.includes(ch) ? 11.5 : 'filrt'.includes(ch) ? 4.5 : ch !== ch.toLowerCase() ? 9.5 : 7.5;
  }
  return Math.round(text) + 24;
}

export const CITIES: CityDef[] = RAW_CITIES.map((c) => ({ ...c, at: PROJECTION([c.lon, c.lat])! }));
