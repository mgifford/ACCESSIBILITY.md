---
title: "Repair pattern: Buttons"
description: "A button triggers an action. The common barriers are a missing accessible name, a control that only responds to a pointer, an element that looks like a button but has the semantics of something else, and a toggle whose state is never exposed."
---

# Buttons

> **Review status:** source-reviewed · **Last verified:** 2026-12-08 · **Pattern id:** `buttons`

A button triggers an action. The common barriers are a missing accessible name, a control that only responds to a pointer, an element that looks like a button but has the semantics of something else, and a toggle whose state is never exposed.

**Scope:** Native buttons, input buttons, ARIA buttons, icon-only buttons, toggle buttons, and submit buttons. Buttons rendered by a framework or design system, including their disabled and loading states.

**Out of scope:** Links that navigate to a URL; those are covered by the navigation and link guidance. Menu items, tabs, and disclosure controls that have their own composite-widget behavior. Pointer target size, which is covered by the target-size pattern.

## What users experience

### The button has no accessible name

**Barrier id:** `button-no-accessible-name`

A button contains only an icon, an image, or an ambiguous symbol, or its text is hidden from the accessibility tree, so no programmatic name is available.

**User impact:** Screen reader and speech input users cannot identify the action. Speech users cannot activate the control by saying its visible label because there is no usable label.

**Related WCAG:** [4.1.2 Name, Role, Value](https://www.w3.org/TR/WCAG22/#name-role-value) (Level A); [1.1.1 Non-text Content](https://www.w3.org/TR/WCAG22/#non-text-content) (Level A)

### The button does not respond to the keyboard

**Barrier id:** `button-not-keyboard-operable`

The control is a link, div, or span with a click handler, or a custom widget that handles only pointer events.

**User impact:** Keyboard-only users cannot perform the action, and screen reader users may hear a link or generic text instead of a button.

**Related WCAG:** [2.1.1 Keyboard](https://www.w3.org/TR/WCAG22/#keyboard) (Level A); [4.1.2 Name, Role, Value](https://www.w3.org/TR/WCAG22/#name-role-value) (Level A)

### The control announces the wrong role

**Barrier id:** `button-wrong-semantics`

A div or span is given role="button" without keyboard behavior, or a link is used for an in-page action so it announces "link" and offers link commands.

**User impact:** Users receive incorrect expectations about what the control does and how to operate it. Screen reader users may miss the control in a button list or invoke browser link behavior unintentionally.

**Related WCAG:** [1.3.1 Info and Relationships](https://www.w3.org/TR/WCAG22/#info-and-relationships) (Level A); [4.1.2 Name, Role, Value](https://www.w3.org/TR/WCAG22/#name-role-value) (Level A)

### The accessible name does not contain the visible label

**Barrier id:** `button-label-mismatch`

An aria-label overrides visible text with different words, or an icon button's visible tooltip is not part of its name.

**User impact:** Speech input users cannot activate the control using the words they see, and everyone sees one label but hears another.

**Related WCAG:** [2.5.3 Label in Name](https://www.w3.org/TR/WCAG22/#label-in-name) (Level A); [4.1.2 Name, Role, Value](https://www.w3.org/TR/WCAG22/#name-role-value) (Level A)

### A toggle button does not expose its state

**Barrier id:** `button-toggle-state-missing`

A button toggles between pressed and unpressed, or expands and collapses, without aria-pressed, aria-expanded, or an equivalent programmatically determinable state.

**User impact:** Screen reader users cannot tell whether the setting is on or off, or whether a disclosure is open or closed, and may repeat an action unnecessarily.

**Related WCAG:** [4.1.2 Name, Role, Value](https://www.w3.org/TR/WCAG22/#name-role-value) (Level A); [1.3.1 Info and Relationships](https://www.w3.org/TR/WCAG22/#info-and-relationships) (Level A)

### Disabled or busy state is not communicated

**Barrier id:** `button-disabled-unclear`

A button is visually unavailable or changes to a loading state without a programmatically determinable disabled or busy state, or without any explanation of why the action is unavailable.

**User impact:** Users may repeatedly activate a control that does nothing, or may not understand why the primary action is unavailable.

**Related WCAG:** [4.1.2 Name, Role, Value](https://www.w3.org/TR/WCAG22/#name-role-value) (Level A); [3.3.1 Error Identification](https://www.w3.org/TR/WCAG22/#error-identification) (Level A)

## Requirements and detection

### WCAG success criteria

- [4.1.2 Name, Role, Value](https://www.w3.org/TR/WCAG22/#name-role-value) (Level A) — relationship: **primary**. The button's name, role, and state must be programmatically determinable.
- [2.1.1 Keyboard](https://www.w3.org/TR/WCAG22/#keyboard) (Level A) — relationship: **primary**. Every button action must be operable through a keyboard interface.
- [1.3.1 Info and Relationships](https://www.w3.org/TR/WCAG22/#info-and-relationships) (Level A) — relationship: **relevant**. The control must use semantics that match its function and expose relationships to its label.
- [1.1.1 Non-text Content](https://www.w3.org/TR/WCAG22/#non-text-content) (Level A) — relationship: **contextual**. An icon-only button needs a text alternative for its meaning, not a description of the icon.
- [2.5.3 Label in Name](https://www.w3.org/TR/WCAG22/#label-in-name) (Level A) — relationship: **relevant**. The accessible name must contain the visible label text.
- [3.3.1 Error Identification](https://www.w3.org/TR/WCAG22/#error-identification) (Level A) — relationship: **contextual**. When a disabled action blocks progress, the reason must be identifiable.
- [2.4.7 Focus Visible](https://www.w3.org/TR/WCAG22/#focus-visible) (Level AA) — relationship: **relevant**. Keyboard focus on the button must be visible.

### W3C techniques

- [H91: Using HTML form controls and links](https://www.w3.org/WAI/WCAG22/Techniques/html/H91)
- [G108: Using markup features to expose the name and role, allow user-settable properties to be directly set, and provide notification of changes](https://www.w3.org/WAI/WCAG22/Techniques/general/G108)
- [F68: Failure of Success Criterion 4.1.2 due to a user interface control not having a programmatically determined name](https://www.w3.org/WAI/WCAG22/Techniques/failures/F68)
- [F111: Failure of Success Criteria 1.3.1, 2.5.3, and 4.1.2 due to a control with visible label text but no accessible name](https://www.w3.org/WAI/WCAG22/Techniques/failures/F111)
- [F96: Failure due to the accessible name not containing the visible label text](https://www.w3.org/WAI/WCAG22/Techniques/failures/F96)

### Automated rules

- **axe-core / `button-name`** — [rule documentation](https://dequeuniversity.com/rules/axe/4.11/button-name)
  - Limitation: Detects buttons with no discernible text. It cannot judge whether the name is meaningful or whether it matches the visible label.

  - Barriers this rule can detect: `button-no-accessible-name`
- **axe-core / `aria-command-name`** — [rule documentation](https://dequeuniversity.com/rules/axe/4.11/aria-command-name)
  - Limitation: Applies to ARIA buttons, links, and menuitems. It does not test keyboard activation or visual focus.

  - Barriers this rule can detect: `button-no-accessible-name`
- **axe-core / `nested-interactive`** — [rule documentation](https://dequeuniversity.com/rules/axe/4.11/nested-interactive)
  - Limitation: Detects focusable elements nested inside interactive controls. It does not detect a div button that has no nested interactive content.

  - Barriers this rule can detect: `button-wrong-semantics`
- **axe-core / `aria-valid-attr-value`** — [rule documentation](https://dequeuniversity.com/rules/axe/4.11/aria-valid-attr-value)
  - Limitation: Can detect an invalid aria-pressed or aria-expanded value. It cannot detect a toggle button that omits the state attribute entirely.

  - Barriers this rule can detect: `button-toggle-state-missing`
- **axe-core / `aria-required-attr`** — [rule documentation](https://dequeuniversity.com/rules/axe/4.11/aria-required-attr)
  - Limitation: Detects missing required attributes for roles that require them. A plain button with no toggle state has no required ARIA attribute, so this rule does not cover that case.

  - Barriers this rule can detect: `button-toggle-state-missing`

> A rule pass means only that the rule did not detect a violation in the tested state. It does not establish WCAG conformance.

### Behavioural checks

- **button-keyboard-activation** (documented-only) — Focus the button with Tab, activate it with both Enter and Space, and confirm the documented action occurs exactly once.

  - Expected: Enter and Space both activate the button.
  - Fixture: [fixtures/buttons/accessible-name.html](../fixtures/buttons/accessible-name.html)
- **button-toggle-state** (documented-only) — Activate a toggle button and confirm the exposed state changes and is announced.

  - Expected: aria-pressed or aria-expanded changes with the visual state.
  - Fixture: [fixtures/buttons/accessible-name.html](../fixtures/buttons/accessible-name.html)
- **button-focus-visible** (documented-only) — Tab to the button and confirm a visible focus indicator that is not obscured by sticky content.

  - Expected: A visible focus indicator is present.
  - Fixture: [fixtures/buttons/accessible-name.html](../fixtures/buttons/accessible-name.html)

### Assistive technology checks

- **button-announcement** — With a supported screen reader, navigate to each button and confirm the name, role, and state are announced as expected.
 (voiceover, nvda)
  - Expected: The screen reader announces a button, its name, and its pressed or disabled state when applicable.
- **button-speech-activation** — With speech recognition, attempt to activate a button using its visible label and confirm the visible label is a usable command.
 (other)
  - Environment: Record the speech recognition product and version. This check is not performed by the screen reader automation tools used elsewhere in this catalogue.

### Manual checks

- Confirm the action occurs for keyboard, pointer, and assistive-technology activation.
- Confirm the visible label and accessible name agree.
- Confirm the disabled state is visually distinct and has a discoverable explanation when the action is blocked.
- Confirm the loading state does not steal focus or cause duplicate submission.

## Recommended solutions

Options are listed in the repository's preferred repair hierarchy: native platform first, then existing project and installed framework capabilities, then upstream fixes, established patterns, and finally a new implementation.

### Use a native button element

**Strategy:** 1. Native platform capability · **Option id:** `native-button-element`

A &lt;button&gt; provides the correct role, keyboard activation for Enter and Space, disabled semantics, and form submission behavior without custom ARIA or script.

**Applies to:** Platforms: web; Dependency: html-button-element (platform)

**Compatibility:** Confirmed compatibility. Native button semantics and keyboard activation are provided by current browsers and do not require a dependency.

**Verified versions:** current Chromium, current Firefox, current Safari

**Guidance:**

- Use &lt;button type="button"&gt; for actions and &lt;button type="submit"&gt; inside a form for submission. Do not rely on the default type in a form.
- Put the visible text inside the button. For icon-only buttons, add visually hidden text that names the action.
- Use aria-label only when no visible text can be provided, and keep the name aligned with any visible tooltip.
- Use the disabled attribute only when the action is genuinely unavailable and the reason is available nearby. Consider aria-disabled plus validation when the control must remain discoverable.
- Use aria-pressed for a toggle button and aria-expanded plus aria-controls for a disclosure button; do not use both for the same state.
- Do not add tabindex="0" or key handlers to a native button.

**Sources:** [&lt;button&gt; HTML button element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button); [H91: Using HTML form controls and links](https://www.w3.org/WAI/WCAG22/Techniques/html/H91); [Button Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/)

**Known limitations:**

- Native buttons have browser-specific default styling that the project may need to reset without removing focus indication.
- A disabled native button is not focusable, so a reason for the disabled state must be available elsewhere.
- The accessible name still depends on the author providing text or a text alternative.

**Option evidence:** source-reviewed; last verified 2026-12-08.

### Repair the button component the project already uses

**Strategy:** 2. Existing project component · **Option id:** `existing-project-button`

If the project has a shared button component, correct its name, state, and keyboard behavior once rather than creating one-off fixes or adding a new component library.

**Applies to:** Technology-agnostic; applicability is decided from project context.

**Compatibility:** Potential compatibility. Applicability depends on the project's existing component inventory, which the catalogue cannot inspect.

**Guidance:**

- Find the shared button component and every caller that supplies an icon-only label or toggle state.
- Make the component require a label or an explicit decorative icon, rather than defaulting to an empty button.
- Expose toggle state through a documented prop that maps to aria-pressed or aria-expanded.
- Verify disabled and loading behavior in the shared component and in at least one caller.
- If the component comes from a dependency, prefer an upstream fix and record any temporary local divergence.

**Sources:** The project's existing button component

**Known limitations:**

- The catalogue cannot verify the component API or its callers.
- A shared component change can affect unrelated screens and needs regression coverage.

**Option evidence:** proposed; no verification date recorded.

### Use the GOV.UK Design System button

**Strategy:** 3. Installed framework or design system component · **Option id:** `govuk-button`

The GOV.UK Design System documents button and start-button markup for projects already using GOV.UK Frontend.

**Applies to:** Platforms: web; Design system: govuk (version not specified)

**Compatibility:** Potential compatibility. Applies only to projects already using GOV.UK Frontend.

**Guidance:**

- Use the documented button macro or markup instead of a link styled as a button.
- Keep the visible label as the accessible name; do not replace it with an aria-label.
- Use the documented disabled and prevent-double-click behavior only after confirming the user can understand why the action is unavailable.

**Sources:** [GOV.UK Design System Button](https://design-system.service.gov.uk/components/button/)

**Required dependencies (not installed automatically):**

- `govuk-frontend` (runtime) — Only appropriate when GOV.UK Frontend is already the project's design system.

**Known limitations:**

- Documentation is not an independent accessibility assessment.
- The project remains responsible for its labels, actions, and disabled-state explanations.

**Option evidence:** source-reviewed; last verified 2026-12-08; licence MIT.

### Use the React Aria Components Button

**Strategy:** 3. Installed framework or design system component · **Option id:** `react-aria-button`

React Aria Components provides a button with documented press, focus, disabled, and toggle behavior for React applications already using React Aria.

**Applies to:** Platforms: web; Framework: react (version not specified); Dependency: react-aria-components (runtime)

**Compatibility:** Potential compatibility. Applies only when React and react-aria-components are already in use.

**Guidance:**

- Confirm react-aria-components is already an accepted dependency before adopting it for this fix.
- Provide visible text as the child; use the documented aria-label only for icon-only cases.
- Use the documented toggle or pressed API rather than setting ARIA attributes manually.
- Verify the rendered button in the project's own theme and focus styles.

**Sources:** [React Aria Button](https://react-aria.adobe.com/Button)

**Required dependencies (not installed automatically):**

- `react-aria-components` (runtime) — Only appropriate if the project has adopted React Aria or is evaluating it deliberately.

**Known limitations:**

- Adds a runtime dependency and component API.
- Vendor documentation is not an independent test of the project's implementation.
- The catalogue has not tested this component in an application.

**Option evidence:** source-reviewed; last verified 2026-12-08; licence Apache-2.0.

### Use the USWDS button component

**Strategy:** 3. Installed framework or design system component · **Option id:** `uswds-button`

USWDS documents button variants, including secondary, outline, and icon buttons, for projects already using the design system.

**Applies to:** Platforms: web; Design system: uswds (version not specified)

**Compatibility:** Potential compatibility. Applies only to projects already using USWDS.

**Guidance:**

- Use the documented button markup and class names rather than recreating the visual style on a div.
- Provide visible text; for icon buttons, follow the documented accessible-name pattern.
- Do not remove the design system's focus styling without replacing it with an equal or stronger indicator.

**Sources:** [USWDS Button](https://designsystem.digital.gov/components/button/)

**Required dependencies (not installed automatically):**

- `@uswds/uswds` (runtime) — Only appropriate when USWDS is already the project's design system.

**Known limitations:**

- The design system documents component markup but does not test the project's labels or actions.
- The catalogue has not independently tested this component.

**Option evidence:** source-reviewed; last verified 2026-12-08; licence SEE LICENSE IN LICENSE.md.

### Follow the APG button pattern only when a native button is insufficient

**Strategy:** 5. Established external pattern · **Option id:** `apg-button-pattern`

The APG button pattern documents the expected role, name, keyboard activation, and toggle behavior for a custom button.

**Applies to:** Platforms: web

**Compatibility:** Potential compatibility. Applies only when a custom button is genuinely required and can be implemented and tested.

**Guidance:**

- Prefer a native button unless the platform genuinely cannot express the required behavior.
- If a custom element is required, expose role="button", a name, and the relevant state, and implement Enter and Space activation.
- Do not add role="button" to a link that navigates; use a link for navigation and a button for actions.
- Test the custom element with a keyboard and a screen reader.

**Sources:** [Button Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/)

**Known limitations:**

- The APG is informative guidance, not a component or a conformance test.
- Custom buttons require ongoing maintenance to preserve keyboard and state behavior.

**Option evidence:** source-reviewed; last verified 2026-12-08; licence W3C Document License.

## Approaches to avoid

- Putting role="button" and tabindex="0" on a div and handling only click events.
- Using an anchor with href="#" for an action that does not navigate.
- Replacing visible button text with an aria-label that says something different.
- Using an icon's name, such as "gear" or "chevron", as the accessible name instead of the action.
- Using aria-pressed and aria-expanded together for one toggle state.
- Removing the focus outline without providing an equally visible indicator.
- Disabling a submit button with no explanation of the missing requirement.

## Preference applicability

Button meaning must survive colour scheme, contrast, forced colours and pointer capability. Labels, pressed state and a visible boundary carry the meaning; colour and hover are supplementary.

**Evidence level:** implemented. This is not a conformance result.

**Media features and user mechanisms:** `prefers-color-scheme`, `prefers-contrast`, `forced-colors`, `pointer`, `any-pointer`, `hover`, `any-hover`

**Semantic token relationships:** `--button`, `--button-text`, `--button-border`, `--target-size`, `--selected-weight`

### Project policy

- Keep a 44 pixel target for new or frequently used buttons where practical.
- Do not remove the visible boundary or label when contrast preferences change.
- Explain why a button is disabled rather than relying on a faded appearance.

### Non-colour cues that must remain

- Visible text label.
- aria-pressed state.
- Border and shape.

### Preference-specific verification

- Test default, hover, focus, active, pressed and disabled states in each theme.
- Confirm the button remains operable without hover and in forced colours.
- Confirm the accessible name matches the visible label.

### Applicable AAA opportunities (not AA requirements)

- Meet SC 2.5.5 target size and strengthen pressed-state typography through shared affordance tokens.

### Limitations

- Target-size exceptions in SC 2.5.8 still require a documented decision.

**Laboratory example:** [Preference laboratory](../../preferences/lab/index.html)

## How to verify a repair

Verification is layered. A passing automated result is evidence about the rules that ran; it is not a conformance result. Record what was not tested.

### Automated

- axe-core / `button-name` — Run on the rendered page, including dialogs and expanded menus.
- axe-core / `aria-command-name` — Run when the page uses ARIA buttons or menuitems.
- axe-core / `aria-valid-attr-value` — Check toggle state values where aria-pressed or aria-expanded is used.

### Behavioural

- Tab to each button and confirm a visible focus indicator.
- Activate each button with Enter and with Space and confirm the action occurs once.
- For toggle buttons, confirm the exposed state changes and matches the visual state.
- For disabled or loading buttons, confirm the state is communicated and the action is not silently discarded.

### Assistive technology

- Verify each button's name, role, and state with at least one supported screen reader.
- Verify toggle and expanded states are announced after activation.
- Verify icon-only buttons announce the action, not the icon.

### Manual

- Confirm the visible label and accessible name agree.
- Confirm the action is appropriate for a button rather than a link.
- Confirm disabled and loading states are understandable without relying on color alone.
- Confirm the button remains usable at 200% zoom and with increased text spacing.

### Evidence to record

- Record the button states tested, including disabled, loading, toggled, and error states.
- Record the screen reader, browser, and operating system for assistive-technology checks.
- Treat a clean automated result as evidence about the tested rules only.

## Going beyond AA

WCAG 2.2 Level AA is the baseline. The following Level AAA criteria are opportunities, not AA obligations. Implementing one or more does not establish Level AAA conformance.

### 2.5.5 — Target Size (Enhanced)

Provide pointer targets at least 44 by 44 CSS pixels for frequently used controls, accounting for the criterion's documented exceptions.

**Assessment:** automated partial; manual required. **Status:** opportunity.

The AA requirement is 2.5.8; this is an enhanced target, not a substitute for it.

### 2.4.13 — Focus Appearance

Prefer a focus indicator with strong contrast and sufficient area rather than a thin default outline.

**Assessment:** automated none; manual required. **Status:** opportunity.

### 1.4.6 — Contrast (Enhanced)

With prefers-contrast: more, use enhanced text contrast for button labels, including secondary and outline variants.

**Assessment:** automated partial; manual recommended. **Status:** opportunity.

## Upstream contribution opportunities

A merged or closed upstream item is not resolution. Resolution requires the supported release to be adopted and the user-facing behaviour to be retested.

- **design-system-button-label** — If a design system button cannot accept visible text or cannot expose a toggle state, contribute a documented composition or a component fix rather than overriding it in every product.
 (owner: The design system maintainer; status: identified)

## Evidence and sources

Sources are listed for provenance. They are not reproduced. `ai_scraping` records the source policy observed; `not-recorded` does not mean permission was granted.

- [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/) — W3C; type: standard; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [H91: Using HTML form controls and links](https://www.w3.org/WAI/WCAG22/Techniques/html/H91) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [&lt;button&gt; HTML button element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button) — MDN Web Docs; type: specification; AI scraping: allowed; licence: CC BY-SA 2.5; last verified: 2026-12-08
- [Button Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/) — W3C WAI; type: authoring-practice; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- The project's existing button component — This project; type: project-internal; AI scraping: not-recorded; licence: not recorded; last verified: not verified
- [React Aria Button](https://react-aria.adobe.com/Button) — Adobe; type: component-documentation; AI scraping: restricted; licence: Apache-2.0; last verified: 2026-12-08
- [USWDS Button](https://designsystem.digital.gov/components/button/) — U.S. Web Design System; type: design-system; AI scraping: allowed; licence: SEE LICENSE IN LICENSE.md; last verified: 2026-12-08
- [GOV.UK Design System Button](https://design-system.service.gov.uk/components/button/) — GOV.UK; type: design-system; AI scraping: allowed; licence: MIT; last verified: 2026-12-08

### Stable relationships

- `addresses` → `wcag:4.1.2` (exact)
- `addresses` → `wcag:2.1.1` (exact)
- `detected-by` → `axe-core:button-name` (partial)
- `detected-by` → `axe-core:aria-command-name` (partial)
- `informed-by` → `w3c-technique:H91` (contextual)
- `informed-by` → `w3c-apg:button` (contextual)
- `verified-by` → `behavioral:button-keyboard-activation` (exact)
- `enhancement` → `wcag:2.5.5` (contextual)

## Known assessment gaps

- Automated fixture checks for the button naming rules were executed on 2026-12-08 with axe-core 4.11.1 in headless Chromium; keyboard activation and focus behavior were not exercised by those checks.
- No assistive-technology or speech-recognition testing was performed for this record.
- Framework and design-system options were reviewed from vendor documentation only.
- Automated rules cannot judge whether a button name is meaningful, whether it matches a visible label, or whether an action should have been a link.
- Disabled-state explanations are content decisions that require human review.

<details markdown="1">
<summary>Record metadata</summary>

- Record id: `buttons`
- Schema version: `1.0`
- Review status: source-reviewed
- Last verified: 2026-12-08
- Review notes: External source URLs and axe rule identifiers were checked on 2026-12-08. WCAG mappings were checked against the WCAG 2.2 Recommendation. Automated fixture checks were executed on 2026-12-08 with axe-core 4.11.1 in headless Chromium. No assistive-technology testing was performed, so the record is not marked assistive-technology-tested. It is not marked fixture-tested because only the documented rule expectations, not every interaction state, were executed.

- Canonical YAML: [buttons.yaml](../data/buttons.yaml)
- Full catalogue: [catalogue.json](../generated/repair-patterns/catalogue.json)
- Compact index: [index.json](../generated/repair-patterns/index.json)

</details>
