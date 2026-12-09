#!/usr/bin/env node
/**
 * Measure the preference toolkit's resource footprint and rendered cost.
 *
 * Reports raw and gzip bytes, request counts, DOM size and Chromium script
 * duration. Token counts are NOT measured because no tokenizer is installed;
 * the report states that explicitly rather than estimating.
 *
 * Usage:
 *   node scripts/measure.mjs [--out ../../docs/preference-measurements.json]
 */
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { chromium } from 'playwright';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const REPO = path.resolve(ROOT, '../..');
const BASELINE = 'f2371e5';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
};

function server(root) {
  const instance = http.createServer((request, response) => {
    const url = new URL(request.url, 'http://localhost');
    const file = path.join(root, decodeURIComponent(url.pathname));
    fs.readFile(file, (error, data) => {
      if (error) {
        response.writeHead(404);
        response.end('not found');
        return;
      }
      response.writeHead(200, { 'content-type': MIME[path.extname(file)] ?? 'application/octet-stream' });
      response.end(data);
    });
  });
  return new Promise((resolve) => {
    instance.listen(0, '127.0.0.1', () => {
      resolve({
        url: `http://127.0.0.1:${instance.address().port}`,
        close: () => new Promise((done) => instance.close(done)),
      });
    });
  });
}

function gzip(buffer) {
  return zlib.gzipSync(buffer, { level: 9 }).length;
}

function fileMetrics(file) {
  const absolute = path.join(ROOT, file);
  if (!fs.existsSync(absolute)) return null;
  const buffer = fs.readFileSync(absolute);
  return { bytes: buffer.length, gzip: gzip(buffer) };
}

function gitSize(relative) {
  try {
    const buffer = execFileSync('git', ['show', `${BASELINE}:${relative}`], {
      cwd: REPO,
      maxBuffer: 64 * 1024 * 1024,
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    return buffer.length;
  } catch {
    return 0;
  }
}

function staticMeasurements() {
  const files = [
    'theme.css',
    'lab/lab.css',
    'lab/lab-tokens.css',
    'lab/lab.js',
    'lab/simulate.js',
    'lib/cvd.mjs',
    'lib/contrast.mjs',
    'lib/analysis.mjs',
    'lab/index.html',
    'palettes.json',
    'palette-contracts.json',
    'palette-contracts.md',
    'palette-analysis.json',
    'browser-preferences.json',
    'PREFERENCE_POLICY.md',
    'README.md',
    'observatory/index.html',
    'observatory/current.json',
    'observatory/history.json',
    'observatory/alerts.json',
    'observatory/observations/2026-12-09.json',
  ];
  const measured = {};
  for (const file of files) {
    const metrics = fileMetrics(file);
    if (metrics) measured[file] = metrics;
  }
  return measured;
}

function documentationMeasurements() {
  const files = [
    'AGENTS.md',
    'BROWSER_SUPPORT.md',
    'README.md',
    'examples/README.md',
    'examples/COLOR_CONTRAST_ACCESSIBILITY_BEST_PRACTICES.md',
    'examples/LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES.md',
    'examples/USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.md',
    'examples/MODERN_CSS_THEME_ARCHITECTURE.md',
    'examples/BEYOND_AA_BEST_PRACTICES.md',
    'docs/INFORMATION_EFFICIENCY.md',
  ];
  return files.map((file) => {
    const after = fs.statSync(path.join(REPO, file)).size;
    const before = gitSize(file);
    return { file, beforeBytes: before, afterBytes: after, deltaBytes: after - before };
  });
}

const METRIC_NAMES = ['ScriptDuration', 'TaskDuration', 'LayoutCount', 'RecalcStyleCount', 'JSHeapUsedSize', 'Nodes'];

async function cdpMetrics(client) {
  const { metrics } = await client.send('Performance.getMetrics');
  return Object.fromEntries(metrics.filter((metric) => METRIC_NAMES.includes(metric.name)).map((metric) => [metric.name, metric.value]));
}

function diff(after, before) {
  const result = {};
  for (const name of METRIC_NAMES) result[name] = Number(((after[name] ?? 0) - (before[name] ?? 0)).toFixed(6));
  return result;
}

async function runtimeMeasurements(base) {
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, colorScheme: 'light' });
  const page = await context.newPage();
  const client = await context.newCDPSession(page);
  await client.send('Performance.enable');

  const beforeLoad = await cdpMetrics(client);
  await page.goto(`${base}/lab/index.html`, { waitUntil: 'load' });
  await page.waitForSelector('#palette-rows tr');
  const afterLoad = await cdpMetrics(client);

  const resources = await page.evaluate(() =>
    performance.getEntriesByType('resource').map((entry) => ({
      name: entry.name.split('/').slice(-2).join('/'),
      transferSize: entry.transferSize,
      encodedBodySize: entry.encodedBodySize,
      decodedBodySize: entry.decodedBodySize,
    })),
  );
  const dom = await page.evaluate(() => ({
    elements: document.getElementsByTagName('*').length,
    documents: document.querySelectorAll('*').length,
    htmlBytes: new TextEncoder().encode(document.documentElement.outerHTML).length,
    innerHeight: window.innerHeight,
  }));

  const version = browser.version();
  const beforeSimulation = await cdpMetrics(client);
  await page.check('#mode-compare');
  await page.selectOption('#pref-cvd', 'deutan');
  await page.waitForFunction(() => document.getElementById('compare-specimen').style.getPropertyValue('--chart-1') !== '');
  const afterSimulation = await cdpMetrics(client);

  const optionalResources = await page.evaluate(() =>
    performance.getEntriesByType('resource').map((entry) => entry.name.split('/').slice(-2).join('/')),
  );

  await context.close();
  await browser.close();

  return {
    engine: 'chromium',
    version,
    initialRequestCount: resources.length + 1,
    initialRequests: resources,
    optionalSimulationRequests: optionalResources.filter((name) => name.includes('simulate') || name.includes('cvd') || name.includes('analysis')),
    dom,
    initial: diff(afterLoad, beforeLoad),
    simulation: diff(afterSimulation, beforeSimulation),
  };
}

async function main() {
  const outIndex = process.argv.indexOf('--out');
  const out = outIndex === -1 ? path.join(REPO, 'docs/preference-measurements.json') : path.resolve(process.argv[outIndex + 1]);
  const local = await server(ROOT);
  let runtime;
  try {
    runtime = await runtimeMeasurements(local.url);
  } finally {
    await local.close();
  }

  const report = {
    measuredOn: '2026-12-09',
    baselineCommit: BASELINE,
    environment: { node: process.version, platform: process.platform, playwright: '1.65.1' },
    notes: [
      'Bytes are measured from files. Gzip is zlib level 9 on each file separately, not a transfer measurement.',
      'Chromium metric names come from the Chrome DevTools Protocol Performance domain.',
      'Token counts were not measured: no tokenizer is installed in this environment. Do not infer tokens from bytes.',
      'Transfer sizes for local HTTP files may be reported as zero by the browser; encodedBodySize is reported where available.',
    ],
    static: staticMeasurements(),
    documentation: documentationMeasurements(),
    runtime,
  };

  fs.writeFileSync(out, `${JSON.stringify(report, null, 2)}\n`);

  console.log(`# Preference toolkit measurements (${report.measuredOn})\n`);
  console.log('| File | Raw bytes | Gzip bytes |');
  console.log('| :--- | ---: | ---: |');
  for (const [file, metrics] of Object.entries(report.static)) {
    console.log(`| ${file} | ${metrics.bytes} | ${metrics.gzip} |`);
  }
  console.log('\n| Document | Before | After | Delta |');
  console.log('| :--- | ---: | ---: | ---: |');
  for (const row of report.documentation) {
    console.log(`| ${row.file} | ${row.beforeBytes} | ${row.afterBytes} | ${row.deltaBytes} |`);
  }
  console.log('\nRuntime (Chromium ' + runtime.version + '):');
  console.log(`- initial requests: ${runtime.initialRequestCount}`);
  console.log(`- DOM elements: ${runtime.dom.elements}`);
  console.log(`- script duration on load: ${runtime.initial.ScriptDuration.toFixed(4)} s`);
  console.log(`- task duration on load: ${runtime.initial.TaskDuration.toFixed(4)} s`);
  console.log(`- script duration for optional simulation: ${runtime.simulation.ScriptDuration.toFixed(4)} s`);
  console.log(`- optional simulation requests: ${runtime.optionalSimulationRequests.join(', ') || 'none'}`);
  console.log(`\nWrote ${path.relative(REPO, out)}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
