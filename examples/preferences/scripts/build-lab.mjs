#!/usr/bin/env node
/**
 * Build the preference laboratory's static page.
 *
 * The page is generated so that:
 * - repeated reference tables (palette pairs, system colours) are produced once
 *   at build time rather than hand-maintained;
 * - the embedded token data comes from palettes.json, the same source as the
 *   enforced contracts;
 * - the same specimen markup is reused for both comparison panels.
 *
 * Usage:
 *   node scripts/build-lab.mjs           # write lab/index.html
 *   node scripts/build-lab.mjs --check   # fail if lab/index.html is stale
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const LAB = path.join(ROOT, 'lab');
const TEMPLATE = path.join(LAB, 'index.template.html');
const SPECIMEN = path.join(LAB, 'specimen.template.html');
const OUTPUT = path.join(LAB, 'index.html');

const palettes = JSON.parse(fs.readFileSync(path.join(ROOT, 'palettes.json'), 'utf8'));
const contracts = JSON.parse(fs.readFileSync(path.join(ROOT, 'palette-contracts.json'), 'utf8'));
const preferences = JSON.parse(fs.readFileSync(path.join(ROOT, 'browser-preferences.json'), 'utf8'));

const TEXT_KEYWORDS = new Set([
  'CanvasText',
  'FieldText',
  'ButtonText',
  'HighlightText',
  'MarkText',
  'SelectedItemText',
  'AccentColorText',
  'LinkText',
  'VisitedText',
  'ActiveText',
  'GrayText',
]);

const escapeHtml = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

function requiredLabel(pair) {
  if (pair.minimumContrast === null) return 'Exception';
  return `${pair.minimumContrast}:1`;
}

function outcomeLabel(status) {
  const map = {
    pass: 'Pass',
    fail: 'Fail',
    unresolved: 'Unresolved',
    informational: 'Informational',
    'informational-fail': 'Informational (below threshold)',
  };
  return map[status] ?? status;
}

function paletteRows(themeId) {
  const theme = contracts.themes.find((entry) => entry.id === themeId);
  if (!theme) throw new Error(`No measured theme ${themeId}`);
  const pairById = new Map(palettes.pairs.map((pair) => [pair.id, pair]));
  return theme.pairs
    .map((result) => {
      const pair = pairById.get(result.id);
      const fg = result.foregroundValue ?? pair.foreground;
      const bg = result.backgroundValue ?? pair.background;
      const swatch =
        result.status === 'unresolved'
          ? '<span class="p-swatch-pair" aria-hidden="true"><span style="background: Canvas"></span><span style="background: CanvasText"></span></span>'
          : `<span class="p-swatch-pair" aria-hidden="true"><span style="background:${escapeHtml(bg)}"></span><span style="background:${escapeHtml(fg)}"></span></span>`;
      return [
        '                <tr>',
        `                  <th scope="row"><code>${escapeHtml(result.id)}</code></th>`,
        `                  <td>${escapeHtml(pair.purpose)}</td>`,
        `                  <td>${swatch}<span class="p-code">${escapeHtml(result.foreground)} / ${escapeHtml(result.background)}</span></td>`,
        `                  <td class="p-ratio">${escapeHtml(result.displayRatio ?? 'Not computable')}</td>`,
        `                  <td>${escapeHtml(requiredLabel(pair))}</td>`,
        `                  <td class="status-${escapeHtml(result.status)}">${escapeHtml(outcomeLabel(result.status))}</td>`,
        '                </tr>',
      ].join('\n');
    })
    .join('\n');
}

function systemColorRows() {
  return preferences.systemColors
    .map((entry) => {
      const keyword = entry.keyword;
      const complement = entry.complement;
      const isText = TEXT_KEYWORDS.has(keyword);
      const swatch = isText
        ? `<span class="p-swatch" style="background: Canvas; color: ${escapeHtml(keyword)}" aria-hidden="true">A</span>`
        : `<span class="p-swatch" style="background: ${escapeHtml(keyword)}" aria-hidden="true"></span>`;
      return [
        '                <tr>',
        `                  <th scope="row"><code>${escapeHtml(keyword)}</code></th>`,
        `                  <td>${escapeHtml(entry.purpose)}</td>`,
        `                  <td><code>${escapeHtml(complement)}</code></td>`,
        `                  <td>${swatch}</td>`,
        `                  <td data-value="${escapeHtml(keyword)}">Not read</td>`,
        `                  <td data-pair="${escapeHtml(keyword)}|${escapeHtml(complement)}">Not read</td>`,
        '                </tr>',
      ].join('\n');
    })
    .join('\n');
}

function labData() {
  const data = {
    themes: palettes.themes.map((theme) => ({
      id: theme.id,
      label: theme.label,
      requirement: theme.requirement,
      resolvable: theme.resolvable !== false,
      conditions: theme.conditions,
      tokens: theme.tokens,
      notes: theme.notes,
    })),
    pairs: palettes.pairs.map((pair) => ({
      id: pair.id,
      purpose: pair.purpose,
      component: pair.component,
      foreground: pair.foreground,
      background: pair.background,
      criterion: pair.criterion,
      minimumContrast: pair.minimumContrast,
      enhancement: pair.enhancement,
      notes: pair.notes,
    })),
  };
  const json = JSON.stringify(data).replaceAll('</script', '<\\/script');
  return `<script type="application/json" id="lab-data">${json}</script>`;
}

function build() {
  let html = fs.readFileSync(TEMPLATE, 'utf8');
  const specimen = fs.readFileSync(SPECIMEN, 'utf8');

  const fill = (prefix) => specimen.replaceAll('{{P}}', prefix);

  const replacements = {
    '<!--SPECIMEN_SYSTEM-->': fill('sys'),
    '<!--SPECIMEN_A-->': fill('a'),
    '<!--SPECIMEN_B-->': fill('b'),
    '<!--LAB_DATA-->': labData(),
  };

  for (const [marker, value] of Object.entries(replacements)) {
    if (!html.includes(marker)) throw new Error(`index.template.html is missing ${marker}`);
    html = html.replace(marker, value);
  }

  for (const [name, start, end, value] of [
    ['palette', '<!--PALETTE_ROWS_START-->', '<!--PALETTE_ROWS_END-->', paletteRows('light')],
    ['system colour', '<!--SYSTEM_COLOR_ROWS_START-->', '<!--SYSTEM_COLOR_ROWS_END-->', systemColorRows()],
  ]) {
    const pattern = new RegExp(`${start}[\\s\\S]*?${end}`);
    if (!pattern.test(html)) throw new Error(`index.template.html is missing the ${name} row block`);
    html = html.replace(pattern, () => value);
  }

  // Guard against a duplicated id, which would break label associations.
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
  const duplicates = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))];
  if (duplicates.length) throw new Error(`Duplicate ids in generated lab: ${duplicates.join(', ')}`);

  return html;
}

function main() {
  const check = process.argv.includes('--check');
  const html = build();

  if (check) {
    const actual = fs.existsSync(OUTPUT) ? fs.readFileSync(OUTPUT, 'utf8') : null;
    if (actual !== html) {
      console.error('lab/index.html is stale. Run `npm run build`.');
      process.exit(1);
    }
    console.log('lab/index.html up to date');
    return;
  }

  fs.writeFileSync(OUTPUT, html);
  console.log(`Wrote lab/index.html (${Buffer.byteLength(html)} bytes).`);
}

main();
