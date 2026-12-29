---
title: System Colour Observatory
description: Longitudinal browser observations of standardised CSS system colours, complementary pairs and preference support
---

# System Colour Observatory

Browser-resolved system colours are not fixed values. They differ by engine,
operating system, colour scheme and user palette, and they change over time. This
observatory records what the current browser builds actually resolve, compares
equivalent environments, and publishes a static dashboard.

**Latest observation:** 2026-12-09. **Engines:** Playwright Chromium 159.0.8154.6,
Playwright Firefox 159.0, Playwright WebKit 27.2. **Cadence:** weekly with a
pinned Playwright version, plus a manual canary for newer releases.

**View the dashboard:** [index.html](./index.html) — the page with the colour
grid, pair tables, browser differences and history. This README is
documentation and contains no live swatches.

Compact snapshot: [current.json](./current.json). Full observation:
[observations/2026-12-09.json](./observations/2026-12-09.json). Running
`npm run observe` rewrites these files directly in the checkout; commit them to
publish the updated dashboard.

This is evidence about browser behaviour, not a conformance claim and not a
substitute for testing with disabled people.

## Where to look

| What you want | Where it is |
| :--- | :--- |
| Every system colour in light, dark and forced contexts | **System colour grid** on [the dashboard](./index.html). One table per engine; each cell has a swatch and the computed CSS value. |
| Forced-colour behaviour | The **Forced light** and **Forced dark** columns, plus the “palette enforced” / “palette not enforced” note. WebKit matches the media query but does not enforce a palette. |
| Complementary-pair contrast | **Current observations**, with one table per engine and a column per context. |
| Cross-engine differences | **Browser differences**, the first section on the dashboard, with separate tables for light, dark, forced light and forced dark. |
| Computed versus painted values | **Resolved values**, including screenshot-sampled painted values. |
| What changed | **Changes since the previous observation**, and **Review alerts** for verified contrast decreases. |

## What is collected

For each engine and each emulated context:

- the resolved colour and background for the 19 standardised system colours;
- the painted colour sampled from the centre of a solid screenshot;
- complementary-pair contrast ratios, with explicit measured, unresolved and
  below-threshold outcomes;
- support for `prefers-contrast: more` and `forced-colors: active`, checked by
  whether the CSS media query actually applied, not only by `matchMedia()`;
- whether the engine enforced a forced palette, verified with an author-coloured
  sentinel element;
- engine name and version, operating system, collection method and limitations.

Contexts: light, light with more contrast, dark, dark with more contrast, forced
light and forced dark. Unsupported contexts are recorded as unsupported, never
as passing or unchanged.

## What the current observation found

- Chromium, Firefox and WebKit resolve many system colours to similar values, but
  not all. `ButtonBorder`, `Mark`, `MarkText`, `SelectedItem` and
  `SelectedItemText` vary or are unsupported.
- Several measured pairs fall below the AA threshold when the system colour is
  used directly as an author colour: for example Chromium
  `AccentColor`/`AccentColorText` at 4.20:1 and `ActiveText`/`Canvas` at 3.99:1;
  Firefox `Highlight`/`HighlightText` at 2.94:1; WebKit
  `ButtonBorder`/`ButtonFace` at 1.81:1. This is why the project does not treat
  system colours as guaranteed accessible. Native controls may pair colours
  differently; the observation is about the palette, not a claim that a native
  control fails.
- WebKit resolves some system colours as translucent values: `FieldText` and
  `ButtonText` are 84.7% black, `Highlight` is 60% blue and `GrayText` is 24.7%
  black. A translucent foreground over an opaque paired background is composited
  and marked as such. A translucent background, such as `Highlight`, is left
  unresolved because its painted backdrop is unknown.
- Playwright does not apply `prefers-contrast: more` to CSS in Firefox, even
  though `matchMedia()` reports it. Those contexts are recorded as unsupported.
- WebKit matches `forced-colors: active` under emulation but does not enforce a
  forced palette. It is recorded as not enforced. This matches the known absence
  of forced-colours mode on Apple platforms; it is not evidence that a Safari
  user sees that palette.
- Chromium and Firefox enforce a forced palette under emulation. This is still
  emulation, not native Windows Contrast Themes.
- Dark contexts require an explicit `color-scheme` declaration. The collector
  sets it on the probe root. An earlier run that relied only on emulation
  metadata recorded light values in the dark contexts; the snapshot was
  regenerated, and a regression test now requires dark `Canvas` to differ from
  light `Canvas`.

## Independent comparison: December 2026

[Álvaro Montoro's “System Colors in CSS”](https://alvaromontoro.com/blog/68118/system-colors-in-css)
(3 December 2026) records resolved values for Chrome, Safari, Firefox, Tor,
Ladybird and Servo on macOS in light and dark modes. It is an independent
reference, not a normative source.

We compared our 2026-12-09 snapshot with the Chrome, Safari and Firefox columns.
The matches are close enough to validate the measurement method, and the
differences are why the snapshot records engine versions.

| Our engine | Light | Dark | Notes |
| :--- | :--- | :--- | :--- |
| Chromium 159.0.8154.6 | All 19 values match Chrome | 17 of 19 match Chrome | `Highlight` and `HighlightText` differ from the article's Chrome. Record this as a build/version difference, not a regression. |
| WebKit 27.2 | All 19 values match Safari | All 19 values match Safari | Exact agreement in both schemes. |
| Playwright Firefox 159.0 | 16 of 19 match Firefox | 16 of 19 match Firefox | `AccentColor`, `Highlight` and `SelectedItem` match the article's **Tor** column, not Firefox. `ButtonBorder` and the remaining values match Firefox. |

The Playwright Firefox result is consistent with an unbranded build that does
not inherit the macOS accent colour, rather than evidence that branded Firefox
changed. It is recorded as Playwright Firefox, not Firefox. The article's Tor
column is useful here only because it explains the observed split.

This project does not need to reproduce the article's full browser list.
Ladybird, Servo and Tor are not part of the supported snapshot. Branded Chrome,
Safari and Firefox remain a later validation step; the three engine builds here
are enough to detect changes and to compare implementations.

## Files

| File | Meaning |
| :--- | :--- |
| `probe/index.html` | Static probe page. Solid swatches plus hidden probes for CSS media-query application and forced-colour enforcement. |
| `collect.mjs` | Collector. Reads computed and painted values, compares equivalent environments, writes the snapshot, history, alerts and status, and regenerates the dashboard. |
| `dashboard.mjs` | Dependency-free static HTML renderer. No JavaScript, no screenshots, no remote assets. |
| `observations/YYYY-MM-DD.json` | Full versioned observation. |
| `current.json` | Compact latest snapshot: pairs and metadata, with a link to the full observation. |
| `history.json` | Deduplicated colour-change entries. Engine or operating-system changes are classified as `environment-change`, not a browser regression. |
| `alerts.json` | Deduplicated review alerts for a verified contrast decrease below a threshold. No issues are created. |
| `status.json` | Last attempt, last success, stale state and collection failures. |
| `index.html` | Generated static dashboard: the system-colour grid, pair tables, browser differences, changes and alerts. |

## Run it

```bash
cd examples/preferences
npm ci
npx playwright install chromium firefox webkit
npm run observe        # collect and regenerate the dashboard
npm run observe:check  # fail if the snapshot is stale or a collection failed

# Rebuild only the static dashboard from the existing snapshot, without
# re-running the browsers. Use this after editing dashboard.mjs.
node observatory/collect.mjs --dashboard-only
```

Open [index.html](./index.html) directly in a browser. It has no scripts, no
remote assets and no server requirement. On the published site, use the
directory URL (`.../observatory/`) or `.../observatory/index.html`; the README
page is separate.

The collector refuses to overwrite `current.json`, `history.json` or
`alerts.json` when no engine produces an observation. It updates `status.json`
with the failure and marks the snapshot stale. A timeout is a failure, not an
empty observation.

## Historical comparison rules

- Compare only equivalent environments: same engine, engine version, operating
  system release and context.
- A version or operating-system change is an `environment-change`, not a browser
  regression.
- Only a contrast decrease of at least 0.1 below the applicable threshold becomes
  an alert. Other colour changes are recorded without an alert.
- Alerts are deduplicated by a fingerprint of the environment, pair and ratio
  change. Repeat observations increment `occurrences` rather than adding a
  duplicate.
- Unsupported, unobservable and failed states are separate from unchanged values.

## Scheduling and the canary

- [Pinned workflow](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/.github/workflows/system-colour-observatory.yml)
  runs weekly and after relevant dependency changes. It uses `npm ci` and the
  committed Playwright version, uploads the observatory and the browser test
  results, and never commits or opens an issue.
- [Canary workflow](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/.github/workflows/system-colour-observatory-canary.yml)
  is manually dispatched. It installs the latest Playwright in a temporary copy
  and uploads a comparison artefact. Canary output is never committed as the
  pinned record.

A maintainer reviews the uploaded artefact and commits the updated observations.
Do not accept a colour change as an accessibility regression, or as an
improvement, without checking the equivalent environment and the actual user
impact.

## Privacy and security

- No visitor data is collected or transmitted. The probe is a local file.
- No screenshots are archived; only structured values and generated swatches.
- The dashboard has no scripts and no remote assets.
- `AccentColor` and visited-link styles may be deliberately restricted for
  privacy. Unobservable values are recorded as unobservable.
- The collector runs with read-only repository permissions in CI.

## Limitations

- Playwright WebKit is not Safari. Chromium is not Chrome or Edge. No native
  Chrome, Edge, Safari or Windows Contrast Themes environment was available.
- Media emulation is not native operating-system behaviour.
- Painted values are sampled from one screenshot pixel and may be affected by
  colour management, display profile or anti-aliasing.
- `VisitedText` is not measured from a visited link.
- The sample is small and not statistically representative. It records
  browser-engine behaviour, not user experience.
