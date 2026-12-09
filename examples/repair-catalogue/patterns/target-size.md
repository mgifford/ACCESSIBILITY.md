---
title: "Repair pattern: Pointer target size"
description: "A target is the area a pointer can activate. When targets are too small or too close together, people with tremor, limited dexterity, magnification, or touch input activate the wrong control — or cannot activate one at all."
---

# Pointer target size

> **Review status:** source-reviewed · **Last verified:** 2026-12-08 · **Pattern id:** `target-size`

A target is the area a pointer can activate. When targets are too small or too close together, people with tremor, limited dexterity, magnification, or touch input activate the wrong control — or cannot activate one at all.

**Scope:** Buttons, links, form controls, checkboxes, radio buttons, and icon controls. Close, dismiss, and pagination controls in dense interfaces. Minimum target size and spacing under WCAG 2.2 AA, and enhanced size as a stretch goal.

**Out of scope:** Drag-and-drop and path-based gestures, which have separate pointer requirements. Keyboard focus appearance and focus order. Native operating-system controls outside the page.

## What users experience

### The target is smaller than the minimum

**Barrier id:** `target-too-small`

A control's clickable area is below 24 by 24 CSS pixels, or the control is an icon link with only the glyph itself as the target.

**User impact:** People with tremor, arthritis, spasticity, or low vision who use touch or magnification miss the target and activate adjacent controls instead.

**Related WCAG:** [2.5.8 Target Size (Minimum)](https://www.w3.org/TR/WCAG22/#target-size-minimum) (Level AA)

### Targets are too close together

**Barrier id:** `target-spacing-insufficient`

Small targets are packed together without enough spacing to meet the criterion's spacing exception, or they overlap.

**User impact:** Users cannot reliably choose one control among several, which is especially damaging in toolbars, pagination, and dense data tables.

**Related WCAG:** [2.5.8 Target Size (Minimum)](https://www.w3.org/TR/WCAG22/#target-size-minimum) (Level AA)

### The visual target is smaller than the interactive area, or the reverse

**Barrier id:** `target-visual-area-mismatch`

The visible icon or label is tiny while the actual hit area is large enough, or the visible button looks large but only the text is clickable.

**User impact:** Users aim at what they see. A mismatch causes missed taps or unexpected activation of neighbouring content.

**Related WCAG:** [2.5.8 Target Size (Minimum)](https://www.w3.org/TR/WCAG22/#target-size-minimum) (Level AA)

### Dense controls become unusable on touch or at magnification

**Barrier id:** `target-dense-controls`

A table row action, close button, or toolbar control is usable with a mouse but not at 200% zoom or on a small touch screen.

**User impact:** Users who magnify or use touch cannot complete the task even though the same page is usable with a large monitor and a mouse.

**Related WCAG:** [2.5.8 Target Size (Minimum)](https://www.w3.org/TR/WCAG22/#target-size-minimum) (Level AA); [1.4.10 Reflow](https://www.w3.org/TR/WCAG22/#reflow) (Level AA)

## Requirements and detection

### WCAG success criteria

- [2.5.8 Target Size (Minimum)](https://www.w3.org/TR/WCAG22/#target-size-minimum) (Level AA) — relationship: **primary**. WCAG 2.2 AA requires a 24 by 24 CSS-pixel minimum or sufficient spacing between targets, subject to the criterion's documented exceptions.

- [1.4.10 Reflow](https://www.w3.org/TR/WCAG22/#reflow) (Level AA) — relationship: **contextual**. Dense controls must remain usable when content reflows at a narrow viewport.
- [2.5.5 Target Size (Enhanced)](https://www.w3.org/TR/WCAG22/#target-size-enhanced) (Level AAA) — relationship: **contextual**. AAA Target Size (Enhanced) requires 44 by 44 CSS pixels, subject to exceptions; it is a stretch goal, not the AA requirement.

### W3C techniques

- [C42: Using min-height and min-width on target container to ensure sufficient target spacing](https://www.w3.org/WAI/WCAG22/Techniques/css/C42)
- [C44: Using CSS to ensure targets are at least 44 by 44 CSS pixels](https://www.w3.org/WAI/WCAG22/Techniques/css/C44)

### Automated rules

- **axe-core / `target-size`** — [rule documentation](https://dequeuniversity.com/rules/axe/4.11/target-size)
  - Limitation: Evaluates targets in the scanned viewport and state. It can miss targets hidden behind menus, targets that only appear on hover, and magnification-specific overlap. Review incomplete results manually.

  - Barriers this rule can detect: `target-too-small`, `target-spacing-insufficient`

> A rule pass means only that the rule did not detect a violation in the tested state. It does not establish WCAG conformance.

### Behavioural checks

- **target-measure** (documented-only) — Measure the rendered bounding box and spacing of every interactive target at the default viewport and at a narrow touch viewport.

  - Expected: Each target meets the chosen size or spacing threshold, or its documented exception is recorded.
  - Fixture: [fixtures/target-size/tiny-targets.html](../fixtures/target-size/tiny-targets.html)
- **target-zoom** (documented-only) — At 200% zoom and a 320 CSS-pixel viewport, confirm targets remain distinct and adjacent controls do not overlap.

  - Expected: Targets do not overlap and remain individually operable.
  - Fixture: [fixtures/target-size/adequate-targets.html](../fixtures/target-size/adequate-targets.html)

### Assistive technology checks

- **target-touch-activation** — With a touch device or touch emulation, activate the smallest and most tightly spaced controls and confirm the intended control responds.
 (voiceover, talkback)
  - Environment: Record the device, operating system, browser, and zoom level. Touch accuracy cannot be established from DOM dimensions alone.

### Manual checks

- Measure targets with browser developer tools at default, 200%, and 400% zoom.
- Test the densest areas with a finger or a stylus, not only a mouse.
- Confirm the visible target and the interactive area are aligned.
- Confirm adjacent targets do not overlap and that spacing meets the criterion or a documented exception.
- Confirm controls remain operable when the viewport reflows to 320 CSS pixels.

## Recommended solutions

Options are listed in the repository's preferred repair hierarchy: native platform first, then existing project and installed framework capabilities, then upstream fixes, established patterns, and finally a new implementation.

### Increase the target with padding, min-size, and spacing

**Strategy:** 1. Native platform capability · **Option id:** `native-css-target-size`

Give the interactive element a real minimum size and adequate spacing with CSS, without shrinking the visible label or adding a wrapper that only enlarges the hit area for one input method.

**Applies to:** Platforms: web; Dependency: css-sizing (platform)

**Compatibility:** Confirmed compatibility. CSS min-width, min-height, padding, and gap are supported by current browsers.

**Verified versions:** current Chromium, current Firefox, current Safari

**Guidance:**

- Apply min-width and min-height to the interactive element itself, or to a wrapper that contains it, so the full target is clickable.
- Use padding to increase the target without stretching the icon or label.
- Separate adjacent small targets so the spacing exception is met, or increase the targets themselves.
- Do not reduce the visible label size to make the target smaller; keep the text at a readable size.
- Check inline links in prose: the criterion has exceptions for inline targets, but icons and standalone actions do not.
- Test at 200% zoom and on a touch device; a target that passes at desktop width can overlap after reflow.

**Sources:** [CSS box sizing](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_box_sizing); [C42: Using min-height and min-width on target container to ensure sufficient target spacing](https://www.w3.org/WAI/WCAG22/Techniques/css/C42); [C44: Using CSS to ensure targets are at least 44 by 44 CSS pixels](https://www.w3.org/WAI/WCAG22/Techniques/css/C44)

**Known limitations:**

- Increasing target size can change layout density and force design review.
- The WCAG spacing exceptions require judgement; a target is not automatically compliant because it is small.
- Touch accuracy and magnification overlap require device testing.

**Option evidence:** source-reviewed; last verified 2026-12-08.

### Correct the project's control size or spacing tokens

**Strategy:** 2. Existing project component · **Option id:** `existing-project-target-token`

When a shared control token makes targets too small across the product, correct the token or component size scale rather than enlarging each instance by hand.

**Applies to:** Technology-agnostic; applicability is decided from project context.

**Compatibility:** Potential compatibility. Applicability depends on the project's design tokens and components, which the catalogue cannot inspect.

**Guidance:**

- Find the shared button, icon-button, table-action, and pagination styles.
- Identify whether the size token, padding, or gap is the source of the barrier.
- Correct the token and verify the densest layouts first.
- Keep a documented exception only where the criterion genuinely allows it.
- Add a visual or measured regression check for the smallest target size.

**Sources:** The project's existing control size and spacing tokens

**Known limitations:**

- The catalogue cannot verify the project's component scale.
- Increasing density can conflict with information-density requirements and needs product approval.

**Option evidence:** proposed; no verification date recorded.

### Apply the WCAG target-size techniques

**Strategy:** 5. Established external pattern · **Option id:** `established-target-technique`

The published WCAG techniques describe minimum target size, spacing, and the enhanced 44 by 44 CSS-pixel target.

**Applies to:** Platforms: web

**Compatibility:** Potential compatibility. Applies to web projects that can implement and test the CSS.

**Guidance:**

- Use C42 to guarantee spacing around a target container.
- Use C44 when the product can adopt the enhanced 44 by 44 CSS-pixel target.
- Apply the techniques to the interactive element, not only to its visible icon.
- Treat the techniques as implementation guidance, not as a conformance test.

**Sources:** [C42: Using min-height and min-width on target container to ensure sufficient target spacing](https://www.w3.org/WAI/WCAG22/Techniques/css/C42); [C44: Using CSS to ensure targets are at least 44 by 44 CSS pixels](https://www.w3.org/WAI/WCAG22/Techniques/css/C44)

**Known limitations:**

- The techniques are informative and do not cover every exception.
- Measured dimensions do not prove that a touch user can activate the control reliably.

**Option evidence:** source-reviewed; last verified 2026-12-08; licence W3C Document License.

## Approaches to avoid

- Making only the icon glyph clickable while the surrounding button padding is not part of the interactive element.
- Shrinking font size or padding to fit more controls into a dense toolbar.
- Adding an invisible overlay that enlarges the hit area without checking overlapping targets.
- Treating 24 by 24 CSS pixels as sufficient without checking whether spacing is also required.
- Applying the inline-link exception to a standalone icon or action.
- Testing only with a mouse at desktop width.
- Automatically applying a AAA 44-pixel target to every inline link in prose, where it can harm readability, without considering the criterion's context.

## How to verify a repair

Verification is layered. A passing automated result is evidence about the rules that ran; it is not a conformance result. Record what was not tested.

### Automated

- axe-core / `target-size` — Run at the project's supported viewports. Review incomplete results and confirm the tested state includes menus and conditional controls.

### Behavioural

- Measure the bounding box of each interactive target and its spacing at default and narrow viewports.
- At 200% zoom, assert adjacent targets do not overlap and each remains operable.
- At a 320 CSS-pixel viewport, assert dense controls remain distinct.
- Use touch emulation or a real device to activate the smallest controls.

### Assistive technology

- Verify the smallest controls can be activated with touch and a screen reader without activating a neighbour.
- Record the device, operating system, browser, and zoom level.

### Manual

- Confirm the visible target and the interactive area are aligned.
- Confirm the product's densest screens have been reviewed, not only the home page.
- Confirm documented exceptions are genuine and recorded.
- Confirm the target increase did not introduce overlap or obscure content.

### Evidence to record

- Record measured target dimensions and spacing.
- Record the viewport, zoom level, and input method.
- Record any target treated as an exception and the reason.

## Going beyond AA

WCAG 2.2 Level AA is the baseline. The following Level AAA criteria are opportunities, not AA obligations. Implementing one or more does not establish Level AAA conformance.

### 2.5.5 — Target Size (Enhanced)

Provide pointer targets at least 44 by 44 CSS pixels for frequently used controls, accounting for the criterion's documented exceptions.

**Assessment:** automated partial; manual required. **Status:** opportunity.

The AA requirement is 2.5.8 at 24 by 24 CSS pixels or equivalent spacing; this is an enhanced target.

### 2.4.13 — Focus Appearance

When increasing target size, also provide a focus indicator with sufficient area and contrast.

**Assessment:** automated none; manual required. **Status:** opportunity.

## Upstream contribution opportunities

A merged or closed upstream item is not resolution. Resolution requires the supported release to be adopted and the user-facing behaviour to be retested.

- **component-target-upstream** — If a component library's default control is too small, contribute a size or spacing fix so every consumer benefits rather than overriding the control locally.
 (owner: The component library maintainer; status: identified)

## Evidence and sources

Sources are listed for provenance. They are not reproduced. `ai_scraping` records the source policy observed; `not-recorded` does not mean permission was granted.

- [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/) — W3C; type: standard; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [CSS box sizing](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_box_sizing) — MDN Web Docs; type: specification; AI scraping: allowed; licence: CC BY-SA 2.5; last verified: 2026-12-08
- [C42: Using min-height and min-width on target container to ensure sufficient target spacing](https://www.w3.org/WAI/WCAG22/Techniques/css/C42) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [C44: Using CSS to ensure targets are at least 44 by 44 CSS pixels](https://www.w3.org/WAI/WCAG22/Techniques/css/C44) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- The project's existing control size and spacing tokens — This project; type: project-internal; AI scraping: not-recorded; licence: not recorded; last verified: not verified

### Stable relationships

- `addresses` → `wcag:2.5.8` (exact)
- `detected-by` → `axe-core:target-size` (partial)
- `informed-by` → `w3c-technique:C42` (contextual)
- `informed-by` → `w3c-technique:C44` (contextual)
- `verified-by` → `behavioral:target-measure` (partial)
- `enhancement` → `wcag:2.5.5` (exact)

## Known assessment gaps

- Automated target-size rule expectations were executed on 2026-12-08 with axe-core 4.11.1 in headless Chromium. Touch-device accuracy and magnification overlap were not exercised.
- No touch-device or assistive-technology testing was performed for this record.
- The axe target-size rule evaluates a scanned viewport and state and cannot prove touch accuracy or magnification behavior.
- WCAG 2.5.8 exceptions and spacing require human judgement and a recorded rationale.
- Dense-layout and information-density trade-offs require product and design approval.

<details markdown="1">
<summary>Record metadata</summary>

- Record id: `target-size`
- Schema version: `1.0`
- Review status: source-reviewed
- Last verified: 2026-12-08
- Review notes: External source URLs and axe rule identifiers were checked on 2026-12-08. WCAG mappings were checked against the WCAG 2.2 Recommendation. Automated target-size fixture checks were executed on 2026-12-08 with axe-core 4.11.1 in headless Chromium. No touch or assistive-technology testing was performed, so the record is not marked assistive-technology-tested. It is not marked fixture-tested because only the automated rule expectations, not touch or magnification behavior, were executed.

- Canonical YAML: [target-size.yaml](../data/target-size.yaml)
- Full catalogue: [catalogue.json](../generated/repair-patterns/catalogue.json)
- Compact index: [index.json](../generated/repair-patterns/index.json)

</details>
