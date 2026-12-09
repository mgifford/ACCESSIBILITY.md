---
title: Preference Implementation Report
description: Starting state, policy corrections, implemented preference support, laboratory and observatory evidence, resource measurements and downstream requirements
---

# Preference Implementation Report

**Implementation date:** 2026-12-09. **Starting commit:** `f2371e5` (clean
working tree). **Baseline:** WCAG 2.2 Level AA. This report distinguishes
implemented, tested, documented, proposed and unsupported work. It does not
claim WCAG conformance.

- [Preference Policy](../examples/preferences/PREFERENCE_POLICY.md)
- [Preference laboratory](../examples/preferences/lab/index.html)
- [System Colour Observatory](../examples/preferences/observatory/index.html)
- [Measured resources](./preference-measurements.json)
- [Information-efficiency audit](./preference-information-efficiency.json)

## 1. Starting repository state

The checkout was `f2371e5`, the commit named in the December 2026 review. The
working tree was clean. The repository already had:

- a WCAG 2.2 AA target with a documented preference for enhanced contrast in new
  palettes (`AGENTS.md`, `COLOR_CONTRAST…`, `BEYOND_AA…`);
- semantic theme tokens and a System/Light/Dark selector in `_layouts` and
  `assets/css/site.css`, including `prefers-color-scheme`, `prefers-contrast:
  more`, `prefers-reduced-motion` and `forced-colors` rules;
- guidance for `prefers-contrast: less`, `prefers-reduced-transparency`,
  forced colours, custom style sheets, zoom and text spacing in the user
  personalization guide;
- a canonical repair catalogue with colour-contrast and focus-indicator records,
  generated JSON and deterministic retrieval;
- Playwright behavioural checks for reflow and focus visibility, and axe-core
  fixture tests;
- an information-efficiency audit and a trusted-source registry.

Revalidating the review findings:

| Finding | Current state at `f2371e5` |
| :--- | :--- |
| Guidance preferring AAA contrast for new palettes | Confirmed. It is a project preference, not an AA requirement, but the distinction was not applied consistently to preference-driven themes. |
| Partial contrast preference support | Confirmed. `more` and `less` appeared in guides; `custom` was mentioned but had no implementation; precedence was not defined. |
| Forced-colours and reduced-motion guidance | Confirmed and reusable. Forced-colours guidance lacked a light/dark palette requirement and an explicit "not always high contrast" statement. |
| Reduced-transparency guidance | Confirmed. It lacked a browser-support record and a stated manual-only verification method. |
| No comprehensive preference laboratory | Confirmed. |
| No longitudinal system-colour observatory | Confirmed. |
| Limited colour-vision-deficiency analysis | Confirmed. Guidance recommended simulations but supplied no documented algorithm. |
| Contrast fixtures not exercising forced colours, theme combinations or measured ratios | Confirmed. The catalogue's automated checks scanned a single rendered state. |

## 2. Existing functionality reused

- The repair catalogue's YAML schema, build, validation, retrieval and tests.
- The existing semantic-token approach and the site's System/Light/Dark
  selector, rather than a second selector.
- The existing Playwright and axe-core dependencies and fixture conventions.
- The existing `forced-colors`, `prefers-contrast`, `prefers-reduced-motion` and
  `prefers-reduced-transparency` examples.
- The information-efficiency audit, trusted-source registry and Jekyll build.
- Existing guide structure and cross-references. No guide was replaced.

## 3. Policy changes and corrected inaccuracies

The canonical policy is new:
[`examples/preferences/PREFERENCE_POLICY.md`](../examples/preferences/PREFERENCE_POLICY.md).

Changes:

1. **Precedence is explicit.** Browser-enforced colours and user styles outrank
   an explicit site choice, which outranks the browser/OS preference, which
   outranks the accessible default.
2. **Dimensions are independent.** Contrast does not select a colour scheme;
   motion does not change colour; transparency does not remove boundaries.
3. **`custom` has a behaviour.** Stop imposing the author palette and use system
   colours as the observable fallback. Do not claim the user's palette was
   detected.
4. **Browser preferences are defaults, not locks.** A site-level control is an
   override for that site and that dimension only. System returns to the browser
   preference and keeps following later changes. The control is not removed
   merely because the browser preference already matches.
5. **`less` retains AA.** Decoration, surfaces and shadows become quieter; text
   and non-text contrast do not fall below AA.
6. **The user-selected return path is verified.** WCAG's informative
   Understanding text for SC 1.4.3 allows user-chosen combinations below the
   threshold when a mechanism returns to the required values, and G174 describes
   a sufficient technique. The project does not use that latitude to lower text
   below AA automatically. The exact conditions are quoted and linked.
7. **Non-text AAA is corrected.** SC 1.4.6 covers text. There is no normative
   4.5:1 Level AAA non-text target; SC 1.4.11 remains 3:1. This is now stated in
   the contrast guide, the Beyond AA guide and the generated repair records.
8. **System colours are not a guarantee.** The observatory measured several
   system-colour pairs below AA. The policy now says so and prohibits using
   `GrayText` as a generic muted-text token.
9. **Emulation is not native testing.** The policy, inventory and test results
   separate emulated, unsupported, inconclusive and manually verified states.
10. **No inference or telemetry.** Do not infer a disability from a preference
   and do not collect or transmit visitor preference data.

## 4. Implemented preference support

| Preference | Status | Implementation |
| :--- | :--- | :--- |
| `prefers-color-scheme: light` / `dark` | Implemented and tested | Complete semantic palettes; System/Light/Dark; explicit choice wins over OS; System keeps responding. |
| `prefers-contrast: no-preference` | Implemented and tested | AA default; the reference themes measure above the AA minimum for normal text. |
| `prefers-contrast: more` | Implemented and tested (Chromium, WebKit emulation; Firefox unsupported by Playwright) | Enhanced text targets and stronger boundaries, focus and underlines. |
| `prefers-contrast: less` | Implemented and tested through site-level tokens; native emulation unsupported | Off-white/charcoal surfaces, quieter decoration, AA retained. |
| `prefers-contrast: custom` | Implemented and documented; not reliably emulable | System-colour fallback; no author palette imposed. |
| `forced-colors: active` | Implemented and tested in Chromium and Firefox emulation; WebKit does not enforce a palette | Browser palette respected; targeted corrections; light and dark forced contexts observed. |
| `prefers-reduced-motion: reduce` | Implemented and tested | Travel removed, state feedback kept, colours unchanged. |
| `inverted-colors: inverted` | Documented, manual-only | No global counter-inversion; no untested CSS added. |
| `prefers-reduced-transparency: reduce` | Implemented and tested through site-level tokens; native emulation unavailable | Opaque overlay and no backdrop filter, boundaries retained. |
| `prefers-reduced-data` | Deferred | No dependency; resource-efficient defaults apply to everyone. |
| Enhanced visual distinctions | Implemented and tested | Shared affordance tokens; independent of colour and contrast. |
| Colour vision simulation | Implemented and tested with documented Machado matrices | Optional, lazy-loaded, labelled; greyscale is a stress test, not an achromatopsia simulation. |
| System colours | Implemented, observed and documented | Live reference and observatory; values read on demand; no fabricated values. |

## 5. Laboratory and observatory

Local paths:

- Laboratory: [`examples/preferences/lab/index.html`](../examples/preferences/lab/index.html)
- Observatory dashboard: [`examples/preferences/observatory/index.html`](../examples/preferences/observatory/index.html)

Expected published paths (not verified live):

- `/ACCESSIBILITY.md/examples/preferences/lab/index.html`
- `/ACCESSIBILITY.md/examples/preferences/observatory/index.html`

The laboratory has two modes: **Follow my system** (actual media-query
behaviour) and **Compare preferences** (labelled author simulation). It includes
real links, buttons, fields, a select, checkboxes, radios, navigation, current
and selected states, validation, status messages, focus, a chart with patterns
and markers, and a dialog. The palette inspector works without JavaScript for
the light theme. Colour-vision simulation is loaded only when selected.

The observatory records Chromium, Firefox and WebKit, with light, dark,
increased-contrast and forced-colour contexts. It distinguishes unsupported,
unobservable and failed collection, preserves the last-known-good snapshot, and
classifies engine or OS changes as environment changes.

## 5.1 AI-assisted repair context

[`AGENT_CONTEXT.md`](../examples/preferences/AGENT_CONTEXT.md) defines a
compact, static context contract for coding agents. It links semantic tokens,
component states, measured pairs, preference conditions, supplementary
simulation values, non-colour cues, repair references and verification steps.
The example is built from real `palette-analysis.json` values.

The contract requires deterministic analysis before AI, forbids invented
measurements or test results, and requires a rendered verification of proposed
changes. No runtime AI, MCP server or external API was added. The review
threshold in the analysis is a project heuristic, not a WCAG requirement.

## 6. Changed files and schemas

New reusable data and code:

- `examples/preferences/PREFERENCE_POLICY.md`
- `examples/preferences/README.md`
- `examples/preferences/browser-preferences.json`
- `examples/preferences/palettes.json`
- `examples/preferences/palette-contracts.json` and `.md` (generated)
- `examples/preferences/palette-analysis.json` and `scripts/analyze-palette.mjs`
- `examples/preferences/AGENT_CONTEXT.md`
- `examples/preferences/theme.template.css` and `theme.css` (generated)
- `examples/preferences/lib/contrast.mjs`, `analysis.mjs`, `cvd.mjs`, `color.mjs`
- `examples/preferences/lab/` templates, CSS, JS and generated page
- `examples/preferences/scripts/` build, verify and measure scripts
- `examples/preferences/tests/` unit and browser tests, `results.json`
- `examples/preferences/observatory/` probe, collector, dashboard, snapshots,
  history, alerts and status
- `.github/workflows/system-colour-observatory.yml`
- `.github/workflows/system-colour-observatory-canary.yml`

Repair catalogue:

- `schemas/repair-pattern.schema.json`: optional `preferences` object
  (`preferenceApplicability`). Additive and backward compatible; existing
  records remain schema 1.0.
- `data/color-contrast.yaml`, `focus-indicators.yaml`, `status-messages.yaml`,
  `responsive-layouts.yaml`, `buttons.yaml`: preference applicability blocks.
- `scripts/build.mjs`: renders a preference section and index facets.
- Regenerated `generated/repair-patterns/*.json`, `patterns/*.md` and
  `browse.md`.

Documentation:

- `AGENTS.md`, `BROWSER_SUPPORT.md`, `examples/README.md`
- `examples/COLOR_CONTRAST_ACCESSIBILITY_BEST_PRACTICES.md`
- `examples/LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES.md`
- `examples/USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.md`
- `examples/MODERN_CSS_THEME_ARCHITECTURE.md`
- `examples/BEYOND_AA_BEST_PRACTICES.md`
- `_config.yml` (exclude tooling from the Jekyll build)

No identifier, public URL or existing data contract was renamed or removed.

## 7. Browser environments actually tested

| Engine | Version | Method | Result |
| :--- | :--- | :--- | :--- |
| Chromium | 159.0.8154.6 | Playwright 1.65.1, headless | 15 browser tests passed; axe-core 0 violations in light and dark; forced palette enforced under emulation. |
| Firefox | 159.0 | Playwright 1.65.1, headless | 15 browser tests passed; axe-core 0 violations; `prefers-contrast: more` did not apply to CSS under emulation, recorded unsupported. |
| WebKit | 27.2 | Playwright 1.65.1, headless | 15 browser tests passed; axe-core 0 violations; links are not reached by Tab under macOS default Full Keyboard Access; forced palette not enforced. |

Host: macOS 27.2.1, arm64. Firefox ran with its content sandbox disabled because
this execution environment blocks it. That is a harness workaround, not
repository policy, and CI does not inherit it.

**Not tested:** native Google Chrome, Microsoft Edge, Safari, Windows High
Contrast/Contrast Themes, any mobile browser, any operating system other than
macOS, any assistive technology, and any testing with disabled participants.
Playwright WebKit is not Safari.

## 8. Automated and manual verification

| Check | Result |
| :--- | :--- |
| `npm run build:check` (preferences) | Pass: theme, lab-tokens, lab HTML, palette contracts current. |
| `npm test` (preferences) | 52 unit tests pass: colour math, CIEDE2000 vectors, CVD, theme/token consistency, contracts, observatory change and alert logic, and categorical palette analysis. |
| `npm run test:browser` | 45 tests pass across Chromium, Firefox and WebKit. 57 recorded checks pass, 2 unsupported, 1 inconclusive. |
| axe-core (4.11.1) | 0 violations in light and dark on all three engines (six scans). |
| Palette contracts | 189 measurements across 9 themes; 0 enforced failures; forced palettes explicitly unresolved. |
| Observatory | 3 engines, 18 contexts (16 observed, 2 unsupported), 180 measured pairs, 24 unresolved pairs, 18 measured pairs below the applicable AA threshold (observations, not conformance failures). |
| Repair catalogue `npm run build:check` | Pass: 16 generated files current. |
| Repair catalogue `npm run validate` | Pass: schema-valid and internally consistent; not a conformance result. |
| Repair catalogue retrieval tests | 21 of 21 pass, including the preference filter. |
| Repair catalogue fixture tests | **Not executed.** The pinned Playwright 1.56.1 browser binaries are not installed in this environment and the installer did not fetch them. The 28 fixture-test failures are an environment gap, not a preference change. |
| Jekyll build | Pass; preference pages and assets are copied and tooling is excluded. |
| Local link checker | Pass: 117 Markdown files checked, no broken local links. |

Checks performed outside axe-core were tool-assisted Playwright observations,
not manual human testing: keyboard traversal in the three engines, computed
focus visibility and contrast, reflow at 320 CSS pixels, text-spacing overrides,
the JavaScript-disabled fallback, and visual inspection of the laboratory and
dashboard at 1280px and 320px. No manual human testing, screen-reader testing or
speech-input testing was performed.

Assistive-technology testing: **not performed.** Do not treat the automated
results as evidence of screen-reader behaviour.

## 9. Known limitations

- Automated and simulated checks cannot establish WCAG conformance.
- Playwright cannot emulate `prefers-contrast: less` or `custom`, reduced
  transparency, or inverted colours. Those are site-level or manual checks.
- Firefox's `prefers-contrast: more` CSS did not apply under Playwright even
  though `matchMedia()` reported it. The observatory records both, and treats
  the context as unsupported.
- WebKit matches `forced-colors: active` under emulation but does not enforce a
  palette. It is not native Safari forced-colours testing.
- System colours are platform-dependent. The observatory records one macOS host,
  not a representative sample. Painted values are one screenshot pixel and may
  be affected by colour management.
- `AccentColor` may be privacy-protected; `VisitedText` is not measured from a
  visited link.
- No manual testing with disabled people; no assistive-technology testing.
- An initial observatory run recorded light values in the dark contexts because
  the collector did not set `color-scheme` explicitly. The snapshot was
  regenerated and a regression test now requires dark `Canvas` to differ from
  light `Canvas`. Use the corrected 2026-12-09 observation.
- The observatory becomes a longitudinal record only when a maintainer reviews
  and commits the snapshot. The scheduled workflow uploads an artefact and does
  not commit.
- The canary workflow has not been executed. It is a controlled procedure, not
  tested evidence.

## 10. Before-and-after resource measurements

Measured 2026-12-09. Raw bytes and gzip level 9 per file. Token counts were
**not measured** because no tokenizer is installed; do not infer tokens from
bytes. Documentation byte counts are a point-in-time snapshot; later copy edits
change them. Full data: [preference-measurements.json](./preference-measurements.json).

### New laboratory and data

| Resource | Raw bytes | Gzip bytes | Budget |
| :--- | ---: | ---: | :--- |
| `theme.css` | 21,971 | 4,285 | 5 KB compressed: pass |
| `lab/lab.js` + `lib/contrast.mjs` | 21,821 + 6,052 | 5,953 + 2,366 = 8,319 | 10 KB compressed: pass |
| `lab/index.html` | 81,699 | 12,022 | 15 KB compressed: pass |
| `lab/simulate.js` + `lib/cvd.mjs` + `lib/analysis.mjs` | 945 + 7,358 + 4,945 | 478 + 3,202 + 1,934 = 5,614 | optional, loaded on request |
| `palettes.json` | 30,659 | 4,632 | data |
| `palette-contracts.json` | 95,926 | 5,943 | generated data |
| `palette-analysis.json` | 87,320 | 6,683 | supplementary data, loaded on demand |
| `browser-preferences.json` | 21,069 | 5,586 | data |

### Runtime (Chromium 159.0.8154.6, 1280 × 900)

| Measure | Initial load | Optional simulation |
| :--- | ---: | ---: |
| Requests | 6 | +3 (`simulate.js`, `cvd.mjs`, `analysis.mjs`) |
| DOM elements | 1,158 | — |
| Script duration (CDP) | 0.0026–0.019 s across runs | 0.0021–0.0033 s |
| Task duration (CDP) | 0.044–0.126 s | 0.055 s |
| Layout count | 2 | 2 |
| Recalc style count | 4 | 3 |

The run-to-run variation is reported rather than a single best value. Script
duration is Chromium's own metric, not a cross-browser promise.

### Documentation

| Document | Before (bytes) | After (bytes) | Delta |
| :--- | ---: | ---: | ---: |
| `AGENTS.md` | 41,703 | 42,310 | +607 |
| `BROWSER_SUPPORT.md` | 26,427 | 27,602 | +1,175 |
| `examples/README.md` | 9,418 | 10,307 | +889 |
| `COLOR_CONTRAST…` | 28,040 | 32,476 | +4,436 |
| `LIGHT_DARK_MODE…` | 32,772 | 36,745 | +3,973 |
| `USER_PERSONALIZATION…` | 41,869 | 45,774 | +3,905 |
| `MODERN_CSS_THEME_ARCHITECTURE.md` | 7,325 | 11,795 | +4,470 |
| `BEYOND_AA_BEST_PRACTICES.md` | 56,729 | 57,211 | +482 |

The four topic guides grew because the preference sections were consolidated
there with cross-references. The topic guides do not repeat the full policy.

### Information-efficiency audit

| Metric | Before (`f2371e5`) | After |
| :--- | ---: | ---: |
| Canonical documentation | 94 files, 1,805,316 bytes, 221,719 words | 103 files, 1,964,158 bytes, 240,915 words |
| Generated documentation | 12 files, 279,452 bytes | 12 files, 288,912 bytes |
| Agent-facing default files | 3 files, 48,075 bytes | 3 files, 48,282 bytes |
| Duplicate paragraph candidates | 5 | 5 |
| Median retrieval payload, `full` | 33,477 bytes | 33,576 bytes |
| Median retrieval payload, `repair` | 25,067 bytes | 25,172 bytes |
| Median retrieval payload, `summary` | 4,013 bytes | 4,013 bytes |

The audit was re-run after the implementation. Canonical documentation grew by
158,842 bytes. That growth is the new policy, laboratory documentation and
observatory documentation; it is not claimed as an efficiency improvement. The
always-loaded agent set grew by 358 bytes. Duplicate candidates and summary
retrieval did not grow.

## 11. Redundant material removed or consolidated

No file was deleted and no public URL was moved. Duplication was reduced by
cross-reference instead:

- The four topic guides had overlapping `prefers-contrast`, forced-colours and
  system-colour explanations. The canonical policy now holds one statement of
  precedence, thresholds, system-colour limits and evidence vocabulary; the
  guides keep topic-specific implementation detail and link to it.
- Threshold tables in the contrast guide are now backed by
  `palettes.json`/`palette-contracts.json` rather than a second hand-maintained
  list.
- The laboratory is the only comparative preference implementation. No second
  page per combination was generated.
- The repair catalogue now holds preference applicability in five records rather
  than embedding demonstrations.
- System-colour values are generated into the dashboard and read on demand; no
  screenshot archive was created.

The information-efficiency audit still reports 5 duplicate paragraph candidates.
They were reviewed as pre-existing and were not removed blindly.

## 12. Downstream integration requirements

Do not change the downstream repositories as part of this implementation. The
following follow-up is required:

- [accessibility-skills](https://github.com/mgifford/accessibility-skills):
  create or update a preference-aware skill from
  `PREFERENCE_POLICY.md`; keep workflows out of this repository. Record a sync
  decision for the four revised topic guides.
- [wcag-spine](https://github.com/mgifford/wcag-spine): connect SC 1.4.1,
  1.4.3, 1.4.6, 1.4.11, 2.4.11 and 2.4.13 to the new preference applicability
  data and to the laboratory as an example. Do not copy the palette contract.
- [open-scans](https://github.com/mgifford/open-scans): add scan profiles for
  light, dark, increased contrast, reduced contrast and forced colours; consume
  `palettes.json` for pair checks; record unsupported emulation honestly.
- [design-system-lab](https://github.com/mgifford/design-system-lab): compare
  component implementations against this laboratory and publish only
  component-level differences, not a second preference laboratory.
- [drupal-core-lab](https://github.com/mgifford/drupal-core-lab): map the
  semantic token names to Drupal theme tokens; test Olivero/Claro under the same
  preference matrix.

Stable retrieval contracts:

- `palettes.json` and `palette-contracts.json` (token names, purposes,
  criteria, thresholds, measured outcomes).
- `browser-preferences.json` (media features, support revision, fallback,
  verification, tool limits).
- `observatory/current.json` (latest observations with explicit unsupported and
  unresolved states).
- Repair catalogue `preferences` blocks in `generated/repair-patterns/`.

No new MCP server and no runtime AI were added.

## 13. Outstanding research and human evaluation

- Test with people with low vision, colour vision deficiency, photophobia,
  cognitive disabilities and motor disabilities. Simulations do not represent
  perception.
- Test native Safari, Chrome, Edge, Windows Contrast Themes and mobile browsers.
- Validate the custom-contrast fallback against real user palettes; browsers do
  not expose the chosen values.
- Evaluate whether the softer `less` palette meets the needs of people who
  request it, rather than only whether it retains AA.
- Evaluate the enhanced visual distinctions values with users; the tokens are
  illustrative, not thresholds.
- Test screen-reader, speech-input and switch access on the laboratory controls.
- Extend the observatory to native branded browsers and more operating systems;
  the current record is one macOS host.
- Run the canary workflow and compare newer browser releases.
- Consider a tokenizer-backed agent-context measurement in a future
  information-efficiency review.

---

## Handoff

### Outcome

A canonical preference policy, generated semantic theme, accessible preference
laboratory, palette contracts, colour vision analysis, deterministic browser
tests and a system-colour observatory were added. Existing guidance was corrected
and cross-referenced rather than duplicated.

### Accessibility impact

- **User task:** read, understand and operate content under the colour, contrast,
  motion and transparency preferences the user has chosen.
- **Requirements (baseline):** SC 1.4.1, 1.4.3, 1.4.11, 2.4.7, 2.4.11 and the
  applicable forced-colours, reflow, text-spacing and motion expectations.
- **Applicable enhanced opportunities:** SC 1.4.6 (7:1 / 4.5:1), SC 2.4.13 focus
  appearance, SC 2.3.3 interaction animation, SC 1.4.8 visual presentation.
- **Expected improvement:** preference-aware presentation without reducing the
  default, plus explicit non-colour cues and honest unresolved states.

### Validation

- Automated: 52 unit tests; 45 browser tests; 6 axe scans with 0 violations; 189
  palette measurements with 0 enforced failures; 16 repair-catalogue generated
  files current; 21 retrieval tests; Jekyll build.
- Tool-assisted (Playwright): keyboard, focus, reflow and text-spacing checks in
  three engines; visual review at 1280px and 320px. No manual human,
  screen-reader or disabled-participant testing.
- Rendered output: laboratory and dashboard inspected in Chromium, Firefox and
  WebKit.

### Not tested or known limitations

- No native branded browsers, Windows forced-colours environment, assistive
  technology, mobile browser or disabled participants.
- Playwright cannot emulate `less`, `custom`, reduced transparency or inversion.
- Firefox contrast emulation did not apply to CSS.
- Repair-catalogue fixture tests could not run with the pinned browser binary.

### Source ownership and upstream status

- Responsible source: local repository for the policy, theme, laboratory and
  observatory. The browser behaviour is owned by the browser engines and
  operating systems.
- Upstream reference: none submitted. No external project was modified.
- Temporary downstream divergence: none. The Firefox sandbox workaround is
  scoped to the local harness and is not repository policy.

### Sources

- WCAG 2.2 and its Understanding documents for SC 1.4.1, 1.4.3, 1.4.6, 1.4.11,
  2.4.7, 2.4.11 and 2.4.13; G174; Media Queries Level 5; CSS Color Level 4.
- MDN Browser Compatibility Data at revision `a008d7a68d9e14449c852596de8bfe2ad647e6ee`
  (2026-12-08), with the observation date 2026-12-09.
- Machado, Oliveira and Fernandes (2009), Table 1 matrices.
- Brettel, Viénot and Mollon (1997), reviewed but not implemented.
- Full list: [Preference Policy §13](../examples/preferences/PREFERENCE_POLICY.md#13-sources).

### AI assistance

This implementation was produced with an AI coding agent (DeepSeek Harness).
The agent wrote code, documentation, tests and generated artefacts, ran the
reported checks, and recorded the limitations above. A human maintainer must
review the diff, the policy decisions, the browser results and the observatory
snapshot before merge. No human testing with disabled participants was
performed.
