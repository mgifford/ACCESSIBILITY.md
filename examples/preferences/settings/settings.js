const preferences = window.settingsPreferences;
if (preferences) {
  const theme = document.querySelector('#theme');
  const note = document.querySelector('#storage-note');
  const reading = document.querySelector('#reading');
  const decoration = document.querySelector('#decoration');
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
  render();
  theme.hidden = false;
  reading.hidden = false;
}
