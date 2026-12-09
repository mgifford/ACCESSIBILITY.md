#!/usr/bin/env node
/**
 * Generate theme.css from palettes.json and theme.template.css.
 *
 * palettes.json is the single source of truth for token values. The template
 * holds the preference cascade and the visual-affordance tokens that are not
 * colours. Keeping them separate means the enforced palette contract and the
 * rendered theme cannot drift.
 *
 * Usage:
 *   node scripts/build-theme.mjs           # write theme.css
 *   node scripts/build-theme.mjs --check   # fail if theme.css is stale
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const TEMPLATE = path.join(ROOT, 'theme.template.css');
const OUTPUT = path.join(ROOT, 'theme.css');
const LAB_TOKENS = path.join(ROOT, 'lab', 'lab-tokens.css');
const PALETTES = path.join(ROOT, 'palettes.json');

const TOKEN_ORDER = [
  '--surface-page',
  '--surface',
  '--surface-subtle',
  '--text',
  '--text-secondary',
  '--text-disabled',
  '--link',
  '--link-visited',
  '--field',
  '--field-text',
  '--field-border',
  '--button',
  '--button-text',
  '--button-border',
  '--boundary',
  '--focus',
  '--selected',
  '--selected-text',
  '--current',
  '--error',
  '--error-surface',
  '--warning',
  '--warning-surface',
  '--success',
  '--success-surface',
  '--disabled-surface',
  '--graphic',
  '--chart-1',
  '--chart-2',
  '--chart-3',
  '--chart-4',
  '--chart-5',
  '--chart-grid',
  '--decorative',
];

function build() {
  const palettes = JSON.parse(fs.readFileSync(PALETTES, 'utf8'));
  const byId = new Map(palettes.themes.map((theme) => [theme.id, theme]));
  let css = fs.readFileSync(TEMPLATE, 'utf8');

  const marker = /[ \t]*\/\* @tokens:([a-z-]+) \*\//g;
  const seen = new Set();

  css = css.replace(marker, (match, id) => {
    const theme = byId.get(id);
    if (!theme) throw new Error(`theme.template.css references unknown theme "${id}"`);
    if (!theme.resolvable) throw new Error(`theme "${id}" is browser-managed and has no fixed tokens`);
    seen.add(id);
    const missing = TOKEN_ORDER.filter((token) => !(token in theme.tokens));
    if (missing.length) throw new Error(`theme "${id}" is missing tokens: ${missing.join(', ')}`);
    const lines = TOKEN_ORDER.map((token) => `  ${token}: ${theme.tokens[token]};`);
    return lines.join('\n');
  });

  const leftover = css.match(/@tokens:/);
  if (leftover) throw new Error('theme.template.css contains an unexpanded @tokens marker');

  // Guard against a typo that silently drops a token from the rendered theme.
  const required = new Set(TOKEN_ORDER);
  const declared = new Set([...css.matchAll(/^\s*(--[a-z0-9-]+):/gm)].map((m) => m[1]));
  const absent = [...required].filter((token) => !declared.has(token));
  if (absent.length) throw new Error(`theme.css is missing declarations for: ${absent.join(', ')}`);

  return { css, ids: [...seen] };
}

/**
 * The laboratory compares two token contexts on one page. `:root` tokens cannot
 * express that, so the same palette values are also emitted as scoped blocks.
 * Generated from the same source, so the comparison cannot drift from the
 * enforced theme.
 */
function buildLabTokens(palettes) {
  const byId = new Map(palettes.themes.map((theme) => [theme.id, theme]));
  const declarations = (id) => {
    const theme = byId.get(id);
    if (!theme || !theme.tokens) throw new Error(`No palette tokens for "${id}"`);
    return TOKEN_ORDER.map((token) => `  ${token}: ${theme.tokens[token]};`).join('\n');
  };
  const blocks = [
    ['light', '.p-specimen[data-scheme="light"]'],
    ['dark', '.p-specimen[data-scheme="dark"]'],
    ['custom-user', '.p-specimen[data-scheme="custom"]'],
    ['forced-colors-light', '.p-specimen[data-scheme="forced"]'],
  ];
  const contrast = [
    ['light', 'light-more', 'more'],
    ['dark', 'dark-more', 'more'],
    ['light', 'light-less', 'less'],
    ['dark', 'dark-less', 'less'],
  ];

  const lines = [
    '/*',
    ' * Scoped palette tokens for the preference laboratory comparison panels.',
    ' * Generated from palettes.json by scripts/build-theme.mjs. Do not edit.',
    ' *',
    ' * These blocks let two comparison panels show different resolved palettes at',
    ' * the same time. The page itself still uses theme.css tokens.',
    ' */',
    '',
  ];
  for (const [id, selector] of blocks) {
    lines.push(`${selector} {`, declarations(id), '}', '');
  }
  for (const [scheme, id, level] of contrast) {
    lines.push(`.p-specimen[data-scheme="${scheme}"][data-contrast="${level}"] {`, declarations(id), '}', '');
  }
  return lines.join('\n');
}

function main() {
  const check = process.argv.includes('--check');
  const palettes = JSON.parse(fs.readFileSync(PALETTES, 'utf8'));
  const { css, ids } = build();
  const labCss = buildLabTokens(palettes);

  if (check) {
    let stale = false;
    for (const [file, expected] of [
      [OUTPUT, css],
      [LAB_TOKENS, labCss],
    ]) {
      const actual = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null;
      if (actual !== expected) {
        stale = true;
        console.error(`stale: ${path.relative(process.cwd(), file)}`);
      }
    }
    if (stale) {
      console.error('Run `npm run build`.');
      process.exit(1);
    }
    console.log(`theme.css and lab-tokens.css up to date (${ids.length} palette blocks)`);
    return;
  }

  fs.writeFileSync(OUTPUT, css);
  fs.writeFileSync(LAB_TOKENS, labCss);
  console.log(`Wrote theme.css and lab-tokens.css with ${ids.length} palette blocks.`);
}

main();
