export type Point = [x: number, y: number];

/** Inclinação da câmara: 0 é vista de cima. */
const PITCH = (32 * Math.PI) / 180;
/** Distância da câmara ao centro do mapa. Menor dá perspetiva mais forte. */
const EYE = 1300;
/** Onde está a câmara, vista de cima. */
export const CAMERA: Point = [0, EYE * Math.sin(PITCH)];

/** Ponto do mapa, centrado em zero, visto de uma câmara inclinada. `height` sobe do chão. */
export function tilt([x, y]: Point, height = 0): Point {
  const scale = EYE / (EYE - y * Math.sin(PITCH) - height * Math.cos(PITCH));
  return [x * scale, (y * Math.cos(PITCH) - height * Math.sin(PITCH)) * scale];
}

export const path = (points: Point[]) => 'M' + points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L');
