import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { chromium } from 'playwright';

const origin = 'http://preferences.test';
const key = 'accessibility-md.settings.v1';
const base = new URL('../../', import.meta.url);

async function fixture(page) {
  await page.route(origin + '/**', async (route) => {
    const path = new URL(route.request().url()).pathname.slice(1);
    const allowed = /^(settings\/(index\.html|settings\.css|settings\.js|preference-store\.js|motion\.js)|theme\.css)$/;
    if (!allowed.test(path)) return route.fulfill({ status: 404, body: '' });
    const types = { html: 'text/html', css: 'text/css', js: 'text/javascript' };
    await route.fulfill({
      contentType: types[path.split('.').pop()],
      body: await readFile(new URL(path, base)),
    });
  });
}

async function openSettings(page) {
  await page.getByRole('button', { name: 'Accessibility settings' }).click();
}

async function closeSettings(page) {
  await page.getByRole('button', { name: 'Close', exact: true }).click();
}

test('theme override, system changes, reset and no-JS fallback', async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ colorScheme: 'light' });
    await fixture(page);
    await page.goto(origin + '/settings/index.html');
    await page.evaluate(([key]) => localStorage.setItem(key, '{"version":1,"theme":"dark"}'), [key]);
    await page.reload();
    await openSettings(page);
    assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
    assert.equal(await page.getByRole('radio', { name: 'Dark' }).isChecked(), true);
    await page.getByRole('radio', { name: 'System' }).check();
    assert.equal(await page.locator('html').getAttribute('data-theme'), null);
    const light = await page.locator('body').evaluate((el) => getComputedStyle(el).backgroundColor);
    await page.emulateMedia({ colorScheme: 'dark' });
    const dark = await page.locator('body').evaluate((el) => getComputedStyle(el).backgroundColor);
    assert.notEqual(dark, light);
    await page.getByRole('radio', { name: 'Light' }).check();
    assert.equal(await page.locator('body').evaluate((el) => getComputedStyle(el).backgroundColor), light);
    await page.reload();
    await openSettings(page);
    assert.equal(await page.getByRole('radio', { name: 'Light' }).isChecked(), true);
    const noJS = await browser.newPage({ javaScriptEnabled: false, colorScheme: 'dark' });
    await fixture(noJS);
    await noJS.goto(origin + '/settings/index.html');
    assert.equal(await noJS.locator('#theme').isVisible(), false);
    assert.equal(await noJS.getByRole('heading', { name: 'Preference controls example' }).isVisible(), true);
  } finally {
    await browser.close();
  }
});

test('combined reading settings and switch preserve reflow and visible boundaries', async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 320, height: 900 }, forcedColors: 'active' });
    await fixture(page);
    await page.goto(origin + '/settings/index.html');
    await openSettings(page);
    for (const name of ['Larger text (175%)', 'Wider text spacing', 'Use original capitalization', 'Reading font']) {
      await page.getByRole('checkbox', { name, exact: true }).check();
    }
    const control = page.getByRole('switch', { name: 'Reduce decoration' });
    await control.focus();
    await page.keyboard.press('Space');
    assert.equal(await control.getAttribute('aria-checked'), 'true');
    await page.keyboard.press('Enter');
    assert.equal(await control.getAttribute('aria-checked'), 'false');
    // Check the focus ring after keyboard activation, not pointer activation.
    assert.equal(await control.evaluate(el => document.activeElement === el), true);
    assert.notEqual(await control.evaluate(el => getComputedStyle(el).outlineStyle), 'none');
    await control.click();
    assert.equal(await control.getAttribute('aria-checked'), 'true');
    assert.equal(await page.locator('.decorative-uppercase').evaluate(el => getComputedStyle(el).textTransform), 'none');
    const samples = await page.locator('section.sample').evaluateAll(elements =>
      elements.map(element => {
        const style = getComputedStyle(element);
        return {
          heading: element.getAttribute('aria-labelledby'),
          shadow: style.boxShadow,
          borderStyle: style.borderTopStyle,
          borderWidth: Number.parseFloat(style.borderTopWidth),
        };
      }));
    assert.deepEqual(samples.map(sample => sample.heading), ['sample-heading', 'tips-heading']);
    for (const sample of samples) {
      assert.equal(sample.shadow, 'none', sample.heading);
      assert.notEqual(sample.borderStyle, 'none', sample.heading);
      assert.notEqual(sample.borderStyle, 'hidden', sample.heading);
      assert.ok(sample.borderWidth > 0, sample.heading);
    }
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    // Negative control: page overflow can miss clipping within a fixed-height box.
    const clipped = await page.locator('#long-hint').evaluate(el => {
      el.style.height = '1px';
      el.style.overflow = 'hidden';
      const detected = el.scrollHeight > el.clientHeight;
      el.style.removeProperty('height');
      el.style.removeProperty('overflow');
      return { detected, restored: el.scrollHeight <= el.clientHeight };
    });
    assert.equal(clipped.detected, true);
    assert.equal(clipped.restored, true);
    await page.reload();
    await openSettings(page);
    assert.equal(await page.getByRole('checkbox', { name: 'Wider text spacing' }).isChecked(), true);
  } finally {
    await browser.close();
  }
});

test('pause survives focus changes and dynamically inserted automatic content', async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ reducedMotion: 'reduce' });
    await page.clock.install();
    await fixture(page);
    await page.goto(origin + '/settings/index.html');
    await openSettings(page);
    const toggle = page.getByRole('switch', { name: 'Pause automatic updates' });
    assert.equal(await toggle.getAttribute('aria-checked'), 'true');
    const text = page.locator('[data-update-text]').first();
    const before = await text.textContent();
    await page.clock.fastForward(7000);
    assert.equal(await text.textContent(), before);
    await closeSettings(page);
    await page.getByRole('button', { name: 'Next tip' }).click();
    assert.notEqual(await text.textContent(), before);
    await page.locator('[data-auto-updates]').evaluate(el => {
      const second = el.cloneNode(true);
      second.removeAttribute('aria-labelledby');
      second.querySelector('h2').removeAttribute('id');
      el.after(second);
    });
    const newlyInserted = page.locator('[data-update-text]').nth(1);
    const inserted = await newlyInserted.textContent();
    await page.clock.fastForward(7000);
    assert.equal(await newlyInserted.textContent(), inserted);
    const preResume = await text.textContent();
    await openSettings(page);
    await toggle.click();
    assert.equal(await toggle.getAttribute('aria-checked'), 'false');
    await page.clock.fastForward(7000);
    assert.notEqual(await text.textContent(), preResume);
    await page.locator('[data-auto-updates]').evaluateAll(els => els.forEach(el => el.remove()));
    await toggle.waitFor({ state: 'hidden' });
  } finally {
    await browser.close();
  }
});

test('modal focus, reflow, close, reset and scroll restoration', async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 320, height: 600 }, reducedMotion: 'reduce' });
    await fixture(page);
    await page.goto(origin + '/settings/index.html');
    await page.evaluate(() => localStorage.setItem('unrelated', 'keep'));
    await openSettings(page);
    const panel = page.getByRole('dialog', { name: 'Accessibility settings' });
    assert.equal(await panel.isVisible(), true);
    assert.equal(await page.evaluate(() => document.activeElement.id), 'settings-title');
    assert.equal(await page.locator('html').evaluate(el => getComputedStyle(el).overflow), 'hidden');
    for (let i = 0; i < 16; i++) {
      await page.keyboard.press('Tab');
      assert.equal(await page.evaluate(() => {
        const dialog = document.querySelector('dialog');
        return dialog.contains(document.activeElement) || document.activeElement === document.body;
      }), true);
    }
    await page.keyboard.press('Shift+Tab');
    assert.equal(await page.evaluate(() => !document.querySelector('main > .sample').contains(document.activeElement)), true);
    await page.getByRole('radio', { name: 'Dark' }).check();
    await page.getByRole('checkbox', { name: 'Larger text (175%)' }).check();
    await page.getByRole('checkbox', { name: 'Wider text spacing' }).check();
    assert.equal(await panel.evaluate(el => el.scrollWidth <= el.clientWidth + 1), true);
    await page.getByRole('button', { name: 'Reset to defaults' }).click();
    await page.getByRole('status').filter({ hasText: 'Settings reset to defaults.' }).waitFor();
    assert.equal(await page.getByRole('radio', { name: 'System' }).isChecked(), true);
    assert.equal(await page.getByRole('checkbox', { name: 'Larger text (175%)' }).isChecked(), false);
    assert.equal(await page.evaluate(() => localStorage.getItem('unrelated')), 'keep');
    await page.keyboard.press('Escape');
    await panel.waitFor({ state: 'hidden' });
    assert.equal(await page.evaluate(() => document.activeElement.id), 'open-settings');
    assert.notEqual(await page.locator('html').evaluate(el => getComputedStyle(el).overflow), 'hidden');
    await openSettings(page);
    await closeSettings(page);
    assert.equal(await page.evaluate(() => document.activeElement.id), 'open-settings');
  } finally {
    await browser.close();
  }
});
