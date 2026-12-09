import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { computeHistory, computeAlerts } from '../observatory/collect.mjs';
import { renderDashboard } from '../observatory/dashboard.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const readJson = (file) => JSON.parse(fs.readFileSync(path.join(ROOT, file), 'utf8'));
const exists = (file) => fs.existsSync(path.join(ROOT, file));

const current = readJson('observatory/current.json');
const status = readJson('observatory/status.json');
const observation = readJson(`observatory/${current.fullObservation.replace('./', '')}`);
const history = readJson('observatory/history.json');
const alerts = readJson('observatory/alerts.json');

/* ---------------------------------------------------------------------------
 * Real snapshot shape
 * ------------------------------------------------------------------------ */

test('the current snapshot is compact and points to the full observation', () => {
  assert.equal(current.schemaVersion, '1.0');
  assert.equal(current.observationDate, '2026-12-09');
  assert.match(current.fullObservation, /^\.\/observations\/2026-12-09\.json$/);
  assert.equal(current.engines.length, 3);
  for (const engine of current.engines) {
    for (const context of engine.contexts) {
      assert.equal(context.values, undefined, 'compact snapshot must not repeat full keyword values');
      assert.equal(context.support, undefined);
      if (context.status === 'observed') {
        assert.ok(Array.isArray(context.pairs));
      } else {
        assert.ok(context.reason, 'unsupported contexts need an explicit reason');
      }
    }
  }
});

test('the full observation records every standardised system colour', () => {
  const keywords = [
    'Canvas', 'CanvasText', 'Field', 'FieldText', 'ButtonFace', 'ButtonText',
    'ButtonBorder', 'Highlight', 'HighlightText', 'Mark', 'MarkText',
    'SelectedItem', 'SelectedItemText', 'AccentColor', 'AccentColorText',
    'LinkText', 'VisitedText', 'ActiveText', 'GrayText',
  ];
  assert.equal(observation.engines.length, 3);
  for (const engine of observation.engines) {
    assert.ok(engine.version, `${engine.engine} version`);
    assert.equal(engine.os.platform, observation.environment.os.platform);
    for (const context of engine.contexts.filter((entry) => entry.status === 'observed')) {
      for (const keyword of keywords) {
        assert.ok(context.values[keyword], `${engine.engine}/${context.id} missing ${keyword}`);
      }
      assert.equal(context.pairs.length, 12);
      assert.ok(context.limitations.some((line) => line.includes('emulation')));
    }
  }
});

test('dark contexts resolve a different system palette from light', () => {
  for (const engine of observation.engines) {
    const contexts = new Map(engine.contexts.map((context) => [context.id, context]));
    const light = contexts.get('light');
    const dark = contexts.get('dark');
    if (light?.status !== 'observed' || dark?.status !== 'observed') continue;
    assert.notEqual(
      light.values.Canvas.background,
      dark.values.Canvas.background,
      `${engine.engine}: dark Canvas must differ from light Canvas`,
    );
  }
});

test('emulation capability is recorded honestly', () => {
  const firefox = observation.engines.find((engine) => engine.engine === 'firefox');
  const firefoxMore = firefox.contexts.find((context) => context.id === 'light-more');
  assert.equal(firefoxMore.status, 'unsupported', 'Firefox contrast emulation must not be reported as applied');

  const webkit = observation.engines.find((engine) => engine.engine === 'webkit');
  const webkitForced = webkit.contexts.find((context) => context.id === 'forced-light');
  assert.equal(webkitForced.forcedEnforced, false, 'WebKit does not enforce a forced palette');

  const chromium = observation.engines.find((engine) => engine.engine === 'chromium');
  const chromiumForced = chromium.contexts.find((context) => context.id === 'forced-light');
  assert.equal(chromiumForced.forcedEnforced, true);
});

test('the snapshot separates unresolved, unsupported and measured outcomes', () => {
  assert.equal(status.stale, false);
  assert.equal(status.lastSuccess, '2026-12-09');
  assert.deepEqual(status.failures, []);
  let measured = 0;
  let unresolved = 0;
  let unsupportedContexts = 0;
  for (const engine of current.engines) {
    for (const context of engine.contexts) {
      if (context.status === 'unsupported') unsupportedContexts += 1;
      for (const pair of context.pairs ?? []) {
        if (pair.status === 'measured') measured += 1;
        if (pair.status === 'unresolved') unresolved += 1;
      }
    }
  }
  assert.ok(measured > 100);
  assert.ok(unresolved > 0, 'some system colors are unsupported in some engines');
  assert.ok(unsupportedContexts > 0, 'Firefox contrast emulation is unsupported');
});

test('no screenshots are archived', () => {
  const files = fs.readdirSync(path.join(ROOT, 'observatory/observations'));
  for (const file of files) assert.match(file, /^\d{4}-\d{2}-\d{2}\.json$/);
});

/* ---------------------------------------------------------------------------
 * Synthetic change and alert logic (not observations)
 * ------------------------------------------------------------------------ */

function synthetic(version, values, ratio) {
  return {
    observationDate: '2026-12-09',
    engines: [
      {
        engine: 'chromium',
        version,
        os: { platform: 'darwin', release: '25.0.0' },
        contexts: [
          {
            id: 'light',
            colourScheme: 'light',
            contrast: 'no-preference',
            forcedColors: 'none',
            status: 'observed',
            values: { Canvas: { color: 'rgb(0, 0, 0)', background: values } },
            pairs: [
              {
                id: 'Canvas|CanvasText',
                kind: 'text',
                status: 'measured',
                ratio,
                displayRatio: `${ratio.toFixed(2)}:1`,
              },
            ],
          },
        ],
      },
    ],
  };
}

test('a colour change in an equivalent environment is classified as a colour change', () => {
  const entries = computeHistory(synthetic('159.0', 'rgb(255, 255, 255)', 21), synthetic('159.0', 'rgb(250, 250, 250)', 20));
  assert.equal(entries.length, 1);
  assert.equal(entries[0].keyword, 'Canvas');
  assert.equal(entries[0].property, 'background');
  assert.equal(entries[0].classification, 'colour-change');
});

test('an engine or operating-system change is not a browser regression', () => {
  const versionChange = computeHistory(synthetic('159.0', 'rgb(255, 255, 255)', 21), synthetic('160.0', 'rgb(250, 250, 250)', 20));
  assert.equal(versionChange[0].classification, 'environment-change');

  const osChange = synthetic('159.0', 'rgb(255, 255, 255)', 21);
  const changedOs = synthetic('159.0', 'rgb(250, 250, 250)', 20);
  changedOs.engines[0].os.release = '25.1.0';
  assert.equal(computeHistory(osChange, changedOs)[0].classification, 'environment-change');
});

test('a verified contrast decrease creates one deduplicated alert', () => {
  const previous = synthetic('159.0', 'rgb(255, 255, 255)', 4.6);
  const next = synthetic('159.0', 'rgb(255, 255, 255)', 4.2);
  const first = computeAlerts(previous, next, { schemaVersion: '1.0', alerts: [] });
  assert.equal(first.alerts.length, 1);
  assert.equal(first.alerts[0].kind, 'contrast-decrease');
  assert.equal(first.alerts[0].severity, 'review');

  const second = computeAlerts(previous, next, first);
  assert.equal(second.alerts.length, 1, 'identical alert must not be duplicated');
  assert.equal(second.alerts[0].occurrences, 2);
});

test('a colour change that keeps contrast above the threshold creates no alert', () => {
  const previous = synthetic('159.0', 'rgb(255, 255, 255)', 21);
  const next = synthetic('159.0', 'rgb(250, 250, 250)', 20);
  assert.equal(computeAlerts(previous, next, { schemaVersion: '1.0', alerts: [] }).alerts.length, 0);
});

/* ---------------------------------------------------------------------------
 * Dashboard
 * ------------------------------------------------------------------------ */

test('the dashboard is static, self-contained and reports outcomes in text', () => {
  const html = fs.readFileSync(path.join(ROOT, 'observatory/index.html'), 'utf8');
  assert.ok(!/<script/i.test(html), 'dashboard must not use JavaScript');
  assert.ok(!/<img/i.test(html), 'dashboard must not archive screenshots');
  assert.ok(!/(src|href)="https?:/i.test(html), 'dashboard must not load remote assets');
  assert.match(html, /<caption>/);
  assert.match(html, /System Colour Observatory/);
  assert.match(html, /Playwright WebKit \(not Safari\)/);
  assert.match(html, /below 4\.5:1/);
});

test('the dashboard includes a system-colour grid for every engine and context', () => {
  const html = fs.readFileSync(path.join(ROOT, 'observatory/index.html'), 'utf8');
  assert.match(html, /System colour grid/);
  assert.match(html, /Playwright Chromium/);
  assert.match(html, /Playwright Firefox/);
  assert.match(html, /Playwright WebKit \(not Safari\)/);
  assert.match(html, /Forced light/);
  assert.match(html, /Forced dark/);
  assert.match(html, /palette not enforced/);
  assert.match(html, /<code>rgb/);
  for (const context of ['Light', 'Dark', 'Forced light', 'Forced dark']) {
    assert.match(html, new RegExp(`Browser differences: ${context}`));
  }
  assert.ok(
    html.indexOf('Browser differences') < html.indexOf('Current observations'),
    'browser differences should be the first comparison',
  );
  assert.ok((html.match(/class="sw"/g) ?? []).length >= 200, 'expected a swatch grid, not only pair tables');
});

test('the dashboard shows a stale state and failure list when asked', () => {
  const stale = renderDashboard({
    current: { ...current, stale: true },
    history,
    alerts,
    status: { ...status, stale: true, failures: [{ engine: 'chromium', message: 'timeout' }] },
    observation,
  });
  assert.match(stale, /Stale or incomplete/);
  assert.match(stale, /chromium: timeout/);
});

test('the dashboard lists deduplicated alerts without creating issues', () => {
  const withAlert = {
    schemaVersion: '1.0',
    alerts: [
      {
        id: 'alert-test',
        fingerprint: 'test',
        severity: 'review',
        kind: 'contrast-decrease',
        message: 'Canvas|CanvasText contrast decreased.',
        firstSeen: '2026-12-01',
        lastSeen: '2026-12-09',
        occurrences: 2,
      },
    ],
  };
  const html = renderDashboard({ current, history, alerts: withAlert, status, observation });
  assert.match(html, /Review:/);
  assert.match(html, /2 observation/);
  assert.match(html, /do not create issues/);
});

test('generated observatory files exist', () => {
  for (const file of [
    'observatory/current.json',
    'observatory/status.json',
    'observatory/history.json',
    'observatory/alerts.json',
    'observatory/index.html',
    'observatory/observations/2026-12-09.json',
  ]) {
    assert.ok(exists(file), `missing ${file}`);
  }
});
