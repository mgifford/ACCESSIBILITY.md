#!/usr/bin/env node
/**
 * Verify the semantic palette contracts in palettes.json and write the measured
 * results to palette-contracts.json and palette-contracts.md.
 *
 * Usage:
 *   node scripts/verify.mjs           # write the derived artefacts
 *   node scripts/verify.mjs --check   # fail if the derived artefacts are stale
 *
 * The output is deterministic. It contains no timestamps or environment facts,
 * so the same palettes.json always produces the same bytes.
 *
 * Exit codes:
 *   0  every enforced contract passed
 *   1  a contract failed, or a derived artefact is stale
 *   2  the input data is invalid
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

import { checkPair, contrastRatio, displayRatio, toHex, parseColor } from '../lib/contrast.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const PALS = path.join(ROOT, 'palettes.json');
const OUT_JSON = path.join(ROOT, 'palette-contracts.json');
const OUT_MD = path.join(ROOT, 'palette-contracts.md');

const REQUIRED_TOKEN_HINTS = [
  'surface-page',
  'surface',
  'text',
  'text-secondary',
  'link',
  'link-visited',
  'field',
  'field-text',
  'field-border',
  'button',
  'button-text',
  'boundary',
  'focus',
  'selected',
  'selected-text',
  'current',
  'error',
  'error-surface',
  'warning',
  'warning-surface',
  'success',
  'success-surface',
  'text-disabled',
  'disabled-surface',
  'graphic',
  'chart-1',
  'chart-grid',
  'decorative',
];

function readData() {
  const raw = fs.readFileSync(PALS, 'utf8');
  const data = JSON.parse(raw);
  if (data.schemaVersion !== '1.0') throw new Error(`Unsupported palettes schema ${data.schemaVersion}`);
  if (!Array.isArray(data.themes) || data.themes.length === 0) throw new Error('palettes.json has no themes');
  if (!Array.isArray(data.pairs) || data.pairs.length === 0) throw new Error('palettes.json has no pairs');
  return { data, raw };
}

export function verify(data) {
  const problems = [];
  const themeIds = new Set();
  const pairIds = new Set();

  for (const theme of data.themes) {
    if (themeIds.has(theme.id)) problems.push(`duplicate theme id ${theme.id}`);
    themeIds.add(theme.id);
    if (!['aa', 'enhanced', 'informational', 'browser-managed'].includes(theme.requirement)) {
      problems.push(`${theme.id}: unknown requirement ${theme.requirement}`);
    }
    if (theme.resolvable !== false) {
      for (const hint of REQUIRED_TOKEN_HINTS) {
        if (!(`--${hint}` in theme.tokens)) problems.push(`${theme.id}: missing token --${hint}`);
      }
    }
  }

  for (const pair of data.pairs) {
    if (pairIds.has(pair.id)) problems.push(`duplicate pair id ${pair.id}`);
    pairIds.add(pair.id);
    for (const key of ['foreground', 'background']) {
      if (!pair[key].startsWith('--')) problems.push(`${pair.id}: ${key} is not a token reference`);
    }
    if (pair.minimumContrast !== null && !(pair.minimumContrast > 0)) {
      problems.push(`${pair.id}: minimumContrast must be a positive number or null`);
    }
    if (pair.enhancement && pair.enhancement.criterion !== '1.4.6') {
      problems.push(`${pair.id}: only 1.4.6 is currently modelled as an enhancement target`);
    }
  }

  if (problems.length) return { problems, results: null };

  const themes = [];
  let measurements = 0;
  let failures = 0;
  let unresolved = 0;

  for (const theme of data.themes) {
    const result = {
      id: theme.id,
      label: theme.label,
      requirement: theme.requirement,
      source: theme.source,
      colorScheme: theme.colorScheme,
      conditions: theme.conditions,
      resolvable: theme.resolvable !== false,
      notes: theme.notes,
      tokens: theme.resolvable === false ? theme.tokens : undefined,
      pairs: [],
      summary: { pass: 0, fail: 0, unresolved: 0, informational: 0, belowPreferred: 0 },
    };

    if (theme.resolvable === false) {
      result.summary.unresolved = data.pairs.length;
      unresolved += 1;
      themes.push(result);
      continue;
    }

    for (const pair of data.pairs) {
      const fg = theme.tokens[pair.foreground];
      const bg = theme.tokens[pair.background];
      if (fg === undefined || bg === undefined) {
        problems.push(`${theme.id}: pair ${pair.id} references an undefined token`);
        continue;
      }
      if (!/^#[0-9a-f]{3,8}$/i.test(fg) || !/^#[0-9a-f]{3,8}$/i.test(bg)) {
        // System colour or other browser-resolved value: never guess it here.
        result.pairs.push({
          id: pair.id,
          status: 'unresolved',
          reason: 'The token resolves to a browser-managed colour keyword, not a fixed sRGB value.',
        });
        result.summary.unresolved += 1;
        continue;
      }

      const measured = checkPair({
        foreground: fg,
        background: bg,
        minimum: pair.minimumContrast ?? 0,
        role: pair.purpose,
      });
      measurements += 1;
      const entry = {
        id: pair.id,
        purpose: pair.purpose,
        criterion: pair.criterion,
        foreground: pair.foreground,
        background: pair.background,
        foregroundValue: toHex(parseColor(fg)),
        backgroundValue: toHex(parseColor(bg)),
        ratio: Number(measured.ratio.toFixed(6)),
        displayRatio: displayRatio(measured.ratio),
        minimum: pair.minimumContrast,
        status: measured.status,
      };

      if (pair.minimumContrast === null) {
        entry.status = 'informational';
        entry.reason = pair.exceptions;
        result.summary.informational += 1;
      } else if (theme.requirement === 'informational') {
        entry.status = measured.status === 'fail' ? 'informational-fail' : 'informational';
        entry.reason = 'The palette is user-selected; the author measures it but does not enforce it.';
        result.summary.informational += 1;
      } else if (measured.status === 'fail') {
        result.summary.fail += 1;
        failures += 1;
      } else {
        result.summary.pass += 1;
        if (
          theme.requirement === 'aa' &&
          theme.preferredTextContrast &&
          (pair.purpose === 'normal-text' || pair.purpose === 'large-text') &&
          measured.ratio < theme.preferredTextContrast
        ) {
          entry.preferred = 'below';
          result.summary.belowPreferred += 1;
        }
      }

      if (theme.requirement === 'enhanced' && pair.enhancement && pair.minimumContrast !== null) {
        entry.enhancement = {
          criterion: pair.enhancement.criterion,
          condition: pair.enhancement.condition,
          target: pair.enhancement.targetContrast,
          ratio: Number(measured.ratio.toFixed(6)),
          displayRatio: displayRatio(measured.ratio),
          status: measured.ratio >= pair.enhancement.targetContrast ? 'pass' : 'fail',
        };
        if (entry.enhancement.status === 'fail') {
          result.summary.fail += 1;
          failures += 1;
          entry.status = 'fail';
        }
      }

      result.pairs.push(entry);
    }

    themes.push(result);
  }

  const payload = {
    schemaVersion: '1.0',
    title: 'Measured palette contracts',
    description:
      'Deterministic measurement of the semantic palette contracts. A pass here is evidence about the declared opaque sRGB token values, not a WCAG conformance claim for the rendered interface.',
    source: {
      file: 'palettes.json',
      sha256: sha256(fs.readFileSync(PALS)),
    },
    summary: {
      themes: themes.length,
      pairsPerTheme: data.pairs.length,
      measurements,
      enforcedFailures: failures,
      unresolvedThemes: unresolved,
      informationalPairs: themes.reduce((n, t) => n + t.summary.informational, 0),
    },
    themes,
  };

  return { problems, results: payload };
}

function sha256(buffer) {
  return crypto.createHash('sha256').update(buffer).digest('hex');
}

function renderMarkdown(results, palettes) {
  const lines = [];
  lines.push('---');
  lines.push('title: Measured palette contracts');
  lines.push('---');
  lines.push('');
  lines.push('# Measured palette contracts');
  lines.push('');
  lines.push(
    'This file is generated from [palettes.json](./palettes.json) by `node scripts/verify.mjs`. ' +
      'Do not edit it by hand. The machine-readable result is [palette-contracts.json](./palette-contracts.json).',
  );
  lines.push('');
  lines.push(
    'A passing measurement is evidence about the **declared opaque sRGB token values**. It is not a WCAG ' +
      'conformance claim for the rendered interface, and it does not cover gradients, images, overlays, ' +
      'browser-managed system colours, or user style sheets.',
  );
  lines.push('');
  lines.push('## Summary');
  lines.push('');
  lines.push('| Theme | Requirement | Pairs measured | Pass | Fail | Unresolved | Below project preferred 7:1 |');
  lines.push('| :--- | :--- | ---: | ---: | ---: | ---: | ---: |');
  for (const theme of results.themes) {
    const measured = theme.pairs.filter((p) => p.displayRatio).length;
    lines.push(
      `| ${theme.label} | ${theme.requirement} | ${measured} | ${theme.summary.pass} | ${theme.summary.fail} | ` +
        `${theme.summary.unresolved} | ${theme.summary.belowPreferred} |`,
    );
  }
  lines.push('');
  lines.push('## Enforced failures');
  lines.push('');
  const failed = results.themes.flatMap((theme) =>
    theme.pairs.filter((p) => p.status === 'fail').map((p) => ({ theme, pair: p })),
  );
  if (failed.length === 0) {
    lines.push('None. Every resolvable author theme met its enforced threshold.');
  } else {
    lines.push('| Theme | Pair | Measured | Required | Criterion |');
    lines.push('| :--- | :--- | ---: | ---: | :--- |');
    for (const { theme, pair } of failed) {
      lines.push(
        `| ${theme.id} | ${pair.id} | ${pair.displayRatio} | ${pair.minimum}:1 | ${pair.criterion} |`,
      );
    }
  }
  lines.push('');
  lines.push('## Unresolved');
  lines.push('');
  const unresolvedPairs = results.themes.flatMap((theme) =>
    theme.pairs.filter((p) => p.status === 'unresolved').map((p) => ({ theme, pair: p })),
  );
  if (unresolvedPairs.length === 0) {
    lines.push('None.');
  } else {
    lines.push(
      'These pairs cannot be computed from fixed sRGB values. They are verified on a rendered page instead ' +
        '(see the preference test matrix). They are never treated as passing.',
    );
    lines.push('');
    lines.push('| Theme | Pair | Reason |');
    lines.push('| :--- | :--- | :--- |');
    for (const { theme, pair } of unresolvedPairs) {
      lines.push(`| ${theme.id} | ${pair.id} | ${pair.reason} |`);
    }
  }
  lines.push('');
  lines.push('## Selected measurements');
  lines.push('');
  lines.push(
    'The table below reports the primary text, boundary, focus, status and chart relationships for each ' +
      'resolvable theme. The complete list is in the JSON file.',
  );
  lines.push('');
  const showIds = [
    'body-text-on-page',
    'secondary-text-on-page',
    'link-on-page',
    'visited-link-on-page',
    'field-text-on-field',
    'button-text-on-button',
    'control-boundary-on-page',
    'focus-indicator-on-page',
    'selected-text-on-selected',
    'error-text-on-error-surface',
    'chart-1-on-page',
    'chart-2-on-page',
  ];
  const resolvable = results.themes.filter((t) => t.resolvable);
  lines.push('| Pair | ' + resolvable.map((t) => t.id).join(' | ') + ' |');
  lines.push('| :--- | ' + resolvable.map(() => '---:').join(' | ') + ' |');
  for (const id of showIds) {
    const cells = resolvable.map((theme) => {
      const pair = theme.pairs.find((p) => p.id === id);
      if (!pair) return '—';
      if (pair.status === 'unresolved') return 'unresolved';
      return pair.displayRatio;
    });
    lines.push(`| ${id} | ${cells.join(' | ')} |`);
  }
  lines.push('');
  lines.push('## Threshold definitions');
  lines.push('');
  lines.push('| Visual information | AA | Enhanced target | Notes |');
  lines.push('| :--- | ---: | ---: | :--- |');
  lines.push('| Normal text | 4.5:1 | 7:1 | SC 1.4.3; SC 1.4.6 at Level AAA. |');
  lines.push('| Large text | 3:1 | 4.5:1 | Large-scale text is at least 18pt, or 14pt bold. |');
  lines.push(
    '| Applicable non-text information | 3:1 | No normative AAA ratio | SC 1.4.11. Do not describe 4.5:1 as a AAA requirement. |',
  );
  lines.push('');
  lines.push('## Source palette');
  lines.push('');
  lines.push(`\`palettes.json\` SHA-256: \`${results.source.sha256}\``);
  lines.push('');
  lines.push('## Limitations');
  lines.push('');
  lines.push('- Measurements use declared token values, not composited pixels under gradients, images or overlays.');
  lines.push('- Translucent decorative colours are excluded from enforced text pairs.');
  lines.push('- Browser-managed forced-colours palettes are recorded as unresolved and verified on a rendered page.');
  lines.push('- Automated checks cannot establish WCAG conformance.');
  lines.push('');
  return lines.join('\n');
}

function main() {
  const check = process.argv.includes('--check');
  const { data } = readData();
  const { problems, results } = verify(data);

  if (problems.length) {
    console.error('palettes.json is invalid:');
    for (const problem of problems) console.error(`  - ${problem}`);
    process.exit(2);
  }

  const json = JSON.stringify(results, null, 2) + '\n';
  const md = renderMarkdown(results, data);

  if (check) {
    let stale = false;
    for (const [file, expected] of [
      [OUT_JSON, json],
      [OUT_MD, md],
    ]) {
      const actual = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null;
      if (actual !== expected) {
        stale = true;
        console.error(`stale: ${path.relative(process.cwd(), file)}`);
      }
    }
    if (stale) {
      console.error('Run `npm run build` to regenerate the palette contracts.');
      process.exit(1);
    }
    console.log(
      `palette contracts up to date: ${results.summary.measurements} measurements, ` +
        `${results.summary.enforcedFailures} enforced failures`,
    );
    return;
  }

  fs.writeFileSync(OUT_JSON, json);
  fs.writeFileSync(OUT_MD, md);

  if (results.summary.enforcedFailures > 0) {
    console.error(`Palette verification failed: ${results.summary.enforcedFailures} enforced contract failure(s).`);
    for (const theme of results.themes) {
      for (const pair of theme.pairs.filter((p) => p.status === 'fail')) {
        console.error(`  - ${theme.id} / ${pair.id}: ${pair.displayRatio} (required ${pair.minimum}:1)`);
      }
    }
    process.exit(1);
  }

  console.log(
    `Verified ${results.summary.measurements} measurements across ` +
      `${results.summary.themes} themes; ${results.summary.enforcedFailures} failures.`,
  );
}

main();
