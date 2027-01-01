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

  function normalize(record) {
    if (!record || record.version !== version) return {};
    return record.theme === 'light' || record.theme === 'dark'
      ? { theme: record.theme } : {};
  }

  function apply() {
    if (state.theme) root.dataset.theme = state.theme;
    else delete root.dataset.theme;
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
    setTheme(theme) {
      if (!['system', 'light', 'dark'].includes(theme)) return;
      if (theme === 'system') delete state.theme;
      else state.theme = theme;
      apply();
      save();
    },
  };
})();
