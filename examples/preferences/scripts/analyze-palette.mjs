#!/usr/bin/env node
/**
 * Supplementary categorical palette analysis.
 *
 * This is design guidance, not a WCAG test. It reports:
 * - WCAG contrast of each chart series against its page surface;
 * - pairwise CIEDE2000 and OKLab distances under the normal model and the
 *   Machado CVD simulations;
 * - a project-defined review threshold for "potentially ambiguous" pairs.
 *
 * The review threshold is not a WCAG requirement. Do not turn it into a
 * pass/fail rule or a conformance claim.
 *
 * Usage:
 *   node scripts/analyze-palette.mjs           # write palette-analysis.json
 *   node scripts/analyze-palette.mjs --check   # fail if the file is stale
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { contrastRatio, displayRatio, toHex } from '../lib/contrast.mjs';
import { deltaE2000, deltaEOK, greyscale } from '../lib/analysis.mjs';
import { simulateHex } from '../lib/cvd.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const PALETTES = path.join(ROOT, 'palettes.json');
const OUTPUT = path.join(ROOT, 'palette-analysis.json');
const REVIEW_DELTA_E = 10;
const SERIES = ['--chart-1', '--chart-2', '--chart-3', '--chart-4', '--chart-5'];
const MODELS = ['normal', 'protan', 'deutan', 'tritan'];

function transform(hex, model) {
  if (model === 'normal') return hex;
  if (model === 'greyscale') return toHex(greyscale(hex));
  return simulateHex(hex, model, 1);
}

function analyzeTheme(theme) {
  const surface = theme.tokens['--surface-page'];
  const result = {
    id: theme.id,
    label: theme.label,
    requirement: theme.requirement,
    surface,
    series: SERIES.map((token) => {
      const value = theme.tokens[token];
      return {
        token,
        value,
        contrastOnSurface: Number(contrastRatio(value, surface).toFixed(6)),
        contrastOnSurfaceDisplay: displayRatio(contrastRatio(value, surface)),
      };
    }),
    models: {},
  };

  for (const model of [...MODELS, 'greyscale']) {
    const transformed = SERIES.map((token) => ({
      token,
      value: theme.tokens[token],
      simulated: transform(theme.tokens[token], model),
    }));
    const pairs = [];
    for (let i = 0; i < transformed.length; i += 1) {
      for (let j = i + 1; j < transformed.length; j += 1) {
        const a = transformed[i];
        const b = transformed[j];
        const deltaE = deltaE2000(a.simulated, b.simulated);
        const deltaOK = deltaEOK(a.simulated, b.simulated);
        const lightnessRatio = contrastRatio(a.simulated, b.simulated);
        pairs.push({
          pair: `${a.token}/${b.token}`,
          deltaE2000: Number(deltaE.toFixed(4)),
          deltaEOK: Number(deltaOK.toFixed(4)),
          luminanceContrast: Number(lightnessRatio.toFixed(4)),
          review: deltaE < REVIEW_DELTA_E ? 'potentially-ambiguous' : 'distinct-in-this-model',
        });
      }
    }
    result.models[model] = pairs;
  }
  return result;
}

function build() {
  const palettes = JSON.parse(fs.readFileSync(PALETTES, 'utf8'));
  const themes = palettes.themes
    .filter((theme) => theme.resolvable)
    .map((theme) => analyzeTheme(theme));

  return {
    schemaVersion: '1.0',
    title: 'Supplementary categorical palette analysis',
    description:
      'CIEDE2000, OKLab and luminance comparisons for chart series, with Machado CVD simulations. Supplementary design guidance only. Not a WCAG test and not a pass/fail rule.',
    source: {
      palettes: 'palettes.json',
      models: 'Machado, Oliveira and Fernandes (2009), severity 1.0',
      colourSpace: 'linear-light sRGB for simulation; CIE Lab (D65) for CIEDE2000; OKLab for ΔEOK',
    },
    reviewThreshold: {
      metric: 'CIEDE2000',
      value: REVIEW_DELTA_E,
      label: 'potentially-ambiguous',
      note: 'Project review heuristic, not a WCAG threshold. A pair above the threshold is not thereby accessible; a pair below it is not automatically a failure.',
    },
    themes,
    limitations: [
      'A colour difference metric cannot establish that a distinction is meaningful or that a palette is accessible.',
      'The simulation uses one model and one severity; it does not represent any person’s perception.',
      'The analysis does not account for labels, markers, patterns, line styles, textures or layout, which may resolve an ambiguity.',
      'Greyscale is a stress test, not an achromatopsia simulation.',
      'The review threshold is a project heuristic and must not be published as a WCAG requirement.',
    ],
  };
}

function main() {
  const check = process.argv.includes('--check');
  const output = `${JSON.stringify(build(), null, 2)}\n`;
  if (check) {
    const current = fs.existsSync(OUTPUT) ? fs.readFileSync(OUTPUT, 'utf8') : null;
    if (current !== output) {
      console.error('palette-analysis.json is stale. Run `npm run analyze`.');
      process.exit(1);
    }
    console.log('palette-analysis.json up to date');
    return;
  }
  fs.writeFileSync(OUTPUT, output);
  console.log('Wrote palette-analysis.json');
}

main();
