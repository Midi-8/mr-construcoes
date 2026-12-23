import assert from 'node:assert/strict';
import { test } from 'node:test';
import { maquete } from './maquetes.ts';

const IDS = ['hamburg', 'berlin', 'munich', 'dusseldorf', 'dortmund', 'bremen'] as const;

test('cada cidade tem uma obra diferente, sem coordenadas partidas', () => {
  const drawings = IDS.map((id) => maquete(id, [0, 0], 0.5).parts.map((p) => p.d).join(''));
  assert.equal(new Set(drawings).size, IDS.length);
  for (const d of drawings) assert.ok(!/NaN|Infinity/.test(d));
});

test('a obra é pequena e sobe desde a frente da base', () => {
  for (const id of IDS) {
    const { foot, rise } = maquete(id, [0, 0], 0.5);
    assert.ok(foot[1] > 0 && foot[1] < 40, id);
    assert.ok(rise > foot[1] && rise < 110, id);
  }
});

test('em cada obra algo se mexe, e o ciclo fecha sem saltos', () => {
  const shape = (d: string) => d.match(/-?[\d.]+/g)!.map(Number);
  for (const id of IDS) {
    const { work } = maquete(id, [0, 0], 0.5);
    const frames = Array.from({ length: 700 }, (_, i) => work(i / 30));
    assert.ok(new Set(frames.map((f) => f.map((p) => p.d).join(''))).size > 50, id);
    for (const f of frames) assert.ok(f.every((p) => !/NaN|undefined/.test(p.d)), id);
    // A ponta de cada barra anda pouco entre dois quadros.
    for (let i = 1; i < frames.length; i++) {
      const [a, b] = [frames[i - 1], frames[i]].map((f) => f.filter((p) => p.width).flatMap((p) => shape(p.d)));
      a.forEach((n, k) => assert.ok(Math.abs(n - b[k]) < 4, `${id} ${i}`));
    }
  }
});
