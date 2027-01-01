/* A classic, same-origin script: apply explicit choices before theme CSS.
 * The laboratory remains storage-free. This optional example uses one record.
 */
(() => {
  const key = 'accessibility-md.settings.v1';
  const version = 1;
  const root = document.documentElement;
  let canRead = true;
  let canWrite = true;
  let state = {};
  const options = { theme: ['light', 'dark'], textScale: ['large'],
    spacing: ['wide'], originalCase: ['on'], readingFont: ['on'],
    decoration: ['less'] };

  function normalize(record) {
    if (!record || record.version !== version) return {};
    return Object.fromEntries(Object.entries(options)
      .filter(([name, values]) => values.includes(record[name]))
      .map(([name]) => [name, record[name]]));
  }

  function apply() {
    for (const name of Object.keys(options)) {
      if (state[name]) root.dataset[name] = state[name];
      else delete root.dataset[name];
    }
  }

  let raw = null;
  try {
    raw = window.localStorage.getItem(key);
  } catch {
    canRead = false;
  }
  try {
    state = normalize(JSON.parse(raw));
  } catch {
    // Invalid records fall back to system defaults without breaking controls.
  }
  apply();

  function save() {
    try {
      if (Object.keys(state).length) {
        window.localStorage.setItem(key, JSON.stringify({ version, ...state }));
      } else {
        window.localStorage.removeItem(key);
      }
      canWrite = true;
    } catch {
      canWrite = false;
    }
  }

  window.settingsPreferences = {
    get value() { return { ...state }; },
    get available() { return canRead && canWrite; },
    set(name, value) {
      if (!Object.hasOwn(options, name)) return;
      if (value === 'system') delete state[name];
      else if (options[name].includes(value)) state[name] = value;
      else return;
      apply();
      save();
    },
    setTheme(theme) { this.set('theme', theme); },
    reset() {
      state = {};
      apply();
      save();
    },
  };
})();
