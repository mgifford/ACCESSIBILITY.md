---
title: "Repair pattern: Dialogs and modal overlays"
description: "A dialog is a temporary surface that asks for attention or input. The barrier is rarely 'the dialog looks wrong': it is that assistive technology cannot identify the surface, keyboard focus stays behind it, the background remains operable, or focus is lost when the dialog closes."
---

# Dialogs and modal overlays

> **Review status:** source-reviewed · **Last verified:** 2026-12-08 · **Pattern id:** `dialogs`

A dialog is a temporary surface that asks for attention or input. The barrier is rarely "the dialog looks wrong": it is that assistive technology cannot identify the surface, keyboard focus stays behind it, the background remains operable, or focus is lost when the dialog closes.

**Scope:** Modal and non-modal dialogs that interrupt or overlay page content. Alert dialogs that communicate an urgent message or required decision. Native &lt;dialog&gt; elements, framework dialog components, and platform dialog APIs.

**Out of scope:** Tooltips, popovers, and non-modal menus that do not take focus. Full-page navigation that replaces the current view. Native operating-system permission prompts outside the page.

## What users experience

### The dialog has no accessible name

**Barrier id:** `dialog-unnamed`

A dialog opens without a programmatically determined name, so a screen reader announces only "dialog" or nothing that identifies its purpose.

**User impact:** Screen reader users cannot tell which dialog opened, why it opened, or whether it is the surface they expected. Users may dismiss a required confirmation or interact with the wrong overlay.

**Related WCAG:** [4.1.2 Name, Role, Value](https://www.w3.org/TR/WCAG22/#name-role-value) (Level A); [1.3.1 Info and Relationships](https://www.w3.org/TR/WCAG22/#info-and-relationships) (Level A)

### Focus stays behind the dialog

**Barrier id:** `dialog-focus-not-moved`

Opening the dialog does not move focus into it, so keyboard and screen reader users continue interacting with the obscured page.

**User impact:** Keyboard users tab through content they cannot see. Screen reader users may never discover the dialog, and may submit or change background content unintentionally.

**Related WCAG:** [2.4.3 Focus Order](https://www.w3.org/TR/WCAG22/#focus-order) (Level A); [2.1.1 Keyboard](https://www.w3.org/TR/WCAG22/#keyboard) (Level A)

### Background content remains reachable while the dialog is modal

**Barrier id:** `dialog-background-operable`

The dialog is presented as modal but the rest of the page is still in the tab order or the accessibility tree.

**User impact:** Users can move into hidden content, lose their place, and operate controls that should be unavailable until the dialog is resolved.

**Related WCAG:** [2.4.3 Focus Order](https://www.w3.org/TR/WCAG22/#focus-order) (Level A); [4.1.2 Name, Role, Value](https://www.w3.org/TR/WCAG22/#name-role-value) (Level A)

### The dialog cannot be dismissed with the keyboard

**Barrier id:** `dialog-no-escape`

Focus is trapped in the dialog with no documented keyboard mechanism to close it, or Escape is intercepted without an alternative.

**User impact:** Keyboard-only users can become stuck and cannot return to the task. This is a keyboard trap, not merely an inconvenience.

**Related WCAG:** [2.1.2 No Keyboard Trap](https://www.w3.org/TR/WCAG22/#no-keyboard-trap) (Level A); [2.1.1 Keyboard](https://www.w3.org/TR/WCAG22/#keyboard) (Level A)

### Focus is not restored to the invoking control

**Barrier id:** `dialog-focus-not-restored`

Closing the dialog leaves focus on the document body or in an unrelated place instead of returning it to the control that opened the dialog.

**User impact:** Keyboard and screen reader users lose their position and must navigate from the top of the page to resume the task.

**Related WCAG:** [2.4.3 Focus Order](https://www.w3.org/TR/WCAG22/#focus-order) (Level A)

### The visible heading and accessible name do not explain the purpose

**Barrier id:** `dialog-purpose-unclear`

The dialog has a name such as "Dialog" or "Information", or the name does not match the visible heading, so the name does not communicate why the dialog appeared.

**User impact:** Users with cognitive disabilities and screen reader users cannot decide what the dialog is for, what will happen, or which action is safe.

**Related WCAG:** [4.1.2 Name, Role, Value](https://www.w3.org/TR/WCAG22/#name-role-value) (Level A); [2.4.6 Headings and Labels](https://www.w3.org/TR/WCAG22/#headings-and-labels) (Level AA)

## Requirements and detection

### WCAG success criteria

- [4.1.2 Name, Role, Value](https://www.w3.org/TR/WCAG22/#name-role-value) (Level A) — relationship: **primary**. The dialog must expose a name, role, and state. A name is required for every dialog, including alert dialogs.

- [2.4.3 Focus Order](https://www.w3.org/TR/WCAG22/#focus-order) (Level A) — relationship: **primary**. Focus order must follow a sequence that preserves meaning and operability when focus moves into and out of the dialog.

- [2.1.1 Keyboard](https://www.w3.org/TR/WCAG22/#keyboard) (Level A) — relationship: **relevant**. Dialog controls and the mechanism used to open and close the dialog must be keyboard operable.

- [2.1.2 No Keyboard Trap](https://www.w3.org/TR/WCAG22/#no-keyboard-trap) (Level A) — relationship: **primary**. A modal dialog may contain focus, but the user must be able to move away using a documented mechanism such as Escape or a Close control.

- [1.3.1 Info and Relationships](https://www.w3.org/TR/WCAG22/#info-and-relationships) (Level A) — relationship: **relevant**. The dialog boundary, heading, and relationships among its content must be programmatically determinable.

- [2.4.6 Headings and Labels](https://www.w3.org/TR/WCAG22/#headings-and-labels) (Level AA) — relationship: **contextual**. The dialog heading must describe its purpose or topic.

- [4.1.3 Status Messages](https://www.w3.org/TR/WCAG22/#status-messages) (Level AA) — relationship: **contextual**. When a dialog reports success, errors, or progress without moving focus, the message must be programmatically determinable.

### W3C techniques

- [H102: Creating modal dialogs with the HTML dialog element](https://www.w3.org/WAI/WCAG22/Techniques/html/H102)
- [F85: Failure of Success Criterion 2.4.3 due to using dialogs or menus that are not adjacent to their trigger control in the sequential navigation order](https://www.w3.org/WAI/WCAG22/Techniques/failures/F85)

### Automated rules

- **axe-core / `aria-dialog-name`** — [rule documentation](https://dequeuniversity.com/rules/axe/4.11/aria-dialog-name)
  - Limitation: The rule checks that an ARIA dialog or alertdialog node has an accessible name. It does not evaluate whether the name is meaningful, whether focus moves into the dialog, or whether the background is inert.

  - Barriers this rule can detect: `dialog-unnamed`
- **axe-core / `aria-hidden-focus`** — [rule documentation](https://dequeuniversity.com/rules/axe/4.11/aria-hidden-focus)
  - Limitation: This rule detects focusable content inside an aria-hidden subtree. It does not detect background content that remains reachable because the dialog implementation never hid or made it inert.

  - Barriers this rule can detect: `dialog-background-operable`

> A rule pass means only that the rule did not detect a violation in the tested state. It does not establish WCAG conformance.

### Behavioural checks

- **dialog-open-and-name** (documented-only) — Open the dialog from its trigger and confirm the dialog is visible and exposed with the expected accessible name.

  - Expected: The dialog is visible and its accessible name equals the visible heading.
  - Fixture: [fixtures/dialogs/accessible-name.html](../fixtures/dialogs/accessible-name.html)
- **dialog-focus-entry** (documented-only) — Confirm focus moves into the dialog when it opens, and that the initial focus target is appropriate for the dialog's purpose.

  - Expected: Focus is inside the dialog after it opens.
  - Fixture: [fixtures/dialogs/accessible-name.html](../fixtures/dialogs/accessible-name.html)
- **dialog-focus-containment** (documented-only) — Press Tab and Shift+Tab repeatedly and confirm focus remains within a modal dialog and returns to the first or last control at the boundary.

  - Expected: Focus never moves to background content while the modal is open.
  - Fixture: [fixtures/dialogs/accessible-name.html](../fixtures/dialogs/accessible-name.html)
- **dialog-escape-and-restore** (documented-only) — Press Escape and confirm the dialog closes and focus returns to the control that opened it.

  - Expected: The dialog is no longer visible and the trigger has focus.
  - Fixture: [fixtures/dialogs/accessible-name.html](../fixtures/dialogs/accessible-name.html)

### Assistive technology checks

- **dialog-announcement** — With a supported screen reader, open the dialog and confirm the announcement includes the dialog role, its accessible name, and enough context to understand the purpose.
 (voiceover, nvda)
  - Expected: The screen reader announces a dialog with the visible heading as its name.
  - Environment: Record screen reader, browser, and operating system versions. Do not assert identical speech strings across products or configurations.

- **dialog-reading-order** — Navigate the open dialog by headings and reading commands and confirm the background is not exposed as part of the dialog's reading order.
 (voiceover, nvda)

### Manual checks

- Confirm the dialog name accurately communicates why the dialog appeared.
- Confirm the initial focus target is the most useful starting point and does not land on a destructive action by default.
- Confirm the Close control and Escape both behave as documented for the dialog type.
- Confirm the dialog remains usable under 200% zoom, text spacing overrides, and a 320 CSS-pixel viewport.
- Confirm reduced-motion preferences are respected if the dialog animates.

## Recommended solutions

Options are listed in the repository's preferred repair hierarchy: native platform first, then existing project and installed framework capabilities, then upstream fixes, established patterns, and finally a new implementation.

### Use the native HTML dialog element with showModal()

**Strategy:** 1. Native platform capability · **Option id:** `native-dialog-element`

The &lt;dialog&gt; element provides dialog semantics, modal behavior, Escape handling, and focus restoration in modern browsers. Use it before adding a custom dialog implementation or a dependency.

**Applies to:** Platforms: web; Dependency: html-dialog-element (platform)

**Compatibility:** Confirmed compatibility. Native dialog semantics and showModal() are supported in current Chromium, Firefox, and Safari releases. Older browsers and some embedded webviews require a documented fallback.

**Verified versions:** current Chromium, current Firefox, current Safari

**Known incompatible versions:** legacy browsers without HTMLDialogElement support

**Guidance:**

- Give the dialog an accessible name with aria-labelledby pointing at the dialog's visible heading, or use aria-label only when no visible heading is appropriate.
- Call showModal() for modal dialogs and show() only for intentionally non-modal dialogs.
- Place the initial focus deliberately. Prefer the first meaningful control, or autofocus on a safe control such as a text field or the Close button, depending on the dialog's purpose.
- Do not add a second focus trap around a native modal dialog; the browser provides containment.
- Use the dialog's close event to return focus to the trigger when the native restoration does not match the application's navigation model.
- Keep the dialog content in the DOM only when needed, or use the closed state so hidden content is not exposed.
- Style ::backdrop without removing the default modal behavior.

**Sources:** [&lt;dialog&gt; HTML dialog element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog); [HTML Living Standard: the dialog element](https://html.spec.whatwg.org/multipage/interactive-elements.html#the-dialog-element); [H102: Creating modal dialogs with the HTML dialog element](https://www.w3.org/WAI/WCAG22/Techniques/html/H102); [Dialog (Modal) Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)

**Required dependencies (not installed automatically):**

- `html-dialog-element` (platform) — Provided by the browser; no package installation is required.

**Known limitations:**

- Browser support and focus behavior vary in older browsers and embedded webviews.
- Native focus restoration can be overridden by application routing or by closing the dialog through a path that does not fire close.
- Styling ::backdrop and animating the dialog require explicit CSS and reduced-motion handling.

**Option evidence:** source-reviewed; last verified 2026-12-08.

### Repair the dialog component already used by the project

**Strategy:** 2. Existing project component · **Option id:** `existing-project-dialog`

When the project already has a dialog component or a platform dialog API, correct its naming, focus, and dismissal behavior instead of adding a second dialog implementation.

**Applies to:** Technology-agnostic; applicability is decided from project context.

**Compatibility:** Potential compatibility. Applicability depends on the project's existing component inventory, which the catalogue cannot inspect. The retrieval layer marks this option as potential unless the project supplies evidence.

**Guidance:**

- Locate every dialog implementation and the shared component or helper that renders it.
- Check whether the component accepts a heading or label and whether callers pass a meaningful one.
- Check whether the component manages initial focus, containment, Escape, and focus restoration consistently.
- Correct the shared component when the barrier is systematic, then update callers that relied on the broken behavior.
- Record any temporary local divergence and prefer an upstream fix when the component is maintained outside the project.

**Sources:** The project's existing dialog component or helper

**Known limitations:**

- The catalogue cannot verify the project's component behavior or API.
- A shared component may have callers that depend on its current naming or focus behavior.

**Option evidence:** proposed; no verification date recorded.

### Correct the existing Drupal dialog API integration

**Strategy:** 3. Installed framework or platform API · **Option id:** `drupal-dialog-api`

Drupal core exposes a dialog API and a core dialog implementation. Where a Drupal project already uses it, correct the integration and the caller-provided title, focus, and close behavior instead of adding a second dialog library.

**Applies to:** Platforms: web; Framework: drupal (11.x)

**Compatibility:** Potential compatibility. Applies to Drupal projects that use the core dialog API. The catalogue inspected the Drupal 11.x dialog source, but did not test a Drupal installation or a contributed dialog module.

**Verified versions:** 11.x source inspected

**Guidance:**

- Inspect the project's existing dialog implementation and the Drupal core dialog API before changing markup.
- Provide a meaningful dialog title through the existing API rather than a generic label.
- Verify the project's focus, Escape, and focus-restoration behavior in the rendered page.
- If the defect is in Drupal core or a contributed module, prepare an upstream issue with a reproduction; do not fork the behavior silently.

**Sources:** [Drupal 11.x core dialog JavaScript](https://github.com/drupal/drupal/blob/11.x/core/misc/dialog/dialog.js)

**Required dependencies (not installed automatically):**

- `drupal` (platform) — Drupal core provides the dialog API; contributed modules may replace it.

**Known limitations:**

- Dialog behavior can be replaced by a contributed module, theme, or custom JavaScript.
- The catalogue did not run a Drupal site or verify a specific Drupal release.
- Upstream source inspection is not evidence that a project's dialog is accessible.

**Option evidence:** proposed; no verification date recorded; licence GPL-2.0-or-later.

### Use Radix Primitives Dialog

**Strategy:** 3. Installed framework or design system component · **Option id:** `radix-dialog`

Radix Primitives provides an unstyled, accessible dialog primitive for React applications that already use Radix.

**Applies to:** Platforms: web; Framework: react (version not specified); Dependency: @radix-ui/react-dialog (runtime)

**Compatibility:** Potential compatibility. Applies when the project already uses Radix Primitives. The catalogue did not verify the project's React or Radix versions.

**Guidance:**

- Use the documented Dialog.Root, Trigger, Portal, Overlay, Content, Title, and Description parts.
- Provide a Dialog.Title; do not replace the title with an unconnected aria-label.
- Keep the Dialog.Description when it explains the consequence or required decision.
- Verify Escape, overlay click, and close-button behavior against the documented API and the product's requirements.
- Do not add a competing focus trap or a second dialog library.

**Sources:** [Radix Primitives Dialog](https://www.radix-ui.com/primitives/docs/components/dialog)

**Required dependencies (not installed automatically):**

- `@radix-ui/react-dialog` (runtime) — Only appropriate if Radix Primitives is already an accepted project dependency.

**Known limitations:**

- Unstyled primitives shift styling and content responsibilities to the project.
- The primitive does not choose an appropriate initial focus target for the product's content.
- The catalogue has not independently tested this component in an application.

**Option evidence:** source-reviewed; last verified 2026-12-08; licence MIT.

### Use the React Aria Components dialog or modal

**Strategy:** 3. Installed framework or design system component · **Option id:** `react-aria-dialog`

React Aria Components provides accessible dialog and modal behavior for React applications, including focus management and ARIA semantics.

**Applies to:** Platforms: web; Framework: react (version not specified); Dependency: react-aria-components (runtime)

**Compatibility:** Potential compatibility. The option applies only when React and react-aria-components are already part of the project. Version compatibility was not verified against a specific project.

**Guidance:**

- Confirm the project already depends on react-aria-components, or use React Aria only where the project has decided to adopt it.
- Use the documented Modal and Dialog composition; do not copy the internal ARIA attributes into a custom div.
- Provide a visible heading and connect it with the documented slot or aria-labelledby mechanism.
- Test the project's own open, close, and focus-restoration behavior; the library does not know the application's navigation model.
- Check the installed React and react-aria-components versions against the documented compatibility.

**Sources:** [React Aria Modal](https://react-aria.adobe.com/Modal)

**Required dependencies (not installed automatically):**

- `react-aria-components` (runtime) — Only appropriate if the project has adopted React Aria or is prepared to evaluate it.

**Known limitations:**

- Adds a runtime dependency and a component API that the project must maintain.
- React Aria documentation describes the component contract; it does not test the project's content or routing.
- The catalogue has not independently tested this component in an application.

**Option evidence:** source-reviewed; last verified 2026-12-08; licence Apache-2.0.

### Use the USWDS modal component

**Strategy:** 3. Installed framework or design system component · **Option id:** `uswds-modal`

The U.S. Web Design System provides a modal component with documented markup, behavior, and design-system conventions for projects already using USWDS.

**Applies to:** Platforms: web; Design system: uswds (version not specified)

**Compatibility:** Potential compatibility. Applies only to projects already using USWDS. The catalogue did not verify a specific USWDS version or the project's initialization.

**Guidance:**

- Use the documented modal markup and initialization rather than reproducing its attributes manually.
- Set a specific, descriptive modal heading and connect the modal to it as documented.
- Confirm the modal's documented focus behavior against the project's content and test it with a keyboard.
- Treat USWDS guidance as a starting point, not evidence that the project's modal content is accessible.

**Sources:** [USWDS Modal](https://designsystem.digital.gov/components/modal/)

**Required dependencies (not installed automatically):**

- `@uswds/uswds` (runtime) — Only appropriate when USWDS is already the project's design system.

**Known limitations:**

- USWDS modal behavior depends on its JavaScript initialization and documented markup.
- Design-system documentation is not an independent accessibility assessment of the project's implementation.
- The catalogue has not independently tested this component.

**Option evidence:** source-reviewed; last verified 2026-12-08; licence SEE LICENSE IN LICENSE.md.

### Follow the WAI-ARIA Authoring Practices dialog pattern only when a custom dialog is necessary

**Strategy:** 5. Established external pattern · **Option id:** `apg-dialog-pattern`

The APG dialog pattern documents the roles, states, focus order, and keyboard interaction for a custom dialog. It is a reference for established behavior, not a component to copy blindly.

**Applies to:** Platforms: web

**Compatibility:** Potential compatibility. Applies when a custom dialog is genuinely required and the project can implement and test the documented interaction.

**Guidance:**

- Prefer native dialog semantics or an existing component before implementing the pattern yourself.
- Use role="dialog" or role="alertdialog" with aria-modal="true" only when the implementation actually provides modal behavior.
- Give the dialog an accessible name with aria-labelledby.
- Move focus into the dialog, contain it while modal, make Escape close it when appropriate, and restore focus to the trigger.
- Do not use the pattern to justify a custom implementation when a native element or existing component already meets the requirement.

**Sources:** [Dialog (Modal) Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)

**Known limitations:**

- The APG is informative guidance, not a conformance test or a ready-made component.
- Custom implementations must reproduce all keyboard and focus behavior and keep it correct over time.
- The catalogue has not tested a custom implementation.

**Option evidence:** source-reviewed; last verified 2026-12-08; licence W3C Document License.

## Approaches to avoid

- Adding a generic accessible name such as "Dialog" or "Information" without understanding the dialog's purpose.
- Putting role="dialog" on a div and adding aria-modal="true" without actually hiding the background from keyboard and assistive technology.
- Trapping focus with a script that does not provide Escape, a Close control, or another documented way out.
- Moving focus to the most destructive action by default.
- Duplicating an existing dialog component or adding a second dialog library to fix one instance.
- Replacing native dialog semantics with a custom ARIA implementation for visual control.
- Suppressing the aria-dialog-name rule instead of naming the dialog.

## How to verify a repair

Verification is layered. A passing automated result is evidence about the rules that ran; it is not a conformance result. Record what was not tested.

### Automated

- axe-core / `aria-dialog-name` — Run in the open state. A pass means the tested state had a name that the rule could determine; it does not establish conformance.

- axe-core / `aria-hidden-focus` — Run with the dialog open to detect focusable content inside an aria-hidden subtree.

### Behavioural

- Open the dialog from its trigger and assert the dialog is visible with the expected accessible name.
- Assert focus is inside the dialog after opening and that the initial target matches the documented intent.
- Tab and Shift+Tab through the dialog and assert focus does not reach background content while modal.
- Press Escape and assert the dialog closes when the interaction model allows it.
- Assert focus returns to the invoking control after close.
- Repeat the open and close interaction with reduce-motion enabled when the dialog animates.

### Assistive technology

- Verify the dialog announcement includes the dialog role and name with at least one supported screen reader.
- Verify heading and reading navigation inside the dialog does not expose background content as part of the dialog.
- Verify the Close control and Escape are announced or discoverable as documented.

### Manual

- Confirm the name and visible heading communicate why the dialog appeared and what action is expected.
- Confirm the initial focus target is appropriate for the content and does not cause accidental activation.
- Confirm the background is visually and programmatically unavailable while the dialog is modal.
- Confirm the dialog remains usable at 200% zoom, with increased text spacing, and at a 320 CSS-pixel viewport.

### Evidence to record

- Record the browser, operating system, and screen reader versions used for behavioral and assistive-technology checks.
- Record the dialog state tested (open, closing, validation error, loading) because a pass in one state does not cover another.
- Record any test that could not be run as untested rather than passing.

## Going beyond AA

WCAG 2.2 Level AA is the baseline. The following Level AAA criteria are opportunities, not AA obligations. Implementing one or more does not establish Level AAA conformance.

### 2.4.12 — Focus Not Obscured (Enhanced)

Keep the dialog's focused control and its focus indicator fully visible, including when a sticky header, footer, or the dialog's own scroll area could obscure them.

**Assessment:** automated none; manual required. **Status:** opportunity.

WCAG 2.2 AA requires the minimum focus-not-obscured behavior; the enhanced criterion removes exceptions and is an opportunity, not an AA requirement.

### 2.4.13 — Focus Appearance

Provide a focus indicator with sufficient area and contrast rather than relying on a thin or low-contrast default.

**Assessment:** automated none; manual required. **Status:** opportunity.

### 2.3.3 — Animation from Interactions

Allow users to disable non-essential opening and closing animation, and respect prefers-reduced-motion.

**Assessment:** automated partial; manual recommended. **Status:** opportunity.

### 1.4.6 — Contrast (Enhanced)

With prefers-contrast: more, use enhanced text contrast for dialog content, including secondary text and placeholder text.

**Assessment:** automated partial; manual recommended. **Status:** opportunity.

## Upstream contribution opportunities

A merged or closed upstream item is not resolution. Resolution requires the supported release to be adopted and the user-facing behaviour to be retested.

- **drupal-dialog-upstream** — If the project's Drupal dialog defect originates in Drupal core or a contributed module, prepare a focused upstream issue with a minimal reproduction and the expected focus behavior.
 (owner: Drupal core or the contributed module maintainer; status: identified)
  - https://github.com/drupal/drupal/blob/11.x/core/misc/dialog/dialog.js
- **design-system-dialog-guidance** — If an adopted design system's dialog component cannot expose a meaningful name or manage focus, contribute the missing behavior or a documented composition example rather than patching every consumer.
 (owner: The design system maintainer; status: identified)

## Evidence and sources

Sources are listed for provenance. They are not reproduced. `ai_scraping` records the source policy observed; `not-recorded` does not mean permission was granted.

- [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/) — W3C; type: standard; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [H102: Creating modal dialogs with the HTML dialog element](https://www.w3.org/WAI/WCAG22/Techniques/html/H102) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [Dialog (Modal) Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) — W3C WAI; type: authoring-practice; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [&lt;dialog&gt; HTML dialog element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog) — MDN Web Docs; type: specification; AI scraping: allowed; licence: CC BY-SA 2.5; last verified: 2026-12-08
- [HTML Living Standard: the dialog element](https://html.spec.whatwg.org/multipage/interactive-elements.html#the-dialog-element) — WHATWG; type: specification; AI scraping: allowed; licence: CC BY 4.0; last verified: 2026-12-08
- [axe rule: aria-dialog-name](https://dequeuniversity.com/rules/axe/4.11/aria-dialog-name) — Deque Systems; type: tool-documentation; AI scraping: restricted; licence: not recorded; last verified: 2026-12-08
- [axe rule: aria-hidden-focus](https://dequeuniversity.com/rules/axe/4.11/aria-hidden-focus) — Deque Systems; type: tool-documentation; AI scraping: restricted; licence: not recorded; last verified: 2026-12-08
- [React Aria Modal](https://react-aria.adobe.com/Modal) — Adobe; type: component-documentation; AI scraping: restricted; licence: Apache-2.0; last verified: 2026-12-08
- [Radix Primitives Dialog](https://www.radix-ui.com/primitives/docs/components/dialog) — WorkOS; type: component-documentation; AI scraping: restricted; licence: MIT; last verified: 2026-12-08
- [USWDS Modal](https://designsystem.digital.gov/components/modal/) — U.S. Web Design System; type: design-system; AI scraping: allowed; licence: SEE LICENSE IN LICENSE.md; last verified: 2026-12-08
- [Drupal 11.x core dialog JavaScript](https://github.com/drupal/drupal/blob/11.x/core/misc/dialog/dialog.js) — Drupal; type: api-documentation; AI scraping: restricted; licence: GPL-2.0-or-later; last verified: 2026-12-08
- The project's existing dialog component or helper — This project; type: project-internal; AI scraping: not-recorded; licence: not recorded; last verified: not verified

### Stable relationships

- `addresses` → `wcag:4.1.2` (exact)
- `addresses` → `wcag:2.4.3` (exact)
- `detected-by` → `axe-core:aria-dialog-name` (partial)
- `detected-by` → `axe-core:aria-hidden-focus` (partial)
- `informed-by` → `w3c-technique:H102` (contextual)
- `informed-by` → `w3c-apg:dialog-modal` (contextual)
- `verified-by` → `behavioral:dialog-open-and-name` (exact)
- `enhancement` → `wcag:2.4.13` (contextual)

## Known assessment gaps

- Automated dialog-naming rule expectations were executed on 2026-12-08 with axe-core 4.11.1 in headless Chromium, including the dialogs/accessible-name.html fixture in its open state. Focus entry, containment, Escape, and focus restoration were not exercised by those checks.
- No assistive-technology testing was performed for this record.
- Framework options were reviewed from vendor documentation only; none was installed or tested in an application.
- The Drupal option was based on source inspection of Drupal 11.x core; no Drupal site or contributed dialog module was tested.
- The axe-core rule checks cover only the open, rendered state that is scanned; they do not establish conformance or verify focus restoration.
- No approved ACT rule specifically covering dialog naming was identified in the ACT rules catalogue consulted on 2026-12-08.

<details markdown="1">
<summary>Record metadata</summary>

- Record id: `dialogs`
- Schema version: `1.0`
- Review status: source-reviewed
- Last verified: 2026-12-08
- Review notes: Every external URL in this record was fetched and its title checked on 2026-12-08. The axe rule identifiers were checked against the repository's installed axe-core 4.11.1 rule list. WCAG mappings were checked against the WCAG 2.2 Recommendation. Automated dialog-naming fixture checks were executed on 2026-12-08 with axe-core 4.11.1 in headless Chromium. No assistive-technology testing was performed, so the record is not marked assistive-technology-tested. It is not marked fixture-tested because only the naming rule expectation, not every interaction state, was executed.

- Canonical YAML: [dialogs.yaml](../data/dialogs.yaml)
- Full catalogue: [catalogue.json](../generated/repair-patterns/catalogue.json)
- Compact index: [index.json](../generated/repair-patterns/index.json)

</details>
