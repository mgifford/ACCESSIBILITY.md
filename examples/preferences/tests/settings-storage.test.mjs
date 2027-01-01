import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';

const script = readFileSync(new URL('../settings/preference-store.js', import.meta.url), 'utf8');
const key = 'accessibility-md.settings.v1';

function boot(initial = {}, failures = {}) {
  const values = new Map(Object.entries(initial));
  const root = { dataset: {} };
  const window = {
    localStorage: {
      getItem(name) {
        if (failures.read) throw Error('read blocked');
        return values.get(name) ?? null;
      },
      setItem(name, value) {
        if (failures.write) throw Error('write blocked');
        values.set(name, value);
      },
      removeItem(name) {
        if (failures.write) throw Error('write blocked');
        values.delete(name);
      },
    },
  };
  vm.runInNewContext(script, { window, document: { documentElement: root } });
  return { prefs: window.settingsPreferences, root, values };
}

test('explicit theme applies at initialization and System removes only its override', () => {
  const { prefs, root, values } = boot({ [key]: '{"version":1,"theme":"dark"}', unrelated: 'keep' });
  assert.equal(root.dataset.theme, 'dark');
  prefs.setTheme('light');
  assert.equal(root.dataset.theme, 'light');
  assert.equal(JSON.parse(values.get(key)).theme, 'light');
  prefs.setTheme('system');
  assert.equal(root.dataset.theme, undefined);
  assert.equal(values.has(key), false);
  assert.equal(values.get('unrelated'), 'keep');
});

test('missing, corrupt, unknown-version and arbitrary CSS values use system', () => {
  for (const raw of [null, 'bad', '{"version":2,"theme":"dark"}', '{"version":1,"theme":"url(evil)"}']) {
    const { prefs, root } = boot(raw === null ? {} : { [key]: raw });
    assert.equal(root.dataset.theme, undefined);
    prefs.setTheme('unexpected');
    assert.equal(root.dataset.theme, undefined);
  }
});

test('read and write failures preserve usable in-memory choices', () => {
  const { prefs, root } = boot({}, { read: true, write: true });
  assert.equal(prefs.available, false);
  prefs.setTheme('dark');
  assert.equal(root.dataset.theme, 'dark');
  assert.equal(prefs.value.theme, 'dark');
  assert.equal(prefs.available, false);
  prefs.setTheme('system');
  assert.equal(root.dataset.theme, undefined);
});

test('independent typography choices persist; System clears only theme', () => {
  const { prefs, root, values } = boot();
  prefs.setTheme('dark');
  prefs.set('textScale', 'large');
  prefs.set('spacing', 'wide');
  prefs.set('originalCase', 'on');
  prefs.set('readingFont', 'on');
  prefs.set('decoration', 'less');
  prefs.setTheme('system');
  assert.equal(root.dataset.theme, undefined);
  assert.equal(root.dataset.textScale, 'large');
  assert.equal(root.dataset.spacing, 'wide');
  assert.equal(root.dataset.originalCase, 'on');
  assert.equal(root.dataset.readingFont, 'on');
  assert.equal(root.dataset.decoration, 'less');
  const next = boot({ [key]: values.get(key) });
  assert.equal(next.root.dataset.textScale, 'large');
  assert.equal(next.root.dataset.theme, undefined);
  prefs.set('textScale', 'system');
  assert.equal(root.dataset.textScale, undefined);
  assert.equal(root.dataset.spacing, 'wide');
  prefs.set('readingFont', 'url(evil)');
  assert.equal(root.dataset.readingFont, 'on');
});

test('reset removes only the owned record and restores default datasets', () => {
  const { prefs, root, values } = boot({ unrelated: 'keep' });
  prefs.setTheme('dark');
  prefs.set('readingFont', 'on');
  prefs.reset();
  assert.equal(root.dataset.theme, undefined);
  assert.equal(root.dataset.readingFont, undefined);
  assert.equal(values.has(key), false);
  assert.equal(values.get('unrelated'), 'keep');
});
