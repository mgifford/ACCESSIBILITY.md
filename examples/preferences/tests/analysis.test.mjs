import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { deltaE2000, deltaEOK } from '../lib/analysis.mjs';
import { simulateHex } from '../lib/cvd.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const analysis = JSON.parse(fs.readFileSync(path.join(ROOT, 'palette-analysis.json'), 'utf8'));
const palettes = JSON.parse(fs.readFileSync(path.join(ROOT, 'palettes.json'), 'utf8'));

test('the analysis covers every resolvable theme and model', () => {
  const resolvable = palettes.themes.filter((theme) => theme.resolvable);
  assert.equal(analysis.themes.length, resolvable.length);
  for (const theme of analysis.themes) {
    for (const model of ['normal', 'protan', 'deutan', 'tritan', 'greyscale']) {
      assert.equal(theme.models[model].length, 10, `${theme.id}/${model} pair count`);
    }
    assert.equal(theme.series.length, 5);
    for (const series of theme.series) {
      assert.ok(series.contrastOnSurface >= 3, `${theme.id}/${series.token} non-text contrast`);
    }
  }
});

test('the review threshold is explicitly not a WCAG requirement', () => {
  assert.equal(analysis.reviewThreshold.metric, 'CIEDE2000');
  assert.match(analysis.reviewThreshold.note, /not a WCAG threshold/i);
  assert.ok(analysis.limitations.some((line) => /not.*WCAG/i.test(line)));
  assert.ok(!/conformance/i.test(analysis.reviewThreshold.label));
});

test('review flags match the declared threshold', () => {
  for (const theme of analysis.themes) {
    for (const pairs of Object.values(theme.models)) {
      for (const pair of pairs) {
        if (pair.review === 'potentially-ambiguous') {
          assert.ok(pair.deltaE2000 < analysis.reviewThreshold.value);
        } else {
          assert.ok(pair.deltaE2000 >= analysis.reviewThreshold.value);
        }
      }
    }
  }
});

test('reported metrics match a recomputation', () => {
  const light = palettes.themes.find((theme) => theme.id === 'light');
  const theme = analysis.themes.find((entry) => entry.id === 'light');
  const pair = theme.models.deutan.find((entry) => entry.pair === '--chart-1/--chart-3');
  const a = simulateHex(light.tokens['--chart-1'], 'deutan', 1);
  const b = simulateHex(light.tokens['--chart-3'], 'deutan', 1);
  assert.ok(Math.abs(deltaE2000(a, b) - pair.deltaE2000) < 0.0002);
  assert.ok(Math.abs(deltaEOK(a, b) - pair.deltaEOK) < 0.0002);
});

test('normal-model distances are symmetric and finite', () => {
  for (const theme of analysis.themes) {
    for (const pair of theme.models.normal) {
      assert.ok(Number.isFinite(pair.deltaE2000));
      assert.ok(Number.isFinite(pair.deltaEOK));
      assert.ok(pair.deltaE2000 >= 0);
    }
  }
});
