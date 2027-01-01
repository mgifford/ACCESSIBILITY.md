const preferences = window.settingsPreferences;
if (preferences) {
  const theme = document.querySelector('#theme');
  const note = document.querySelector('#storage-note');
  function render() {
    const value = preferences.value.theme || 'system';
    for (const radio of theme.querySelectorAll('input')) {
      radio.checked = radio.value === value;
    }
    note.hidden = preferences.available;
  }
  theme.addEventListener('change', (event) => {
    if (event.target.name === 'theme') {
      preferences.setTheme(event.target.value);
      render();
    }
  });
  render();
  theme.hidden = false;
}
