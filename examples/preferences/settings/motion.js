/* Page-level pause controller for the example's automatic text updates.
 * This is not a universal controller for CSS animations or third-party media.
 */
(() => {
  if (document.querySelector('#open-settings').hidden) return;
  const group = document.querySelector('#motion');
  const toggle = document.querySelector('#pause-updates');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const active = new Map();
  const tips = [
    'Use the theme that is easiest for you to read.',
    'Text size and spacing can be combined.',
    'You can return to your system preferences.',
  ];
  let paused = reduce.matches;

  function render() {
    toggle.setAttribute('aria-checked', String(paused));
    toggle.querySelector('span').textContent = paused ? 'On' : 'Off';
    for (const component of active.values()) {
      component.text.setAttribute('aria-live', paused ? 'polite' : 'off');
      clearInterval(component.timer);
      component.timer = paused ? null : setInterval(() => component.step(1), 6000);
    }
  }

  function pause() {
    if (!paused) {
      paused = true;
      render();
    }
  }

  function synchronize() {
    let changed = false;
    for (const [element, component] of active) {
      if (!element.isConnected || !element.matches('[data-auto-updates]')) {
        clearInterval(component.timer);
        component.events.abort();
        active.delete(element);
        changed = true;
      }
    }
    for (const element of document.querySelectorAll('[data-auto-updates]')) {
      if (active.has(element)) continue;
      const text = element.querySelector('[data-update-text]');
      const previous = element.querySelector('[data-previous]');
      const next = element.querySelector('[data-next]');
      const controls = element.querySelector('[data-update-controls]');
      if (!text || !previous || !next || !controls) continue;
      let index = 0;
      const events = new AbortController();
      const options = { signal: events.signal };
      const step = (direction) => {
        index = (index + direction + tips.length) % tips.length;
        text.textContent = tips[index];
      };
      previous.addEventListener('click', () => { pause(); step(-1); }, options);
      next.addEventListener('click', () => { pause(); step(1); }, options);
      element.addEventListener('focusin', pause, options);
      element.addEventListener('pointerenter', pause, options);
      controls.hidden = false;
      active.set(element, { text, step, events, timer: null });
      changed = true;
    }
    if (!active.size && group.contains(document.activeElement)) {
      const panel = document.querySelector('#settings-panel');
      if (panel.open) document.querySelector('#close-settings').focus();
      else {
        document.querySelector('main h1').setAttribute('tabindex', '-1');
        document.querySelector('main h1').focus();
      }
    }
    group.hidden = active.size === 0;
    if (changed) render();
  }

  toggle.addEventListener('click', () => { paused = !paused; render(); });
  reduce.addEventListener('change', (event) => {
    if (event.matches) pause();
  });
  const observer = new MutationObserver(synchronize);
  observer.observe(document.querySelector('main'), { childList: true, subtree: true });
  synchronize();
  window.settingsMotion = {
    reset() { paused = reduce.matches; render(); },
  };
})();
