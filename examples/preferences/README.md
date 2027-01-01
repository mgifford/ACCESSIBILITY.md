---
title: User Preferences and Colour Independence
description: Canonical preference policy, semantic theme, accessible laboratory, palette contracts and system-colour observatory
---

# User Preferences and Colour Independence

This directory is the reusable preference toolkit for
[ACCESSIBILITY.md](../../ACCESSIBILITY.md). It turns user preferences into
first-class accessibility guidance, a reference implementation, deterministic
verification and longitudinal browser evidence.

**Baseline:** WCAG 2.2 Level AA. **Policy reviewed:** 2026-12-09. This directory
does not claim WCAG conformance. A passing measurement is evidence about a
declared value, not a conformance result.

## Start here

| Resource | Purpose |
| :--- | :--- |
| [Preference Policy](./PREFERENCE_POLICY.md) | Canonical precedence, contrast policy, system colours, colour independence, privacy and evidence vocabulary. |
| [Preference laboratory](./lab/index.html) | Accessible static page with "follow my system" and "compare preferences" modes, the palette inspector and the live system-colour reference. |
| [Palette contracts](./palettes.json) | Machine-readable themes, semantic tokens, foreground/background pairs, criteria and thresholds. |
| [Measured contracts](./palette-contracts.json) | Generated ratios and explicit pass, fail, informational and unresolved outcomes. |
| [Browser preference inventory](./browser-preferences.json) | Media features, CSS colour features, system colours, BCD revision and Playwright capabilities. |
| [System Colour Observatory](./observatory/index.html) | Current and historical system-colour observations, browser differences, deduplicated review alerts. |
| [Palette analysis](./palette-analysis.json) | Supplementary CIEDE2000, OKLab and CVD comparisons for categorical series. Not a WCAG test. |
| [AI repair context](./AGENT_CONTEXT.md) | Compact, deterministic context shape for coding agents; no runtime AI or MCP server. |

The [optional settings example](./settings/index.html) illustrates explicit
site preferences with local persistence. It is separate from the laboratory,
which deliberately makes no storage requests. See the
[settings panel integration guide](../ACCESSIBILITY_SETTINGS_PANEL_BEST_PRACTICES.md)
for modal and non-modal behaviour, conditional controls and verification.


## What is implemented

- **Semantic theme.** [theme.css](./theme.css) is generated from
  [palettes.json](./palettes.json). It defines surfaces, text, links, fields,
  buttons, boundaries, focus, selected and current states, feedback, disabled
  controls, graphics, chart series and decorative effects. Visual affordances
  (border width, focus width, underline, selected weight, icon stroke) are
  separate tokens.
- **Preference adaptation.** Light and dark, increased and reduced contrast,
  custom contrast, forced colours, reduced motion and reduced transparency are
  handled with CSS media queries and explicit site-level overrides. Inverted
  colours are respected without global counter-inversion. Reduced data is
  deferred and does not gate resource-efficient defaults.
- **Palette contracts.** Every enforced pair is measured by
  [scripts/verify.mjs](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/preferences/scripts/verify.mjs). Reduced-contrast themes retain AA;
  increased-contrast themes reach the enhanced text target; browser-managed
  forced palettes are reported as unresolved rather than passing.
- **Laboratory.** Real semantic HTML: links, buttons, fields, select, checkbox,
  radio, navigation, current and selected states, validation, status messages,
  focus, a chart with patterns and markers, and a dialog. Two comparison panels
  use the same markup and tokens. The palette inspector works without
  JavaScript for the light theme; the theme selector and simulations are
  progressive enhancements.
- **Colour vision simulation.** [lib/cvd.mjs](./lib/cvd.mjs) implements the
  Machado, Oliveira and Fernandes (2009) model with the authors' published
  matrices, applied to linear-light sRGB. Brettel (1997) was reviewed but is not
  implemented, so no Brettel output is claimed. Greyscale is a stress test, not
  an achromatopsia simulation.
- **Supplementary palette analysis.** [scripts/analyze-palette.mjs](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/preferences/scripts/analyze-palette.mjs)
  produces [palette-analysis.json](./palette-analysis.json) with pairwise
  CIEDE2000, OKLab and luminance comparisons under CVD simulation. The review
  threshold is a project heuristic, not a WCAG requirement.
- **Observatory.** [observatory/collect.mjs](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/preferences/observatory/collect.mjs) reads
  system colours in Chromium, Firefox and WebKit, records computed and painted
  values, distinguishes unsupported from failed collection, and never replaces
  the last-known-good snapshot with an empty run.

## Deterministic testing

```bash
cd examples/preferences
npm ci
npm run build:check   # generated theme, lab and palette contracts are fresh
npm test              # colour math, CVD, theme, contracts and observatory units
npm run test:browser  # Playwright + axe-core matrix (Chromium, Firefox, WebKit)
npm run observe:check # current snapshot is not stale and has no failed collection
```

`npm run build` regenerates `theme.css`, `lab/lab-tokens.css`,
`lab/index.html`, `palette-contracts.json`, `palette-contracts.md` and
`palette-analysis.json`.

The browser matrix covers light and dark, increased contrast (where Playwright
emulates it), site-level reduced contrast, custom and forced colours, reduced
motion, reduced transparency, enhanced visual distinctions, colour vision
simulation, keyboard focus, reflow at 320 CSS pixels, text spacing, accessible
names and JavaScript-disabled behaviour. Results, including unsupported and
inconclusive checks, are written to
[tests/results.json](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/preferences/tests/results.json). The file records checks that reached
a `record()` call; the test-runner exit code is the authoritative pass or fail
for the suite.

Emulation is not native operating-system testing. Playwright cannot emulate
`prefers-contrast: less` or `custom`, reduced transparency, or inverted colours.
Firefox did not apply `prefers-contrast: more` to CSS under Playwright even
though `matchMedia` reported it; the observatory records that distinction.

## Provisional resource budgets

Measured on 2026-12-09 with Node 22 and gzip. Compressed sizes are gzip -9 of
the built files.

| Resource | Compressed target | Measured (gzip bytes) |
| :--- | ---: | ---: |
| Shared preference CSS (`theme.css`) | 5 KB | 4,285 |
| Core laboratory JavaScript (`lab.js` + `lib/contrast.mjs`) | 10 KB | 5,953 + 2,366 = 8,319 |
| Laboratory HTML (`lab/index.html`) | 15 KB | 12,022 |
| Optional simulation (`simulate.js` + `cvd.mjs` + `lib/analysis.mjs`) | measured separately | 478 + 3,202 + 1,934 = 5,614 |

The optional simulation figures are additional bytes loaded only after a visitor
selects a simulation. Full runtime measurements are in the
[implementation report](../../docs/PREFERENCE_IMPLEMENTATION_REPORT.md).

The laboratory makes no network, storage or telemetry requests. It loads
`simulate.js` only when a visitor selects a colour vision simulation.

## Repository source of truth

- `palettes.json` is canonical for token values and pair contracts.
- `theme.template.css` is canonical for the preference cascade.
- `lab/index.template.html` and `lab/specimen.template.html` are canonical for
  the laboratory markup.
- `browser-preferences.json` is canonical for support, policy and verification
  method.
- `observatory/observations/*.json` are the recorded observations.
  `current.json` is the compact snapshot; `history.json` and `alerts.json` are
  derived comparisons. Do not hand-edit generated files.

## Downstream contracts

Reusable static data:

- `palettes.json` and `palette-contracts.json`: token names, purposes,
  criteria, thresholds and measured outcomes.
- `browser-preferences.json`: media features, support revisions, fallbacks and
  verification.
- `observatory/current.json`: latest observations with explicit unsupported
  states.
- Repair catalogue `preferences` blocks: applicability, tokens, policy,
  verification and limitations.

Intended consumers:

- [accessibility-skills](https://github.com/mgifford/accessibility-skills) owns
  agent workflows built from this guidance.
- [wcag-spine](https://github.com/mgifford/wcag-spine) owns requirement
  relationships.
- [open-scans](https://github.com/mgifford/open-scans) owns scan execution and
  evidence collection.
- [design-system-lab](https://github.com/mgifford/design-system-lab) and
  [drupal-core-lab](https://github.com/mgifford/drupal-core-lab) own comparative
  component experiments.

Do not duplicate this laboratory across repositories. Downstream changes are
listed in the
[implementation report](../../docs/PREFERENCE_IMPLEMENTATION_REPORT.md).

## Limitations

- The laboratory is a reference implementation, not a production design system.
- Automated and simulated results cannot establish WCAG conformance.
- Browser-managed forced palettes and system colours cannot be computed from
  fixed sRGB values; they are verified on a rendered page or reported as
  unresolved.
- Playwright WebKit is not Safari. Chromium is not Chrome or Edge. No native
  Safari, Chrome, Edge or Windows forced-colours environment was available for
  this implementation.
- No testing with disabled participants was performed. Colour vision
  simulations do not represent any person's perception.
- The system-colour observatory runs weekly in CI only after the workflow is
  enabled and its snapshots are reviewed and committed. Local runs are not a
  longitudinal record until they are committed.
