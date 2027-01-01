---
title: "Repair pattern: Color contrast"
description: "Contrast barriers make text or controls disappear into their background. The durable fix is a verified color token or palette decision, not a one-off darker color applied to a single screen."
---

# Color contrast

> **Review status:** source-reviewed · **Last verified:** 2026-12-08 · **Pattern id:** `color-contrast`

Contrast barriers make text or controls disappear into their background. The durable fix is a verified color token or palette decision, not a one-off darker color applied to a single screen.

**Scope:** Body text, headings, links, labels, placeholder text, and text in components. Icons, borders, focus indicators, and other non-text visual information needed to identify controls. Light, dark, high-contrast, and forced-colors themes. Text over images, gradients, and translucent surfaces.

**Out of scope:** Color alone as a carrier of meaning; the use-of-color criterion is related but separate. Chart and data-visualization color encoding, which needs a dedicated review. Brand color approval and legal color requirements.

## What users experience

### Text contrast is below the minimum

**Barrier id:** `contrast-text-insufficient`

Text and its background do not meet the 4.5:1 ratio for normal text or 3:1 for large text, including placeholder, secondary, and disabled-looking text that is still meaningful.

**User impact:** People with low vision, color vision deficiency, or glare on a screen cannot read the text reliably. Zooming does not repair insufficient contrast.

**Related WCAG:** [1.4.3 Contrast (Minimum)](https://www.w3.org/TR/WCAG22/#contrast-minimum) (Level AA)

### Control boundaries and indicators have insufficient contrast

**Barrier id:** `contrast-non-text-insufficient`

Input borders, icon-only controls, toggle states, focus indicators, or graphical objects needed to understand a control do not meet 3:1 against adjacent colors.

**User impact:** Low-vision users cannot locate controls or perceive state changes, even when the text label is readable.

**Related WCAG:** [1.4.11 Non-text Contrast](https://www.w3.org/TR/WCAG22/#non-text-contrast) (Level AA)

### Contrast passes in one theme but fails in another

**Barrier id:** `contrast-theme-regression`

A light theme meets the threshold while the dark, increased-contrast, or forced-colors theme reuses colors that no longer contrast.

**User impact:** Users who choose a dark or high-contrast theme encounter unreadable content, and the failure may be invisible to the team testing only the default theme.

**Related WCAG:** [1.4.3 Contrast (Minimum)](https://www.w3.org/TR/WCAG22/#contrast-minimum) (Level AA); [1.4.11 Non-text Contrast](https://www.w3.org/TR/WCAG22/#non-text-contrast) (Level AA)

### Color alone distinguishes meaning

**Barrier id:** `contrast-color-only`

Required fields, errors, links, or selected states are indicated only by a color difference.

**User impact:** Users who cannot distinguish the colors miss the meaning, particularly in forced-colors mode where the distinction may disappear entirely.

**Related WCAG:** [1.4.1 Use of Color](https://www.w3.org/TR/WCAG22/#use-of-color) (Level A)

### Text over an image or gradient is unreadable in some regions

**Barrier id:** `contrast-text-over-media`

Text is placed directly over a photograph, gradient, or translucent overlay, and contrast varies with the underlying pixels.

**User impact:** Parts of the text become unreadable depending on the image, viewport, or theme, and automated tools may not evaluate the actual rendered colors.

**Related WCAG:** [1.4.3 Contrast (Minimum)](https://www.w3.org/TR/WCAG22/#contrast-minimum) (Level AA); [1.4.5 Images of Text](https://www.w3.org/TR/WCAG22/#images-of-text) (Level AA)

### Meaningful text is rendered as an image

**Barrier id:** `contrast-images-of-text`

Text is embedded in a raster image or screenshot and cannot be resized, recolored, or read reliably by assistive technology.

**User impact:** Users cannot adjust the text, and contrast may fail at some zoom levels or display settings.

**Related WCAG:** [1.4.5 Images of Text](https://www.w3.org/TR/WCAG22/#images-of-text) (Level AA)

## Requirements and detection

### WCAG success criteria

- [1.4.3 Contrast (Minimum)](https://www.w3.org/TR/WCAG22/#contrast-minimum) (Level AA) — relationship: **primary**. Normal text requires 4.5:1 and large text 3:1 against its background.
- [1.4.11 Non-text Contrast](https://www.w3.org/TR/WCAG22/#non-text-contrast) (Level AA) — relationship: **primary**. Visual information required to identify controls and states requires 3:1 against adjacent colors.
- [1.4.1 Use of Color](https://www.w3.org/TR/WCAG22/#use-of-color) (Level A) — relationship: **relevant**. Color must not be the only visual means of conveying information.
- [1.4.5 Images of Text](https://www.w3.org/TR/WCAG22/#images-of-text) (Level AA) — relationship: **relevant**. Real text is required except for logos and cases where a particular presentation is essential.
- [1.4.6 Contrast (Enhanced)](https://www.w3.org/TR/WCAG22/#contrast-enhanced) (Level AAA) — relationship: **contextual**. AAA enhanced contrast requires 7:1 for normal text and 4.5:1 for large text; it is an opportunity, not the AA baseline.

### W3C techniques

- [G18: Ensuring that a contrast ratio of at least 4.5:1 exists between text (and images of text) and background behind the text](https://www.w3.org/WAI/WCAG22/Techniques/general/G18)
- [G17: Ensuring that a contrast ratio of at least 7:1 exists between text (and images of text) and background behind the text](https://www.w3.org/WAI/WCAG22/Techniques/general/G17)
- [F83: Failure of Success Criteria 1.4.3 and 1.4.6 due to using background images that do not provide sufficient contrast with foreground text (or images of text)](https://www.w3.org/WAI/WCAG22/Techniques/failures/F83)

### Automated rules

- **axe-core / `color-contrast`** — [rule documentation](https://dequeuniversity.com/rules/axe/4.11/color-contrast)
  - Limitation: Evaluates rendered text and background colors in the scanned state. It can return "incomplete" for gradients, background images, pseudo-element content, overlapping elements, and text over media. It does not evaluate dark mode or forced-colors mode unless those states are scanned.

  - Barriers this rule can detect: `contrast-text-insufficient`
- **axe-core / `color-contrast-enhanced`** — [rule documentation](https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced)
  - Limitation: AAA rule, disabled by default. Evaluates the 7:1 / 4.5:1 enhanced thresholds, not the AA thresholds. A pass does not establish AAA conformance.

  - Barriers this rule can detect: `contrast-text-insufficient`

> A rule pass means only that the rule did not detect a violation in the tested state. It does not establish WCAG conformance.

### Behavioural checks

- **contrast-theme-states** (documented-only) — Load the page in each supported theme and color mode and capture the rendered result before running automated checks or manual sampling.

  - Expected: Each theme state is scanned and manually sampled; a pass in one theme is not applied to another.
  - Fixture: [fixtures/color-contrast/ambiguous-gradient.html](../fixtures/color-contrast/ambiguous-gradient.html)

### Assistive technology checks

- **contrast-forced-colors** — Enable a forced-colors or high-contrast mode and confirm meaningful text, control boundaries, and states remain distinguishable.
 (other)
  - Environment: This is primarily a visual check. Record the operating system, browser, and forced-colors setting; a screen reader is not required but may be used.

### Manual checks

- Measure the contrast of every text style against its actual background, including hover, focus, disabled, and visited states.
- Measure non-text indicators such as input borders, toggle tracks, icon controls, and focus indicators.
- Check text over images and gradients at multiple viewport sizes and content states.
- Check every supported theme, including dark mode, increased contrast, and forced-colors mode.
- Confirm color is not the only indicator of required, invalid, selected, or visited state.

## Recommended solutions

Options are listed in the repository's preferred repair hierarchy: native platform first, then existing project and installed framework capabilities, then upstream fixes, established patterns, and finally a new implementation.

### Correct the shared color tokens with CSS custom properties

**Strategy:** 1. Native platform capability · **Option id:** `native-color-tokens`

Define foreground and background as tested token pairs, verify each pair, and use the pairs consistently so a fix applies across components and themes.

**Applies to:** Platforms: web; Dependency: css-custom-properties (platform)

**Compatibility:** Confirmed compatibility. CSS custom properties and standard color values are supported by current browsers. The design decision still requires measurement.

**Verified versions:** current Chromium, current Firefox, current Safari

**Guidance:**

- Identify the token pair that fails rather than overriding the color on one component.
- Measure the pair with a contrast calculator using the rendered colors, including alpha compositing.
- Prefer a darker foreground or lighter background that meets 4.5:1 for normal text and 3:1 for large text and non-text indicators.
- Define separate values for light, dark, and increased-contrast themes and verify each pair.
- Use color-mix or opacity with care; the effective composited color is what must meet the ratio.
- Provide a non-color indicator for state, such as text, an icon, or an underline.
- Do not rely on a CSS filter or invert hack to make a failing theme pass.

**Sources:** [&lt;color&gt; CSS type](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value); [forced-colors CSS media feature](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/forced-colors); [G18: Ensuring that a contrast ratio of at least 4.5:1 exists between text (and images of text) and background behind the text](https://www.w3.org/WAI/WCAG22/Techniques/general/G18); [G17: Ensuring that a contrast ratio of at least 7:1 exists between text (and images of text) and background behind the text](https://www.w3.org/WAI/WCAG22/Techniques/general/G17)

**Known limitations:**

- A token change can affect many components and needs visual review for brand and hierarchy.
- Automated checks cannot measure gradients, images, or all composited states.
- Forced-colors mode may override author colors, so the design must remain usable without them.

**Option evidence:** source-reviewed; last verified 2026-12-08.

### Correct the project's existing palette or theme

**Strategy:** 2. Existing project component · **Option id:** `existing-project-palette`

When a design token, theme file, or shared stylesheet produces the contrast failure, correct that source rather than adding a local override.

**Applies to:** Technology-agnostic; applicability is decided from project context.

**Compatibility:** Potential compatibility. Applicability depends on the project's token architecture, which the catalogue cannot inspect.

**Guidance:**

- Find the token, palette, or theme definition that supplies the failing pair.
- Check whether the failure is limited to one component or shared across the system.
- Correct the source token and record the before and after ratio.
- Search for local overrides that bypass the token and remove or correct them.
- Add a documented color-pair check to the design review or CI process where practical.

**Sources:** The project's existing color tokens and theme

**Known limitations:**

- The catalogue cannot verify the project's theme structure.
- Brand and visual-hierarchy decisions need human approval.

**Option evidence:** proposed; no verification date recorded.

### Use the Carbon Design System color tokens

**Strategy:** 3. Installed framework or design system component · **Option id:** `carbon-color`

Carbon documents color tokens and themes for projects already using the Carbon Design System.

**Applies to:** Platforms: web; Design system: carbon (version not specified)

**Compatibility:** Potential compatibility. Applies only to projects already using Carbon.

**Guidance:**

- Use the documented token names and theme values rather than raw color values.
- Verify text, icon, border, and focus tokens in each supported theme.
- Check the project's own layering and opacity; token documentation assumes the design system's surfaces.

**Sources:** [Carbon Design System Color](https://www.carbondesignsystem.com/building-blocks/foundations/color/overview)

**Required dependencies (not installed automatically):**

- `@carbon/styles` (runtime) — Only appropriate when Carbon is already the project's design system.

**Known limitations:**

- Token documentation does not verify project-specific compositions.
- The catalogue has not independently tested a project using Carbon.

**Option evidence:** source-reviewed; last verified 2026-12-08; licence Apache-2.0.

### Use the GOV.UK Design System colour guidance

**Strategy:** 3. Installed framework or design system component · **Option id:** `govuk-colour`

GOV.UK Frontend documents a constrained palette and contrast expectations for projects already using the design system.

**Applies to:** Platforms: web; Design system: govuk (version not specified)

**Compatibility:** Potential compatibility. Applies only to projects already using GOV.UK Frontend.

**Guidance:**

- Use the documented palette and text/background pairings rather than introducing untested colors.
- Apply the palette to custom components and verify the rendered pair.
- Check link, focus, error, and secondary text states, not only body text.

**Sources:** [GOV.UK Design System Colour](https://design-system.service.gov.uk/styles/colour/)

**Required dependencies (not installed automatically):**

- `govuk-frontend` (runtime) — Only appropriate when GOV.UK Frontend is already the project's design system.

**Known limitations:**

- Guidance does not cover project-specific overrides or brand colors.
- The catalogue has not independently tested a project using the palette.

**Option evidence:** source-reviewed; last verified 2026-12-08; licence MIT.

### Use the USWDS color token system

**Strategy:** 3. Installed framework or design system component · **Option id:** `uswds-color-tokens`

USWDS provides color tokens and guidance for choosing accessible foreground and background pairs in projects already using the design system.

**Applies to:** Platforms: web; Design system: uswds (version not specified)

**Compatibility:** Potential compatibility. Applies only to projects already using USWDS.

**Guidance:**

- Use the documented token families and pair guidance rather than hard-coded hex values.
- Check the pair in the project's own components; the token documentation does not know the project's composition or opacity.
- Verify dark and forced-colors behavior separately.

**Sources:** [USWDS Using color](https://designsystem.digital.gov/design-tokens/color/overview/)

**Required dependencies (not installed automatically):**

- `@uswds/uswds` (runtime) — Only appropriate when USWDS is already the project's design system.

**Known limitations:**

- Token guidance does not guarantee the project's composited colors meet the ratio.
- The catalogue has not independently tested a project using these tokens.

**Option evidence:** source-reviewed; last verified 2026-12-08; licence SEE LICENSE IN LICENSE.md.

## Approaches to avoid

- Darkening only the failing element while leaving the shared token and other uses unchanged.
- Treating a clean axe color-contrast result as proof that all text, states, and themes pass.
- Using opacity or a translucent overlay without measuring the composited color.
- Placing text directly over a photograph or gradient and assuming a text shadow makes it readable.
- Using color alone to mark required, invalid, selected, or visited states.
- Relying on a filter or invert hack to make a dark theme pass.
- Disabling the color-contrast rule to silence incomplete results.
- Using an image of text because the image's colors are easier to control.

## Preference applicability

Contrast requirements hold in every colour scheme and preference state. Increased contrast targets the enhanced text ratio; reduced contrast keeps AA; a custom user palette is preserved; forced colours must keep meaning and boundaries.

**Evidence level:** implemented. This is not a conformance result.

**Media features and user mechanisms:** `prefers-color-scheme`, `prefers-contrast`, `forced-colors`, `user-selected-colours`

**Semantic token relationships:** `--text`, `--text-secondary`, `--surface`, `--surface-page`, `--field-border`, `--focus`, `--selected-text`, `--chart-1`

### Project policy

- Do not reduce text below AA because prefers-contrast less matches.
- An explicit site theme or contrast choice must not change the other preference dimension.
- Browser-enforced colours outrank author and site choices.

### Non-colour cues that must remain

- Explicit error and status text.
- Link underlines.
- Icons with text labels.

### Preference-specific verification

- Measure the same pair in light, dark, more, less and forced colours.
- Test a user-selected palette with a labelled path back to the accessible default.
- Record unresolved ratios for gradients, images and overlays.

### Applicable AAA opportunities (not AA requirements)

- Target 7 to 1 for normal text and 4.5 to 1 for large text in the increased-contrast presentation.
- Keep enhanced contrast in that presentation when colours change.

### Limitations

- Automated contrast checks cannot resolve composited or browser-managed colours.
- Playwright's emulateMedia accepts prefers-contrast more but not less or custom. Chromium can emulate less through the DevTools Protocol.

**Laboratory example:** [Preference laboratory](../../preferences/lab/index.html)

## How to verify a repair

Verification is layered. A passing automated result is evidence about the rules that ran; it is not a conformance result. Record what was not tested.

### Automated

- axe-core / `color-contrast` — Run in each theme and component state. Review incomplete results rather than treating them as passes.

- axe-core / `color-contrast-enhanced` — Optional AAA check, disabled by default. Run it with prefers-contrast: more. Use it only as an enhancement indicator, not as an AA gate.

### Behavioural

- Scan and capture the page in each supported theme and color mode.
- Inspect text over images and gradients at several viewport sizes and states.
- Inspect hover, focus, visited, disabled, and validation states, not only the default state.
- Inspect control borders, icons, toggle states, and focus indicators for 3:1 contrast.

### Assistive technology

- Enable forced-colors or high-contrast mode and confirm the interface remains understandable.
- Confirm text remains readable at 200% zoom and with increased text spacing.
- Record the operating system, browser, and color mode used.

### Manual

- Measure each foreground/background pair with a contrast calculator using the rendered colors.
- Confirm that color is not the only indicator of state.
- Confirm real text is used instead of images of text except for logos.
- Confirm the visual hierarchy still works after the color change and that brand review has approved it.

### Evidence to record

- Record the measured ratios before and after the change.
- Record the theme, viewport, zoom level, and state in which each measurement was taken.
- Mark colors that could not be measured, such as text over media, as requiring manual review.

## Going beyond AA

WCAG 2.2 Level AA is the baseline. The following Level AAA criteria are opportunities, not AA obligations. Implementing one or more does not establish Level AAA conformance.

### 1.4.6 — Contrast (Enhanced)

With prefers-contrast: more, reach 7:1 for normal text and 4.5:1 for large text. Keep the default presentation at AA, which leaves room for color and gradients.

**Assessment:** automated partial; manual required. **Status:** opportunity.

Enhanced contrast is one AAA criterion; meeting it does not establish AAA conformance.

### 1.4.9 — Images of Text (No Exception)

Use real text rather than images of text, including for logos when a scalable text alternative can preserve the brand.

**Assessment:** automated partial; manual required. **Status:** opportunity.

### 1.4.8 — Visual Presentation

Consider the enhanced visual presentation criterion for long-form text, including line length, spacing, and user-selected foreground and background colors.

**Assessment:** automated none; manual required. **Status:** assessment-required.

## Upstream contribution opportunities

A merged or closed upstream item is not resolution. Resolution requires the supported release to be adopted and the user-facing behaviour to be retested.

- **design-token-contrast** — If an adopted design system's documented color pair fails the contrast it claims to support, contribute a measured correction and the test case rather than overriding the token in every product.
 (owner: The design system maintainer; status: identified)
- **component-state-contrast** — If a component library's hover, focus, or disabled state has insufficient contrast, contribute the state fix so every consumer benefits.
 (owner: The component library maintainer; status: identified)

## Evidence and sources

Sources are listed for provenance. They are not reproduced. `ai_scraping` records the source policy observed; `not-recorded` does not mean permission was granted.

- [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/) — W3C; type: standard; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [&lt;color&gt; CSS type](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value) — MDN Web Docs; type: specification; AI scraping: allowed; licence: CC BY-SA 2.5; last verified: 2026-12-08
- [forced-colors CSS media feature](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/forced-colors) — MDN Web Docs; type: specification; AI scraping: allowed; licence: CC BY-SA 2.5; last verified: 2026-12-08
- [G18: Ensuring that a contrast ratio of at least 4.5:1 exists between text (and images of text) and background behind the text](https://www.w3.org/WAI/WCAG22/Techniques/general/G18) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [G17: Ensuring that a contrast ratio of at least 7:1 exists between text (and images of text) and background behind the text](https://www.w3.org/WAI/WCAG22/Techniques/general/G17) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [USWDS Using color](https://designsystem.digital.gov/design-tokens/color/overview/) — U.S. Web Design System; type: design-system; AI scraping: allowed; licence: SEE LICENSE IN LICENSE.md; last verified: 2026-12-08
- [GOV.UK Design System Colour](https://design-system.service.gov.uk/styles/colour/) — GOV.UK; type: design-system; AI scraping: allowed; licence: MIT; last verified: 2026-12-08
- [Carbon Design System Color](https://www.carbondesignsystem.com/building-blocks/foundations/color/overview) — IBM; type: design-system; AI scraping: restricted; licence: Apache-2.0; last verified: 2026-12-08
- The project's existing color tokens and theme — This project; type: project-internal; AI scraping: not-recorded; licence: not recorded; last verified: not verified

### Stable relationships

- `addresses` → `wcag:1.4.3` (exact)
- `addresses` → `wcag:1.4.11` (exact)
- `detected-by` → `axe-core:color-contrast` (partial)
- `informed-by` → `w3c-technique:G18` (exact)
- `verified-by` → `behavioral:contrast-theme-states` (partial)
- `enhancement` → `wcag:1.4.6` (exact)

## Known assessment gaps

- Automated color-contrast rule expectations for the failure, correction, and gradient fixtures were executed on 2026-12-08 with axe-core 4.11.1 in headless Chromium. The gradient fixture's limitations remain; theme states, forced-colors mode, and measured ratios were not exercised.
- No assistive-technology testing or forced-colors testing was performed for this record.
- Design-system options were reviewed from vendor documentation only.
- Automated rules cannot evaluate text over images or gradients reliably and may return incomplete results; those cases require manual measurement.
- Brand, visual hierarchy, and theme approval require human decisions outside the catalogue.

<details markdown="1">
<summary>Record metadata</summary>

- Record id: `color-contrast`
- Schema version: `1.0`
- Review status: source-reviewed
- Last verified: 2026-12-08
- Review notes: External source URLs and axe rule identifiers were checked on 2026-12-08. WCAG mappings were checked against the WCAG 2.2 Recommendation. Automated color-contrast fixture checks were executed on 2026-12-08 with axe-core 4.11.1 in headless Chromium. No forced-colors or assistive-technology testing was performed, so the record is not marked assistive-technology-tested. It is not marked fixture-tested because only the automated rule expectations, not the theme states, were executed.

- Canonical YAML: [color-contrast.yaml](../data/color-contrast.yaml)
- Full catalogue: [catalogue.json](../generated/repair-patterns/catalogue.json)
- Compact index: [index.json](../generated/repair-patterns/index.json)

</details>
