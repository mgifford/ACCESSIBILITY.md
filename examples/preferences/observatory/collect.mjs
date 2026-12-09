#!/usr/bin/env node
/**
 * System Colour Observatory collector.
 *
 * Reads standardised CSS system colours in real browser engines, records
 * computed and painted values, compares equivalent environments over time,
 * and regenerates the static dashboard.
 *
 * Design rules:
 * - Emulation is labelled as emulation. Playwright WebKit is not Safari.
 * - A failed or empty run never replaces the last-known-good snapshot.
 * - An engine or operating-system change is classified as an environment
 *   change, not a browser regression.
 * - Colour changes are not automatically accessibility failures. Only a
 *   verified contrast decrease creates a review alert, and alerts are
 *   deduplicated. No issues are created.
 *
 * Usage:
 *   node observatory/collect.mjs
 *   node observatory/collect.mjs --date=2026-12-09
 *   node observatory/collect.mjs --engines=chromium,firefox
 *   node observatory/collect.mjs --check
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { chromium, firefox, webkit } from 'playwright';
import { PNG } from 'pngjs';

import { contrastRatio, displayRatio, parseColor, composite } from '../lib/contrast.mjs';
import { renderDashboard } from './dashboard.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OBS = HERE;
const ROOT = path.resolve(HERE, '..');
const PROBE = path.join(OBS, 'probe', 'index.html');
const OBSERVATIONS = path.join(OBS, 'observations');
const CURRENT = path.join(OBS, 'current.json');
const HISTORY = path.join(OBS, 'history.json');
const ALERTS = path.join(OBS, 'alerts.json');
const STATUS = path.join(OBS, 'status.json');
const DASHBOARD = path.join(OBS, 'index.html');
const MAX_AGE_DAYS = 14;

const ENGINES = { chromium, firefox, webkit };
const PRODUCTS = {
  chromium: 'Playwright Chromium',
  firefox: 'Playwright Firefox',
  webkit: 'Playwright WebKit (not Safari)',
};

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

const PAIRS = [
  { id: 'Canvas|CanvasText', foreground: 'CanvasText', background: 'Canvas', kind: 'text' },
  { id: 'Field|FieldText', foreground: 'FieldText', background: 'Field', kind: 'text' },
  { id: 'ButtonFace|ButtonText', foreground: 'ButtonText', background: 'ButtonFace', kind: 'text' },
  { id: 'ButtonBorder|ButtonFace', foreground: 'ButtonBorder', background: 'ButtonFace', kind: 'non-text' },
  { id: 'Highlight|HighlightText', foreground: 'HighlightText', background: 'Highlight', kind: 'text' },
  { id: 'Mark|MarkText', foreground: 'MarkText', background: 'Mark', kind: 'text' },
  { id: 'SelectedItem|SelectedItemText', foreground: 'SelectedItemText', background: 'SelectedItem', kind: 'text' },
  { id: 'AccentColor|AccentColorText', foreground: 'AccentColorText', background: 'AccentColor', kind: 'text' },
  { id: 'LinkText|Canvas', foreground: 'LinkText', background: 'Canvas', kind: 'text' },
  { id: 'VisitedText|Canvas', foreground: 'VisitedText', background: 'Canvas', kind: 'text' },
  { id: 'ActiveText|Canvas', foreground: 'ActiveText', background: 'Canvas', kind: 'text' },
  { id: 'GrayText|Canvas', foreground: 'GrayText', background: 'Canvas', kind: 'informational' },
];

function parseArgs(argv) {
  const options = { date: new Date().toISOString().slice(0, 10), engines: Object.keys(ENGINES), check: false, dashboardOnly: false };
  for (const arg of argv) {
    if (arg === '--check') options.check = true;
    else if (arg === '--dashboard-only') options.dashboardOnly = true;
    else if (arg.startsWith('--date=')) options.date = arg.slice('--date='.length);
    else if (arg.startsWith('--engines=')) options.engines = arg.slice('--engines='.length).split(',').filter(Boolean);
  }
  for (const engine of options.engines) {
    if (!ENGINES[engine]) throw new Error(`Unknown engine "${engine}"`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(options.date)) throw new Error('--date must be YYYY-MM-DD');
  return options;
}

function readJson(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return fallback;
  }
}

function writeJson(file, value) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`);
}

function sha(value) {
  return crypto.createHash('sha256').update(value).digest('hex');
}

function daysBetween(from, to) {
  return Math.floor((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86400000);
}

function launchOptions(engine) {
  const options = { timeout: 60000 };
  if (engine === 'firefox' && process.platform === 'darwin' && process.env.DSH_SHELL === '1') {
    options.env = {
      ...process.env,
      MOZ_DISABLE_CONTENT_SANDBOX: '1',
      MOZ_DISABLE_GMP_SANDBOX: '1',
      MOZ_DISABLE_RDD_SANDBOX: '1',
    };
  }
  return options;
}

function sentinelIsEnforced(baseline, forced) {
  return baseline.background !== forced.background || baseline.color !== forced.color;
}

function rgbOnly(value) {
  try {
    const parsed = parseColor(value);
    return { r: Math.round(parsed.r), g: Math.round(parsed.g), b: Math.round(parsed.b), a: parsed.a };
  } catch {
    return null;
  }
}

function paintedString(pixel) {
  return pixel ? `rgb(${pixel.r}, ${pixel.g}, ${pixel.b})` : null;
}

async function readProbe(page) {
  return page.evaluate(() => {
    const keywords = [...document.querySelectorAll('.swatch')].map((element) => element.dataset.keyword);
    const values = {};
    for (const keyword of keywords) {
      const colorProbe = document.querySelector(`[data-color-probe="${keyword}"]`);
      const backgroundProbe = document.querySelector(`[data-background-probe="${keyword}"]`);

      colorProbe.style.color = 'rgb(1, 2, 3)';
      colorProbe.style.color = keyword;
      const color = getComputedStyle(colorProbe).color;

      backgroundProbe.style.backgroundColor = 'rgb(4, 5, 6)';
      backgroundProbe.style.backgroundColor = keyword;
      const background = getComputedStyle(backgroundProbe).backgroundColor;

      values[keyword] = {
        color,
        colorStatus: color === 'rgb(1, 2, 3)' ? 'unsupported' : 'observed',
        background,
        backgroundStatus: background === 'rgb(4, 5, 6)' ? 'unsupported' : 'observed',
      };
    }

    const sentinel = getComputedStyle(document.getElementById('author-colour'));
    const grid = document.getElementById('grid').getBoundingClientRect();
    const boxes = {};
    for (const element of document.querySelectorAll('.swatch')) {
      const box = element.getBoundingClientRect();
      boxes[element.dataset.keyword] = {
        x: box.x - grid.x,
        y: box.y - grid.y,
        width: box.width,
        height: box.height,
      };
    }
    return {
      values,
      boxes,
      grid: { width: grid.width, height: grid.height },
      sentinel: {
        background: sentinel.backgroundColor,
        color: sentinel.color,
        border: sentinel.borderTopColor,
      },
    };
  });
}

function samplePng(buffer, boxes) {
  const png = PNG.sync.read(buffer);
  const painted = {};
  for (const [keyword, box] of Object.entries(boxes)) {
    const x = Math.floor(box.x + box.width / 2);
    const y = Math.floor(box.y + box.height / 2);
    if (x < 0 || y < 0 || x >= png.width || y >= png.height) {
      painted[keyword] = null;
      continue;
    }
    const index = (y * png.width + x) * 4;
    painted[keyword] = { r: png.data[index], g: png.data[index + 1], b: png.data[index + 2] };
  }
  return painted;
}

function pairObservation(definition, values) {
  const foregroundEntry = values[definition.foreground];
  const backgroundEntry = values[definition.background];
  const foreground = TEXT_KEYWORDS.has(definition.foreground)
    ? foregroundEntry?.color
    : foregroundEntry?.background;
  const background = backgroundEntry?.background;
  const foregroundOk =
    TEXT_KEYWORDS.has(definition.foreground)
      ? foregroundEntry?.colorStatus === 'observed'
      : foregroundEntry?.backgroundStatus === 'observed';
  const backgroundOk = backgroundEntry?.backgroundStatus === 'observed';

  const result = {
    id: definition.id,
    kind: definition.kind,
    foreground: definition.foreground,
    background: definition.background,
    foregroundValue: foreground ?? null,
    backgroundValue: background ?? null,
  };

  if (!foregroundOk || !backgroundOk || !foreground || !background) {
    return { ...result, status: 'unresolved', reason: 'One or both keywords are unsupported or unobservable.' };
  }
  let fg;
  let bg;
  try {
    fg = parseColor(foreground);
    bg = parseColor(background);
  } catch {
    return { ...result, status: 'unresolved', reason: 'A value could not be parsed as an sRGB colour.' };
  }

  // A translucent background has an unknown painted backdrop. Do not guess.
  if (bg.a < 1) {
    return {
      ...result,
      status: 'unresolved',
      reason: 'The background is translucent; the painted backdrop is unknown.',
    };
  }

  // A translucent foreground over an opaque paired background is a
  // straightforward source-over composite. Record the assumption explicitly.
  let resolvedForeground = fg;
  let compositing = 'none';
  if (fg.a < 1) {
    resolvedForeground = composite(fg, bg);
    compositing = 'foreground-over-background';
  }

  const ratio = contrastRatio(resolvedForeground, bg);
  return {
    ...result,
    ratio: Number(ratio.toFixed(6)),
    displayRatio: displayRatio(ratio),
    status: 'measured',
    compositing,
    assumption:
      compositing === 'none'
        ? null
        : 'The translucent foreground was composited over the opaque paired background. This is not a pixel measurement.',
    belowAa:
      definition.kind === 'text'
        ? ratio < 4.5
        : definition.kind === 'non-text'
          ? ratio < 3
          : null,
  };
}

async function collectContext(page, definition, baselineSentinel) {
  await page.emulateMedia({
    colorScheme: definition.colourScheme,
    contrast: definition.contrast,
    forcedColors: definition.forcedColors,
    reducedMotion: 'no-preference',
  });
  await page.waitForTimeout(60);
  // System colours resolve against the used colour scheme. Emulation metadata
  // alone is not sufficient in every engine, so set the CSS property explicitly.
  await page.evaluate((scheme) => {
    document.documentElement.style.colorScheme = scheme;
  }, definition.colourScheme);

  const support = await page.evaluate(() => {
    const style = getComputedStyle(document.getElementById('media-probe'));
    const flag = (name) => style.getPropertyValue(name).trim() === '1';
    return {
      contrastMore: {
        cssApplied: flag('--contrast-more'),
        mediaReported: matchMedia('(prefers-contrast: more)').matches,
      },
      contrastLess: {
        cssApplied: flag('--contrast-less'),
        mediaReported: matchMedia('(prefers-contrast: less)').matches,
      },
      forced: {
        cssApplied: flag('--forced'),
        mediaReported: matchMedia('(forced-colors: active)').matches,
      },
      reducedMotion: {
        cssApplied: flag('--reduced-motion'),
        mediaReported: matchMedia('(prefers-reduced-motion: reduce)').matches,
      },
      reducedTransparency: {
        cssApplied: flag('--reduced-transparency'),
        mediaReported: matchMedia('(prefers-reduced-transparency: reduce)').matches,
      },
      inverted: {
        cssApplied: flag('--inverted'),
        mediaReported: matchMedia('(inverted-colors: inverted)').matches,
      },
    };
  });

  if (definition.contrast === 'more' && !support.contrastMore.cssApplied) {
    return {
      ...definition,
      status: 'unsupported',
      support,
      reason: 'The prefers-contrast: more media query did not apply to CSS under emulation.',
    };
  }
  if (definition.forcedColors === 'active' && !support.forced.cssApplied) {
    return {
      ...definition,
      status: 'unsupported',
      support,
      reason: 'The forced-colors: active media query did not apply to CSS under emulation.',
    };
  }

  const read = await readProbe(page);
  const forcedEnforced =
    definition.forcedColors === 'active'
      ? sentinelIsEnforced(baselineSentinel, read.sentinel)
      : false;

  const screenshot = await page.locator('#grid').screenshot({ type: 'png' });
  const painted = samplePng(screenshot, read.boxes);

  const values = {};
  for (const [keyword, entry] of Object.entries(read.values)) {
    const paintedPixel = painted[keyword];
    const paintedValue = paintedString(paintedPixel);
    values[keyword] = {
      color: entry.color,
      colorStatus: entry.colorStatus,
      background: entry.background,
      backgroundStatus: entry.backgroundStatus,
      painted: paintedValue,
      paintedStatus: paintedPixel ? 'observed' : 'unobservable',
      paintedMatchesBackground: paintedValue === entry.background,
    };
  }

  const limitations = [
    'Playwright media emulation; not native operating-system behaviour.',
    'Painted value sampled from the centre pixel of a screenshot; colour management may alter it.',
  ];
  if (definition.forcedColors === 'active') {
    limitations.push(
      forcedEnforced
        ? 'The engine enforced a forced palette under emulation.'
        : 'The media query matched but the engine did not enforce a palette. Do not treat this as forced-colours support.',
    );
  }
  if (definition.contrast === 'more') {
    limitations.push('Contrast preference was emulated by the automation tool.');
  }
  limitations.push('AccentColor may be a privacy-protected fixed value. VisitedText is not measured from a visited link.');
  for (const [name, entry] of Object.entries(support)) {
    if (entry.mediaReported !== entry.cssApplied) {
      limitations.push(
        `matchMedia ${name} reported ${entry.mediaReported} but the CSS media query applied ${entry.cssApplied}. The result is treated as unsupported for this run.`,
      );
    }
  }

  return {
    ...definition,
    status: 'observed',
    forcedEnforced,
    support,
    values,
    pairs: PAIRS.map((pair) => pairObservation(pair, values)),
    limitations,
  };
}

function loadPreviousObservation(date) {
  if (!fs.existsSync(OBSERVATIONS)) return null;
  const files = fs
    .readdirSync(OBSERVATIONS)
    .filter((file) => /^\d{4}-\d{2}-\d{2}\.json$/.test(file))
    .map((file) => file.replace('.json', ''))
    .filter((fileDate) => fileDate < date)
    .sort();
  if (files.length === 0) return null;
  return readJson(path.join(OBSERVATIONS, `${files[files.length - 1]}.json`), null);
}

function contextKey(context) {
  return `${context.colourScheme}|${context.contrast}|${context.forcedColors}`;
}

export function computeHistory(previous, observation) {
  if (!previous) return [];
  const entries = [];
  const previousEngines = new Map(previous.engines.map((engine) => [engine.engine, engine]));

  for (const engine of observation.engines) {
    if (!engine.contexts) continue;
    const old = previousEngines.get(engine.engine);
    if (!old?.contexts) continue;
    const environmentChanged =
      old.version !== engine.version || old.os?.platform !== engine.os?.platform || old.os?.release !== engine.os?.release;
    const oldContexts = new Map(old.contexts.map((context) => [contextKey(context), context]));

    for (const context of engine.contexts) {
      if (context.status !== 'observed') continue;
      const oldContext = oldContexts.get(contextKey(context));
      if (!oldContext || oldContext.status !== 'observed') continue;

      for (const [keyword, value] of Object.entries(context.values)) {
        const oldValue = oldContext.values?.[keyword];
        if (!oldValue) continue;
        for (const property of ['color', 'background']) {
          if (value[property] && oldValue[property] && value[property] !== oldValue[property]) {
            entries.push({
              date: observation.observationDate,
              engine: engine.engine,
              engineVersion: engine.version,
              os: engine.os,
              context: contextKey(context),
              keyword,
              property,
              from: oldValue[property],
              to: value[property],
              classification: environmentChanged ? 'environment-change' : 'colour-change',
            });
          }
        }
      }
    }
  }
  return entries;
}

export function computeAlerts(previous, observation, existingAlerts) {
  const alerts = [...(existingAlerts.alerts ?? [])];
  if (!previous) return { schemaVersion: '1.0', alerts };
  const byFingerprint = new Map(alerts.map((alert) => [alert.fingerprint, alert]));
  const previousEngines = new Map(previous.engines.map((engine) => [engine.engine, engine]));

  for (const engine of observation.engines) {
    if (!engine.contexts) continue;
    const old = previousEngines.get(engine.engine);
    if (!old?.contexts) continue;
    if (old.version !== engine.version) continue;
    if (old.os?.platform !== engine.os?.platform || old.os?.release !== engine.os?.release) continue;
    const oldContexts = new Map(old.contexts.map((context) => [contextKey(context), context]));

    for (const context of engine.contexts) {
      if (context.status !== 'observed') continue;
      const oldContext = oldContexts.get(contextKey(context));
      if (!oldContext || oldContext.status !== 'observed') continue;
      for (const pair of context.pairs) {
        const oldPair = oldContext.pairs?.find((entry) => entry.id === pair.id);
        if (!oldPair || pair.status !== 'measured' || oldPair.status !== 'measured') continue;
        if (pair.ratio === undefined || oldPair.ratio === undefined) continue;
        const threshold = pair.kind === 'text' ? 4.5 : pair.kind === 'non-text' ? 3 : null;
        const decreased = pair.ratio < oldPair.ratio - 0.1;
        if (!decreased || threshold === null || pair.ratio >= threshold) continue;

        const fingerprint = sha(
          [engine.engine, engine.version, engine.os?.platform, engine.os?.release, contextKey(context), pair.id, oldPair.ratio, pair.ratio].join('|'),
        ).slice(0, 16);
        const existing = byFingerprint.get(fingerprint);
        if (existing) {
          existing.lastSeen = observation.observationDate;
          existing.occurrences += 1;
        } else {
          const alert = {
            id: `alert-${fingerprint}`,
            fingerprint,
            severity: 'review',
            kind: 'contrast-decrease',
            engine: engine.engine,
            engineVersion: engine.version,
            os: engine.os,
            context: contextKey(context),
            pair: pair.id,
            from: oldPair.displayRatio,
            to: pair.displayRatio,
            message: `${pair.id} contrast decreased from ${oldPair.displayRatio} to ${pair.displayRatio} in ${contextKey(context)}. Review against a reviewed baseline; this is not automatically an accessibility failure.`,
            firstSeen: observation.observationDate,
            lastSeen: observation.observationDate,
            occurrences: 1,
          };
          alerts.push(alert);
          byFingerprint.set(fingerprint, alert);
        }
      }
    }
  }
  return { schemaVersion: '1.0', alerts };
}

function buildCurrent(observation, status) {
  // The compact snapshot keeps the measured pair outcomes. Full keyword values,
  // support probes and limitations stay in the versioned observation file.
  return {
    schemaVersion: '1.0',
    observationDate: observation.observationDate,
    collectedAt: observation.collectedAt,
    collector: observation.collector,
    stale: status.stale,
    lastSuccess: status.lastSuccess,
    maxAgeDays: MAX_AGE_DAYS,
    fullObservation: `./observations/${observation.observationDate}.json`,
    engines: observation.engines.map((engine) => ({
      engine: engine.engine,
      product: engine.product,
      version: engine.version,
      os: engine.os,
      failures: engine.failures,
      contexts: engine.contexts.map((context) => ({
        id: context.id,
        colourScheme: context.colourScheme,
        contrast: context.contrast,
        forcedColors: context.forcedColors,
        status: context.status,
        forcedEnforced: context.forcedEnforced ?? false,
        reason: context.reason,
        pairs: context.pairs,
      })),
    })),
  };
}

function buildStatus(previousStatus, observation, failures) {
  const success = failures.length < observation.engines.length || observation.engines.some((engine) => engine.contexts?.length);
  const lastSuccess = success ? observation.observationDate : previousStatus?.lastSuccess ?? null;
  return {
    schemaVersion: '1.0',
    lastAttempt: observation.collectedAt,
    lastSuccess,
    stale: lastSuccess ? daysBetween(lastSuccess, new Date().toISOString().slice(0, 10)) > MAX_AGE_DAYS : true,
    maxAgeDays: MAX_AGE_DAYS,
    failures,
    engines: Object.fromEntries(
      observation.engines.map((engine) => [
        engine.engine,
        { version: engine.version, contexts: engine.contexts?.length ?? 0, failures: engine.failures },
      ]),
    ),
  };
}

export async function collect(options) {
  if (!fs.existsSync(PROBE)) throw new Error('Probe page is missing');
  const collectedAt = new Date().toISOString();
  const observation = {
    schemaVersion: '1.0',
    observationDate: options.date,
    collectedAt,
    collector: { name: 'system-colour-observatory', version: '1.0.0' },
    environment: {
      os: { platform: os.platform(), release: os.release(), version: os.version(), arch: os.arch() },
      node: process.version,
      playwright: '1.65.1',
      timezone: 'UTC',
    },
    engines: [],
    failures: [],
  };

  for (const engineName of options.engines) {
    const engineRecord = {
      engine: engineName,
      product: PRODUCTS[engineName],
      nativeProduct: 'not tested; Playwright is not the branded product',
      version: null,
      os: { platform: os.platform(), release: os.release(), version: os.version() },
      contexts: [],
      failures: [],
    };
    let browser;
    try {
      browser = await ENGINES[engineName].launch(launchOptions(engineName));
      engineRecord.version = browser.version();
      const page = await browser.newPage({ viewport: { width: 400, height: 400 }, deviceScaleFactor: 1 });
      await page.goto(pathToFileURL(PROBE).href);

      // Baseline sentinel values before any forced-colours emulation.
      await page.emulateMedia({ colorScheme: 'light', contrast: 'no-preference', forcedColors: 'none', reducedMotion: 'no-preference' });
      const baseline = await readProbe(page);

      const definitions = [
        { id: 'light', colourScheme: 'light', contrast: 'no-preference', forcedColors: 'none' },
        { id: 'light-more', colourScheme: 'light', contrast: 'more', forcedColors: 'none' },
        { id: 'dark', colourScheme: 'dark', contrast: 'no-preference', forcedColors: 'none' },
        { id: 'dark-more', colourScheme: 'dark', contrast: 'more', forcedColors: 'none' },
        { id: 'forced-light', colourScheme: 'light', contrast: 'no-preference', forcedColors: 'active' },
        { id: 'forced-dark', colourScheme: 'dark', contrast: 'no-preference', forcedColors: 'active' },
      ];

      for (const definition of definitions) {
        try {
          const context = await collectContext(page, definition, baseline.sentinel);
          engineRecord.contexts.push(context);
        } catch (error) {
          engineRecord.failures.push({ context: definition.id, message: error.message });
        }
      }
    } catch (error) {
      engineRecord.failures.push({ context: 'launch', message: error.message });
    } finally {
      await browser?.close().catch(() => {});
    }
    observation.engines.push(engineRecord);
    if (engineRecord.failures.length && engineRecord.contexts.length === 0) {
      observation.failures.push({ engine: engineName, message: engineRecord.failures.map((failure) => failure.message).join('; ') });
    }
  }

  return observation;
}

function writeDashboard() {
  const current = readJson(CURRENT, null);
  const history = readJson(HISTORY, { schemaVersion: '1.0', entries: [] });
  const alerts = readJson(ALERTS, { schemaVersion: '1.0', alerts: [] });
  const status = readJson(STATUS, null);
  if (!current) return;
  const observation = readJson(
    path.join(OBSERVATIONS, `${current.observationDate}.json`),
    null,
  );
  fs.writeFileSync(DASHBOARD, renderDashboard({ current, history, alerts, status, observation }));
}

async function main() {
  const options = parseArgs(process.argv.slice(2));

  if (options.dashboardOnly) {
    writeDashboard();
    console.log('Regenerated observatory/index.html from the current snapshot.');
    return;
  }

  if (options.check) {
    const status = readJson(STATUS, null);
    if (!status) {
      console.error('No observatory status. Run the collector first.');
      process.exit(1);
    }
    if (status.failures?.length) {
      console.error(`Observatory collection failures: ${status.failures.length}`);
      for (const failure of status.failures) console.error(`  - ${failure.engine}: ${failure.message}`);
      process.exit(1);
    }
    if (status.stale) {
      console.error(`Observatory snapshot is stale (last success ${status.lastSuccess ?? 'never'}).`);
      process.exit(1);
    }
    console.log(`Observatory snapshot is current (last success ${status.lastSuccess}).`);
    return;
  }

  const observation = await collect(options);
  const successfulEngines = observation.engines.filter((engine) => engine.contexts.length > 0);

  if (successfulEngines.length === 0) {
    const previousStatus = readJson(STATUS, null);
    const failures = observation.failures.length
      ? observation.failures
      : observation.engines.flatMap((engine) =>
          engine.failures.map((failure) => ({ engine: engine.engine, message: failure.message })),
        );
    const status = {
      schemaVersion: '1.0',
      lastAttempt: observation.collectedAt,
      lastSuccess: previousStatus?.lastSuccess ?? null,
      stale: true,
      maxAgeDays: MAX_AGE_DAYS,
      failures,
      engines: previousStatus?.engines ?? {},
    };
    writeJson(STATUS, status);
    writeDashboard();
    console.error('No engine produced an observation. The last-known-good snapshot was preserved.');
    process.exit(1);
  }

  const previous = loadPreviousObservation(options.date);
  const history = readJson(HISTORY, { schemaVersion: '1.0', entries: [] });
  const newEntries = computeHistory(previous, observation);
  const seen = new Set(history.entries.map((entry) => sha(JSON.stringify(entry))));
  for (const entry of newEntries) {
    const key = sha(JSON.stringify(entry));
    if (!seen.has(key)) {
      history.entries.push(entry);
      seen.add(key);
    }
  }
  history.entries.sort((a, b) =>
    a.date === b.date ? `${a.engine}|${a.context}|${a.keyword}`.localeCompare(`${b.engine}|${b.context}|${b.keyword}`) : a.date.localeCompare(b.date),
  );

  const existingAlerts = readJson(ALERTS, { schemaVersion: '1.0', alerts: [] });
  const alerts = computeAlerts(previous, observation, existingAlerts);
  const previousStatus = readJson(STATUS, null);
  const status = buildStatus(previousStatus, observation, observation.failures);

  writeJson(path.join(OBSERVATIONS, `${options.date}.json`), observation);
  writeJson(HISTORY, history);
  writeJson(ALERTS, alerts);
  writeJson(CURRENT, buildCurrent(observation, status));
  writeJson(STATUS, status);
  writeDashboard();

  console.log(
    `Observed ${successfulEngines.length} engine(s), ${successfulEngines.reduce((sum, engine) => sum + engine.contexts.length, 0)} context(s); ` +
      `${newEntries.length} colour change(s), ${alerts.alerts.length} deduplicated alert(s).`,
  );
  for (const engine of observation.engines) {
    if (engine.failures.length) {
      for (const failure of engine.failures) console.warn(`  ${engine.engine}/${failure.context}: ${failure.message}`);
    }
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
