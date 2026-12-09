import test from 'node:test';
import assert from 'node:assert/strict';

import {
  parseColor,
  relativeLuminance,
  contrastRatio,
  displayRatio,
  composite,
  deltaE2000,
  deltaEOK,
  oklab,
  greyscale,
  checkPair,
  toHex,
} from '../lib/color.mjs';

const close = (actual, expected, tolerance = 0.01) => {
  assert.ok(
    Math.abs(actual - expected) <= tolerance,
    `expected ${actual} to be within ${tolerance} of ${expected}`,
  );
};

test('parses short and long hex values, including alpha', () => {
  assert.deepEqual(parseColor('#fff'), { r: 255, g: 255, b: 255, a: 1 });
  assert.deepEqual(parseColor('#0000'), { r: 0, g: 0, b: 0, a: 0 });
  assert.deepEqual(parseColor('#005EA8'), { r: 0, g: 94, b: 168, a: 1 });
  assert.deepEqual(parseColor('#11223380'), { r: 17, g: 34, b: 51, a: 128 / 255 });
});

test('parses rgb() and rgba() with numbers and percentages', () => {
  assert.deepEqual(parseColor('rgb(1, 2, 3)'), { r: 1, g: 2, b: 3, a: 1 });
  assert.deepEqual(parseColor('rgba(1 2 3 / 0.5)'), { r: 1, g: 2, b: 3, a: 0.5 });
  assert.deepEqual(parseColor('rgb(100%, 0%, 0%)'), { r: 255, g: 0, b: 0, a: 1 });
});

test('rejects colours that need a browser to resolve', () => {
  assert.throws(() => parseColor('CanvasText'), /Unsupported colour/);
  assert.throws(() => parseColor('rebeccapurple'), /Unsupported colour/);
});

test('WCAG contrast matches known reference values', () => {
  close(contrastRatio('#000000', '#ffffff'), 21, 0.001);
  close(contrastRatio('#767676', '#ffffff'), 4.5422, 0.001);
  close(contrastRatio('#777777', '#ffffff'), 4.4783, 0.001);
  close(contrastRatio('#ffffff', '#ffffff'), 1, 0.001);
  // Order of arguments must not change the ratio.
  assert.equal(
    contrastRatio('#1b1f23', '#ffffff').toFixed(6),
    contrastRatio('#ffffff', '#1b1f23').toFixed(6),
  );
});

test('a ratio just below a threshold is not rounded up', () => {
  assert.equal(displayRatio(4.4999), '4.49:1');
  assert.equal(checkPair({ foreground: '#767676', background: '#ffffff', minimum: 4.5 }).status, 'pass');
  assert.equal(
    checkPair({ foreground: '#777777', background: '#ffffff', minimum: 4.5 }).status,
    'fail',
  );
});

test('relative luminance uses the current 0.04045 sRGB threshold', () => {
  close(relativeLuminance('#000000'), 0, 1e-12);
  close(relativeLuminance('#ffffff'), 1, 1e-12);
  // 118/255 is the grey commonly cited as the 4.5:1 boundary on white.
  close(relativeLuminance('#767676'), 0.1812, 0.001);
});

test('composites translucent foreground over an opaque backdrop', () => {
  const half = composite('rgba(0, 0, 0, 0.5)', '#ffffff');
  close(half.r, 127.5, 0.6);
  close(half.g, 127.5, 0.6);
  close(half.b, 127.5, 0.6);
  assert.equal(half.a, 1);
  assert.throws(() => composite('#000000', 'rgba(255, 255, 255, 0.5)'), /opaque/);
});

test('checkPair reports unresolved instead of guessing', () => {
  const missing = checkPair({ foreground: null, background: '#fff', minimum: 4.5 });
  assert.equal(missing.status, 'unresolved');
  const translucentBackground = checkPair({
    foreground: '#000',
    background: 'rgba(255,255,255,0.5)',
    minimum: 4.5,
  });
  assert.equal(translucentBackground.status, 'unresolved');
});

test('CIEDE2000 matches published Sharma et al. reference pairs', () => {
  // Sharma, Wu & Dalal (2005), Table 1. Lab inputs, kL = kC = kH = 1.
  const pairs = [
    [{ L: 50, a: 2.6772, b: -79.7751 }, { L: 50, a: 0, b: -82.7485 }, 2.0425],
    [{ L: 50, a: 3.1571, b: -77.2803 }, { L: 50, a: 0, b: -82.7485 }, 2.8615],
    [{ L: 50, a: 2.8361, b: -74.02 }, { L: 50, a: 0, b: -82.7485 }, 3.4412],
    [{ L: 50, a: 2.5, b: 0 }, { L: 73, a: 25, b: -18 }, 27.1492],
    [{ L: 50, a: 2.5, b: 0 }, { L: 61, a: -5, b: 29 }, 22.8977],
    [{ L: 50, a: 2.5, b: 0 }, { L: 56, a: -27, b: -3 }, 31.903],
  ];
  for (const [a, b, expected] of pairs) {
    close(deltaE2000(a, b), expected, 0.0001);
  }
});

test('OKLab and ΔEOK are stable and symmetric', () => {
  const paper = oklab('#ffffff');
  close(paper.L, 1, 0.0005);
  close(paper.a, 0, 0.0005);
  close(paper.b, 0, 0.0005);
  const d1 = deltaEOK('#d32f2f', '#2e7d32');
  const d2 = deltaEOK('#2e7d32', '#d32f2f');
  assert.equal(d1.toFixed(10), d2.toFixed(10));
  assert.ok(d1 > 0);
});

test('greyscale keeps the WCAG luminance relationship', () => {
  const grey = greyscale('#005ea8');
  const hex = toHex(grey);
  close(relativeLuminance(hex), relativeLuminance('#005ea8'), 0.002);
  assert.equal(grey.r, grey.g);
  assert.equal(grey.g, grey.b);
});
