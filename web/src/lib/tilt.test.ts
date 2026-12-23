import assert from 'node:assert/strict';
import { test } from 'node:test';
import { tilt } from './tilt.ts';

test('o centro fica no centro e a altura sobe no ecrã', () => {
  assert.deepEqual(tilt([0, 0]).map(Math.abs), [0, 0]);
  assert.ok(tilt([0, 0], 50)[1] < 0);
});

test('o sul, mais perto da câmara, fica em baixo e maior do que o norte', () => {
  const [north, south] = [tilt([100, -200]), tilt([100, 200])];
  assert.ok(south[1] > north[1]);
  assert.ok(south[0] > north[0]);
});
