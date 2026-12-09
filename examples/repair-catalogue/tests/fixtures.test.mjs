import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const require = createRequire(import.meta.url);
const AXE_PATH = require.resolve('axe-core/axe.min.js');
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'fixtures', 'manifest.json'), 'utf8'));

const CONTENT_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
};

const TARGET_RULES = {
  buttons: ['button-name'],
  forms: ['label'],
  dialogs: ['aria-dialog-name'],
  navigation: ['landmark-one-main', 'region', 'skip-link', 'link-name'],
  'color-contrast': ['color-contrast'],
  'status-messages': [],
  'target-size': ['target-size'],
  'responsive-layouts': ['meta-viewport'],
  'images-and-svg': ['image-alt', 'svg-img-alt'],
};

let browser;
let server;
let baseUrl;

function startServer() {
  return new Promise((resolve, reject) => {
    const instance = createServer(async (req, res) => {
      try {
        const requestUrl = new URL(req.url ?? '/', 'http://localhost');
        let relative = decodeURIComponent(requestUrl.pathname);
        if (relative.endsWith('/')) relative += 'index.html';
        const safe = path.normalize(relative).replace(/^(\.\.[/\\])+/, '');
        const filePath = path.join(ROOT, safe);
        if (!filePath.startsWith(ROOT)) {
          res.writeHead(403);
          res.end('Forbidden');
          return;
        }
        const stat = await fs.promises.stat(filePath).catch(() => null);
        if (!stat || !stat.isFile()) {
          res.writeHead(404);
          res.end('Not found');
          return;
        }
        res.writeHead(200, { 'Content-Type': CONTENT_TYPES[path.extname(filePath)] ?? 'application/octet-stream' });
        res.end(await fs.promises.readFile(filePath));
      } catch (error) {
        res.writeHead(500);
        res.end(error.message);
      }
    });
    instance.on('error', reject);
    instance.listen(0, '127.0.0.1', () => {
      const address = instance.address();
      resolve({ instance, port: address.port });
    });
  });
}

async function scan(page, rules) {
  await page.addScriptTag({ path: AXE_PATH });
  return page.evaluate(async (ruleIds) => {
    return window.axe.run(document, {
      runOnly: { type: 'rule', values: ruleIds },
      resultTypes: ['violations', 'incomplete', 'passes'],
    });
  }, rules);
}

before(async () => {
  browser = await chromium.launch();
  const started = await startServer();
  server = started.instance;
  baseUrl = `http://127.0.0.1:${started.port}`;
});

after(async () => {
  await browser?.close();
  await new Promise((resolve) => server?.close(resolve));
});

const newFixtures = manifest.fixtures.filter((fixture) => fixture.reused !== true);

for (const fixture of newFixtures) {
  const rules = TARGET_RULES[fixture.pattern_id] ?? [];

  test(`${fixture.path} (${fixture.verdict})`, async () => {
    assert.ok(fs.existsSync(path.join(ROOT, fixture.path)), `Fixture does not exist: ${fixture.path}`);
    const page = await browser.newPage();
    try {
      await page.goto(`${baseUrl}/${fixture.path}`, { waitUntil: 'load' });

      if (fixture.pattern_id === 'dialogs' && fixture.path.endsWith('accessible-name.html')) {
        await page.getByRole('button', { name: 'Open preferences' }).click();
        await page.getByRole('dialog', { name: 'Preferences' }).waitFor({ state: 'visible' });
      }

      if (fixture.pattern_id === 'navigation' && fixture.path.endsWith('mobile-disclosure.html')) {
        await page.getByRole('button', { name: 'Menu' }).click();
        assert.equal(await page.getByRole('button', { name: 'Menu' }).getAttribute('aria-expanded'), 'true');
      }

      if (fixture.pattern_id === 'responsive-layouts' && fixture.path.endsWith('text-spacing.html')) {
        await page.addStyleTag({
          content: '*{line-height:1.5!important;letter-spacing:0.12em!important;word-spacing:0.16em!important} p{margin-bottom:2em!important}',
        });
        const clipped = await page.evaluate(() => {
          const card = document.querySelector('.card');
          return card ? card.scrollHeight > card.clientHeight + 1 : false;
        });
        assert.equal(clipped, fixture.verdict === 'failure');
        return;
      }

      if (rules.length === 0) {
        if (fixture.pattern_id === 'status-messages') {
          const hasLiveRegion = await page.evaluate(() =>
            Boolean(document.querySelector('[role="status"], [role="alert"], [aria-live]')),
          );
          assert.equal(hasLiveRegion, fixture.verdict !== 'failure');
        }
        if (fixture.pattern_id === 'responsive-layouts') {
          const height = await page.evaluate(() => {
            const card = document.querySelector('.card');
            return card ? { clientHeight: card.clientHeight, scrollHeight: card.scrollHeight } : null;
          });
          assert.ok(height, 'The text-spacing fixture should contain a .card element.');
        }
        return;
      }

      const results = await scan(page, rules);
      if (fixture.verdict === 'failure') {
        assert.ok(
          results.violations.length > 0,
          `Expected at least one of ${rules.join(', ')} to fail in ${fixture.path}.`,
        );
      } else {
        assert.deepEqual(
          results.violations.map((violation) => violation.id),
          [],
          `Expected no ${rules.join(', ')} violations in ${fixture.path}.`,
        );
      }
    } finally {
      await page.close();
    }
  });
}

test('manifest fixtures are unique and reference existing files', () => {
  const paths = new Set();
  for (const fixture of manifest.fixtures) {
    assert.ok(!paths.has(fixture.path), `Duplicate fixture path: ${fixture.path}`);
    paths.add(fixture.path);
    assert.ok(fs.existsSync(path.join(ROOT, fixture.path)), `Missing fixture: ${fixture.path}`);
  }
});

test('every pattern has a failure, correction, and ambiguous fixture', () => {
  const byPattern = new Map();
  for (const fixture of manifest.fixtures) {
    if (!byPattern.has(fixture.pattern_id)) byPattern.set(fixture.pattern_id, new Set());
    byPattern.get(fixture.pattern_id).add(fixture.verdict);
  }
  for (const pattern of ['buttons', 'forms', 'dialogs', 'navigation', 'focus-indicators', 'color-contrast', 'status-messages', 'target-size', 'responsive-layouts', 'images-and-svg']) {
    const verdicts = byPattern.get(pattern);
    assert.ok(verdicts, `No fixtures for ${pattern}`);
    for (const verdict of ['failure', 'correction', 'ambiguous']) {
      assert.ok(verdicts.has(verdict), `${pattern} has no ${verdict} fixture`);
    }
  }
});
