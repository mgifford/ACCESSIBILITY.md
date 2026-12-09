---
title: "Repair pattern: Focus indicators"
description: "Keyboard users need to see where focus is before they act. The barrier is not the absence of a pretty outline: it is an invisible, low-contrast, obscured, or disappearing indicator that makes the next action a guess."
---

# Focus indicators

> **Review status:** source-reviewed · **Last verified:** 2026-12-08 · **Pattern id:** `focus-indicators`

Keyboard users need to see where focus is before they act. The barrier is not the absence of a pretty outline: it is an invisible, low-contrast, obscured, or disappearing indicator that makes the next action a guess.

**Scope:** Focus indicators on links, buttons, form controls, and custom widgets. Focus appearance, contrast against adjacent colors, and indicator area. Focus obscured by sticky headers, footers, overlays, or scroll containers.

**Out of scope:** Focus order and focus management inside dialogs, which have their own pattern. Hover, active, and visited styling except where it is confused with focus. Operating-system or browser-level focus indicators outside the page.

## What users experience

### The focus indicator is removed without a replacement

**Barrier id:** `focus-indicator-removed`

CSS sets outline: none, outline: 0, or an equivalent rule on interactive elements and provides no other visible change on focus.

**User impact:** Keyboard users cannot see which control will activate. People with low vision, attention differences, or motor impairments are especially affected because they cannot confirm their position before acting.

**Related WCAG:** [2.4.7 Focus Visible](https://www.w3.org/TR/WCAG22/#focus-visible) (Level AA); [2.1.1 Keyboard](https://www.w3.org/TR/WCAG22/#keyboard) (Level A)

### The focus indicator is difficult to perceive

**Barrier id:** `focus-indicator-low-contrast`

The indicator is thin, low-contrast against the component or surrounding background, or only slightly different from the unfocused state.

**User impact:** Users with low vision or color vision deficiency may not detect focus, even though a technical indicator exists.

**Related WCAG:** [2.4.7 Focus Visible](https://www.w3.org/TR/WCAG22/#focus-visible) (Level AA); [1.4.11 Non-text Contrast](https://www.w3.org/TR/WCAG22/#non-text-contrast) (Level AA)

### Focus is conveyed by color change alone

**Barrier id:** `focus-indicator-color-only`

The only focus cue is a background or text color change with no outline, border, underline, or other shape change.

**User impact:** Users who cannot distinguish the colors cannot tell where focus is, and the change may be invisible in forced-colors mode.

**Related WCAG:** [2.4.7 Focus Visible](https://www.w3.org/TR/WCAG22/#focus-visible) (Level AA); [1.4.1 Use of Color](https://www.w3.org/TR/WCAG22/#use-of-color) (Level A)

### The focused component or indicator is hidden by other content

**Barrier id:** `focus-indicator-obscured`

A sticky header, footer, cookie banner, overlay, or scroll container covers the focused element or its indicator.

**User impact:** Keyboard users can move focus to a control they cannot see and may activate the wrong action or believe focus has been lost.

**Related WCAG:** [2.4.11 Focus Not Obscured (Minimum)](https://www.w3.org/TR/WCAG22/#focus-not-obscured-minimum) (Level AA); [2.4.7 Focus Visible](https://www.w3.org/TR/WCAG22/#focus-visible) (Level AA)

### The indicator disappears during interaction

**Barrier id:** `focus-indicator-disappears`

Focus styling is applied only on mouse hover, removed when the element is activated, or suppressed while a menu or animation is open.

**User impact:** Users lose track of focus at the moment they need it, particularly during multi-step keyboard interaction.

**Related WCAG:** [2.4.7 Focus Visible](https://www.w3.org/TR/WCAG22/#focus-visible) (Level AA)

## Requirements and detection

### WCAG success criteria

- [2.4.7 Focus Visible](https://www.w3.org/TR/WCAG22/#focus-visible) (Level AA) — relationship: **primary**. Any keyboard-operable interface must have a visible focus indicator.
- [2.4.11 Focus Not Obscured (Minimum)](https://www.w3.org/TR/WCAG22/#focus-not-obscured-minimum) (Level AA) — relationship: **primary**. WCAG 2.2 requires that the focused component is not entirely hidden by author-created content.
- [1.4.11 Non-text Contrast](https://www.w3.org/TR/WCAG22/#non-text-contrast) (Level AA) — relationship: **relevant**. The focus indicator is a non-text visual indicator and needs sufficient contrast against adjacent colors.
- [1.4.1 Use of Color](https://www.w3.org/TR/WCAG22/#use-of-color) (Level A) — relationship: **relevant**. Focus must not be conveyed by color alone.
- [2.1.1 Keyboard](https://www.w3.org/TR/WCAG22/#keyboard) (Level A) — relationship: **contextual**. A visible indicator supports keyboard operability but does not replace it.
- [2.4.13 Focus Appearance](https://www.w3.org/TR/WCAG22/#focus-appearance) (Level AAA) — relationship: **contextual**. AAA Focus Appearance sets a stronger area and contrast expectation; it is an enhancement, not the AA baseline.

### W3C techniques

- [C45: Using CSS :focus-visible to provide keyboard focus indication](https://www.w3.org/WAI/WCAG22/Techniques/css/C45)
- [C40: Creating a two-color focus indicator to ensure sufficient contrast with all components](https://www.w3.org/WAI/WCAG22/Techniques/css/C40)
- [C41: Creating a strong focus indicator within the component](https://www.w3.org/WAI/WCAG22/Techniques/css/C41)
- [G195: Using an author-supplied, visible focus indicator](https://www.w3.org/WAI/WCAG22/Techniques/general/G195)
- [C43: Using CSS scroll-padding to un-obscure content](https://www.w3.org/WAI/WCAG22/Techniques/css/C43)
- [F78: Failure of Success Criteria 1.4.11, 2.4.7, and 2.4.13 due to styling element outlines and borders in a way that removes or renders non-visible the visual focus indicator](https://www.w3.org/WAI/WCAG22/Techniques/failures/F78)
- [F55: Failure of Success Criteria 2.1.1, 2.4.7, 2.4.13, and 3.2.1 due to using script to remove focus when focus is received](https://www.w3.org/WAI/WCAG22/Techniques/failures/F55)
- [F110: Failure of Success Criterion 2.4.11 Focus Not Obscured (Minimum) due to a sticky footer or header completely hiding focused elements](https://www.w3.org/WAI/WCAG22/Techniques/failures/F110)

### Automated rules

No automated rule is claimed for this pattern. That is not evidence that an engine cannot detect part of it; it means this catalogue does not rely on an automated mapping here.

### Behavioural checks

- **focus-visible-change** (implemented) — Tab through the page and compare the rendered pixels before and after focus on each stop. This is the repository's existing Focus Visible behavioural risk check, not a conformance test.

  - Expected: A visible pixel change is detected on focus, or the result is reported as a risk indicator for manual review.
  - Fixture: [../playwright/fixtures/focus-visible/02-outline-none-no-replacement.html](../../playwright/fixtures/focus-visible/02-outline-none-no-replacement.html)
- **focus-indicator-obscured** (implemented) — Focus elements near sticky headers, sticky footers, and scroll containers and check whether the focused component or indicator is fully or partially covered.

  - Expected: The focused element and its indicator remain visible, not merely present in the DOM.
  - Fixture: [../playwright/fixtures/focus-visible/09-indicator-hidden-under-sticky.html](../../playwright/fixtures/focus-visible/09-indicator-hidden-under-sticky.html)

### Assistive technology checks

- **focus-location-announced** — With a supported screen reader, Tab through the page and confirm the announcement identifies the focused control and its state. Visual focus and screen reader focus should stay aligned.
 (voiceover, nvda)
  - Expected: Each Tab stop announces the control that visibly has focus.
- **focus-forced-colors** — With a forced-colors or high-contrast mode enabled, Tab through the page and confirm a perceivable focus indicator remains.
 (other)
  - Environment: Record the operating system, browser, and forced-colors mode. A screen reader is not required for this visual check, but the mode must be recorded.

### Manual checks

- Tab through every interactive element and confirm a visible focus indicator at each stop.
- Confirm the indicator has sufficient contrast against both the component and the adjacent background.
- Confirm the indicator is not conveyed by color alone and survives forced-colors mode.
- Confirm sticky headers, footers, banners, and scroll containers do not cover the focused element or its indicator.
- Confirm focus remains visible during multi-step interactions and while overlays are open.
- Confirm the indicator is not removed by hover, active, or JavaScript focus handling.

## Recommended solutions

Options are listed in the repository's preferred repair hierarchy: native platform first, then existing project and installed framework capabilities, then upstream fixes, established patterns, and finally a new implementation.

### Restore the browser's default focus indicator or replace it with :focus-visible

**Strategy:** 1. Native platform capability · **Option id:** `native-focus-visible`

The browser already provides a focus indicator. Remove rules that suppress it, or replace them with a deliberate :focus-visible style that is at least as visible and does not affect pointer-only users.

**Applies to:** Platforms: web; Dependency: css-focus-visible (platform)

**Compatibility:** Confirmed compatibility. :focus-visible and outline are supported by current browsers. Older browsers may ignore :focus-visible, so the base focus style must remain.

**Verified versions:** current Chromium, current Firefox, current Safari

**Guidance:**

- Remove global outline: none and outline: 0 rules. If a design requires a custom indicator, scope the reset and provide a replacement.
- Use :focus-visible for keyboard focus styling and keep a visible indicator for browsers or contexts that do not support it.
- Prefer an outline or a strong border plus outline-offset so the indicator does not change layout.
- Make the indicator at least as visible as the browser default; do not reduce it to a 1px low-contrast line.
- Use a two-color indicator or a contrasting outline so it remains visible on both light and dark components.
- Test in forced-colors mode; use system colors or an outline that the forced-colors palette preserves.
- Add scroll-padding or scroll-margin to scroll containers so focus is not hidden under sticky content.

**Sources:** [:focus-visible CSS pseudo-class](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:focus-visible); [outline CSS property](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/outline); [C45: Using CSS :focus-visible to provide keyboard focus indication](https://www.w3.org/WAI/WCAG22/Techniques/css/C45); [C40: Creating a two-color focus indicator to ensure sufficient contrast with all components](https://www.w3.org/WAI/WCAG22/Techniques/css/C40); [G195: Using an author-supplied, visible focus indicator](https://www.w3.org/WAI/WCAG22/Techniques/general/G195); [Understanding focus state styles](https://design-system.service.gov.uk/get-started/focus-states/)

**Known limitations:**

- A custom indicator can still fail contrast or be obscured; visual and forced-colors testing remain necessary.
- :focus-visible behavior differs for programmatic focus and some input types.
- Scroll padding must be applied to the container that actually scrolls.

**Option evidence:** source-reviewed; last verified 2026-12-08.

### Correct the project's shared focus style or design token

**Strategy:** 2. Existing project component · **Option id:** `existing-project-focus-token`

When a shared focus token or global stylesheet produces the barrier, fix that source so every component inherits the correction instead of overriding focus styles one component at a time.

**Applies to:** Technology-agnostic; applicability is decided from project context.

**Compatibility:** Potential compatibility. Applicability depends on the project's existing styles and tokens, which the catalogue cannot inspect.

**Guidance:**

- Find the global focus rule, design token, or component mixin that supplies the indicator.
- Identify whether the indicator is removed, too low-contrast, or obscured by a layout rule.
- Correct the token or shared style and remove local overrides that suppress it.
- Check the change on links, buttons, inputs, custom controls, and dark backgrounds.
- Add a visual regression check or a documented manual check for the shared style.

**Sources:** The project's existing focus style or design token

**Known limitations:**

- The catalogue cannot verify the project's CSS architecture.
- A global change can affect many components and needs visual regression coverage.

**Option evidence:** proposed; no verification date recorded.

### Use the GOV.UK Design System focus state guidance

**Strategy:** 3. Installed framework or design system component · **Option id:** `govuk-focus-style`

GOV.UK Frontend documents a high-contrast focus state for its components and provides a reference for projects already using the design system.

**Applies to:** Platforms: web; Design system: govuk (version not specified)

**Compatibility:** Potential compatibility. Applies as guidance for projects already using GOV.UK Frontend.

**Guidance:**

- Use the design system's documented focus style rather than a local outline override.
- Apply the same focus treatment to custom components that are not part of the design system.
- Verify the focus style in forced-colors mode and against dark backgrounds if the project adds them.
- Do not assume the design system's focus style covers third-party widgets.

**Sources:** [Understanding focus state styles](https://design-system.service.gov.uk/get-started/focus-states/)

**Required dependencies (not installed automatically):**

- `govuk-frontend` (runtime) — Only appropriate when GOV.UK Frontend is already the project's design system.

**Known limitations:**

- The guidance covers GOV.UK components; third-party widgets need their own focus treatment.
- The catalogue has not independently tested the style in a project.

**Option evidence:** source-reviewed; last verified 2026-12-08; licence MIT.

### Apply the WCAG focus appearance techniques

**Strategy:** 5. Established external pattern · **Option id:** `established-focus-pattern`

The published WCAG techniques describe a two-color indicator, a strong in-component indicator, and scroll padding to keep focus visible.

**Applies to:** Platforms: web

**Compatibility:** Potential compatibility. Applies to web projects that can implement and visually test the documented CSS techniques.

**Guidance:**

- Use C40 to provide a two-color indicator that remains visible on light and dark backgrounds.
- Use C41 to provide a strong indicator within the component when an external outline is not suitable.
- Use C43 to keep focused content out from under sticky headers or scroll containers.
- Treat the techniques as implementation guidance, not as a conformance test.

**Sources:** [C40: Creating a two-color focus indicator to ensure sufficient contrast with all components](https://www.w3.org/WAI/WCAG22/Techniques/css/C40); [C41: Creating a strong focus indicator within the component](https://www.w3.org/WAI/WCAG22/Techniques/css/C41); [C43: Using CSS scroll-padding to un-obscure content](https://www.w3.org/WAI/WCAG22/Techniques/css/C43)

**Known limitations:**

- The techniques are informative and do not guarantee 2.4.13 conformance.
- Visual contrast and obscuring still require human assessment.

**Option evidence:** source-reviewed; last verified 2026-12-08; licence W3C Document License.

## Approaches to avoid

- Adding a global * { outline: none } rule.
- Replacing the indicator with a color change alone.
- Using :focus instead of :focus-visible for a style that also needs to appear on pointer interaction, or removing the base focus style because :focus-visible is supported in one browser.
- Hiding focus with opacity: 0, clip-path, or a negative text-indent.
- Relying on a 1px dotted outline that disappears against the background.
- Letting a sticky header or cookie banner cover the focused element.
- Removing focus styling from a custom widget and relying on the browser default that the reset already removed.
- Treating a passing screenshot diff as proof that focus is usable in every state.

## Preference applicability

Focus visibility is independent of colour scheme, contrast level, motion and transparency. Increased contrast strengthens the ring; forced colours must preserve it; enhanced visual distinctions increase its width and offset.

**Evidence level:** implemented. This is not a conformance result.

**Media features and user mechanisms:** `prefers-color-scheme`, `prefers-contrast`, `forced-colors`, `prefers-reduced-motion`

**Semantic token relationships:** `--focus`, `--boundary`, `--focus-width`, `--focus-offset`

### Project policy

- Keep the complete indicator visible in every supported theme.
- Do not remove an outline to satisfy a visual preference.
- Prefer a distinct focus state in addition to a colour change.

### Non-colour cues that must remain

- Outline and offset.
- Background change.
- Persistent focused state.

### Preference-specific verification

- Measure the indicator against the adjacent surface in each theme and preference state.
- Test keyboard focus at 200 and 400 percent zoom and with sticky headers.
- Verify the ring remains visible in forced colours and under reduced motion.

### Applicable AAA opportunities (not AA requirements)

- Meet SC 2.4.13 area and contrast-change requirements in the enhanced presentation.
- Increase width and offset through shared affordance tokens rather than a separate stylesheet.

### Limitations

- SC 2.4.13 focus appearance is Level AAA and is not claimed here.
- Automated focus checks cannot confirm that the indicator is unobscured in every layout.

**Laboratory example:** [Preference laboratory](../../preferences/lab/index.html)

## How to verify a repair

Verification is layered. A passing automated result is evidence about the rules that ran; it is not a conformance result. Record what was not tested.

### Automated

No check is claimed in this layer for this pattern.

### Behavioural

- Run the repository's existing Focus Visible behavioural risk check against a representative page, and treat its output as an indicator requiring review rather than a conformance result.
- Tab through every interactive element and capture before/after focus screenshots.
- Repeat with a narrow viewport, 200% zoom, increased text spacing, and forced-colors mode.
- Focus elements near sticky headers, footers, and scroll containers and confirm the element and indicator remain visible.

### Assistive technology

- Verify that the visually focused control is the control the screen reader announces.
- Verify focus remains perceivable during menu, dialog, and validation interactions.
- Record the screen reader, browser, and operating system used.

### Manual

- Confirm the indicator is visible against every background it appears on.
- Confirm the indicator is not color-only and is perceivable in forced-colors mode.
- Confirm the indicator is not obscured by author-created content.
- Confirm the indicator remains visible during the complete interaction, not only on arrival.

### Evidence to record

- Record the viewport, zoom level, text-spacing overrides, and color mode tested.
- Record screenshots or measured pixel changes where possible.
- Record any element that could not be reached by keyboard as untested rather than passed.

## Going beyond AA

WCAG 2.2 Level AA is the baseline. The following Level AAA criteria are opportunities, not AA obligations. Implementing one or more does not establish Level AAA conformance.

### 2.4.13 — Focus Appearance

Provide a focus indicator with sufficient area and contrast, not merely a perceivable change, so that low-vision users can locate focus reliably.

**Assessment:** automated partial; manual required. **Status:** opportunity.

This is the enhanced focus-appearance criterion. WCAG 2.2 AA requires the minimum focus-visible and focus-not-obscured behavior, not this larger indicator.

### 2.4.12 — Focus Not Obscured (Enhanced)

Ensure the focused component is fully visible, including when sticky content or overlays could partially obscure it.

**Assessment:** automated partial; manual required. **Status:** opportunity.

### 1.4.6 — Contrast (Enhanced)

Where focus indicator contrast is close to the AA threshold, prefer a stronger contrast so the indicator remains usable for people with low vision.

**Assessment:** automated partial; manual recommended. **Status:** opportunity.

## Upstream contribution opportunities

A merged or closed upstream item is not resolution. Resolution requires the supported release to be adopted and the user-facing behaviour to be retested.

- **shared-focus-token-upstream** — If a design system removes the focus indicator or provides a low-contrast token, contribute the corrected focus style upstream rather than overriding it in every product.
 (owner: The design system maintainer; status: identified)
- **focus-obscured-upstream** — If a sticky header or layout component cannot reserve space for focused content, contribute scroll padding or a layout fix to the shared component.
 (owner: The layout component maintainer; status: identified)

## Evidence and sources

Sources are listed for provenance. They are not reproduced. `ai_scraping` records the source policy observed; `not-recorded` does not mean permission was granted.

- [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/) — W3C; type: standard; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [:focus-visible CSS pseudo-class](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:focus-visible) — MDN Web Docs; type: specification; AI scraping: allowed; licence: CC BY-SA 2.5; last verified: 2026-12-08
- [outline CSS property](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/outline) — MDN Web Docs; type: specification; AI scraping: allowed; licence: CC BY-SA 2.5; last verified: 2026-12-08
- [C45: Using CSS :focus-visible to provide keyboard focus indication](https://www.w3.org/WAI/WCAG22/Techniques/css/C45) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [C40: Creating a two-color focus indicator to ensure sufficient contrast with all components](https://www.w3.org/WAI/WCAG22/Techniques/css/C40) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [C41: Creating a strong focus indicator within the component](https://www.w3.org/WAI/WCAG22/Techniques/css/C41) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [C43: Using CSS scroll-padding to un-obscure content](https://www.w3.org/WAI/WCAG22/Techniques/css/C43) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [G195: Using an author-supplied, visible focus indicator](https://www.w3.org/WAI/WCAG22/Techniques/general/G195) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [Understanding focus state styles](https://design-system.service.gov.uk/get-started/focus-states/) — GOV.UK; type: design-system; AI scraping: allowed; licence: MIT; last verified: 2026-12-08
- The project's existing focus style or design token — This project; type: project-internal; AI scraping: not-recorded; licence: not recorded; last verified: not verified

### Stable relationships

- `addresses` → `wcag:2.4.7` (exact)
- `addresses` → `wcag:2.4.11` (exact)
- `detected-by` → `behavioral:focus-visible-change` (partial)
- `informed-by` → `w3c-technique:C45` (exact)
- `informed-by` → `w3c-technique:C40` (contextual)
- `verified-by` → `behavioral:focus-indicator-obscured` (partial)
- `enhancement` → `wcag:2.4.13` (exact)

## Known assessment gaps

- The repository's existing Focus Visible behavioural suite was executed on 2026-12-08 and passed its fixture expectations, including the outline-removed, custom-outline, and barely-perceptible fixtures. Its results remain risk indicators, not WCAG verdicts.
- Focus appearance and focus-not-obscured still require human visual assessment; automated pixel checks cannot confirm usability or contrast.
- No assistive-technology testing was performed for this record.
- The existing Focus Visible behavioural module was not executed for this record at review time; its result is a risk indicator, not a WCAG verdict.
- Forced-colors, high-contrast, and magnification combinations require testing on supported platforms.
- The catalogue cannot confirm that every custom widget in a project uses the corrected shared style.

<details markdown="1">
<summary>Record metadata</summary>

- Record id: `focus-indicators`
- Schema version: `1.0`
- Review status: source-reviewed
- Last verified: 2026-12-08
- Review notes: External source URLs were checked on 2026-12-08. WCAG mappings were checked against the WCAG 2.2 Recommendation. This record intentionally has no automated axe rule: no current axe-core rule evaluates general focus visibility. The repository's existing behavioural Focus Visible module is referenced rather than duplicated. The existing Focus Visible suite was executed on 2026-12-08 and passed. No assistive-technology testing was performed.

- Canonical YAML: [focus-indicators.yaml](../data/focus-indicators.yaml)
- Full catalogue: [catalogue.json](../generated/repair-patterns/catalogue.json)
- Compact index: [index.json](../generated/repair-patterns/index.json)

</details>
