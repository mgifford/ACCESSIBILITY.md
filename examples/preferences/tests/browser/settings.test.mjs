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
    const allowed = /^(settings\/(index\.html|settings\.css|settings\.js|preference-store\.js)|theme\.css)$/;
    if (!allowed.test(path)) return route.fulfill({ status: 404, body: '' });
    const types = { html: 'text/html', css: 'text/css', js: 'text/javascript' };
    await route.fulfill({
      contentType: types[path.split('.').pop()],
      body: await readFile(new URL(path, base)),
    });
  });
}

test('theme override, system changes, reset and no-JS fallback', async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ colorScheme: 'light' });
    await fixture(page);
    await page.goto(origin + '/settings/index.html');
    await page.evaluate(([key]) => localStorage.setItem(key, '{"version":1,"theme":"dark"}'), [key]);
    await page.reload();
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
