/**
 * Static dashboard renderer for the System Colour Observatory.
 *
 * No JavaScript, no remote assets, no screenshots. Colours are shown as small
 * CSS swatches next to the resolved value and the measured ratio, so the
 * information never depends on the swatch alone.
 */

const escapeHtml = (value) =>
  String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

const CONTEXTS = [
  ['light', 'Light'],
  ['light-more', 'Light, more contrast'],
  ['dark', 'Dark'],
  ['dark-more', 'Dark, more contrast'],
  ['forced-light', 'Forced (light)'],
  ['forced-dark', 'Forced (dark)'],
];

function swatch(foreground, background, label) {
  if (!foreground || !background) return '';
  return (
    `<span class="sw" style="background:${escapeHtml(background)};color:${escapeHtml(foreground)}" aria-hidden="true">Aa</span>` +
    `<span class="visually-hidden">${escapeHtml(label)} foreground on background.</span>`
  );
}

function ratioCell(context, pairId, alerts) {
  if (!context) return '<td class="missing">Not observed</td>';
  if (context.status !== 'observed' && context.status !== 'unsupported') {
    return '<td class="missing">Not observed</td>';
  }
  if (context.status === 'unsupported') {
    return '<td class="unsupported">Unsupported</td>';
  }
  const pair = context.pairs?.find((entry) => entry.id === pairId);
  if (!pair) return '<td class="missing">Not observed</td>';
  if (pair.status === 'unresolved') {
    return '<td class="unresolved">Unresolved</td>';
  }
  const alert = alerts.alerts.find(
    (entry) => entry.engine === context.engine && entry.context === context.id && entry.pair === pairId,
  );
  const below =
    pair.belowAa === true
      ? `<span class="marker">${pair.kind === 'text' ? 'below 4.5:1' : 'below 3:1'}</span>`
      : '';
  const composited =
    pair.compositing === 'foreground-over-background'
      ? '<span class="marker">composited foreground</span>'
      : '';
  return (
    `<td${alert ? ' class="changed"' : ''}>` +
    swatch(pair.foregroundValue, pair.backgroundValue, pair.id) +
    `<span class="ratio">${escapeHtml(pair.displayRatio)}</span>` +
    below +
    composited +
    (alert ? '<span class="marker">review</span>' : '') +
    '</td>'
  );
}

export function renderDashboard({ current, history, alerts, status, observation }) {
  const engines = current.engines ?? [];
  const valueEngines = observation?.engines ?? engines;
  const contextIds = new Set(engines.flatMap((engine) => (engine.contexts ?? []).map((context) => context.id)));
  const columns = CONTEXTS.filter(([id]) => contextIds.has(id));
  const observedDate = current.observationDate;
  const stale = current.stale || status?.stale;

  const engineTables = engines
    .map((engine) => {
      const contexts = new Map((engine.contexts ?? []).map((context) => [context.id, { ...context, engine: engine.engine }]));
      const rows = (contexts.get('light')?.pairs ?? []).map((pair) => {
        const cells = columns
          .map(([id]) => ratioCell(contexts.get(id), pair.id, alerts))
          .join('');
        return `<tr><th scope="row"><code>${escapeHtml(pair.id)}</code></th>${cells}</tr>`;
      });
      const forced = contexts.get('forced-light');
      const forcedNote = forced
        ? forced.forcedEnforced
          ? 'The engine enforced a forced palette under emulation.'
          : 'The media query matched but the engine did not enforce a palette. This is not forced-colours support.'
        : 'Forced-colours context was not observed.';

      return `
        <section aria-labelledby="engine-${escapeHtml(engine.engine)}">
          <h3 id="engine-${escapeHtml(engine.engine)}">${escapeHtml(engine.product)}</h3>
          <p class="meta">Version ${escapeHtml(engine.version)} · ${escapeHtml(engine.os.platform)} ${escapeHtml(engine.os.release)}</p>
          <p class="note">${escapeHtml(forcedNote)}</p>
          <div class="table-wrap" role="region" aria-label="${escapeHtml(engine.product)} system colour contrast" tabindex="0">
            <table>
              <caption>${escapeHtml(engine.product)}: measured complementary pairs</caption>
              <thead><tr><th scope="col">Pair</th>${columns.map(([, label]) => `<th scope="col">${escapeHtml(label)}</th>`).join('')}</tr></thead>
              <tbody>${rows.join('')}</tbody>
            </table>
          </div>
        </section>`;
    })
    .join('');

  const differenceContexts = [
    ['light', 'Light'],
    ['dark', 'Dark'],
    ['forced-light', 'Forced light'],
    ['forced-dark', 'Forced dark'],
  ];
  const differences = differenceContexts
    .map(([contextId, label]) => {
      const byEngine = new Map(
        engines.map((engine) => [
          engine.engine,
          new Map(
            (engine.contexts ?? [])
              .find((context) => context.id === contextId)
              ?.pairs?.map((pair) => [pair.id, pair]) ?? [],
          ),
        ]),
      );
      const pairIds = [...new Set([...byEngine.values()].flatMap((map) => [...map.keys()]))];
      if (pairIds.length === 0) return '';
      const rows = pairIds
        .map((pairId) => {
          const cells = engines
            .map((engine) => {
              const pair = byEngine.get(engine.engine)?.get(pairId);
              if (!pair) return '<td class="missing">Not observed</td>';
              if (pair.status !== 'measured') return '<td class="unresolved">Unresolved</td>';
              return `<td>${swatch(pair.foregroundValue, pair.backgroundValue, pair.id)}<span class="ratio">${escapeHtml(pair.displayRatio)}</span></td>`;
            })
            .join('');
          return `<tr><th scope="row"><code>${escapeHtml(pairId)}</code></th>${cells}</tr>`;
        })
        .join('');
      return `
        <h3>${escapeHtml(label)}</h3>
        <div class="table-wrap" role="region" aria-label="Browser differences: ${escapeHtml(label)}" tabindex="0">
          <table>
            <caption>Browser differences: ${escapeHtml(label)}</caption>
            <thead><tr><th scope="col">Pair</th>${engines.map((engine) => `<th scope="col">${escapeHtml(engine.engine)}</th>`).join('')}</tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>`;
    })
    .join('');

  const gridContexts = [
    ['light', 'Light'],
    ['dark', 'Dark'],
    ['forced-light', 'Forced light'],
    ['forced-dark', 'Forced dark'],
  ];
  const colourGrid = valueEngines
    .map((engine) => {
      const contexts = new Map((engine.contexts ?? []).map((context) => [context.id, context]));
      const available = gridContexts.filter(([id]) => contexts.get(id)?.status === 'observed');
      if (available.length === 0) return '';
      const keywords = Object.keys(contexts.get('light')?.values ?? {});
      const rows = keywords
        .map((keyword) => {
          const cells = available
            .map(([id]) => {
              const entry = contexts.get(id)?.values?.[keyword];
              if (!entry || entry.backgroundStatus !== 'observed') {
                return '<td class="unsupported">Unsupported</td>';
              }
              const translucent = /^rgba\(/.test(entry.background);
              return (
                '<td>' +
                `<span class="sw" style="background:${escapeHtml(entry.background)}" aria-hidden="true"></span>` +
                `<code>${escapeHtml(entry.background)}</code>` +
                (translucent ? '<span class="marker">translucent</span>' : '') +
                '</td>'
              );
            })
            .join('');
          return `<tr><th scope="row"><code>${escapeHtml(keyword)}</code></th>${cells}</tr>`;
        })
        .join('');
      const forcedNotes = available
        .filter(([id]) => id.startsWith('forced-'))
        .map(([id, label]) => {
          const context = contexts.get(id);
          return `${label}: ${context.forcedEnforced ? 'palette enforced' : 'palette not enforced'}`;
        })
        .join(' · ');
      return `
        <section aria-labelledby="grid-${escapeHtml(engine.engine)}">
          <h3 id="grid-${escapeHtml(engine.engine)}">${escapeHtml(engine.product)}: system colour grid</h3>
          <p class="meta">Version ${escapeHtml(engine.version)} · ${escapeHtml(engine.os.platform)} ${escapeHtml(engine.os.release)}${forcedNotes ? ` · ${escapeHtml(forcedNotes)}` : ''}</p>
          <div class="table-wrap" role="region" aria-label="${escapeHtml(engine.product)} resolved system colour grid" tabindex="0">
            <table>
              <caption>${escapeHtml(engine.product)}: resolved system colours by context</caption>
              <thead><tr><th scope="col">Keyword</th>${available.map(([, label]) => `<th scope="col">${escapeHtml(label)}</th>`).join('')}</tr></thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
        </section>`;
    })
    .join('');

  const valueDetails = valueEngines
    .map((engine) => {
      const contexts = new Map((engine.contexts ?? []).map((context) => [context.id, context]));
      const light = contexts.get('light');
      const dark = contexts.get('dark');
      if (!light) return '';
      const rows = Object.keys(light.values ?? {})
        .map((keyword) => {
          const lightValue = light.values[keyword];
          const darkValue = dark?.values?.[keyword];
          return (
            `<tr><th scope="row"><code>${escapeHtml(keyword)}</code></th>` +
            `<td>${escapeHtml(lightValue.background)}${lightValue.backgroundStatus === 'unsupported' ? ' <span class="unsupported">unsupported</span>' : ''}</td>` +
            `<td>${escapeHtml(lightValue.color)}${lightValue.colorStatus === 'unsupported' ? ' <span class="unsupported">unsupported</span>' : ''}</td>` +
            `<td>${escapeHtml(darkValue?.background ?? '—')}</td>` +
            `<td>${lightValue.painted ?? '—'}</td>` +
            `<td>${lightValue.paintedStatus === 'observed' ? (lightValue.paintedMatchesBackground ? 'Yes' : 'No') : 'Unobservable'}</td></tr>`
          );
        })
        .join('');
      return `
        <details>
          <summary>${escapeHtml(engine.product)} resolved values</summary>
          <div class="table-wrap" role="region" aria-label="${escapeHtml(engine.product)} resolved system colour values" tabindex="0">
            <table>
              <caption>${escapeHtml(engine.product)} resolved values</caption>
              <thead><tr><th scope="col">Keyword</th><th scope="col">Light background</th><th scope="col">Light text</th><th scope="col">Dark background</th><th scope="col">Light painted</th><th scope="col">Painted matches computed</th></tr></thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
        </details>`;
    })
    .join('');

  const changes = history.entries.slice(-60).reverse();
  const changeRows = changes
    .map(
      (entry) =>
        `<tr><td>${escapeHtml(entry.date)}</td><td>${escapeHtml(entry.engine)}</td><td>${escapeHtml(entry.context)}</td>` +
        `<td><code>${escapeHtml(entry.keyword)}</code></td><td>${escapeHtml(entry.property)}</td>` +
        `<td><code>${escapeHtml(entry.from)}</code> → <code>${escapeHtml(entry.to)}</code></td>` +
        `<td>${escapeHtml(entry.classification)}</td></tr>`,
    )
    .join('');

  const alertItems = alerts.alerts.length
    ? alerts.alerts
        .map(
          (alert) =>
            `<li><strong>Review:</strong> ${escapeHtml(alert.message)} ` +
            `<span class="meta">First seen ${escapeHtml(alert.firstSeen)}; last seen ${escapeHtml(alert.lastSeen)}; ${alert.occurrences} observation(s).</span></li>`,
        )
        .join('')
    : '<li>No verified contrast decrease. Colour changes are not automatically accessibility failures.</li>';

  const failures = (status?.failures ?? [])
    .map((failure) => `<li>${escapeHtml(failure.engine)}: ${escapeHtml(failure.message)}</li>`)
    .join('');

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>System Colour Observatory · ACCESSIBILITY.md</title>
<style>
:root{color-scheme:light dark;--bg:#fff;--text:#121212;--muted:#3f4a56;--line:#5b6673;--soft:#f4f6f8;--alert:#7a1f5c}
@media (prefers-color-scheme:dark){:root{--bg:#0d1117;--text:#f2f5f8;--muted:#c2cbd5;--line:#9aa7b4;--soft:#161c24;--alert:#ffd27a}}
*{box-sizing:border-box}
body{margin:0;padding:1rem;background:var(--bg);color:var(--text);font:1rem/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
main{max-width:78rem;margin:0 auto}
h1{font-size:clamp(1.5rem,4vw,2.2rem);line-height:1.2}
h2{margin-block-start:2rem;font-size:1.3rem}
.meta,.note{color:var(--muted);font-size:.9rem}
.stale{border-inline-start:4px solid var(--alert);background:var(--soft);padding:.75rem 1rem}
.table-wrap{overflow-x:auto;margin-block:1rem}
table{border-collapse:collapse;inline-size:100%;font-size:.9rem}
th,td{border:1px solid var(--line);padding:.4rem .5rem;text-align:start;vertical-align:middle}
caption{text-align:start;font-weight:700;padding-block-end:.4rem}
.sw{display:inline-block;inline-size:2rem;block-size:1.3rem;line-height:1.3rem;text-align:center;font-weight:700;font-size:.75rem;border:1px solid var(--line);border-radius:3px;vertical-align:middle}
.ratio{display:inline-block;margin-inline-start:.4rem;font-variant-numeric:tabular-nums;white-space:nowrap}
.changed{outline:2px solid var(--alert);outline-offset:-2px}
.marker{display:block;font-size:.75rem;color:var(--alert);font-weight:700}
.missing,.unresolved,.unsupported{color:var(--muted);font-style:italic}
ul{max-width:75ch}
code{overflow-wrap:anywhere}
.visually-hidden{position:absolute!important;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
a{color:inherit}
</style>
</head>
<body>
<main>
<h1>System Colour Observatory</h1>
<p class="meta">Observation date ${escapeHtml(observedDate)} · Last successful collection ${escapeHtml(current.lastSuccess ?? 'unknown')} · Cadence: weekly, maximum age ${escapeHtml(current.maxAgeDays)} days.</p>
${stale ? '<p class="stale"><strong>Stale or incomplete:</strong> this snapshot is older than the review window, or the latest collection failed. The last-known-good values are retained below. Do not treat missing values as unchanged or passing.</p>' : ''}
<p>Browser-resolved system colours, measured complementary pairs, browser differences and historical changes. Values are observations from emulated media conditions, not native operating-system testing. Playwright WebKit is not Safari.</p>

<h2>Browser differences</h2>
<p>The same complementary pairs, compared across engines in each key context. Start here for the quarterly comparison; the per-engine tables below include every observed context.</p>
${differences}

<h2>Current observations</h2>
${engineTables}

<p class="note">Pairs measured below the applicable AA threshold are marked. This is an observation about the browser's system palette, not a claim that a native control fails: native controls may apply their own pairing and state handling. It is also why this project does not treat system colours as guaranteed accessible.</p>

<h2>System colour grid</h2>
<p>Every standardised system colour, resolved in each observed context. Each cell shows a swatch and the computed CSS value, so the information does not depend on colour alone. “Palette not enforced” means the engine matched <code>forced-colors: active</code> but did not substitute its own palette.</p>
${colourGrid}

<h2>Resolved values</h2>
<p>Computed values are read from CSS. Painted values are sampled from a screenshot. A pair marked “composited foreground” is a source-over calculation over its opaque paired background, not a pixel measurement. Neither proves AAA contrast.</p>
${valueDetails}

<h2>Changes since the previous observation</h2>
${changeRows ? `<div class="table-wrap" role="region" aria-label="Historical colour changes" tabindex="0"><table><caption>Colour changes, most recent first</caption><thead><tr><th scope="col">Date</th><th scope="col">Engine</th><th scope="col">Context</th><th scope="col">Keyword</th><th scope="col">Property</th><th scope="col">From → to</th><th scope="col">Classification</th></tr></thead><tbody>${changeRows}</tbody></table></div>` : '<p>No changes recorded yet. A first observation has no baseline.</p>'}

<h2>Review alerts</h2>
<p>Only a verified contrast decrease below the applicable threshold creates an alert. Alerts are deduplicated and do not create issues.</p>
<ul>${alertItems}</ul>

<h2>Missing or failed collection</h2>
${failures ? `<ul>${failures}</ul>` : '<p>No collection failures recorded in the latest attempt.</p>'}
<p>Unsupported, unobservable and failed states are recorded separately in <a href="./current.json">current.json</a> and <a href="./status.json">status.json</a>. They are never converted to passes.</p>

<h2>Scope and limitations</h2>
<ul>
<li>Media conditions are emulated with Playwright; this is not native operating-system behaviour.</li>
<li>Chromium, Firefox and WebKit are separate engines. Playwright WebKit is not Safari, and Chromium is not Chrome or Edge.</li>
<li>Painted values come from a screenshot centre pixel and may be affected by colour management or anti-aliasing.</li>
<li>AccentColor may be a privacy-protected fixed value. VisitedText is not measured from a visited link.</li>
<li>No screenshots are archived. Historical storage uses structured values and generated swatches.</li>
<li>No issue is created automatically. A human reviews every alert against a reviewed baseline.</li>
</ul>
</main>
</body>
</html>
`;
}
