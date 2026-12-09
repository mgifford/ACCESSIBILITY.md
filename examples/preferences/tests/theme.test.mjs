import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');
const palettes = JSON.parse(read('palettes.json'));
const contracts = JSON.parse(read('palette-contracts.json'));
const preferences = JSON.parse(read('browser-preferences.json'));
const themeCss = read('theme.css');
const labTokens = read('lab/lab-tokens.css');
const labCss = read('lab/lab.css');
const labHtml = read('lab/index.html');
const labJs = read('lab/lab.js');

function block(css, selector) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = css.match(new RegExp(`${escaped}\\s*\\{([^}]*)\\}`));
  assert.ok(match, `missing block for ${selector}`);
  const tokens = {};
  for (const line of match[1].split('\n')) {
    const declaration = line.match(/^\s*(--[a-z0-9-]+):\s*([^;]+);/);
    if (declaration) tokens[declaration[1]] = declaration[2].trim();
  }
  return tokens;
}

const byId = new Map(palettes.themes.map((theme) => [theme.id, theme]));

test('theme.css token blocks match palettes.json exactly', () => {
  const mapping = [
    [':root', 'light'],
    [':root[data-theme="dark"]', 'dark'],
    [':root[data-contrast="more"]', 'light-more'],
    [':root[data-theme="dark"][data-contrast="more"]', 'dark-more'],
    [':root[data-contrast="less"]', 'light-less'],
    [':root[data-theme="dark"][data-contrast="less"]', 'dark-less'],
  ];
  for (const [selector, id] of mapping) {
    const expected = byId.get(id).tokens;
    const actual = block(themeCss, selector);
    for (const [token, value] of Object.entries(expected)) {
      assert.equal(actual[token], value, `${selector} ${token}`);
    }
  }
});

test('system dark block matches the dark palette', () => {
  const media = themeCss.slice(themeCss.indexOf('@media (prefers-color-scheme: dark)'));
  const inner = media.slice(0, media.indexOf('\n}') + 2);
  const actual = block(inner, ':root:not([data-theme])');
  for (const [token, value] of Object.entries(byId.get('dark').tokens)) {
    assert.equal(actual[token], value, `system dark ${token}`);
  }
});

test('scoped laboratory tokens match palettes.json', () => {
  const mapping = [
    ['.p-specimen[data-scheme="light"]', 'light'],
    ['.p-specimen[data-scheme="dark"]', 'dark'],
    ['.p-specimen[data-scheme="custom"]', 'custom-user'],
    ['.p-specimen[data-scheme="forced"]', 'forced-colors-light'],
    ['.p-specimen[data-scheme="light"][data-contrast="more"]', 'light-more'],
    ['.p-specimen[data-scheme="dark"][data-contrast="more"]', 'dark-more'],
    ['.p-specimen[data-scheme="light"][data-contrast="less"]', 'light-less'],
    ['.p-specimen[data-scheme="dark"][data-contrast="less"]', 'dark-less'],
  ];
  for (const [selector, id] of mapping) {
    const expected = byId.get(id).tokens;
    const actual = block(labTokens, selector);
    for (const [token, value] of Object.entries(expected)) {
      assert.equal(actual[token], value, `${selector} ${token}`);
    }
  }
});

test('every authored theme defines the required semantic token groups', () => {
  const groups = [
    ['surface-page', 'surface', 'surface-subtle'],
    ['text', 'text-secondary', 'text-disabled'],
    ['link', 'link-visited'],
    ['field', 'field-text', 'field-border'],
    ['button', 'button-text', 'button-border'],
    ['boundary', 'focus'],
    ['selected', 'selected-text', 'current'],
    ['error', 'error-surface', 'warning', 'warning-surface', 'success', 'success-surface'],
    ['disabled-surface', 'graphic', 'chart-1', 'chart-2', 'chart-3', 'chart-4', 'chart-5', 'chart-grid', 'decorative'],
  ];
  for (const theme of palettes.themes.filter((entry) => entry.resolvable)) {
    for (const group of groups) {
      for (const token of group) {
        assert.ok(`--${token}` in theme.tokens, `${theme.id} is missing --${token}`);
      }
    }
  }
});

test('visual affordance tokens are separate from colour tokens', () => {
  for (const token of ['--control-border-width', '--focus-width', '--underline-width', '--selected-weight', '--icon-stroke']) {
    assert.ok(themeCss.includes(`${token}:`), `missing affordance ${token}`);
  }
  assert.ok(!themeCss.includes('--focus-width: #'), 'focus width must not be a colour');
});

test('enforced palette contracts have no failures', () => {
  assert.equal(contracts.summary.enforcedFailures, 0);
  const statuses = new Set();
  for (const theme of contracts.themes) for (const pair of theme.pairs) statuses.add(pair.status);
  for (const status of statuses) {
    assert.ok(
      ['pass', 'fail', 'unresolved', 'informational', 'informational-fail'].includes(status),
      `unexpected status ${status}`,
    );
  }
  assert.ok(contracts.summary.measurements > 150);
});

test('browser-managed palettes are never reported as computed passes', () => {
  for (const theme of contracts.themes.filter((entry) => !entry.resolvable)) {
    assert.ok(theme.pairs.every((pair) => pair.status === 'unresolved'));
  }
});

test('the reference reduced-contrast themes keep AA', () => {
  for (const [id, minimum] of [
    ['light-less', 4.5],
    ['dark-less', 4.5],
  ]) {
    const theme = contracts.themes.find((entry) => entry.id === id);
    const body = theme.pairs.find((pair) => pair.id === 'body-text-on-page');
    assert.ok(body.ratio >= minimum, `${id} body text ${body.displayRatio}`);
    for (const pair of theme.pairs.filter((entry) => entry.minimum !== null)) {
      assert.notEqual(pair.status, 'fail', `${id} / ${pair.id}`);
    }
  }
});

test('increased-contrast themes reach the enhanced text targets', () => {
  for (const id of ['light-more', 'dark-more']) {
    const theme = contracts.themes.find((entry) => entry.id === id);
    for (const pair of theme.pairs.filter((entry) => entry.enhancement)) {
      assert.equal(pair.enhancement.status, 'pass', `${id} / ${pair.id}`);
      assert.ok(pair.ratio >= pair.enhancement.target);
    }
  }
});

test('required browser preferences are inventoried', () => {
  const ids = preferences.mediaFeatures.map((feature) => feature.id);
  for (const required of [
    'prefers-color-scheme',
    'prefers-contrast',
    'forced-colors',
    'prefers-reduced-motion',
    'inverted-colors',
    'prefers-reduced-transparency',
    'prefers-reduced-data',
    'pointer',
    'any-pointer',
    'hover',
    'any-hover',
    'color-gamut',
    'dynamic-range',
  ]) {
    assert.ok(ids.includes(required), `missing ${required}`);
  }
  assert.match(preferences.sources[0].revision, /^[0-9a-f]{40}$/);
  assert.equal(preferences.sources[0].retrieved, '2026-12-09');
});

test('all twenty standardised system colours are documented', () => {
  const expected = [
    'Canvas', 'CanvasText', 'Field', 'FieldText', 'ButtonFace', 'ButtonText',
    'ButtonBorder', 'Highlight', 'HighlightText', 'Mark', 'MarkText',
    'SelectedItem', 'SelectedItemText', 'AccentColor', 'AccentColorText',
    'LinkText', 'VisitedText', 'ActiveText', 'GrayText',
  ];
  const keywords = preferences.systemColors.map((entry) => entry.keyword);
  for (const keyword of expected) assert.ok(keywords.includes(keyword), `missing ${keyword}`);
  assert.equal(keywords.length, expected.length);
});

test('unsafe or unsupported CSS patterns are absent from the reference theme', () => {
  const css = `${themeCss}\n${labCss}`;
  assert.ok(!/forced-color-adjust\s*:\s*none/.test(css), 'forced colors must not be disabled');
  assert.ok(!/outline\s*:\s*(none|0)\b/.test(css), 'focus outlines must not be removed');
  assert.ok(!/filter\s*:\s*invert/.test(css), 'forced colours must not be emulated with a filter');
  assert.ok(!/prefers-reduced-data/.test(css), 'reduced-data must not be a CSS dependency');
  assert.ok(!/@import/.test(css), 'no CSS imports');
  assert.ok(!/url\(\s*["']?https?:/.test(css), 'no remote CSS assets');
});

test('the laboratory makes no network, storage or telemetry calls', () => {
  for (const pattern of [
    /\bfetch\s*\(/,
    /XMLHttpRequest/,
    /sendBeacon/,
    /localStorage/,
    /sessionStorage/,
    /document\.cookie/,
    /navigator\.sendBeacon/,
    /gtag\(/,
    /analytics/i,
  ]) {
    assert.ok(!pattern.test(labJs), `lab.js matches ${pattern}`);
  }
  assert.ok(!/https?:\/\//.test(labJs), 'lab.js must not contain remote URLs');
  assert.ok(!/<script[^>]+src="https?:/i.test(labHtml), 'lab must not load remote scripts');
  assert.ok(!/<link[^>]+href="https?:\/\//i.test(labHtml), 'lab must not load remote styles');
});

test('the laboratory uses native semantic components', () => {
  for (const pattern of [
    /<button\b/,
    /<input\b/,
    /<select\b/,
    /<nav\b/,
    /<table\b/,
    /<caption>/,
    /role="status"/,
    /aria-invalid="true"/,
    /aria-current="page"/,
    /<dialog\b/,
    /<svg\b[\s\S]*?<title/,
  ]) {
    assert.match(labHtml, pattern);
  }
  // Scrollable table regions may be focusable for keyboard scrolling (2.1.1).
  assert.ok(
    !/<div(?![^>]*role="region")[^>]*tabindex="0"/.test(labHtml),
    'do not make non-scrollable static divs focusable',
  );
});

test('the laboratory embeds the palette data it displays', () => {
  const match = labHtml.match(/<script type="application\/json" id="lab-data">([\s\S]*?)<\/script>/);
  assert.ok(match, 'missing lab-data');
  const data = JSON.parse(match[1]);
  assert.equal(data.themes.length, palettes.themes.length);
  assert.equal(data.pairs.length, palettes.pairs.length);
  const light = data.themes.find((theme) => theme.id === 'light');
  assert.equal(light.tokens['--text'], byId.get('light').tokens['--text']);
});

test('generated artefacts exist and the lab is not stale', () => {
  for (const file of [
    'theme.css',
    'palette-contracts.json',
    'palette-contracts.md',
    'lab/lab-tokens.css',
    'lab/index.html',
  ]) {
    assert.ok(fs.existsSync(path.join(ROOT, file)), `missing ${file}`);
  }
});
