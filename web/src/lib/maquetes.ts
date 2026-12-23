import type { CityId } from './geo';
import { CAMERA, path, tilt, type Point } from './tilt.ts';

type Spot = [x: number, y: number, height: number];
/** Cores de um volume: topo, frente e lado. */
type Paint = [top: string, front: string, side: string];
export type Part = { d: string; fill?: string; stroke?: string; width?: number };
type Pen = {
  /** Volume direito; `angle` roda-o sobre o seu centro. */
  box: (x: number, y: number, w: number, d: number, from: number, to: number, paint?: Paint, angle?: number) => void;
  face: (spots: Spot[], fill: string) => void;
  bar: (a: Spot, b: Spot, width?: number, stroke?: string) => void;
};
/** Valor num ciclo de pares [segundo, valor]. O último par fecha o ciclo com o valor do primeiro. */
type Cycle = (keys: [time: number, value: number][]) => number;

const CONCRETE: Paint = ['#fbfcfd', '#cdd2da', '#a4abb8'];
const DARK: Paint = ['#b9bfca', '#858d9b', '#6d7583'];
const FORMWORK: Paint = ['#ffb14a', '#fa8c00', '#c76c00'];
const PLATE: Paint = ['#d3d7de', '#b3b9c4', '#969eac'];
const REBAR = '#8b5a2b';
const HOLE = '#7f8795';
const CABLE = '#444';

type Model = {
  /** Rotação da maquete, em graus. */
  yaw: number;
  /** Afasta-a de uma cidade vizinha. */
  x?: number;
  base: [Point, Point];
  build: (pen: Pen) => void;
  /** O que se mexe enquanto a cidade está escolhida. Desenha-se por cima do resto. */
  work: (pen: Pen, cycle: Cycle) => void;
};

/** Obras-tipo de betão armado, não projetos reais. */
const MODELS: Record<CityId, Model> = {
  // Edifício em altura: a grua roda e pousa a carga
  hamburg: {
    yaw: -32,
    base: [[-34, -28], [42, 28]],
    build({ box, bar }) {
      for (let i = 0; i < 6; i++) {
        const h = 2 + i * 17;
        box(-24, -20, 48, 40, h, h + 4);
        if (i === 5) break;
        box(-19, -15, 38, 30, h + 4, h + 17, DARK);
        for (const x of [-24, -3, 19]) box(x, 15, 5, 5, h + 4, h + 17);
        box(-24, -20, 5, 5, h + 4, h + 17);
      }
      for (let h = 0; h < 128; h += 16) {
        bar([31, 18, h], [31, 18, h + 16]);
        bar([37, 18, h], [37, 18, h + 16]);
        bar([31, 18, h], [37, 18, h + 16], 1);
      }
    },
    work({ box, bar }, cycle) {
      const [x, y, top] = [34, 18, 128];
      const turn = Math.PI * cycle([[0, 1.12], [3, 1.12], [6, 1.78], [9, 1.78], [12, 1.12]]);
      const drop = cycle([[0, 18], [1.5, 32], [3, 18], [6, 18], [7.5, 78], [9, 18], [12, 18]]);
      const along = (r: number): Point => [x + Math.cos(turn) * r, y + Math.sin(turn) * r];
      const [tip, back, hook] = [along(64), along(-24), along(44)];
      box(back[0] - 4, back[1] - 4, 8, 8, top - 9, top, DARK, turn);
      bar([...back, top], [...tip, top], 2.8);
      bar([x, y, top], [x, y, top + 15], 2.4);
      bar([x, y, top + 15], [...along(50), top], 1.1);
      bar([x, y, top + 15], [...back, top], 1.1);
      bar([...hook, top], [...hook, top - drop], 1, CABLE);
      box(hook[0] - 7, hook[1] - 4, 14, 8, top - drop - 5, top - drop, FORMWORK, turn);
    }
  },
  // Edifício com andaimes: o elevador de obra sobe e desce
  berlin: {
    yaw: 30,
    base: [[-44, -26], [44, 38]],
    build({ box, face, bar }) {
      for (let i = 0; i < 4; i++) {
        const h = 2 + i * 16;
        box(-36, -18, 72, 36, h, h + 16);
        for (let x = -30; x < 30; x += 16) face([[x, 18, h + 4], [x + 9, 18, h + 4], [x + 9, 18, h + 12], [x, 18, h + 12]], DARK[2]);
        for (const y of [-12, 3]) face([[36, y, h + 4], [36, y + 8, h + 4], [36, y + 8, h + 12], [36, y, h + 12]], '#59616f');
      }
      box(-14, -10, 18, 14, 66, 75);
      for (let x = -40; x <= 40; x += 16) bar([x, 25, 2], [x, 25, 66]);
      for (let h = 2; h <= 66; h += 16) bar([-40, 25, h], [40, 25, h], 2, FORMWORK[2]);
      bar([-40, 25, 2], [24, 25, 66], 1.2);
      for (const x of [-12, 4]) bar([x, 27, 2], [x, 27, 78], 1.8, DARK[2]);
    },
    work({ box, bar }, cycle) {
      const h = cycle([[0, 3], [1, 3], [3.5, 51], [4.5, 51], [6, 19], [7, 19], [8, 3]]);
      bar([-4, 28, h + 16], [-4, 28, 78], 1, CABLE);
      box(-13, 27, 18, 9, h, h + 16);
      box(-10, 35, 12, 1, h + 3, h + 12, FORMWORK);
    }
  },
  // Muros em cofragem: o painel entra, o muro cresce e o painel sai
  munich: {
    yaw: -28,
    base: [[-44, -32], [44, 34]],
    build({ box, bar }) {
      box(-38, -26, 76, 6, 2, 42);
      for (let x = -34; x < 38; x += 8) bar([x, -23, 42], [x, -23, 52], 1.2, REBAR);
      box(32, -20, 6, 42, 2, 42);
      box(-4, -20, 6, 22, 2, 42);
      box(-38, -20, 6, 37, 2, 38, FORMWORK);
      box(-38, 17, 38, 4, 2, 38, FORMWORK);
      for (let x = -28.5; x < 0; x += 9.5) bar([x, 21, 2], [x, 21, 38], 1.4, FORMWORK[2]);
      for (const h of [14, 26]) bar([-38, 21, h], [0, 21, h], 1.4, FORMWORK[2]);
      for (const x of [-30, -8]) bar([x, 21, 30], [x, 32, 2], 2, '#5b6270');
    },
    work({ box, bar }, cycle) {
      const place = cycle([[0, 0], [0.8, 0], [3.2, 1], [5.6, 1], [8, 0], [9.4, 0], [11.8, 1], [13.8, 1], [16.2, 0]]);
      const wall = cycle([[0, 2], [3.2, 2], [5.6, 38], [11.8, 38], [13.8, 2], [16.2, 2]]);
      // Sobe, passa por cima do muro e desce.
      const y = 2 + 15 * Math.min(1, Math.max(0, place * 2 - 0.5));
      const h = 2 + 44 * Math.min(1, place * 4, (1 - place) * 4);
      const concrete = () => wall > 2.5 && box(1, 13, 31, 4, 2, wall);
      const panel = () => {
        box(1, y, 31, 4, h, h + 36, FORMWORK);
        for (const x of [11, 21]) bar([x, y + 4, h], [x, y + 4, h + 36], 1.4, FORMWORK[2]);
        for (const e of [12, 24]) bar([1, y + 4, h + e], [32, y + 4, h + e], 1.4, FORMWORK[2]);
      };
      for (const draw of y < 13 ? [panel, concrete] : [concrete, panel]) draw();
    }
  },
  // Viaduto: um camião vai até à frente de obra e volta
  dusseldorf: {
    yaw: -16,
    x: -8,
    base: [[-58, -20], [58, 24]],
    build({ box, bar }) {
      for (const x of [-42, -8, 28]) {
        box(x, -5, 8, 10, 2, 56);
        box(x, -12, 8, 24, 56, 62);
      }
      for (let x = 14; x <= 44; x += 10) bar([x, 12, 2], [x, 12, 60], 1.8);
      for (const h of [16, 30, 44]) bar([14, 12, h], [44, 12, h], 1.4);
      box(-58, -13, 68, 26, 62, 69, [DARK[2], CONCRETE[1], CONCRETE[2]]);
      box(10, -13, 38, 26, 60, 64, FORMWORK);
      box(10, -13, 22, 26, 64, 69);
      for (let y = -9; y <= 10; y += 5) bar([32, y, 67], [44, y, 67], 1.2, REBAR);
      box(-58, -13, 68, 3, 69, 74);
    },
    work({ box }, cycle) {
      const x = cycle([[0, -56], [0.8, -56], [3.6, -14], [5.4, -14], [8.2, -56]]);
      box(x, -6, 16, 11, 70, 82);
      box(x + 17, -6, 7, 11, 70, 79, FORMWORK);
      box(-58, 10, 68, 3, 69, 74);
    }
  },
  // Estrutura de pilares e vigas: o braço da bomba enche os pilares
  dortmund: {
    yaw: 32,
    x: 10,
    base: [[-44, -30], [46, 48]],
    build({ box, bar }) {
      const rows = [-25, -2, 20];
      const columns = [-39, -13, 11, 35];
      for (const h of [2, 32]) {
        for (const y of rows) for (const x of columns) box(x, y, 6, 6, h, h + 24, h > 2 && x > 0 ? FORMWORK : CONCRETE);
        for (const y of rows) box(-39, y, 80, 6, h + 24, h + 29);
        for (const x of columns) box(x, -25, 6, 51, h + 24, h + 29);
        if (h === 2) box(-39, -25, 80, 51, h + 27, h + 30);
      }
      for (const x of columns) for (const y of [-22, 23]) bar([x + 3, y, 61], [x + 3, y, 72], 1.4, REBAR);
      box(-14, 33, 40, 11, 2, 6, DARK);
      box(-14, 33, 30, 11, 6, 14);
      box(17, 33, 9, 11, 6, 17, FORMWORK);
    },
    work({ box, bar }, cycle) {
      const foot: Spot = [-4, 38, 14];
      const turn = Math.PI * cycle([[0, 1.28], [1.6, 1.28], [3.4, 1.5], [5, 1.5], [6.8, 1.76], [8.4, 1.76], [11, 1.28]]);
      const reach = cycle([[0, 44], [1.6, 44], [3.4, 62], [5, 62], [6.8, 44], [8.4, 44], [11, 44]]);
      const along = (r: number): Point => [foot[0] + Math.cos(turn) * r, foot[1] + Math.sin(turn) * r];
      box(foot[0] - 4, foot[1] - 4, 8, 8, 14, 18, DARK, turn);
      const [elbow, tip]: Spot[] = [[...along(reach * 0.2), 104], [...along(reach), 90]];
      bar(foot, elbow, 3.6);
      bar(elbow, tip, 2.8);
      bar(tip, [tip[0], tip[1], 66], 2, CABLE);
    }
  },
  // Fundação e cave: a escavadora cava e despeja
  bremen: {
    yaw: -26,
    x: -4,
    base: [[-46, -33], [68, 36]],
    build({ box, face, bar }) {
      const floor = -14;
      face([[-39, -26, 2], [36, -26, 2], [36, 26, 2], [-39, 26, 2]], HOLE);
      face([[-39, -26, 2], [36, -26, 2], [36, -26, floor], [-39, -26, floor]], '#c7ccd5');
      face([[36, -26, 2], [36, 26, 2], [36, 26, floor], [36, -26, floor]], CONCRETE[2]);
      for (const y of [-17, 5]) for (const x of [-33, -9]) box(x, y, 14, 12, floor + 2, floor + 7);
      for (const y of [-14, 8]) {
        for (const x of [-29, -5]) {
          const wrapped = x > -10;
          const top = wrapped ? 18 : 26;
          box(x, y, 6, 6, floor + 7, top, wrapped ? FORMWORK : CONCRETE);
          for (const e of [1.5, 4.5]) bar([x + e, y + 3, top], [x + e, y + 3, top + 10], 1.2, REBAR);
        }
      }
      box(-46, 26, 114, 10, 0, 2, PLATE);
      face([[42, 16, 2], [42, 34, 2], [53, 25, 13]], '#a98560');
      face([[42, 34, 2], [64, 34, 2], [53, 25, 13]], '#8a6a49');
      for (const y of [-14, -1]) box(44, y, 18, 5, 2, 7, DARK);
    },
    work({ box, bar }, cycle) {
      const [x, y] = [53, -4];
      const turn = Math.PI * cycle([[0, 1], [2.4, 1], [4, 0.52], [5.2, 0.52], [6.8, 1]]);
      const reach = cycle([[0, 32], [1, 34], [2.4, 26], [4, 28], [5.2, 28], [6.8, 32]]);
      const height = cycle([[0, 10], [1, -8], [2.4, 20], [4, 24], [4.6, 17], [5.2, 24], [6.8, 10]]);
      const along = (r: number): Point => [x + Math.cos(turn) * r, y + Math.sin(turn) * r];
      const elbow: Spot = [...along(reach * 0.62), 36];
      const [seat, bucket] = [along(-2), along(reach)];
      box(seat[0] - 9, seat[1] - 7, 18, 14, 7, 16, FORMWORK, turn);
      box(seat[0] - 4, seat[1] - 4, 8, 8, 16, 23, DARK, turn);
      bar([...along(6), 15], elbow, 3.6);
      bar(elbow, [...bucket, height + 5], 2.8);
      box(bucket[0] - 4, bucket[1] - 4, 8, 8, height - 1, height + 6, DARK, turn);
    }
  }
};

/** Par do ciclo em curso no segundo `t`, com arranque e paragem suaves. */
const cycleAt = (t: number): Cycle => (keys) => {
  const now = t % keys[keys.length - 1][0];
  const next = keys.findIndex(([time]) => time > now);
  const [[t0, a], [t1, b]] = [keys[next - 1], keys[next]];
  const k = (now - t0) / (t1 - t0);
  return a + (b - a) * k * k * (3 - 2 * k);
};

/**
 * Maquete da obra-tipo de uma cidade, assente no seu ponto do mapa.
 * `work` dá o que se mexe num dado segundo, `foot` é o ponto por baixo da maquete,
 * `hole` a abertura no chão, `clip` o que fica acima da terra e `rise` quanto a obra sobe.
 */
export function maquete(id: CityId, at: Point, size: number) {
  const { yaw, x: shift = 0, base: [[x0, y0], [x1, y1]], build, work } = MODELS[id];
  const turn = (yaw * Math.PI) / 180;
  const middle: Point = [(x0 + x1) / 2, (y0 + y1) / 2];
  let peak = Infinity;

  const place = (x: number, y: number): Point => {
    const [dx, dy] = [(x - middle[0]) * size, (y - middle[1]) * size];
    return [at[0] + shift + dx * Math.cos(turn) - dy * Math.sin(turn), at[1] + dx * Math.sin(turn) + dy * Math.cos(turn)];
  };
  const see = ([x, y, height]: Spot): Point => {
    const point = tilt(place(x, y), height * size);
    peak = Math.min(peak, point[1]);
    return point;
  };
  const draw = (sketch: (pen: Pen) => void): Part[] => {
    const parts: Part[] = [];
    const face: Pen['face'] = (spots, fill) => parts.push({ d: path(spots.map(see)) + 'Z', fill });
    const bar: Pen['bar'] = (a, b, width = 1.6, stroke = FORMWORK[1]) => parts.push({ d: path([see(a), see(b)]), stroke, width: width * size });
    const box: Pen['box'] = (x, y, w, d, from, to, [top, front, side] = CONCRETE, angle = 0) => {
      const [cx, cy] = [x + w / 2, y + d / 2];
      const corners = ([[-w, -d], [w, -d], [w, d], [-w, d]] as Point[]).map(([px, py]): Point => [
        cx + (px * Math.cos(angle) - py * Math.sin(angle)) / 2,
        cy + (px * Math.sin(angle) + py * Math.cos(angle)) / 2
      ]);
      corners.forEach((a, i) => {
        const b = corners[(i + 1) % 4];
        const [[ax, ay], [bx, by]] = [place(...a), place(...b)];
        // Só os lados virados para a câmara; o mais de frente apanha mais luz.
        const [nx, ny] = [by - ay, ax - bx];
        if (nx * (CAMERA[0] - ax) + ny * (CAMERA[1] - ay) <= 0) return;
        face([[...a, from], [...b, from], [...b, to], [...a, to]], ny > 0.7 * Math.hypot(nx, ny) ? front : side);
      });
      face(corners.map((c): Spot => [...c, to]), top);
    };
    sketch({ box, face, bar });
    return parts;
  };

  const parts = draw((pen) => {
    pen.box(x0, y0, x1 - x0, y1 - y0, 0, 2, PLATE);
    build(pen);
  });
  const workAt = (t: number) => draw((pen) => work(pen, cycleAt(t)));
  workAt(0);

  const ground = ([[x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0]] as Spot[]).map(see);
  const [left, right] = [Math.min, Math.max].map((pick) => ground.find((p) => p[0] === pick(...ground.map((q) => q[0])))!);
  const front = ground.find((p) => p[1] === Math.max(...ground.map((q) => q[1])))!;
  const sky = peak - 40;
  return {
    parts,
    work: workAt,
    foot: [tilt([at[0] + shift, at[1]])[0], front[1]] as Point,
    hole: path(ground) + 'Z',
    clip: path([[left[0] - 60, sky], [left[0] - 60, left[1]], left, front, right, [right[0] + 60, right[1]], [right[0] + 60, sky]]) + 'Z',
    rise: Math.ceil(front[1] - peak)
  };
}
