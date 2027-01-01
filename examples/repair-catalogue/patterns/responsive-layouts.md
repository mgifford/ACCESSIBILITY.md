---
title: "Repair pattern: Responsive layouts, zoom, and reflow"
description: "A layout barrier appears when the page only works at one width, zoom level, text size, or orientation. Content that clips, overlaps, disappears, or forces two-dimensional scrolling turns a usable task into a guessing game."
---

# Responsive layouts, zoom, and reflow

> **Review status:** source-reviewed · **Last verified:** 2026-12-08 · **Pattern id:** `responsive-layouts`

A layout barrier appears when the page only works at one width, zoom level, text size, or orientation. Content that clips, overlaps, disappears, or forces two-dimensional scrolling turns a usable task into a guessing game.

**Scope:** Page and component layouts at narrow viewports and at 200% and 400% zoom. Text resizing, text spacing overrides, and orientation changes. Sticky headers, fixed panels, data tables, and long unbroken content.

**Out of scope:** Target size and spacing between controls, which have their own pattern. Print layout, which is covered by the print guidance. Native application layouts outside the browser.

## What users experience

### The page requires horizontal scrolling at a narrow viewport

**Barrier id:** `reflow-horizontal-scroll`

At a 320 CSS-pixel-wide viewport, the page is wider than the viewport and requires two-dimensional scrolling for ordinary content.

**User impact:** People who magnify content, use a narrow window, or use a small screen must scroll horizontally to read each line, which makes long content effectively unusable.

**Related WCAG:** [1.4.10 Reflow](https://www.w3.org/TR/WCAG22/#reflow) (Level AA)

### Content is clipped or disappears instead of reflowing

**Barrier id:** `reflow-content-clipped`

A fixed-height container, overflow: hidden, or absolute positioning hides text when the viewport narrows or content grows.

**User impact:** Users cannot read or operate content that is present in the DOM but visually removed, often without any indication that content is missing.

**Related WCAG:** [1.4.10 Reflow](https://www.w3.org/TR/WCAG22/#reflow) (Level AA); [1.4.4 Resize Text](https://www.w3.org/TR/WCAG22/#resize-text) (Level AA)

### Zoom or text resizing is blocked

**Barrier id:** `reflow-zoom-blocked`

The viewport meta tag disables user scaling, fixes a maximum scale, or the layout uses viewport units in a way that prevents text from resizing.

**User impact:** Low-vision users cannot enlarge content to a readable size, which may make the entire page inaccessible regardless of other fixes.

**Related WCAG:** [1.4.4 Resize Text](https://www.w3.org/TR/WCAG22/#resize-text) (Level AA)

### Content breaks when text spacing is increased

**Barrier id:** `reflow-text-spacing`

Increasing line height, paragraph spacing, letter spacing, and word spacing causes text to clip, overlap, or disappear.

**User impact:** People with dyslexia, low vision, or cognitive disabilities who apply their own spacing preferences lose content or cannot read it.

**Related WCAG:** [1.4.12 Text Spacing](https://www.w3.org/TR/WCAG22/#text-spacing) (Level AA)

### The interface is locked to one orientation

**Barrier id:** `reflow-orientation-locked`

The layout or a script requires portrait or landscape orientation even though the content does not inherently need it.

**User impact:** People who mount a device in a fixed orientation cannot use the interface.

**Related WCAG:** [1.3.4 Orientation](https://www.w3.org/TR/WCAG22/#orientation) (Level AA)

### Sticky content covers the focused or required content

**Barrier id:** `reflow-sticky-obscures`

A sticky header, footer, cookie banner, or chat widget covers content when the viewport is narrow or zoomed.

**User impact:** Keyboard users lose the focused control, and readers lose the beginning or end of the content they are trying to reach.

**Related WCAG:** [2.4.11 Focus Not Obscured (Minimum)](https://www.w3.org/TR/WCAG22/#focus-not-obscured-minimum) (Level AA); [1.4.10 Reflow](https://www.w3.org/TR/WCAG22/#reflow) (Level AA)

## Requirements and detection

### WCAG success criteria

- [1.4.10 Reflow](https://www.w3.org/TR/WCAG22/#reflow) (Level AA) — relationship: **primary**. Content must reflow to a 320 CSS-pixel equivalent width without two-dimensional scrolling, except for content that requires it.
- [1.4.4 Resize Text](https://www.w3.org/TR/WCAG22/#resize-text) (Level AA) — relationship: **primary**. Text must resize up to 200% without loss of content or functionality.
- [1.4.12 Text Spacing](https://www.w3.org/TR/WCAG22/#text-spacing) (Level AA) — relationship: **primary**. Content must not be lost when the specified text spacing overrides are applied.
- [1.3.4 Orientation](https://www.w3.org/TR/WCAG22/#orientation) (Level AA) — relationship: **relevant**. Content must not restrict its view and operation to a single display orientation unless essential.
- [2.4.11 Focus Not Obscured (Minimum)](https://www.w3.org/TR/WCAG22/#focus-not-obscured-minimum) (Level AA) — relationship: **relevant**. Focused content must not be entirely hidden by author-created sticky or fixed content.
- [1.4.8 Visual Presentation](https://www.w3.org/TR/WCAG22/#visual-presentation) (Level AAA) — relationship: **contextual**. AAA Visual Presentation includes line length, alignment, and user-selected colors; it is an opportunity, not the AA baseline.

### W3C techniques

- [C31: Using CSS Flexbox to reflow content](https://www.w3.org/WAI/WCAG22/Techniques/css/C31)
- [C32: Using media queries and grid CSS to reflow columns](https://www.w3.org/WAI/WCAG22/Techniques/css/C32)
- [C33: Allowing for Reflow with Long URLs and Strings of Text](https://www.w3.org/WAI/WCAG22/Techniques/css/C33)
- [C34: Using media queries to un-fixing sticky headers / footers](https://www.w3.org/WAI/WCAG22/Techniques/css/C34)
- [C36: Allowing for text spacing override](https://www.w3.org/WAI/WCAG22/Techniques/css/C36)
- [F102: Failure of Success Criterion 1.4.10 due to content disappearing and not being available when content has reflowed](https://www.w3.org/WAI/WCAG22/Techniques/failures/F102)
- [F104: Failure of Success Criterion 1.4.12 due to clipped or overlapped content when text spacing is adjusted](https://www.w3.org/WAI/WCAG22/Techniques/failures/F104)

### Automated rules

- **axe-core / `meta-viewport`** — [rule documentation](https://dequeuniversity.com/rules/axe/4.11/meta-viewport)
  - Limitation: Detects a viewport meta tag that disables zoom or limits scale. It does not detect CSS or script that prevents text resizing.

  - Barriers this rule can detect: `reflow-zoom-blocked`
- **axe-core / `scrollable-region-focusable`** — [rule documentation](https://dequeuniversity.com/rules/axe/4.11/scrollable-region-focusable)
  - Limitation: Detects scrollable regions that keyboard users cannot reach. It does not detect clipped content with no scrollbar at all.

  - Barriers this rule can detect: `reflow-content-clipped`

> A rule pass means only that the rule did not detect a violation in the tested state. It does not establish WCAG conformance.

### Behavioural checks

- **reflow-narrow-viewport** (implemented) — Resize the page to a 320 CSS-pixel equivalent viewport and measure horizontal overflow. This is the repository's existing Reflow behavioural risk check, not a conformance test.

  - Expected: No document-level horizontal overflow is detected, or the result is reported as a risk indicator for manual review.
  - Fixture: [../playwright/fixtures/reflow/02-fixed-width-layout.html](../../playwright/fixtures/reflow/02-fixed-width-layout.html)
- **reflow-text-spacing** (documented-only) — Apply the WCAG text-spacing overrides and confirm content is not clipped or overlapped.

  - Expected: No content is clipped or overlapped after the spacing overrides.
  - Fixture: [fixtures/responsive-layouts/text-spacing.html](../fixtures/responsive-layouts/text-spacing.html)

### Assistive technology checks

- **reflow-magnification** — With a screen magnifier or browser zoom, read and operate the page at 200% and 400% and confirm content remains reachable without horizontal scrolling.
 (other)
  - Environment: Record the magnification product, zoom level, viewport, and browser. This is primarily a visual and interaction check.

- **reflow-reading-order** — With a supported screen reader, resize or zoom the page and confirm the reading order still matches the visual order.
 (voiceover, nvda)

### Manual checks

- Test at a 320 CSS-pixel-wide viewport and at 400% zoom on a 1280-pixel-wide window.
- Apply the WCAG text-spacing overrides and confirm no content is clipped or overlapped.
- Resize text to 200% and confirm no content or functionality is lost.
- Rotate the device or change orientation and confirm the interface remains usable unless orientation is essential.
- Check long URLs, code blocks, tables, and unbroken strings.
- Check sticky headers, footers, banners, and chat widgets at narrow widths and high zoom.

## Recommended solutions

Options are listed in the repository's preferred repair hierarchy: native platform first, then existing project and installed framework capabilities, then upstream fixes, established patterns, and finally a new implementation.

### Use fluid layout, wrapping, and overflow controls in CSS

**Strategy:** 1. Native platform capability · **Option id:** `native-responsive-css`

Replace fixed widths and heights with content-driven sizing, allow wrapping, and give genuinely scrollable regions their own keyboard- accessible container so the page itself does not overflow.

**Applies to:** Platforms: web; Dependency: css-layout (platform)

**Compatibility:** Confirmed compatibility. Responsive CSS layout, media queries, and overflow are supported by current browsers.

**Verified versions:** current Chromium, current Firefox, current Safari

**Guidance:**

- Remove fixed pixel widths from page containers and use max-width with width: 100%.
- Allow text and flex items to wrap; avoid white-space: nowrap on ordinary prose.
- Use min-height instead of fixed height for containers that hold text.
- Give long URLs and unbroken strings a wrapping strategy such as overflow-wrap: anywhere where appropriate.
- Keep data tables scrollable inside their own labelled, keyboard-focusable container rather than making the whole page scroll horizontally.
- Remove or reduce sticky positioning at narrow viewports, and reserve space so focused content is not obscured.
- Do not disable zoom with user-scalable=no or maximum-scale=1.
- Test with the text-spacing overrides, not only at the default browser settings.

**Sources:** [Responsive web design](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design); [CSS grid layout](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout); [C31: Using CSS Flexbox to reflow content](https://www.w3.org/WAI/WCAG22/Techniques/css/C31); [C32: Using media queries and grid CSS to reflow columns](https://www.w3.org/WAI/WCAG22/Techniques/css/C32); [C33: Allowing for Reflow with Long URLs and Strings of Text](https://www.w3.org/WAI/WCAG22/Techniques/css/C33); [C36: Allowing for text spacing override](https://www.w3.org/WAI/WCAG22/Techniques/css/C36); [F102: Failure of Success Criterion 1.4.10 due to content disappearing and not being available when content has reflowed](https://www.w3.org/WAI/WCAG22/Techniques/failures/F102); [F104: Failure of Success Criterion 1.4.12 due to clipped or overlapped content when text spacing is adjusted](https://www.w3.org/WAI/WCAG22/Techniques/failures/F104)

**Known limitations:**

- Some content, such as a wide data table or a map, genuinely requires two-dimensional layout; the exception must be documented and usable.
- A responsive fix can change information density and needs design review.
- Browser zoom and text-only zoom behave differently and both need testing.

**Option evidence:** source-reviewed; last verified 2026-12-08.

### Correct the project's layout container or breakpoints

**Strategy:** 2. Existing project component · **Option id:** `existing-project-layout`

When a shared layout, grid, or page shell causes the overflow, correct the shared container instead of adding a one-off media query to each page.

**Applies to:** Technology-agnostic; applicability is decided from project context.

**Compatibility:** Potential compatibility. Applicability depends on the project's layout architecture, which the catalogue cannot inspect.

**Guidance:**

- Find the shared page shell, grid, card, and table wrappers that set width or overflow.
- Identify the narrowest supported viewport and the zoom level at which the layout fails.
- Correct the shared container and its breakpoints, then re-test the densest pages.
- Remove local overrides that reintroduce fixed widths.
- Add a narrow-viewport check to the project's visual regression or review process.

**Sources:** The project's existing layout containers and breakpoints

**Known limitations:**

- A shared layout change can affect every page and needs broad regression coverage.
- The catalogue cannot verify the project's breakpoints or components.

**Option evidence:** proposed; no verification date recorded.

### Use the USWDS layout grid

**Strategy:** 3. Installed framework or design system component · **Option id:** `uswds-layout-grid`

USWDS provides a responsive layout grid with documented breakpoints for projects already using the design system.

**Applies to:** Platforms: web; Design system: uswds (version not specified)

**Compatibility:** Potential compatibility. Applies only to projects already using USWDS.

**Guidance:**

- Use the documented grid utilities instead of fixed-width containers.
- Verify the project's own content and tables at the narrowest breakpoint; the grid does not fix oversized content.
- Keep sticky and fixed elements from obscuring content when the grid collapses.

**Sources:** [USWDS Layout grid](https://designsystem.digital.gov/utilities/layout-grid/)

**Required dependencies (not installed automatically):**

- `@uswds/uswds` (runtime) — Only appropriate when USWDS is already the project's design system.

**Known limitations:**

- Grid utilities do not guarantee that tables, media, or long strings reflow.
- The catalogue has not independently tested a project using the grid.

**Option evidence:** source-reviewed; last verified 2026-12-08; licence SEE LICENSE IN LICENSE.md.

### Apply the WCAG reflow and text-spacing techniques

**Strategy:** 5. Established external pattern · **Option id:** `established-reflow-technique`

The published WCAG techniques describe flexbox and grid reflow, long-string wrapping, sticky-header removal, and text-spacing overrides.

**Applies to:** Platforms: web

**Compatibility:** Potential compatibility. Applies to web projects that can implement and test the CSS.

**Guidance:**

- Use C31 or C32 to reflow columns rather than forcing a fixed multi-column layout.
- Use C33 for long URLs and unbroken strings.
- Use C34 to un-fix sticky headers and footers at narrow viewports.
- Use C36 to support text-spacing overrides.
- Treat the techniques as implementation guidance, not as a conformance test.

**Sources:** [C31: Using CSS Flexbox to reflow content](https://www.w3.org/WAI/WCAG22/Techniques/css/C31); [C32: Using media queries and grid CSS to reflow columns](https://www.w3.org/WAI/WCAG22/Techniques/css/C32); [C33: Allowing for Reflow with Long URLs and Strings of Text](https://www.w3.org/WAI/WCAG22/Techniques/css/C33); [C34: Using media queries to un-fixing sticky headers / footers](https://www.w3.org/WAI/WCAG22/Techniques/css/C34); [C36: Allowing for text spacing override](https://www.w3.org/WAI/WCAG22/Techniques/css/C36)

**Known limitations:**

- The techniques are informative and do not cover every content type.
- Reflow and text spacing still require rendered testing at multiple widths and zoom levels.

**Option evidence:** source-reviewed; last verified 2026-12-08; licence W3C Document License.

## Approaches to avoid

- Adding user-scalable=no or maximum-scale=1 to the viewport meta tag.
- Using fixed pixel widths and heights for page containers that hold text.
- Hiding overflowing content with overflow: hidden instead of letting it reflow.
- Making the whole page scroll horizontally because one data table is wide.
- Keeping sticky headers and footers fixed at every viewport.
- Using viewport units for font sizes that do not respond to user text settings.
- Testing only at desktop width or only with browser zoom, not both zoom and text spacing.
- Treating a clean reflow risk indicator as proof that all content passes.

## Preference applicability

Reflow, zoom and text-spacing adaptation are user-agent mechanisms, not site media queries. Pointer and hover capabilities describe the environment and must not remove keyboard access.

**Evidence level:** documented. This is not a conformance result.

**Media features and user mechanisms:** `zoom`, `text-spacing`, `pointer`, `any-pointer`, `hover`, `any-hover`, `custom-style-sheets`

**Semantic token relationships:** `--target-size`, `--reading-measure`

### Project policy

- Do not use pointer capability to infer a disability or a device class.
- Keep content operable at 320 CSS pixels and with increased text spacing.
- Do not hide essential content behind hover.

### Non-colour cues that must remain

- Visible labels.
- Reflow instead of truncation.
- Persistent controls.

### Preference-specific verification

- Test at 320 CSS pixels and at 200 percent zoom.
- Apply the WCAG text-spacing overrides and re-check overflow and clipping.
- Test keyboard and touch input independently of hover.

### Applicable AAA opportunities (not AA requirements)

- Preserve comfortable target sizes and reading measures when the layout adapts.

### Limitations

- Browser zoom is not the same as viewport resizing; record which was used.
- Playwright does not emulate native zoom or custom style sheets.

**Laboratory example:** [Preference laboratory](../../preferences/lab/index.html)

## How to verify a repair

Verification is layered. A passing automated result is evidence about the rules that ran; it is not a conformance result. Record what was not tested.

### Automated

- axe-core / `meta-viewport` — Run on every page template to detect zoom blocking.
- axe-core / `scrollable-region-focusable` — Run where tables or code blocks have their own scroll containers.

### Behavioural

- Run the repository's existing Reflow behavioural risk check at a 320 CSS-pixel viewport and treat the result as an indicator requiring review.
- Apply the WCAG text-spacing overrides and assert no content is clipped or overlapped.
- Resize text to 200% and assert no content or functionality is lost.
- Rotate the viewport and assert the interface remains usable unless orientation is essential.
- Check sticky content at narrow widths and high zoom.

### Assistive technology

- At 200% and 400% zoom, read and operate the page with a screen magnifier or browser zoom.
- Confirm reading order still matches visual order after reflow with a screen reader.

### Manual

- Confirm long content, tables, code, and media have a usable strategy at narrow widths.
- Confirm no content disappears at any supported zoom level.
- Confirm the layout remains usable with a small viewport and a large text setting at the same time.
- Confirm any two-dimensional exception is documented and genuinely necessary.

### Evidence to record

- Record the viewport width, zoom level, text-spacing overrides, and orientation tested.
- Record the pages and components tested, including the densest tables and forms.
- Record any content treated as an exception and the reason.

## Going beyond AA

WCAG 2.2 Level AA is the baseline. The following Level AAA criteria are opportunities, not AA obligations. Implementing one or more does not establish Level AAA conformance.

### 1.4.8 — Visual Presentation

Consider enhanced visual presentation for long-form text, including line length, spacing, alignment, and user-selected foreground and background colors.

**Assessment:** automated none; manual required. **Status:** opportunity.

### 2.4.12 — Focus Not Obscured (Enhanced)

Ensure focused content is fully visible at every supported viewport and zoom level, including when sticky content is present.

**Assessment:** automated partial; manual required. **Status:** opportunity.

### 1.4.6 — Contrast (Enhanced)

With prefers-contrast: more, check that text keeps enhanced contrast when reflow or zoom changes its effective size and background.

**Assessment:** automated partial; manual recommended. **Status:** opportunity.

## Upstream contribution opportunities

A merged or closed upstream item is not resolution. Resolution requires the supported release to be adopted and the user-facing behaviour to be retested.

- **layout-component-upstream** — If a shared layout component or grid forces horizontal overflow at narrow widths, contribute the reflow fix upstream rather than adding local overrides to every page.
 (owner: The layout component maintainer; status: identified)

## Evidence and sources

Sources are listed for provenance. They are not reproduced. `ai_scraping` records the source policy observed; `not-recorded` does not mean permission was granted.

- [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/) — W3C; type: standard; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [Responsive web design](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design) — MDN Web Docs; type: specification; AI scraping: allowed; licence: CC BY-SA 2.5; last verified: 2026-12-08
- [CSS grid layout](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout) — MDN Web Docs; type: specification; AI scraping: allowed; licence: CC BY-SA 2.5; last verified: 2026-12-08
- [C31: Using CSS Flexbox to reflow content](https://www.w3.org/WAI/WCAG22/Techniques/css/C31) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [C32: Using media queries and grid CSS to reflow columns](https://www.w3.org/WAI/WCAG22/Techniques/css/C32) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [C33: Allowing for Reflow with Long URLs and Strings of Text](https://www.w3.org/WAI/WCAG22/Techniques/css/C33) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [C34: Using media queries to un-fixing sticky headers / footers](https://www.w3.org/WAI/WCAG22/Techniques/css/C34) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [C36: Allowing for text spacing override](https://www.w3.org/WAI/WCAG22/Techniques/css/C36) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [F102: Failure of Success Criterion 1.4.10 due to content disappearing and not being available when content has reflowed](https://www.w3.org/WAI/WCAG22/Techniques/failures/F102) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [F104: Failure of Success Criterion 1.4.12 due to clipped or overlapped content when text spacing is adjusted](https://www.w3.org/WAI/WCAG22/Techniques/failures/F104) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [USWDS Layout grid](https://designsystem.digital.gov/utilities/layout-grid/) — U.S. Web Design System; type: design-system; AI scraping: allowed; licence: SEE LICENSE IN LICENSE.md; last verified: 2026-12-08
- The project's existing layout containers and breakpoints — This project; type: project-internal; AI scraping: not-recorded; licence: not recorded; last verified: not verified

### Stable relationships

- `addresses` → `wcag:1.4.10` (exact)
- `addresses` → `wcag:1.4.4` (exact)
- `detected-by` → `axe-core:meta-viewport` (partial)
- `detected-by` → `behavioral:reflow-narrow-viewport` (partial)
- `informed-by` → `w3c-technique:C32` (contextual)
- `informed-by` → `w3c-technique:C36` (contextual)
- `enhancement` → `wcag:1.4.8` (contextual)

## Known assessment gaps

- The existing Reflow behavioural suite and the text-spacing fixture check were executed on 2026-12-08 in headless Chromium; the text-spacing fixture clipped as documented. The Reflow results remain risk indicators, and magnification behavior was not exercised.
- No magnification or assistive-technology testing was performed for this record.
- The existing Reflow behavioural module was not executed for this record at review time; its result is a risk indicator, not a WCAG verdict.
- Text-spacing overlays, orientation, and 400% zoom require rendered testing in supported browsers.
- Some content genuinely requires two-dimensional layout; exception decisions need human review.

<details markdown="1">
<summary>Record metadata</summary>

- Record id: `responsive-layouts`
- Schema version: `1.0`
- Review status: source-reviewed
- Last verified: 2026-12-08
- Review notes: External source URLs and axe rule identifiers were checked on 2026-12-08. WCAG mappings were checked against the WCAG 2.2 Recommendation. The repository's existing behavioural Reflow module is referenced rather than duplicated. The existing Reflow suite and the text-spacing fixture check were executed on 2026-12-08. No magnification or assistive-technology testing was performed.

- Canonical YAML: [responsive-layouts.yaml](../data/responsive-layouts.yaml)
- Full catalogue: [catalogue.json](../generated/repair-patterns/catalogue.json)
- Compact index: [index.json](../generated/repair-patterns/index.json)

</details>
