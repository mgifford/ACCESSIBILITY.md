import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import {
  ROOT,
  ENGINES,
  results,
  axeRuns,
  engineVersions,
  startServer,
  launchOptions,
  openLab,
  record,
  cssVar,
  computed,
  ratio,
  formatRatio,
  runAxe,
  setMode,
  selectControl,
} from './helpers.mjs';
import { parseColor } from '../../lib/contrast.mjs';

const palettes = JSON.parse(fs.readFileSync(path.join(ROOT, 'palettes.json'), 'utf8'));
const contracts = JSON.parse(fs.readFileSync(path.join(ROOT, 'palette-contracts.json'), 'utf8'));
const theme = (id) => palettes.themes.find((entry) => entry.id === id);
const contract = (id) => contracts.themes.find((entry) => entry.id === id);
const pair = (id) => palettes.pairs.find((entry) => entry.id === id);

let server;

before(async () => {
  server = await startServer(ROOT);
});

after(async () => {
  await server.close();
  const report = {
    generatedOn: '2026-12-09',
    playwright: '1.65.1',
    environment: {
      platform: process.platform,
      node: process.version,
      note:
        process.platform === 'darwin' && process.env.DSH_SHELL === '1'
          ? 'Firefox ran with its content sandbox disabled because the harness file sandbox blocks it. This is a harness workaround, not repository policy.'
          : '',
    },
    engines: engineVersions,
    axe: axeRuns,
    checks: results,
    summary: {
      pass: results.filter((entry) => entry.status === 'pass').length,
      fail: results.filter((entry) => entry.status === 'fail').length,
      unsupported: results.filter((entry) => entry.status === 'unsupported').length,
      inconclusive: results.filter((entry) => entry.status === 'inconclusive').length,
    },
  };
  fs.writeFileSync(path.join(ROOT, 'tests/results.json'), `${JSON.stringify(report, null, 2)}\n`);
});

for (const engineName of ['chromium', 'firefox', 'webkit']) {
  describe(engineName, () => {
    let browser;

    before(async () => {
      browser = await ENGINES[engineName].launch(launchOptions(engineName));
      engineVersions[engineName] = browser.version();
    });

    after(async () => {
      await browser?.close();
    });

    test('renders the accessible light and dark defaults without axe violations', async () => {
      const light = await openLab(browser, server.url, { colorScheme: 'light' });
      try {
        const body = await computed(light.page, 'body');
        assert.equal(body.backgroundColor, 'rgb(255, 255, 255)');
        const violations = await runAxe(light.page);
        axeRuns.push({ engine: engineName, mode: 'light', violations });
        const serious = violations.filter((entry) => ['critical', 'serious'].includes(entry.impact));
        assert.deepEqual(serious, [], 'serious axe violations in light mode');
        record(engineName, 'axe-light', 'pass', `${violations.length} total violations`);

        await light.page.emulateMedia({
          colorScheme: 'dark',
          reducedMotion: 'no-preference',
          contrast: null,
          forcedColors: null,
        });
        await light.page.waitForTimeout(150);
        const dark = await computed(light.page, 'body');
        assert.equal(dark.backgroundColor, 'rgb(13, 17, 23)');
        const darkViolations = await runAxe(light.page);
        axeRuns.push({ engine: engineName, mode: 'dark', violations: darkViolations });
        assert.deepEqual(
          darkViolations.filter((entry) => ['critical', 'serious'].includes(entry.impact)),
          [],
          'serious axe violations in dark mode',
        );
        record(engineName, 'axe-dark', 'pass', `${darkViolations.length} total violations`);
        assert.deepEqual(light.errors, []);
      } finally {
        await light.context.close();
      }
    });

    test('system panel follows a preference change during the session', async () => {
      const session = await openLab(browser, server.url, { colorScheme: 'dark' });
      try {
        assert.equal((await computed(session.page, 'body')).backgroundColor, 'rgb(13, 17, 23)');
        await session.page.emulateMedia({
          colorScheme: 'light',
          reducedMotion: 'no-preference',
          contrast: null,
          forcedColors: null,
        });
        await session.page.waitForTimeout(150);
        assert.equal((await computed(session.page, 'body')).backgroundColor, 'rgb(255, 255, 255)');
        const status = await session.page.textContent('#media-status');
        assert.match(status, /Dark colour scheme:.*does not match/);
        record(engineName, 'session-preference-change', 'pass');
      } finally {
        await session.context.close();
      }
    });

    test('an explicit site theme wins over the operating-system preference', async () => {
      const session = await openLab(browser, server.url, { colorScheme: 'dark' });
      try {
        await session.page.evaluate(() => document.documentElement.setAttribute('data-theme', 'light'));
        await session.page.waitForTimeout(100);
        assert.equal((await computed(session.page, 'body')).backgroundColor, 'rgb(255, 255, 255)');
        await session.page.evaluate(() => document.documentElement.removeAttribute('data-theme'));
        await session.page.waitForTimeout(100);
        assert.equal((await computed(session.page, 'body')).backgroundColor, 'rgb(13, 17, 23)');
        record(engineName, 'explicit-theme-precedence', 'pass');
      } finally {
        await session.context.close();
      }
    });

    test('increased and reduced contrast keep their dimensions independent', async () => {
      const session = await openLab(browser, server.url, { colorScheme: 'light' });
      try {
        let emulated = false;
        try {
          await session.page.emulateMedia({
            colorScheme: 'light',
            reducedMotion: 'no-preference',
            contrast: 'more',
            forcedColors: null,
          });
          await session.page.waitForTimeout(150);
          emulated = (await cssVar(session.page, '--focus-width')) === '4px';
        } catch {
          emulated = false;
        }

        if (emulated) {
          const body = await computed(session.page, 'body');
          const text = ratio(body.color, body.backgroundColor);
          assert.ok(text >= 7, `enhanced body text ${formatRatio(text)}`);
          assert.equal(await cssVar(session.page, '--underline-width'), '0.12em');
          assert.equal(body.backgroundColor, 'rgb(255, 255, 255)');
          record(engineName, 'prefers-contrast-more', 'pass', formatRatio(text));
        } else {
          record(
            engineName,
            'prefers-contrast-more',
            'unsupported',
            'Playwright did not emulate prefers-contrast: more in this engine.',
          );
        }

        await session.page.emulateMedia({
          colorScheme: 'light',
          reducedMotion: 'no-preference',
          contrast: null,
          forcedColors: null,
        });
        await session.page.evaluate(() => document.documentElement.setAttribute('data-contrast', 'less'));
        await session.page.waitForTimeout(100);
        const less = await computed(session.page, 'body');
        assert.equal(less.backgroundColor, 'rgb(246, 243, 236)');
        const lessRatio = ratio(less.color, less.backgroundColor);
        assert.ok(lessRatio >= 4.5, `reduced-contrast body text ${formatRatio(lessRatio)}`);
        assert.equal(await cssVar(session.page, '--decorative-opacity'), '0.55');
        record(engineName, 'site-contrast-less-retains-AA', 'pass', formatRatio(lessRatio));

        await session.page.evaluate(() => {
          document.documentElement.removeAttribute('data-contrast');
        });
        await session.page.emulateMedia({
          colorScheme: 'dark',
          reducedMotion: 'no-preference',
          contrast: null,
          forcedColors: null,
        });
        await session.page.evaluate(() => document.documentElement.setAttribute('data-contrast', 'more'));
        await session.page.waitForTimeout(100);
        const darkMore = await computed(session.page, 'body');
        assert.equal(darkMore.backgroundColor, 'rgb(0, 0, 0)', 'more contrast must not select light mode');
        assert.ok(ratio(darkMore.color, darkMore.backgroundColor) >= 7);
        record(engineName, 'contrast-more-keeps-dark-scheme', 'pass');
      } finally {
        await session.context.close();
      }
    });

    test('enhanced visual distinctions are independent of colour', async () => {
      const session = await openLab(browser, server.url, { colorScheme: 'light' });
      try {
        const before = await computed(session.page, 'body');
        await session.page.evaluate(() =>
          document.documentElement.setAttribute('data-visual-cues', 'enhanced'),
        );
        await session.page.waitForTimeout(100);
        const after = await computed(session.page, 'body');
        assert.equal(after.backgroundColor, before.backgroundColor);
        assert.equal(after.color, before.color);
        assert.equal(await cssVar(session.page, '--focus-width'), '4px');
        assert.equal(await cssVar(session.page, '--underline-width'), '0.14em');
        assert.equal(await cssVar(session.page, '--selected-weight'), '700');
        record(engineName, 'enhanced-visual-distinctions', 'pass');
      } finally {
        await session.context.close();
      }
    });

    test('reduced motion removes travel but keeps state feedback and colour', async () => {
      const session = await openLab(browser, server.url, { colorScheme: 'light' });
      try {
        const before = await computed(session.page, 'body');
        await session.page.emulateMedia({
          colorScheme: 'light',
          reducedMotion: 'reduce',
          contrast: null,
          forcedColors: null,
        });
        await session.page.waitForTimeout(150);
        assert.equal(await cssVar(session.page, '--motion-duration'), '0ms');
        const after = await computed(session.page, 'body');
        assert.equal(after.backgroundColor, before.backgroundColor);
        assert.equal(after.color, before.color);

        await setMode(session.page, 'compare');
        const button = session.page.locator('#compare button[data-motion-demo]').first();
        const dot = session.page.locator('#compare .p-motion-demo').first();
        const dotBefore = await dot.evaluate((element) => getComputedStyle(element).backgroundColor);
        await button.click();
        await session.page.waitForTimeout(50);
        const dotAfter = await dot.evaluate((element) => getComputedStyle(element).backgroundColor);
        assert.notEqual(dotAfter, dotBefore, 'state feedback must survive reduced motion');
        record(engineName, 'reduced-motion', 'pass');
      } finally {
        await session.context.close();
      }
    });

    test('reduced transparency replaces translucent surfaces and keeps boundaries', async () => {
      const session = await openLab(browser, server.url, { colorScheme: 'light' });
      try {
        await session.page.evaluate(() =>
          document.documentElement.setAttribute('data-transparency', 'reduce'),
        );
        await session.page.waitForTimeout(100);
        const panel = await computed(session.page, '#system .p-translucent');
        assert.equal(panel.backdropFilter, 'none');
        const alpha = await session.page.evaluate(() => {
          const element = document.querySelector('#system .p-translucent');
          const value = getComputedStyle(element).backgroundColor;
          const match = value.match(/rgba?\(([^)]+)\)/);
          if (!match) return 1;
          const parts = match[1].split(/[,/ ]+/).filter(Boolean);
          return parts.length > 3 ? Number(parts[3]) : 1;
        });
        assert.equal(alpha, 1, 'the replacement surface must be opaque');
        assert.ok(Number.parseFloat(panel.borderTopWidth) >= 1, 'boundaries must remain');
        record(engineName, 'reduced-transparency', 'pass');
      } finally {
        await session.context.close();
      }
    });

    test('palette inspector reports measured outcomes and unresolved states', async () => {
      const session = await openLab(browser, server.url, { colorScheme: 'light' });
      try {
        await selectControl(session.page, 'palette-theme', 'dark-more');
        const statuses = await session.page.$$eval('#palette-rows tr td:last-child', (cells) =>
          cells.map((cell) => cell.textContent.trim()),
        );
        assert.equal(statuses.length, palettes.pairs.length);
        assert.ok(!statuses.includes('Fail'), `unexpected failure: ${statuses.join(', ')}`);

        const expected = contract('dark-more').pairs.find((entry) => entry.id === 'body-text-on-page');
        const rowText = await session.page.textContent('#palette-rows tr:first-child');
        assert.ok(rowText.includes(expected.displayRatio), `row did not show ${expected.displayRatio}`);

        await selectControl(session.page, 'palette-theme', 'forced-colors-light');
        const forcedStatuses = await session.page.$$eval('#palette-rows tr td:last-child', (cells) =>
          cells.map((cell) => cell.textContent.trim()),
        );
        assert.ok(forcedStatuses.every((status) => status === 'Unresolved'));
        record(engineName, 'palette-inspector', 'pass');
      } finally {
        await session.context.close();
      }
    });

    test('live system-colour reference reads computed values on demand', async () => {
      const session = await openLab(browser, server.url, { colorScheme: 'light' });
      try {
        await session.page.click('#read-system-colors');
        await session.page.waitForTimeout(100);
        const values = await session.page.$$eval('#system-color-rows [data-value]', (cells) =>
          cells.map((cell) => cell.textContent.trim()),
        );
        const resolved = values.filter((value) => value.startsWith('rgb'));
        assert.ok(resolved.length >= 10, `only ${resolved.length} values resolved`);
        const canvas = values[0];
        assert.match(canvas, /^rgb/);
        const pairText = await session.page.textContent('#system-color-rows tr:first-child td:last-child');
        assert.match(pairText, /measured/);
        const status = await session.page.textContent('#system-color-status');
        assert.match(status, /computed style values/);
        record(engineName, 'system-colours', 'pass', `${resolved.length} values resolved`);
      } finally {
        await session.context.close();
      }
    });

    test('colour vision simulation is optional, labelled and keeps text cues', async () => {
      const session = await openLab(browser, server.url, { colorScheme: 'light' });
      try {
        await setMode(session.page, 'compare');
        await selectControl(session.page, 'pref-cvd', 'deutan');
        await session.page.waitForFunction(
          () => document.getElementById('compare-specimen').style.getPropertyValue('--chart-1') !== '',
        );
        const simulated = await session.page.evaluate(() =>
          document.getElementById('compare-specimen').style.getPropertyValue('--chart-1'),
        );
        assert.notEqual(simulated, theme('dark').tokens['--chart-1']);
        assert.ok(await session.page.isVisible('#simulation-note'));
        assert.ok((await session.page.textContent('#simulation-note')).includes('not a conformance state'));
        assert.ok((await session.page.textContent('#system-specimen')).includes('Plan A'));
        assert.ok((await session.page.textContent('#compare-specimen')).includes('Chart data table'));
        record(engineName, 'cvd-simulation', 'pass', simulated);
      } finally {
        await session.context.close();
      }
    });

    test('keyboard focus is visible, unobscured and has sufficient contrast', async () => {
      const session = await openLab(browser, server.url, { colorScheme: 'light' });
      try {
        // First Tab stop. macOS WebKit does not move Tab focus to links unless
        // Full Keyboard Access is enabled, so reachability is recorded rather
        // than treated as a page failure.
        await session.page.keyboard.press('Tab');
        const firstStop = await session.page.evaluate(() => {
          const element = document.activeElement;
          if (!element || element === document.body) return null;
          return {
            tag: element.tagName,
            className: element.className,
            text: (element.textContent || '').trim().slice(0, 40),
          };
        });
        const skipReachable =
          firstStop?.tag === 'A' && firstStop.className.includes('skip-link');

        // Test the skip link directly as well.
        const skip = await session.page.evaluate(() => {
          const element = document.querySelector('.skip-link');
          document.documentElement.style.scrollBehavior = 'auto';
          window.scrollTo(0, 0);
          element.focus();
          const style = getComputedStyle(element);
          const box = element.getBoundingClientRect();
          return {
            focused: document.activeElement === element,
            outlineWidth: Number.parseFloat(style.outlineWidth),
            top: box.top,
            bottom: box.bottom,
            visible: box.width > 0 && box.height > 0,
          };
        });
        assert.equal(skip.focused, true);
        assert.ok(skip.visible);
        assert.ok(skip.top >= 0, 'skip link must move into view on focus');
        assert.ok(skip.outlineWidth >= 3, `skip-link outline ${skip.outlineWidth}px`);

        await session.page.evaluate(() => document.activeElement.blur());
        const firstStops = [];
        let focused = null;
        for (let index = 0; index < 8; index += 1) {
          await session.page.keyboard.press('Tab');
          const active = await session.page.evaluate(() => {
            const element = document.activeElement;
            if (!element || element === document.body) return null;
            const style = getComputedStyle(element);
            const box = element.getBoundingClientRect();
            return {
              tag: element.tagName,
              className: element.className,
              text: (element.textContent || '').trim().slice(0, 40),
              outlineWidth: Number.parseFloat(style.outlineWidth),
              outlineColor: style.outlineColor,
              background: getComputedStyle(document.body).backgroundColor,
              top: box.top,
              bottom: box.bottom,
            };
          });
          if (!active) continue;
          firstStops.push(`${active.tag}:${active.text}`);
          if (!focused && active.outlineWidth > 0) {
            const box = await session.page.evaluate(() => {
              document.documentElement.style.scrollBehavior = 'auto';
              document.activeElement.scrollIntoView({ block: 'center', behavior: 'instant' });
              const rect = document.activeElement.getBoundingClientRect();
              return { top: rect.top, bottom: rect.bottom, height: window.innerHeight };
            });
            focused = { ...active, ...box };
          }
        }

        assert.ok(focused, 'no focused element with a visible outline');
        assert.ok(focused.outlineWidth >= 3, `focus outline ${focused.outlineWidth}px`);
        const focusRatio = ratio(focused.outlineColor, focused.background);
        assert.ok(focusRatio >= 3, `focus contrast ${formatRatio(focusRatio)}`);

        assert.ok(
          focused.top >= 0 && focused.bottom <= focused.height,
          'focused element must not be clipped',
        );

        if (skipReachable) {
          record(engineName, 'keyboard-tab-order', 'pass', 'Skip link is the first Tab stop.');
        } else {
          record(
            engineName,
            'keyboard-tab-order',
            'inconclusive',
            `First Tab stop: ${firstStop ? firstStop.tag + ':' + firstStop.text : 'none'}. Tab stops: ${firstStops.join(' | ')}. Link tabbing depends on the operating-system Full Keyboard Access setting.`,
          );
        }
        record(engineName, 'keyboard-focus', 'pass', formatRatio(focusRatio));
      } finally {
        await session.context.close();
      }
    });

    test('reflows at 320 CSS pixels and survives text-spacing overrides', async () => {
      const session = await openLab(browser, server.url, {
        colorScheme: 'light',
        viewport: { width: 320, height: 640 },
      });
      try {
        await setMode(session.page, 'compare');
        const overflow = await session.page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        assert.ok(overflow <= 1, `horizontal overflow ${overflow}px at 320px`);

        await session.page.addStyleTag({
          content:
            '* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; } p { margin-block-end: 2em !important; }',
        });
        const spaced = await session.page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        assert.ok(spaced <= 1, `horizontal overflow ${spaced}px with text spacing`);
        record(engineName, 'reflow-320', 'pass');
      } finally {
        await session.context.close();
      }
    });

    test('works with JavaScript disabled and keeps the static tables', async () => {
      const session = await openLab(browser, server.url, {
        colorScheme: 'light',
        javaScriptEnabled: false,
      });
      try {
        assert.equal(await session.page.getAttribute('#system', 'hidden'), null);
        assert.equal(await session.page.getAttribute('#compare', 'hidden'), null);
        const rows = await session.page.$$eval('#palette-rows tr', (list) => list.length);
        assert.equal(rows, palettes.pairs.length);
        assert.equal(await session.page.isHidden('#read-system-colors'), true);
        record(engineName, 'no-javascript', 'pass');
      } finally {
        await session.context.close();
      }
    });

    test('every control has an accessible name and the chart has a text alternative', async () => {
      const session = await openLab(browser, server.url, { colorScheme: 'light' });
      try {
        const unnamed = await session.page.evaluate(() => {
          const name = (element) => {
            if (element.getAttribute('aria-label')) return element.getAttribute('aria-label').trim();
            const labelledby = element.getAttribute('aria-labelledby');
            if (labelledby) {
              return labelledby
                .split(/\s+/)
                .map((id) => document.getElementById(id)?.textContent.trim() ?? '')
                .join(' ')
                .trim();
            }
            if (element.labels && element.labels.length) {
              return [...element.labels].map((label) => label.textContent.trim()).join(' ').trim();
            }
            return (element.textContent || '').trim();
          };
          return [...document.querySelectorAll('button, input, select')]
            .filter((element) => !name(element))
            .map((element) => element.outerHTML.slice(0, 120));
        });
        assert.deepEqual(unnamed, []);

        const svg = await session.page.evaluate(() => {
          const element = document.querySelector('.p-chart svg');
          return {
            role: element.getAttribute('role'),
            title: element.querySelector('title')?.textContent.trim(),
            desc: element.querySelector('desc')?.textContent.trim(),
          };
        });
        assert.equal(svg.role, 'img');
        assert.ok(svg.title.length > 5);
        assert.ok(svg.desc.length > 20);
        record(engineName, 'names-and-svg-alternative', 'pass');
      } finally {
        await session.context.close();
      }
    });

    test('forced-colours emulation matches the engine capability, not a fixed palette', async () => {
      const session = await openLab(browser, server.url, { colorScheme: 'light' });
      try {
        const before = await computed(session.page, '#system .p-translucent');
        await session.page.emulateMedia({
          colorScheme: 'light',
          reducedMotion: 'no-preference',
          contrast: null,
          forcedColors: 'active',
        });
        await session.page.waitForTimeout(150);
        const after = await computed(session.page, '#system .p-translucent');
        const body = await computed(session.page, 'body');

        // The translucent demo uses --overlay, which the forced-colours block
        // deliberately does not remap. If the engine truly enforces forced
        // colours, this author colour is replaced by Canvas.
        const rgb = (value) => {
          const parsed = parseColor(value);
          return `${Math.round(parsed.r)},${Math.round(parsed.g)},${Math.round(parsed.b)}`;
        };
        const enforced = rgb(after.backgroundColor) === rgb(body.backgroundColor);
        assert.equal(after.borderTopWidth !== '0px', true, 'the boundary must remain');

        if (enforced) {
          record(engineName, 'forced-colors', 'pass', 'engine enforced the forced palette (emulated media)');
        } else {
          assert.equal(after.backgroundColor, before.backgroundColor);
          record(
            engineName,
            'forced-colors',
            'unsupported',
            'media query matched but the engine did not enforce a palette; this is not native forced-colours testing',
          );
        }

        const focus = await session.page.evaluate(() => {
          document.querySelector('#system .p-link').focus();
          const style = getComputedStyle(document.querySelector('#system .p-link'));
          return { width: Number.parseFloat(style.outlineWidth), color: style.outlineColor };
        });
        assert.ok(focus.width >= 3);
        record(engineName, 'forced-colors-focus', 'pass', `${focus.width}px`);
      } finally {
        await session.context.close();
      }
    });
  });
}
