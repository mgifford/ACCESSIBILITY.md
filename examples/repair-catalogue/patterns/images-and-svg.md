---
title: "Repair pattern: Images, icons, and SVG"
description: "An image barrier is almost never 'the image has no alt attribute'. It is an image whose purpose is wrong, a decorative image that is announced, a complex graphic reduced to a filename, or an icon whose meaning exists only in its shape."
---

# Images, icons, and SVG

> **Review status:** source-reviewed · **Last verified:** 2026-12-08 · **Pattern id:** `images-and-svg`

An image barrier is almost never "the image has no alt attribute". It is an image whose purpose is wrong, a decorative image that is announced, a complex graphic reduced to a filename, or an icon whose meaning exists only in its shape.

**Scope:** Informative, decorative, functional, and complex images. Inline and external SVG used as images, icons, or illustrations. Image maps, input images, and object elements that render non-text content. Images of text.

**Out of scope:** Video posters and synchronized media alternatives, which are covered by the audio and video guidance. Charts and data visualizations that need a structured data alternative; those need a dedicated review. CSS background images used only for decoration.

## What users experience

### An informative image has no alternative

**Barrier id:** `image-missing-alternative`

An img, input image, image map area, object, or role="img" element conveys information but has no accessible name or text alternative.

**User impact:** Screen reader users miss the information entirely. Speech input users may be unable to refer to an image-based control.

**Related WCAG:** [1.1.1 Non-text Content](https://www.w3.org/TR/WCAG22/#non-text-content) (Level A)

### A decorative image is announced

**Barrier id:** `image-decorative-announced`

A spacer, flourish, or redundant icon has a non-empty alt, a title, or a role that exposes it to assistive technology.

**User impact:** Users hear irrelevant content and cannot tell which images carry meaning, which slows navigation and increases cognitive load.

**Related WCAG:** [1.1.1 Non-text Content](https://www.w3.org/TR/WCAG22/#non-text-content) (Level A)

### The alternative is not useful

**Barrier id:** `image-uninformative-alternative`

The alt text is a filename, "image", "photo", "logo", a duplicate of nearby text, or a description of the pixels rather than the purpose.

**User impact:** The text alternative exists but does not convey the same information or function, so the barrier remains for screen reader users.

**Related WCAG:** [1.1.1 Non-text Content](https://www.w3.org/TR/WCAG22/#non-text-content) (Level A)

### A complex image has no adequate description

**Barrier id:** `image-complex-no-description`

A chart, diagram, infographic, or map has a short alt but no long description or structured alternative conveying the relationships and data.

**User impact:** Users who cannot see the image cannot access the information it conveys, even though a brief alt is present.

**Related WCAG:** [1.1.1 Non-text Content](https://www.w3.org/TR/WCAG22/#non-text-content) (Level A)

### A meaningful SVG has no accessible name

**Barrier id:** `svg-unlabeled`

An inline SVG used as content or a control has no title, aria-label, aria-labelledby, or text alternative, or the SVG is focusable but unlabeled.

**User impact:** Screen reader users hear an unlabeled graphic or skip it, and cannot understand or operate the control.

**Related WCAG:** [1.1.1 Non-text Content](https://www.w3.org/TR/WCAG22/#non-text-content) (Level A)

### A decorative SVG is exposed

**Barrier id:** `svg-decorative-exposed`

A decorative icon or shape is announced and adds noise instead of being hidden consistently.

**User impact:** Users hear meaningless graphics, and the accessibility tree no longer distinguishes meaningful from decorative content.

**Related WCAG:** [1.1.1 Non-text Content](https://www.w3.org/TR/WCAG22/#non-text-content) (Level A)

### An icon conveys meaning with no text equivalent

**Barrier id:** `icon-meaning-visual-only`

Status, trend, priority, or required-state meaning is carried only by an icon's shape or color, even when the icon has an accessible name like "warning".

**User impact:** Users who cannot see the icon, or who cannot distinguish its shape or color, miss the meaning. The accessible name may describe the icon rather than the information.

**Related WCAG:** [1.1.1 Non-text Content](https://www.w3.org/TR/WCAG22/#non-text-content) (Level A); [1.4.1 Use of Color](https://www.w3.org/TR/WCAG22/#use-of-color) (Level A)

### Meaningful text is rendered as an image

**Barrier id:** `image-of-text`

Headings, instructions, tables, or other text are embedded in an image and cannot be resized, recolored, translated, or reliably read.

**User impact:** Users cannot adapt the text to their needs, and the image may become blurry or unreadable at zoom.

**Related WCAG:** [1.4.5 Images of Text](https://www.w3.org/TR/WCAG22/#images-of-text) (Level AA); [1.4.9 Images of Text (No Exception)](https://www.w3.org/TR/WCAG22/#images-of-text-no-exception) (Level AAA)

## Requirements and detection

### WCAG success criteria

- [1.1.1 Non-text Content](https://www.w3.org/TR/WCAG22/#non-text-content) (Level A) — relationship: **primary**. Every non-text element needs a text alternative that serves the equivalent purpose, or must be marked decorative.
- [1.4.5 Images of Text](https://www.w3.org/TR/WCAG22/#images-of-text) (Level AA) — relationship: **relevant**. Real text is required except for logos and cases where a particular presentation is essential.
- [1.4.1 Use of Color](https://www.w3.org/TR/WCAG22/#use-of-color) (Level A) — relationship: **relevant**. Meaning conveyed by icon shape or color must also be available in text.
- [1.4.9 Images of Text (No Exception)](https://www.w3.org/TR/WCAG22/#images-of-text-no-exception) (Level AAA) — relationship: **contextual**. AAA Images of Text (No Exception) removes the AA exceptions; it is an opportunity, not an AA requirement.
- [4.1.2 Name, Role, Value](https://www.w3.org/TR/WCAG22/#name-role-value) (Level A) — relationship: **contextual**. An image used as an interactive control must expose a name, role, and state.

### W3C techniques

- [H37: Using alt attributes on img elements](https://www.w3.org/WAI/WCAG22/Techniques/html/H37)
- [H67: Using null alt text and no title attribute on img elements for images that assistive technology should ignore](https://www.w3.org/WAI/WCAG22/Techniques/html/H67)
- [G94: Providing short text alternative for non-text content that serves the same purpose and presents the same information as the non-text content](https://www.w3.org/WAI/WCAG22/Techniques/general/G94)
- [G95: Providing short text alternatives that provide a brief description of the non-text content](https://www.w3.org/WAI/WCAG22/Techniques/general/G95)
- [ARIA10: Using aria-labelledby to provide a text alternative for non-text content](https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA10)
- [F30: Failure of Success Criteria 1.1.1 and 1.2.1 due to using text alternatives that are not alternatives (e.g., filenames or placeholder text)](https://www.w3.org/WAI/WCAG22/Techniques/failures/F30)
- [F39: Failure of Success Criterion 1.1.1 due to providing a text alternative that is not null (e.g., alt="spacer" or alt="image") for images that should be ignored by assistive technology](https://www.w3.org/WAI/WCAG22/Techniques/failures/F39)
- [F65: Failure of Success Criterion 1.1.1 due to omitting the alt attribute or text alternative on img elements, area elements, and input elements of type "image"](https://www.w3.org/WAI/WCAG22/Techniques/failures/F65)

### Automated rules

- **axe-core / `image-alt`** — [rule documentation](https://dequeuniversity.com/rules/axe/4.11/image-alt)
  - Limitation: Detects img elements without alt text or a decorative role. It cannot judge whether the alt text is accurate, useful, or appropriately decorative.

  - Barriers this rule can detect: `image-missing-alternative`
- **axe-core / `svg-img-alt`** — [rule documentation](https://dequeuniversity.com/rules/axe/4.11/svg-img-alt)
  - Limitation: Applies to SVG elements with an img, graphics-document, or graphics-symbol role. It does not evaluate inline SVG without a role.

  - Barriers this rule can detect: `svg-unlabeled`
- **axe-core / `role-img-alt`** — [rule documentation](https://dequeuniversity.com/rules/axe/4.11/role-img-alt)
  - Limitation: Detects role="img" elements without an accessible name.
  - Barriers this rule can detect: `image-missing-alternative`
- **axe-core / `area-alt`** — [rule documentation](https://dequeuniversity.com/rules/axe/4.11/area-alt)
  - Limitation: Detects image map areas without alternative text.
  - Barriers this rule can detect: `image-missing-alternative`
- **axe-core / `input-image-alt`** — [rule documentation](https://dequeuniversity.com/rules/axe/4.11/input-image-alt)
  - Limitation: Detects input type="image" without alternative text.
  - Barriers this rule can detect: `image-missing-alternative`
- **axe-core / `object-alt`** — [rule documentation](https://dequeuniversity.com/rules/axe/4.11/object-alt)
  - Limitation: Detects object elements without alternative text.
  - Barriers this rule can detect: `image-missing-alternative`
- **axe-core / `image-redundant-alt`** — [rule documentation](https://dequeuniversity.com/rules/axe/4.11/image-redundant-alt)
  - Limitation: Best-practice rule: detects alt text repeated in adjacent text. It does not detect filenames, "image of", or other unhelpful alternatives.

  - Barriers this rule can detect: `image-uninformative-alternative`

> A rule pass means only that the rule did not detect a violation in the tested state. It does not establish WCAG conformance.

### Behavioural checks

- **image-name-and-role** (documented-only) — Inspect the accessibility tree for each image and icon and confirm it is exposed with the intended name and role, or hidden when decorative.

  - Expected: Informative images expose a useful name; decorative images are absent from the accessibility tree.
  - Fixture: [fixtures/images-and-svg/accessible-images.html](../fixtures/images-and-svg/accessible-images.html)
- **icon-meaning-text** (documented-only) — Confirm any meaning carried by an icon is also available as text in the accessibility tree and visually.

  - Expected: Status or priority meaning is present as text, not only as an icon.
  - Fixture: [fixtures/images-and-svg/ambiguous-alt.html](../fixtures/images-and-svg/ambiguous-alt.html)

### Assistive technology checks

- **image-alternative-announcement** — With a supported screen reader, navigate the page and confirm informative images announce useful alternatives, decorative images are silent, and complex images lead to a usable description.
 (voiceover, nvda)
  - Expected: Meaningful images are announced with their purpose; decorative images are not announced.
- **svg-navigation** — Navigate to each meaningful inline SVG and confirm its name and role, and confirm decorative SVGs are skipped.
 (voiceover, nvda)

### Manual checks

- Confirm every informative image's alternative serves the same purpose in context.
- Confirm decorative and redundant images are hidden consistently.
- Confirm complex images have a long description or structured alternative that conveys the same information.
- Confirm icons that convey status, trend, or required state also have text.
- Confirm meaningful text is real text rather than an image of text, except for logos.
- Confirm images remain understandable at 200% zoom and in forced-colors mode.

## Recommended solutions

Options are listed in the repository's preferred repair hierarchy: native platform first, then existing project and installed framework capabilities, then upstream fixes, established patterns, and finally a new implementation.

### Use native img alternative text correctly

**Strategy:** 1. Native platform capability · **Option id:** `native-img-alt`

The img alt attribute is the correct mechanism for images. Decide whether the image is informative, decorative, functional, or complex, then write the alternative for that purpose.

**Applies to:** Platforms: web; Dependency: html-img-element (platform)

**Compatibility:** Confirmed compatibility. The img alt attribute is supported by all current browsers and assistive technologies.

**Verified versions:** current Chromium, current Firefox, current Safari

**Guidance:**

- For informative images, write alt text that conveys the purpose in context, not the pixels or the filename.
- For decorative images, use alt="" and remove title and role so the image is consistently ignored.
- For functional images inside a link or button, describe the destination or action, and avoid duplicating the visible text.
- For complex images, provide a short alt plus a long description in nearby text or a linked page; do not cram the entire description into alt.
- Do not repeat adjacent text in alt; if the image is redundant, mark it decorative.
- Do not use images of text for headings, instructions, or data; use real text and CSS.

**Sources:** [&lt;img&gt; HTML image embed element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img); [H37: Using alt attributes on img elements](https://www.w3.org/WAI/WCAG22/Techniques/html/H37); [H67: Using null alt text and no title attribute on img elements for images that assistive technology should ignore](https://www.w3.org/WAI/WCAG22/Techniques/html/H67); [G94: Providing short text alternative for non-text content that serves the same purpose and presents the same information as the non-text content](https://www.w3.org/WAI/WCAG22/Techniques/general/G94); [G95: Providing short text alternatives that provide a brief description of the non-text content](https://www.w3.org/WAI/WCAG22/Techniques/general/G95); [F30: Failure of Success Criteria 1.1.1 and 1.2.1 due to using text alternatives that are not alternatives (e.g., filenames or placeholder text)](https://www.w3.org/WAI/WCAG22/Techniques/failures/F30); [F39: Failure of Success Criterion 1.1.1 due to providing a text alternative that is not null for images that should be ignored by assistive technology](https://www.w3.org/WAI/WCAG22/Techniques/failures/F39)

**Known limitations:**

- Alt text quality is a content judgement that automation cannot make.
- Decorative treatment depends on context; an image that is decorative on one page can be informative on another.
- Complex images need a real long-description strategy, not a longer alt.

**Option evidence:** source-reviewed; last verified 2026-12-08.

### Name inline SVG or hide it consistently

**Strategy:** 1. Native platform capability · **Option id:** `native-svg-accessible-name`

A meaningful SVG needs a programmatic name and role; a decorative SVG must be hidden from the accessibility tree. Inline SVG needs explicit handling because it is not an img.

**Applies to:** Platforms: web; Dependency: html-svg (platform)

**Compatibility:** Confirmed compatibility. SVG title, desc, role, and aria-hidden are supported by current browsers and assistive technologies.

**Verified versions:** current Chromium, current Firefox, current Safari

**Guidance:**

- For a meaningful inline SVG, add role="img" and connect it to a &lt;title&gt; with aria-labelledby, or use aria-label when a visible title is not appropriate.
- Add a &lt;desc&gt; when a short name is not enough, and connect it with aria-labelledby or aria-describedby.
- For a decorative SVG, add aria-hidden="true" and focusable="false" so it is not announced or focusable in older browsers.
- Do not put a title on a decorative SVG and then also mark it aria-hidden; choose one consistent treatment.
- For an SVG used as an image source, use the img element's alt instead of an internal title.
- Give interactive SVG controls real focus, role, name, and state, or use native HTML controls instead.

**Sources:** [&lt;title&gt; — the SVG accessible name element](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/title); [&lt;desc&gt; SVG element](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/desc); [ARIA10: Using aria-labelledby to provide a text alternative for non-text content](https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA10)

**Known limitations:**

- SVG accessibility support and announcement order vary by browser and screen reader.
- Nested SVGs and SVGs inside shadow DOM need explicit testing.
- Decorative treatment must be consistent across icon systems.

**Option evidence:** source-reviewed; last verified 2026-12-08.

### Repair the project's image or icon component

**Strategy:** 2. Existing project component · **Option id:** `existing-project-image-component`

When a shared image, figure, or icon component produces the barrier, correct its alt-text and decorative behavior once so every use inherits the fix.

**Applies to:** Technology-agnostic; applicability is decided from project context.

**Compatibility:** Potential compatibility. Applicability depends on the project's existing image components, which the catalogue cannot inspect.

**Guidance:**

- Find the shared image, figure, icon, and logo components.
- Make alt text a required decision rather than an optional prop, or require an explicit decorative flag.
- Hide decorative icons by default and expose a semantic label only when the icon conveys meaning.
- Require a long-description slot for complex images.
- Add a fixture or story for informative, decorative, functional, and complex images.

**Sources:** The project's existing image and icon components

**Known limitations:**

- The catalogue cannot verify the component API or its consumers.
- A shared change can affect many images and needs content review.

**Option evidence:** proposed; no verification date recorded.

### Use the USWDS icon component

**Strategy:** 3. Installed framework or design system component · **Option id:** `uswds-icon`

USWDS documents icon usage, including decorative and meaningful icons, for projects already using the design system.

**Applies to:** Platforms: web; Design system: uswds (version not specified)

**Compatibility:** Potential compatibility. Applies only to projects already using USWDS.

**Guidance:**

- Use the documented icon markup and decorative treatment rather than copying an SVG without a name or hiding decision.
- For a meaningful icon, provide the documented accessible name and ensure any visual meaning is also in text.
- For a decorative icon, hide it consistently so it is not announced.
- Do not rely on the icon alone for status or required-state meaning.

**Sources:** [USWDS Icon](https://designsystem.digital.gov/components/icon/)

**Required dependencies (not installed automatically):**

- `@uswds/uswds` (runtime) — Only appropriate when USWDS is already the project's design system.

**Known limitations:**

- Icon documentation does not decide the meaning or alternative text for the project's content.
- The catalogue has not independently tested the component.

**Option evidence:** source-reviewed; last verified 2026-12-08; licence SEE LICENSE IN LICENSE.md.

## Approaches to avoid

- Using the filename as alt text.
- Writing alt="image", alt="photo", alt="logo", or alt="icon" without the purpose.
- Adding alt text to a purely decorative spacer or flourish.
- Repeating the adjacent caption verbatim in alt.
- Embedding headings, instructions, or data tables in an image.
- Adding role="img" to an inline SVG without a name.
- Leaving a decorative SVG focusable and announced.
- Describing the icon's shape, such as "red triangle", instead of the status it represents.
- Treating an axe image-alt pass as proof that the alternative is useful.

## How to verify a repair

Verification is layered. A passing automated result is evidence about the rules that ran; it is not a conformance result. Record what was not tested.

### Automated

- axe-core / `image-alt` — Run on every page template, including images loaded conditionally.
- axe-core / `svg-img-alt` — Run where SVG has role="img" or an equivalent graphics role.
- axe-core / `role-img-alt` — Run where role="img" is used on non-img elements.
- axe-core / `object-alt` — Run where object elements render non-text content.

### Behavioural

- Inspect the accessibility tree and assert informative images expose the intended name and decorative images are absent.
- Assert functional images describe the action or destination, not the graphic.
- Assert complex images link to or sit beside a long description.
- Assert icon-only meaning is also present as text.

### Assistive technology

- Verify image alternatives and decorative suppression with at least one supported screen reader.
- Verify inline SVG names and roles, and confirm decorative SVGs are skipped.
- Verify complex-image descriptions can be reached and are associated with the image.

### Manual

- Confirm each alternative serves the same purpose in context.
- Confirm decorative and redundant images are consistently hidden.
- Confirm complex images convey the same information through a structured alternative.
- Confirm images remain understandable at 200% zoom and in forced-colors mode.

### Evidence to record

- Record the image type tested: informative, decorative, functional, complex, or image of text.
- Record the screen reader, browser, and operating system used.
- Record any image whose alternative required subject-matter judgement and who approved it.

## Going beyond AA

WCAG 2.2 Level AA is the baseline. The following Level AAA criteria are opportunities, not AA obligations. Implementing one or more does not establish Level AAA conformance.

### 1.4.9 — Images of Text (No Exception)

Use real text rather than images of text, including for logos where a scalable text alternative can preserve the brand.

**Assessment:** automated partial; manual required. **Status:** opportunity.

### 1.4.6 — Contrast (Enhanced)

When text appears in an image that cannot be replaced, offer a version with enhanced contrast for prefers-contrast: more, for example with a picture source.

**Assessment:** automated partial; manual recommended. **Status:** opportunity.

## Upstream contribution opportunities

A merged or closed upstream item is not resolution. Resolution requires the supported release to be adopted and the user-facing behaviour to be retested.

- **icon-library-alt-upstream** — If an icon library cannot distinguish decorative from meaningful icons, contribute a documented decorative mode or an accessible-name API rather than hiding icons ad hoc in every product.
 (owner: The icon library maintainer; status: identified)
- **cms-alt-field-upstream** — If a content management field makes alternative text optional for informative images, contribute a required-alt or decorative-decision behavior to the field or module.
 (owner: The CMS or module maintainer; status: identified)

## Evidence and sources

Sources are listed for provenance. They are not reproduced. `ai_scraping` records the source policy observed; `not-recorded` does not mean permission was granted.

- [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/) — W3C; type: standard; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [&lt;img&gt; HTML image embed element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img) — MDN Web Docs; type: specification; AI scraping: allowed; licence: CC BY-SA 2.5; last verified: 2026-12-08
- [&lt;title&gt; — the SVG accessible name element](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/title) — MDN Web Docs; type: specification; AI scraping: allowed; licence: CC BY-SA 2.5; last verified: 2026-12-08
- [&lt;desc&gt; SVG element](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/desc) — MDN Web Docs; type: specification; AI scraping: allowed; licence: CC BY-SA 2.5; last verified: 2026-12-08
- [H37: Using alt attributes on img elements](https://www.w3.org/WAI/WCAG22/Techniques/html/H37) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [H67: Using null alt text and no title attribute on img elements for images that assistive technology should ignore](https://www.w3.org/WAI/WCAG22/Techniques/html/H67) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [G94: Providing short text alternative for non-text content that serves the same purpose and presents the same information as the non-text content](https://www.w3.org/WAI/WCAG22/Techniques/general/G94) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [G95: Providing short text alternatives that provide a brief description of the non-text content](https://www.w3.org/WAI/WCAG22/Techniques/general/G95) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [ARIA10: Using aria-labelledby to provide a text alternative for non-text content](https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA10) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [F30: Failure of Success Criteria 1.1.1 and 1.2.1 due to using text alternatives that are not alternatives (e.g., filenames or placeholder text)](https://www.w3.org/WAI/WCAG22/Techniques/failures/F30) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [F39: Failure of Success Criterion 1.1.1 due to providing a text alternative that is not null for images that should be ignored by assistive technology](https://www.w3.org/WAI/WCAG22/Techniques/failures/F39) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [F65: Failure of Success Criterion 1.1.1 due to omitting the alt attribute or text alternative on img elements, area elements, and input elements of type image](https://www.w3.org/WAI/WCAG22/Techniques/failures/F65) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [USWDS Icon](https://designsystem.digital.gov/components/icon/) — U.S. Web Design System; type: design-system; AI scraping: allowed; licence: SEE LICENSE IN LICENSE.md; last verified: 2026-12-08
- The project's existing image and icon components — This project; type: project-internal; AI scraping: not-recorded; licence: not recorded; last verified: not verified

### Stable relationships

- `addresses` → `wcag:1.1.1` (exact)
- `addresses` → `wcag:1.4.5` (partial)
- `detected-by` → `axe-core:image-alt` (partial)
- `detected-by` → `axe-core:svg-img-alt` (partial)
- `informed-by` → `w3c-technique:H37` (exact)
- `informed-by` → `w3c-technique:H67` (exact)
- `verified-by` → `behavioral:image-name-and-role` (partial)
- `enhancement` → `wcag:1.4.9` (contextual)

## Known assessment gaps

- Automated image alternative rule expectations were executed on 2026-12-08 with axe-core 4.11.1 in headless Chromium. Accessibility-tree behavior with a screen reader and the quality of the alternatives were not exercised.
- No assistive-technology testing was performed for this record.
- Automated rules cannot judge whether alternative text is accurate, useful, or appropriate for the image's context.
- Complex images and icons that convey data require subject-matter review and a structured alternative.
- The catalogue does not evaluate images supplied by a CMS or user uploads, which may bypass component-level controls.

<details markdown="1">
<summary>Record metadata</summary>

- Record id: `images-and-svg`
- Schema version: `1.0`
- Review status: source-reviewed
- Last verified: 2026-12-08
- Review notes: External source URLs and axe rule identifiers were checked on 2026-12-08. WCAG mappings were checked against the WCAG 2.2 Recommendation. Automated image alternative fixture checks were executed on 2026-12-08 with axe-core 4.11.1 in headless Chromium. No assistive-technology testing was performed, so the record is not marked fixture-tested or assistive-technology-tested.

- Canonical YAML: [images-and-svg.yaml](../data/images-and-svg.yaml)
- Full catalogue: [catalogue.json](../generated/repair-patterns/catalogue.json)
- Compact index: [index.json](../generated/repair-patterns/index.json)

</details>
