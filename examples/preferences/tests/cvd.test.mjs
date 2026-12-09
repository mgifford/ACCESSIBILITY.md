import test from 'node:test';
import assert from 'node:assert/strict';

import { simulateColor, simulateHex, matrixFor, CVD_MODELS } from '../lib/cvd.mjs';
import { deltaEOK, relativeLuminance, toHex } from '../lib/color.mjs';

test('severity 0 is an identity transform', () => {
  for (const { id } of CVD_MODELS) {
    const out = simulateColor('#2e7d32', id, 0);
    assert.equal(toHex(out), '#2e7d32');
  }
});

test('white is preserved, because every published matrix row sums to one', () => {
  for (const { id } of CVD_MODELS) {
    for (const severity of [0.2, 0.5, 0.8, 1]) {
      const m = matrixFor(id, severity);
      for (const row of [0, 1, 2]) {
        const sum = m[row * 3] + m[row * 3 + 1] + m[row * 3 + 2];
        assert.ok(Math.abs(sum - 1) < 0.001, `${id}@${severity} row ${row} sums to ${sum}`);
      }
      assert.equal(simulateHex('#ffffff', id, severity), '#ffffff');
    }
  }
});

test('protanopia makes pure red substantially darker', () => {
  const original = relativeLuminance('#ff0000');
  const simulated = relativeLuminance(simulateHex('#ff0000', 'protan', 1));
  assert.ok(simulated < original * 0.6, `${simulated} should be well below ${original}`);
});

test('deuteranopia reduces the perceptual distance between red and green', () => {
  const distance = deltaEOK('#d32f2f', '#2e7d32');
  const simulated = deltaEOK(simulateHex('#d32f2f', 'deutan', 1), simulateHex('#2e7d32', 'deutan', 1));
  assert.ok(simulated < distance, `${simulated} should be below ${distance}`);
});

test('tritanopia reduces the perceptual distance between blue and yellow', () => {
  const distance = deltaEOK('#1565c0', '#f9a825');
  const simulated = deltaEOK(simulateHex('#1565c0', 'tritan', 1), simulateHex('#f9a825', 'tritan', 1));
  assert.ok(simulated < distance, `${simulated} should be below ${distance}`);
});

test('matrix interpolation is continuous at table steps', () => {
  const below = matrixFor('deutan', 0.49999);
  const at = matrixFor('deutan', 0.5);
  for (let i = 0; i < 9; i += 1) {
    assert.ok(Math.abs(below[i] - at[i]) < 0.0002, `element ${i} jumps`);
  }
});

test('invalid kind and severity are rejected', () => {
  assert.throws(() => matrixFor('achromat', 1), /Unknown CVD kind/);
  assert.throws(() => matrixFor('protan', 1.5), /severity/);
});
