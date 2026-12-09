/**
 * Shared harness for the preference laboratory browser checks.
 *
 * The tests run real Chromium, Firefox and WebKit builds. Playwright media
 * emulation is not operating-system behaviour; every result is recorded with
 * the engine, version and whether the check was emulated, unsupported or
 * manual-only.
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { chromium, firefox, webkit } from 'playwright';
import { contrastRatio, displayRatio } from '../../lib/contrast.mjs';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const ENGINES = { chromium, firefox, webkit };
export const results = [];
export const axeRuns = [];
export const engineVersions = {};

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.md': 'text/markdown; charset=utf-8',
};

export function startServer(root) {
  const server = http.createServer((request, response) => {
    const url = new URL(request.url, 'http://localhost');
    let file = path.join(root, decodeURIComponent(url.pathname));
    if (file.endsWith(path.sep)) file = path.join(file, 'index.html');
    if (!path.resolve(file).startsWith(path.resolve(root))) {
      response.writeHead(403);
      response.end('Forbidden');
      return;
    }
    fs.readFile(file, (error, data) => {
      if (error) {
        response.writeHead(404);
        response.end('Not found');
        return;
      }
      response.writeHead(200, { 'content-type': MIME[path.extname(file)] ?? 'application/octet-stream' });
      response.end(data);
    });
  });
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      resolve({
        url: `http://127.0.0.1:${server.address().port}`,
        close: () => new Promise((done) => server.close(done)),
      });
    });
  });
}

export function launchOptions(engine) {
  const options = { timeout: 60000 };
  // The harness's own file sandbox blocks Firefox's content sandbox on macOS.
  // This workaround is scoped to that environment and is not part of the
  // repository's browser policy. CI must not inherit it.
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

export async function openLab(browser, base, options = {}) {
  const context = await browser.newContext({
    colorScheme: options.colorScheme ?? 'light',
    reducedMotion: options.reducedMotion ?? 'no-preference',
    javaScriptEnabled: options.javaScriptEnabled ?? true,
    viewport: options.viewport ?? { width: 1280, height: 900 },
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.goto(`${base}/lab/index.html`, { waitUntil: 'load' });
  await page.emulateMedia({
    colorScheme: options.colorScheme ?? 'light',
    reducedMotion: options.reducedMotion ?? 'no-preference',
    contrast: options.contrast ?? null,
    forcedColors: options.forcedColors ?? null,
  });
  await page.waitForSelector('#palette-rows tr');
  return { context, page, errors };
}

export function record(engine, check, status, detail = '') {
  results.push({ engine, check, status, detail });
}

export async function cssVar(page, name, selector = ':root') {
  return page.evaluate(
    ([property, target]) =>
      getComputedStyle(document.querySelector(target)).getPropertyValue(property).trim(),
    [name, selector],
  );
}

export async function computed(page, selector) {
  return page.evaluate((target) => {
    const style = getComputedStyle(document.querySelector(target));
    return {
      color: style.color,
      backgroundColor: style.backgroundColor,
      borderTopColor: style.borderTopColor,
      borderTopWidth: style.borderTopWidth,
      outlineColor: style.outlineColor,
      outlineWidth: style.outlineWidth,
      outlineStyle: style.outlineStyle,
      transitionDuration: style.transitionDuration,
      backdropFilter: style.backdropFilter,
    };
  }, selector);
}

export function ratio(foreground, background) {
  return contrastRatio(foreground, background);
}

export function formatRatio(value) {
  return displayRatio(value);
}

export async function runAxe(page) {
  const source = fs.readFileSync(path.join(ROOT, 'node_modules/axe-core/axe.min.js'), 'utf8');
  await page.addScriptTag({ content: source });
  return page.evaluate(async () => {
    const result = await window.axe.run(document, {
      resultTypes: ['violations'],
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
    });
    return result.violations.map((violation) => ({
      id: violation.id,
      impact: violation.impact,
      help: violation.help,
      nodes: violation.nodes.length,
      targets: violation.nodes.slice(0, 3).map((node) => node.target),
    }));
  });
}

export async function setMode(page, mode) {
  await page.check(`#mode-${mode}`);
  await page.waitForFunction(
    (selected) => {
      const section = document.getElementById(selected === 'system' ? 'compare' : 'system');
      return section && section.hidden;
    },
    mode,
  );
}

export async function selectControl(page, id, value) {
  await page.selectOption(`#${id}`, value);
  await page.waitForTimeout(250);
}
