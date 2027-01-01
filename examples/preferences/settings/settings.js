const preferences = window.settingsPreferences;
const panel = document.querySelector('#settings-panel');
const opener = document.querySelector('#open-settings');
if (preferences && typeof panel.showModal === 'function') {
  const theme = document.querySelector('#theme');
  const note = document.querySelector('#storage-note');
  const reading = document.querySelector('#reading');
  const decoration = document.querySelector('#decoration');
  const close = document.querySelector('#close-settings');
  const status = document.querySelector('#reset-status');
  const root = document.documentElement;
  let resetTimer;
  function render() {
    const value = preferences.value.theme || 'system';
    for (const radio of theme.querySelectorAll('input')) {
      radio.checked = radio.value === value;
    }
    for (const checkbox of reading.querySelectorAll('input')) {
      checkbox.checked = preferences.value[checkbox.name] === checkbox.value;
    }
    const less = preferences.value.decoration === 'less';
    decoration.setAttribute('aria-checked', String(less));
    decoration.querySelector('span').textContent = less ? 'On' : 'Off';
    note.hidden = preferences.available;
  }
  theme.addEventListener('change', (event) => {
    if (event.target.name === 'theme') {
      preferences.setTheme(event.target.value);
      render();
    }
  });
  reading.addEventListener('change', (event) => {
    const checkbox = event.target;
    if (checkbox.type !== 'checkbox') return;
    preferences.set(checkbox.name, checkbox.checked ? checkbox.value : 'system');
    render();
  });
  decoration.addEventListener('click', () => {
    preferences.set('decoration', preferences.value.decoration === 'less' ? 'system' : 'less');
    render();
  });
  opener.addEventListener('click', () => {
    panel.showModal();
    root.classList.add('settings-open');
    document.querySelector('#settings-title').focus();
  });
  close.addEventListener('click', () => panel.close());
  panel.addEventListener('close', () => {
    root.classList.remove('settings-open');
    clearTimeout(resetTimer);
    status.textContent = '';
    if (opener.isConnected && !opener.hidden) opener.focus();
    else {
      const heading = document.querySelector('main h1');
      heading.setAttribute('tabindex', '-1');
      heading.focus();
    }
  });
  document.querySelector('#reset-settings').addEventListener('click', () => {
    preferences.reset();
    window.settingsMotion?.reset();
    render();
    clearTimeout(resetTimer);
    status.textContent = '';
    // One polite reset message; leave native input states to the browser.
    resetTimer = setTimeout(() => {
      if (panel.open) status.textContent = 'Settings reset to defaults.';
    }, 50);
  });
  render();
  theme.hidden = false;
  reading.hidden = false;
  opener.hidden = false;
}
