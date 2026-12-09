/**
 * Preference laboratory behaviour.
 *
 * Core script. Colour-vision simulation is a separate module, imported only when
 * a visitor requests it. No polling, no storage, no network requests, no
 * visitor data.
 */
import { contrastRatio, displayRatio, checkPair } from '../lib/contrast.mjs';

const data = JSON.parse(document.getElementById('lab-data').textContent);
const themes = new Map(data.themes.map((theme) => [theme.id, theme]));
const pairs = new Map(data.pairs.map((pair) => [pair.id, pair]));
const HEX = /^#[0-9a-f]{3,8}$/i;

const state = {
  scheme: 'dark',
  contrast: 'default',
  cues: 'default',
  motion: 'system',
  transparency: 'system',
  cvd: 'none',
};

let lastThemeId = 'dark';
let simulationModule = null;
let simulationKind = 'none';

/* ---------------------------------------------------------------------------
 * Progressive enhancement
 * ------------------------------------------------------------------------ */

for (const element of document.querySelectorAll('[data-requires-js]')) {
  element.hidden = false;
}

for (const button of document.querySelectorAll('[data-dialog]')) {
  button.hidden = false;
}

/* ---------------------------------------------------------------------------
 * Theme resolution and comparison panel
 * ------------------------------------------------------------------------ */

function themeIdFor(scheme, contrast) {
  if (scheme === 'custom') return 'custom-user';
  if (scheme === 'forced') return 'forced-colors-light';
  if (contrast === 'more') return `${scheme}-more`;
  if (contrast === 'less') return `${scheme}-less`;
  return scheme;
}

const comparePanel = document.getElementById('compare-specimen');
const compareNote = document.getElementById('compare-note');
const contrastSelect = document.getElementById('pref-contrast');
const simulationNote = document.getElementById('simulation-note');
const explainRegion = document.getElementById('explain');

function applyAttributes() {
  comparePanel.dataset.scheme = state.scheme;
  if (state.contrast === 'default') delete comparePanel.dataset.contrast;
  else comparePanel.dataset.contrast = state.contrast;

  if (state.cues === 'enhanced') comparePanel.dataset.visualCues = 'enhanced';
  else delete comparePanel.dataset.visualCues;

  if (state.motion === 'system') delete comparePanel.dataset.motion;
  else comparePanel.dataset.motion = state.motion;

  if (state.transparency === 'system') delete comparePanel.dataset.transparency;
  else comparePanel.dataset.transparency = state.transparency;

  const unsupportedContrast = state.scheme === 'custom' || state.scheme === 'forced';
  contrastSelect.disabled = unsupportedContrast;
  if (unsupportedContrast) {
    contrastSelect.value = 'default';
    state.contrast = 'default';
  }
}

/* ---------------------------------------------------------------------------
 * Colour vision simulation (lazy)
 * ------------------------------------------------------------------------ */

async function loadSimulation() {
  if (!simulationModule) simulationModule = await import('./simulate.js');
  return simulationModule;
}

function clearSimulation() {
  const theme = themes.get(themeIdFor(state.scheme, state.contrast));
  if (!theme) return;
  for (const token of Object.keys(theme.tokens)) comparePanel.style.removeProperty(token);
}

async function applySimulation() {
  clearSimulation();
  if (state.cvd === 'none') {
    simulationNote.hidden = true;
    return;
  }
  const theme = themes.get(themeIdFor(state.scheme, state.contrast));
  if (!theme || !theme.resolvable) {
    simulationNote.hidden = false;
    simulationNote.textContent =
      'A browser-managed forced-colour palette contains system colour keywords, not fixed colours, so it cannot be transformed here.';
    return;
  }
  simulationNote.hidden = false;
  simulationNote.innerHTML =
    '<strong>Simulation:</strong> the right panel uses the Machado et al. (2009) colour transformation. ' +
    'Contrast ratios in the palette inspector are still measured from the declared theme. ' +
    'A simulation is not a conformance state and does not represent any person’s perception.';
  const { simulateTheme } = await loadSimulation();
  const simulated = simulateTheme(theme.tokens, state.cvd);
  for (const [token, value] of Object.entries(simulated)) comparePanel.style.setProperty(token, value);
}

/* ---------------------------------------------------------------------------
 * Explanation
 * ------------------------------------------------------------------------ */

function tokenDiff() {
  const current = themes.get(themeIdFor(state.scheme, state.contrast));
  const previous = themes.get(lastThemeId);
  if (!current || !previous) return [];
  return Object.keys(current.tokens).filter((token) => current.tokens[token] !== previous.tokens[token]);
}

function measuredSummary() {
  const theme = themes.get(themeIdFor(state.scheme, state.contrast));
  if (!theme.resolvable) {
    return '<p><strong>Measured:</strong> not computable. The browser-managed palette uses system colour keywords, which must be read from a rendered page.</p>';
  }
  const body = pairs.get('body-text-on-page');
  const secondary = pairs.get('secondary-text-on-page');
  const focus = pairs.get('focus-indicator-on-page');
  const measured = checkPair({
    foreground: theme.tokens[body.foreground],
    background: theme.tokens[body.background],
    minimum: body.minimumContrast,
  });
  const secondaryMeasured = checkPair({
    foreground: theme.tokens[secondary.foreground],
    background: theme.tokens[secondary.background],
    minimum: secondary.minimumContrast,
  });
  const focusMeasured = checkPair({
    foreground: theme.tokens[focus.foreground],
    background: theme.tokens[focus.background],
    minimum: focus.minimumContrast,
  });
  return (
    `<p><strong>Measured:</strong> body text ${measured.displayRatio} (${measured.status}); ` +
    `secondary text ${secondaryMeasured.displayRatio}; focus ring ${focusMeasured.displayRatio}. ` +
    `These are declared-value measurements, not rendered or simulated results.</p>`
  );
}

function explanations() {
  const bits = [];
  const changed = tokenDiff();
  if (changed.length) {
    bits.push(
      `<p><strong>Tokens changed:</strong> ${changed
        .slice(0, 12)
        .map((token) => `<code>${token}</code>`)
        .join(', ')}${changed.length > 12 ? ` and ${changed.length - 12} more` : ''}.</p>`,
    );
  } else {
    bits.push('<p><strong>Tokens changed:</strong> none for this selection.</p>');
  }

  if (state.scheme === 'forced') {
    bits.push(
      '<p><strong>Why:</strong> the browser-enforced palette must win. This panel only illustrates the system-colour mapping; it cannot activate genuine forced colours.</p>',
    );
  } else if (state.scheme === 'custom') {
    bits.push(
      '<p><strong>Why:</strong> a user-selected palette is preserved. The author measures it but does not impose its own colours.</p>',
    );
  } else {
    bits.push(
      `<p><strong>Why:</strong> the ${state.scheme} presentation responds to the colour-scheme preference without changing the other preference dimensions.</p>`,
    );
  }

  if (state.contrast === 'more') {
    bits.push(
      '<p><strong>Requirements:</strong> targets SC 1.4.6 (7:1 normal text, 4.5:1 large text) and strengthens boundaries, focus and underlines. Satisfying this pair does not establish Level AAA conformance.</p>',
    );
  } else if (state.contrast === 'less') {
    bits.push(
      '<p><strong>Requirements:</strong> quieter surfaces and decoration while SC 1.4.3 and SC 1.4.11 remain met. The project does not reduce text below AA for this preference.</p>',
    );
  } else {
    bits.push(
      '<p><strong>Requirements:</strong> SC 1.4.3, SC 1.4.11 and the visible-focus requirements in the selected scheme.</p>',
    );
  }

  if (state.cues === 'enhanced') {
    bits.push(
      '<p><strong>Affordances:</strong> underline, focus width and boundary width increase, and selected text becomes bolder. The default already communicates meaning; enhanced mode is not a correction.</p>',
    );
  }
  if (state.motion === 'reduce') {
    bits.push(
      '<p><strong>Motion:</strong> transitions use 0 ms and no travel. State changes still occur, so feedback is not lost.</p>',
    );
  }
  if (state.transparency === 'reduce') {
    bits.push(
      '<p><strong>Transparency:</strong> the overlay and backdrop become opaque. Hierarchy and boundaries remain.</p>',
    );
  }
  if (state.cvd !== 'none') {
    bits.push(
      `<p><strong>Simulation:</strong> ${state.cvd}. Applied to linear-light sRGB with the Machado et al. (2009) model. Meaning is still carried by text, icons, markers and patterns.</p>`,
    );
  }

  bits.push(measuredSummary());
  bits.push(
    '<p><strong>Still requires human review:</strong> native forced-colour palettes, inversion, zoom and reflow, focus clipping, and assistive-technology use.</p>',
  );
  return bits.join('');
}

function updateExplanation() {
  explainRegion.innerHTML = explanations();
  const theme = themes.get(themeIdFor(state.scheme, state.contrast));
  const label = theme ? theme.label : 'Unknown';
  compareNote.textContent = `Author simulation: ${label}. Not a browser-enforced palette.`;
  lastThemeId = themeIdFor(state.scheme, state.contrast);
}

/* ---------------------------------------------------------------------------
 * Controls
 * ------------------------------------------------------------------------ */

function readControls() {
  state.scheme = document.getElementById('pref-scheme').value;
  state.contrast = document.getElementById('pref-contrast').value;
  state.cues = document.getElementById('pref-cues').value;
  state.motion = document.getElementById('pref-motion').value;
  state.transparency = document.getElementById('pref-transparency').value;
  state.cvd = document.getElementById('pref-cvd').value;
}

async function refreshCompare() {
  applyAttributes();
  await applySimulation();
  updateExplanation();
}

for (const select of document.querySelectorAll('[data-control]')) {
  select.addEventListener('change', async () => {
    readControls();
    await refreshCompare();
  });
}

for (const preset of document.querySelectorAll('[data-preset-scheme]')) {
  preset.addEventListener('click', async () => {
    document.getElementById('pref-scheme').value = preset.dataset.presetScheme;
    document.getElementById('pref-contrast').value = preset.dataset.presetContrast;
    readControls();
    await refreshCompare();
  });
}

/* ---------------------------------------------------------------------------
 * Modes
 * ------------------------------------------------------------------------ */

const systemSection = document.getElementById('system');
const compareSection = document.getElementById('compare');

for (const radio of document.querySelectorAll('input[name="lab-mode"]')) {
  radio.addEventListener('change', () => {
    const mode = document.querySelector('input[name="lab-mode"]:checked').value;
    systemSection.hidden = mode !== 'system';
    compareSection.hidden = mode !== 'compare';
  });
}

/* Without JavaScript both sections stay visible; with JavaScript start on the
   honest, actual-behaviour view. */
systemSection.hidden = false;
compareSection.hidden = true;

/* ---------------------------------------------------------------------------
 * Media-query status
 * ------------------------------------------------------------------------ */

const QUERIES = [
  ['(prefers-color-scheme: dark)', 'Dark colour scheme', '--dark'],
  ['(prefers-contrast: more)', 'More contrast', '--contrast-more'],
  ['(prefers-contrast: less)', 'Less contrast', '--contrast-less'],
  ['(prefers-contrast: custom)', 'Custom contrast', '--contrast-custom'],
  ['(forced-colors: active)', 'Forced colours', '--forced'],
  ['(prefers-reduced-motion: reduce)', 'Reduced motion', '--reduced-motion'],
  ['(prefers-reduced-transparency: reduce)', 'Reduced transparency', '--reduced-transparency'],
  ['(inverted-colors: inverted)', 'Inverted colours', '--inverted'],
];

const mediaStatus = document.getElementById('media-status');

function renderMediaStatus() {
  const probe = getComputedStyle(document.getElementById('media-probe'));
  mediaStatus.innerHTML =
    QUERIES.map(([query, label, flag]) => {
      const media = window.matchMedia(query);
      const applied = probe.getPropertyValue(flag).trim() === '1';
      return (
        `<li>${label}: matchMedia <strong>${media.matches ? 'matches' : 'does not match'}</strong>; ` +
        `CSS media query <strong>${applied ? 'applied' : 'not applied'}</strong> ` +
        `<span class="p-code">${query}</span></li>`
      );
    }).join('') +
    '<li>matchMedia and CSS can disagree under automation. Neither result is a diagnosis, and this page does not infer a disability.</li>';
}

function watchMedia() {
  for (const [query] of QUERIES) {
    const media = window.matchMedia(query);
    const handler = () => renderMediaStatus();
    if (typeof media.addEventListener === 'function') {
      media.addEventListener('change', handler);
    } else if (typeof media.addListener === 'function') {
      media.addListener(handler);
    }
  }
}

renderMediaStatus();
watchMedia();

/* ---------------------------------------------------------------------------
 * Palette inspector
 * ------------------------------------------------------------------------ */

const paletteRows = document.getElementById('palette-rows');
const paletteSummary = document.getElementById('palette-summary');
const paletteTheme = document.getElementById('palette-theme');
const paletteCvd = document.getElementById('palette-cvd');

const escapeHtml = (value) =>
  String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

function outcomeLabel(status) {
  return {
    pass: 'Pass',
    fail: 'Fail',
    unresolved: 'Unresolved',
    informational: 'Informational',
    'informational-fail': 'Informational (below threshold)',
  }[status] ?? status;
}

function requiredLabel(pair) {
  return pair.minimumContrast === null ? 'Exception' : `${pair.minimumContrast}:1`;
}

async function renderPalette(themeId, cvd) {
  const theme = themes.get(themeId);
  if (!theme) return;

  let simulateSwatch = null;
  if (cvd !== 'none' && theme.resolvable) {
    const module = await loadSimulation();
    simulateSwatch = module.simulateSwatch;
  }

  let pass = 0;
  let fail = 0;
  let unresolved = 0;
  let informational = 0;

  const rows = data.pairs.map((pair) => {
    const fgToken = theme.tokens[pair.foreground];
    const bgToken = theme.tokens[pair.background];
    let status;
    let ratioText;
    let fg = fgToken;
    let bg = bgToken;

    if (!theme.resolvable || !HEX.test(fgToken) || !HEX.test(bgToken)) {
      status = 'unresolved';
      ratioText = 'Not computable';
    } else {
      const ratio = contrastRatio(fgToken, bgToken);
      ratioText = displayRatio(ratio);
      if (pair.minimumContrast === null) {
        status = 'informational';
      } else if (theme.requirement === 'informational') {
        status = ratio >= pair.minimumContrast ? 'informational' : 'informational-fail';
      } else {
        status = ratio >= pair.minimumContrast ? 'pass' : 'fail';
      }
    }

    if (status === 'pass') pass += 1;
    else if (status === 'fail') fail += 1;
    else if (status === 'unresolved') unresolved += 1;
    else informational += 1;

    if (simulateSwatch && HEX.test(fgToken) && HEX.test(bgToken)) {
      fg = simulateSwatch(fgToken, cvd);
      bg = simulateSwatch(bgToken, cvd);
    }

    const swatch =
      status === 'unresolved'
        ? '<span class="p-swatch-pair" aria-hidden="true"><span style="background: Canvas"></span><span style="background: CanvasText"></span></span>'
        : `<span class="p-swatch-pair" aria-hidden="true"><span style="background:${escapeHtml(bg)}"></span><span style="background:${escapeHtml(fg)}"></span></span>`;

    return (
      `<tr><th scope="row"><code>${escapeHtml(pair.id)}</code></th>` +
      `<td>${escapeHtml(pair.purpose)}</td>` +
      `<td>${swatch}<span class="p-code">${escapeHtml(pair.foreground)} / ${escapeHtml(pair.background)}</span></td>` +
      `<td class="p-ratio">${escapeHtml(ratioText)}</td>` +
      `<td>${escapeHtml(requiredLabel(pair))}</td>` +
      `<td class="status-${escapeHtml(status)}">${escapeHtml(outcomeLabel(status))}</td></tr>`
    );
  });

  paletteRows.innerHTML = rows.join('');
  paletteSummary.textContent =
    `${theme.label}: ${pass} pass, ${fail} fail, ${unresolved} unresolved, ${informational} informational. ` +
    (cvd === 'none'
      ? 'Ratios are measured from declared opaque sRGB token values.'
      : `Swatches show the ${cvd} simulation; ratios are still measured from the declared theme.`);
}

paletteTheme.addEventListener('change', () => {
  renderPalette(paletteTheme.value, paletteCvd.value);
});

paletteCvd.addEventListener('change', () => {
  renderPalette(paletteTheme.value, paletteCvd.value);
});

renderPalette('light', 'none');

/* ---------------------------------------------------------------------------
 * Live system-colour reference
 * ------------------------------------------------------------------------ */

const systemColorRows = document.getElementById('system-color-rows');
const systemColorStatus = document.getElementById('system-color-status');
const readButton = document.getElementById('read-system-colors');

const TEXT_KEYWORDS = new Set([
  'CanvasText',
  'FieldText',
  'ButtonText',
  'HighlightText',
  'MarkText',
  'SelectedItemText',
  'AccentColorText',
  'LinkText',
  'VisitedText',
  'ActiveText',
  'GrayText',
]);

function readSystemColors() {
  if (!systemColorRows) return;
  const probe = document.createElement('span');
  probe.setAttribute('aria-hidden', 'true');
  probe.style.cssText =
    'position:absolute;inset-inline-start:-9999px;inline-size:1px;block-size:1px;overflow:hidden;';
  document.body.append(probe);

  const values = new Map();
  for (const row of systemColorRows.querySelectorAll('tr')) {
    const keyword = row.querySelector('[data-value]').dataset.value;
    const entry = { color: null, background: null, supported: true };

    probe.style.color = 'rgb(1, 2, 3)';
    probe.style.color = keyword;
    entry.color = getComputedStyle(probe).color;
    if (entry.color === 'rgb(1, 2, 3)') entry.supported = false;

    probe.style.backgroundColor = 'rgb(4, 5, 6)';
    probe.style.backgroundColor = keyword;
    entry.background = getComputedStyle(probe).backgroundColor;
    if (entry.background === 'rgb(4, 5, 6)') entry.supported = false;

    values.set(keyword, entry);

    const valueCell = row.querySelector('[data-value]');
    const displayValue = TEXT_KEYWORDS.has(keyword) ? entry.color : entry.background;
    valueCell.textContent = entry.supported ? displayValue : 'Unsupported or not observable';
  }

  for (const cell of systemColorRows.querySelectorAll('[data-pair]')) {
    const [keyword, complement] = cell.dataset.pair.split('|');
    const a = values.get(keyword);
    const b = values.get(complement);
    if (!a || !b || !a.supported || !b.supported) {
      cell.textContent = 'Unresolved';
      continue;
    }
    const text = TEXT_KEYWORDS.has(keyword) ? a.color : b.color;
    const background = TEXT_KEYWORDS.has(keyword) ? b.background : a.background;
    if (!text || !background || background === 'rgba(0, 0, 0, 0)' || text === 'rgba(0, 0, 0, 0)') {
      cell.textContent = 'Unresolved';
      continue;
    }
    try {
      const measured = checkPair({ foreground: text, background, minimum: 0 });
      if (measured.status !== 'pass') {
        cell.textContent = 'Unresolved';
        continue;
      }
      cell.textContent = `${measured.displayRatio} measured`;
    } catch {
      cell.textContent = 'Unresolved';
    }
  }

  probe.remove();
  systemColorStatus.textContent =
    'Read once at your request. These are computed style values, which may differ from painted colours after blending, opacity or platform rendering. A measured ratio is not a guarantee of AAA contrast, and no values were sent anywhere.';
}

if (readButton) readButton.addEventListener('click', readSystemColors);

/* ---------------------------------------------------------------------------
 * Small interaction demonstrations
 * ------------------------------------------------------------------------ */

for (const button of document.querySelectorAll('[data-status-target]')) {
  button.addEventListener('click', () => {
    const region = document.getElementById(button.dataset.statusTarget);
    if (!region) return;
    const now = new Date();
    region.textContent = `Draft saved at ${now.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    })}.`;
  });
}

for (const button of document.querySelectorAll('[data-dialog]')) {
  button.addEventListener('click', () => {
    const dialog = document.getElementById(button.dataset.dialog);
    if (dialog && typeof dialog.showModal === 'function') dialog.showModal();
  });
}

for (const button of document.querySelectorAll('[data-dialog-close]')) {
  button.addEventListener('click', () => {
    const dialog = button.closest('dialog');
    if (dialog) dialog.close();
  });
}

for (const button of document.querySelectorAll('[data-motion-demo]')) {
  button.setAttribute('aria-pressed', 'false');
  button.addEventListener('click', () => {
    const dot = button.parentElement.querySelector('.p-motion-demo');
    if (!dot) return;
    const pressed = button.getAttribute('aria-pressed') === 'true';
    button.setAttribute('aria-pressed', pressed ? 'false' : 'true');
    dot.classList.toggle('is-moved', !pressed);
  });
}

/* Initial comparison state. */
refreshCompare();
