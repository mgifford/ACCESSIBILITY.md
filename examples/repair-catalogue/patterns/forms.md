---
title: "Repair pattern: Forms and validation"
description: "A form barrier is usually a missing programmatic relationship: a label that is only visual, a required state that exists only in an asterisk, or an error message that is visible but not associated with the field it describes."
---

# Forms and validation

> **Review status:** source-reviewed · **Last verified:** 2026-12-08 · **Pattern id:** `forms`

A form barrier is usually a missing programmatic relationship: a label that is only visual, a required state that exists only in an asterisk, or an error message that is visible but not associated with the field it describes.

**Scope:** Text inputs, selects, textareas, checkboxes, radio groups, and date or address groups. Visible labels, instructions, required indicators, autocomplete, and validation messages. Error summaries and inline error recovery.

**Out of scope:** Authentication flows beyond the form-level requirements; see the accessible-authentication criteria. Payment, identity, or legal workflows that need dedicated review. Target size and focus appearance, which have their own patterns.

## What users experience

### The field has no programmatic label

**Barrier id:** `form-no-label`

An input is labeled only by nearby text that is not a &lt;label&gt;, or by a placeholder, title attribute, or visual position.

**User impact:** Screen reader users hear an unlabeled edit field. Speech input users cannot address the field by name. When the placeholder disappears on input, everyone loses the instruction.

**Related WCAG:** [1.3.1 Info and Relationships](https://www.w3.org/TR/WCAG22/#info-and-relationships) (Level A); [4.1.2 Name, Role, Value](https://www.w3.org/TR/WCAG22/#name-role-value) (Level A); [3.3.2 Labels or Instructions](https://www.w3.org/TR/WCAG22/#labels-or-instructions) (Level A)

### Required fields and expected format are not explained

**Barrier id:** `form-instructions-unclear`

Required status is shown only with an asterisk or color, or the expected format is described only in placeholder text or after the user submits.

**User impact:** Users cannot know what is required or what format is accepted until they fail. Cognitive and screen reader users carry the extra cost of trial-and-error.

**Related WCAG:** [3.3.2 Labels or Instructions](https://www.w3.org/TR/WCAG22/#labels-or-instructions) (Level A); [1.3.1 Info and Relationships](https://www.w3.org/TR/WCAG22/#info-and-relationships) (Level A); [1.4.1 Use of Color](https://www.w3.org/TR/WCAG22/#use-of-color) (Level A)

### Validation errors are not identified in text

**Barrier id:** `form-error-not-identified`

A field is marked invalid only with a red border, an icon, or a shake, and no text explains what is wrong.

**User impact:** People who cannot see color or motion do not know that validation failed or which field needs attention.

**Related WCAG:** [3.3.1 Error Identification](https://www.w3.org/TR/WCAG22/#error-identification) (Level A); [1.4.1 Use of Color](https://www.w3.org/TR/WCAG22/#use-of-color) (Level A)

### The error message is not associated with the field

**Barrier id:** `form-error-not-associated`

An error message is visible near the field but is not connected with aria-describedby, aria-errormessage, or another programmatic relationship, and focus is not moved to an error summary.

**User impact:** Screen reader users hear the field without its error, or hear the error with no indication of which field it belongs to.

**Related WCAG:** [3.3.1 Error Identification](https://www.w3.org/TR/WCAG22/#error-identification) (Level A); [1.3.1 Info and Relationships](https://www.w3.org/TR/WCAG22/#info-and-relationships) (Level A); [4.1.3 Status Messages](https://www.w3.org/TR/WCAG22/#status-messages) (Level AA)

### The error does not explain how to correct it

**Barrier id:** `form-error-no-recovery`

The message says "Invalid input" or "Error" without stating the accepted format or a concrete correction.

**User impact:** Users must guess how to proceed and may repeat the same failure. This is especially costly for people with cognitive disabilities or limited working memory.

**Related WCAG:** [3.3.3 Error Suggestion](https://www.w3.org/TR/WCAG22/#error-suggestion) (Level AA); [3.3.1 Error Identification](https://www.w3.org/TR/WCAG22/#error-identification) (Level A)

### A group of controls has no group label

**Barrier id:** `form-group-unlabeled`

Radio buttons, checkboxes, or multiple inputs that form one question are not wrapped in a fieldset with a legend or an equivalent named group.

**User impact:** Screen reader users hear each option without the question it answers, so they cannot tell whether the choices are mutually exclusive or what they relate to.

**Related WCAG:** [1.3.1 Info and Relationships](https://www.w3.org/TR/WCAG22/#info-and-relationships) (Level A); [3.3.2 Labels or Instructions](https://www.w3.org/TR/WCAG22/#labels-or-instructions) (Level A)

### Input purpose is not exposed

**Barrier id:** `form-autocomplete-missing`

Fields that collect names, contact details, addresses, or credentials do not use the appropriate autocomplete tokens.

**User impact:** People with motor or cognitive disabilities lose browser and password manager autofill, and must re-enter information manually.

**Related WCAG:** [1.3.5 Identify Input Purpose](https://www.w3.org/TR/WCAG22/#identify-input-purpose) (Level AA)

### The form asks for the same information again

**Barrier id:** `form-redundant-entry`

A multi-step process requires information the user already supplied, without pre-filling it or offering a selection.

**User impact:** Users with memory or cognitive disabilities must retrieve and re-enter information, increasing errors and abandonment.

**Related WCAG:** [3.3.7 Redundant Entry](https://www.w3.org/TR/WCAG22/#redundant-entry) (Level A)

### Authentication depends on a cognitive test or transcription

**Barrier id:** `form-authentication-barrier`

A login or account step requires remembering a complex password, transcribing a code, or solving a puzzle without an accessible alternative.

**User impact:** People with cognitive disabilities, memory loss, or limited dexterity may be unable to authenticate at all.

**Related WCAG:** [3.3.8 Accessible Authentication (Minimum)](https://www.w3.org/TR/WCAG22/#accessible-authentication-minimum) (Level AA)

## Requirements and detection

### WCAG success criteria

- [1.3.1 Info and Relationships](https://www.w3.org/TR/WCAG22/#info-and-relationships) (Level A) — relationship: **primary**. Labels, groups, instructions, and errors must be programmatically related to their controls.
- [3.3.1 Error Identification](https://www.w3.org/TR/WCAG22/#error-identification) (Level A) — relationship: **primary**. Errors must be identified in text and described to the user.
- [3.3.2 Labels or Instructions](https://www.w3.org/TR/WCAG22/#labels-or-instructions) (Level A) — relationship: **primary**. Labels or instructions must be provided when content requires user input.
- [3.3.3 Error Suggestion](https://www.w3.org/TR/WCAG22/#error-suggestion) (Level AA) — relationship: **primary**. When an error is detected and a correction is known, a suggestion must be provided.
- [3.3.4 Error Prevention (Legal, Financial, Data)](https://www.w3.org/TR/WCAG22/#error-prevention-legal-financial-data) (Level AA) — relationship: **relevant**. Legal, financial, or data submissions need review, confirmation, or reversal.
- [4.1.2 Name, Role, Value](https://www.w3.org/TR/WCAG22/#name-role-value) (Level A) — relationship: **primary**. Field name, role, value, and invalid state must be programmatically determinable.
- [4.1.3 Status Messages](https://www.w3.org/TR/WCAG22/#status-messages) (Level AA) — relationship: **relevant**. Status messages such as "saved" or "3 errors found" must be programmatically determinable.
- [1.4.1 Use of Color](https://www.w3.org/TR/WCAG22/#use-of-color) (Level A) — relationship: **relevant**. Required and error states must not rely on color alone.
- [1.3.5 Identify Input Purpose](https://www.w3.org/TR/WCAG22/#identify-input-purpose) (Level AA) — relationship: **contextual**. Fields collecting information about the user must expose their input purpose.
- [3.3.7 Redundant Entry](https://www.w3.org/TR/WCAG22/#redundant-entry) (Level A) — relationship: **contextual**. Previously entered information must be available or pre-filled in a multi-step process.
- [3.3.8 Accessible Authentication (Minimum)](https://www.w3.org/TR/WCAG22/#accessible-authentication-minimum) (Level AA) — relationship: **contextual**. Authentication must not rely on a cognitive function test unless an alternative or assistance exists.

### W3C techniques

- [H44: Using label elements to associate text labels with form controls](https://www.w3.org/WAI/WCAG22/Techniques/html/H44)
- [H32: Providing submit buttons](https://www.w3.org/WAI/WCAG22/Techniques/html/H32)
- [G131: Providing descriptive labels](https://www.w3.org/WAI/WCAG22/Techniques/general/G131)
- [G83: Providing text descriptions to identify required fields that were not completed](https://www.w3.org/WAI/WCAG22/Techniques/general/G83)
- [G85: Providing a text description when user input falls outside the required format or values](https://www.w3.org/WAI/WCAG22/Techniques/general/G85)
- [G139: Creating a mechanism that allows users to jump to errors](https://www.w3.org/WAI/WCAG22/Techniques/general/G139)
- [ARIA2: Identifying a required field with the aria-required property](https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA2)
- [ARIA21: Using aria-invalid to Indicate An Error Field](https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA21)
- [SCR32: Providing client-side validation and adding error text via the DOM](https://www.w3.org/WAI/WCAG22/Techniques/client-side-script/SCR32)
- [F82: Failure of Success Criterion 3.3.2 by visually formatting a set of phone number fields but not including a text label](https://www.w3.org/WAI/WCAG22/Techniques/failures/F82)
- [F81: Failure of Success Criterion 1.4.1 due to identifying required or error fields using color differences only](https://www.w3.org/WAI/WCAG22/Techniques/failures/F81)

### Automated rules

- **axe-core / `label`** — [rule documentation](https://dequeuniversity.com/rules/axe/4.11/label)
  - Limitation: Detects form elements without a programmatic label. Axe-core 4.11.1 accepts a non-empty placeholder as a label, so a placeholder-only field can pass the rule while still lacking a persistent visible label. The rule cannot judge whether the label text is meaningful or whether instructions are sufficient.

  - Barriers this rule can detect: `form-no-label`
- **axe-core / `select-name`** — [rule documentation](https://dequeuniversity.com/rules/axe/4.11/select-name)
  - Limitation: Detects an unnamed select element; it does not assess option wording.
  - Barriers this rule can detect: `form-no-label`
- **axe-core / `aria-input-field-name`** — [rule documentation](https://dequeuniversity.com/rules/axe/4.11/aria-input-field-name)
  - Limitation: Applies to ARIA input fields; it does not test native label association.
  - Barriers this rule can detect: `form-no-label`
- **axe-core / `form-field-multiple-labels`** — [rule documentation](https://dequeuniversity.com/rules/axe/4.11/form-field-multiple-labels)
  - Limitation: Detects multiple label elements for one field, which can produce an inconsistent name. It does not detect a single misleading label.

  - Barriers this rule can detect: `form-no-label`
- **axe-core / `autocomplete-valid`** — [rule documentation](https://dequeuniversity.com/rules/axe/4.11/autocomplete-valid)
  - Limitation: Detects an invalid autocomplete attribute, not a missing one or an inappropriate token for the field's purpose.

  - Barriers this rule can detect: `form-autocomplete-missing`
- **axe-core / `label-title-only`** — [rule documentation](https://dequeuniversity.com/rules/axe/4.11/label-title-only)
  - Limitation: Best-practice rule: detects fields labeled only by title, aria-label, or hidden text rather than a visible label.

  - Barriers this rule can detect: `form-no-label`

> A rule pass means only that the rule did not detect a violation in the tested state. It does not establish WCAG conformance.

### Behavioural checks

- **form-label-association** (documented-only) — Locate each field by its visible label, confirm the accessible name matches, and confirm the expected input type and autocomplete token.

  - Expected: Each field is retrievable by its visible label and exposes the expected name.
  - Fixture: [fixtures/forms/accessible-form.html](../fixtures/forms/accessible-form.html)
- **form-error-announced** (documented-only) — Submit an invalid value, confirm the error is identified in text, and confirm focus or a status message makes the error discoverable.

  - Expected: The error text is present and programmatically associated with the field it describes.
  - Fixture: [fixtures/forms/missing-label.html](../fixtures/forms/missing-label.html)
- **form-error-recovery** (documented-only) — Correct the invalid value and resubmit; confirm the error is removed and success is communicated.

  - Expected: The corrected submission succeeds and the previous error is no longer exposed.
  - Fixture: [fixtures/forms/accessible-form.html](../fixtures/forms/accessible-form.html)

### Assistive technology checks

- **form-label-and-state** — With a supported screen reader, navigate the form and confirm each field's label, required state, instructions, and invalid state are announced.
 (voiceover, nvda)
  - Expected: The field name, type, required state, and error are announced together.
- **form-error-navigation** — Submit an invalid form and confirm the error summary or error announcement identifies the fields and that activating the error moves focus to the relevant field.
 (voiceover, nvda)
  - Expected: The user can reach each invalid field from the error mechanism.

### Manual checks

- Confirm every field has a visible label that matches its accessible name.
- Confirm required status and expected format are explained before submission.
- Confirm errors identify the field, explain the problem, and suggest a correction.
- Confirm the form does not clear valid input after a failed submission.
- Confirm the form remains usable at 200% zoom, with increased text spacing, and at a 320 CSS-pixel viewport.
- Confirm authentication does not depend solely on a cognitive test.

## Recommended solutions

Options are listed in the repository's preferred repair hierarchy: native platform first, then existing project and installed framework capabilities, then upstream fixes, established patterns, and finally a new implementation.

### Use native labels, fieldsets, constraints, and error text

**Strategy:** 1. Native platform capability · **Option id:** `native-form-controls`

Native form elements already provide the role, value, required state, and label relationship. Correct the markup and error handling before adding a form library or custom ARIA widget.

**Applies to:** Platforms: web; Dependency: html-form-elements (platform)

**Compatibility:** Confirmed compatibility. Native labels, fieldsets, constraints, and aria-describedby are supported by current browsers and assistive technologies.

**Verified versions:** current Chromium, current Firefox, current Safari

**Guidance:**

- Use a &lt;label for="..."&gt; that matches the input id, or wrap the input in the label. Keep the visible label text concise and descriptive.
- Use &lt;fieldset&gt; and &lt;legend&gt; for radio groups, checkbox groups, and multi-part questions.
- Add visible instructions and mark required fields in text, not only with an asterisk or color. Use the required attribute for native validation and expose the same requirement to assistive technology.
- Add the appropriate autocomplete token for name, email, telephone, address, and credential fields.
- On validation failure, render an error summary with links to each invalid field, and place a specific error message next to each field connected with aria-describedby or aria-errormessage.
- Set aria-invalid="true" on invalid fields only, and remove it when the field is corrected.
- Preserve valid input after a failed submission and keep the submit control available.
- Do not use placeholder text as the only label or instruction.

**Sources:** [&lt;label&gt; HTML label element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/label); [&lt;fieldset&gt; HTML field set element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/fieldset); [autocomplete HTML attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/autocomplete); [H44: Using label elements to associate text labels with form controls](https://www.w3.org/WAI/WCAG22/Techniques/html/H44); [G131: Providing descriptive labels](https://www.w3.org/WAI/WCAG22/Techniques/general/G131); [G83: Providing text descriptions to identify required fields that were not completed](https://www.w3.org/WAI/WCAG22/Techniques/general/G83); [G85: Providing a text description when user input falls outside the required format or values](https://www.w3.org/WAI/WCAG22/Techniques/general/G85); [G139: Creating a mechanism that allows users to jump to errors](https://www.w3.org/WAI/WCAG22/Techniques/general/G139); [ARIA21: Using aria-invalid to Indicate An Error Field](https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA21)

**Known limitations:**

- Client-side validation must be duplicated or replaced by server-side validation; native constraints do not protect the server.
- Browser-native validation bubbles vary and may not be announced consistently; an inline error summary remains necessary.
- Complex fields may need custom widgets, which then need their own accessible name and state handling.

**Option evidence:** source-reviewed; last verified 2026-12-08.

### Repair the form component the project already uses

**Strategy:** 2. Existing project component · **Option id:** `existing-project-form-component`

When a shared form component or form builder generates the fields, correct the component's label, instruction, and error rendering once rather than patching individual forms.

**Applies to:** Technology-agnostic; applicability is decided from project context.

**Compatibility:** Potential compatibility. Applicability depends on the project's existing form infrastructure, which the catalogue cannot inspect.

**Guidance:**

- Find the shared field component, form builder, or validation helper that renders labels and errors.
- Make the label required by the component API, rather than optional and easily omitted.
- Connect instructions and errors through the same described-by mechanism the component already uses.
- Fix the shared error summary and field-level error rendering together so they cannot disagree.
- Add a regression fixture for the shared component, not only for one page.

**Sources:** The project's existing form component or builder

**Known limitations:**

- A shared component change can affect many forms and needs regression coverage.
- The catalogue cannot verify the component API or whether all forms use it.

**Option evidence:** proposed; no verification date recorded.

### Correct the existing Drupal Form API integration

**Strategy:** 3. Installed framework or platform API · **Option id:** `drupal-form-api`

Drupal's Form API already supports labels, descriptions, required flags, and error messages. Correct the render array and validation handlers instead of adding a parallel form library.

**Applies to:** Platforms: web; Framework: drupal (11.x)

**Compatibility:** Potential compatibility. Applies to Drupal projects using the Form API. The Drupal 11.x FormElement source was inspected, but no Drupal site was run.

**Verified versions:** 11.x source inspected

**Guidance:**

- Use the #title, #description, #required, and #attributes properties on form elements instead of hand-written label markup.
- Use #fieldset and #legend or the documented fieldset type for grouped controls.
- Attach errors with the Form API's validation and error mechanisms so Drupal renders them in the expected error region.
- Configure autocomplete attributes through #attributes when the field collects user information.
- Inspect the rendered form after the change; a correct render array can still be altered by a theme or contributed module.

**Sources:** [Drupal 11.x FormElement render element](https://github.com/drupal/drupal/blob/11.x/core/lib/Drupal/Core/Render/Element/FormElement.php)

**Required dependencies (not installed automatically):**

- `drupal` (platform) — Drupal core provides the Form API; contributed modules can alter rendering.

**Known limitations:**

- Themes and contributed modules can override labels, descriptions, and error placement.
- The catalogue did not run a Drupal site or verify a specific release.
- Server-side validation and error wording remain project responsibilities.

**Option evidence:** proposed; no verification date recorded; licence GPL-2.0-or-later.

### Use the GOV.UK Design System error summary and error message pattern

**Strategy:** 3. Installed framework or design system component · **Option id:** `govuk-error-summary`

GOV.UK Frontend documents an error summary and inline error message pattern for projects already using the design system.

**Applies to:** Platforms: web; Design system: govuk (version not specified)

**Compatibility:** Potential compatibility. Applies only to projects already using GOV.UK Frontend.

**Guidance:**

- Use the documented error summary with links to each invalid field and a concise description of the problem.
- Use the documented error message component next to the field and keep its text consistent with the summary.
- Move focus to the error summary on failed submission when the product's interaction model supports it.
- Keep the summary and field messages in sync; do not render one without the other.

**Sources:** [GOV.UK Design System Error summary](https://design-system.service.gov.uk/components/error-summary/)

**Required dependencies (not installed automatically):**

- `govuk-frontend` (runtime) — Only appropriate when GOV.UK Frontend is already the project's design system.

**Known limitations:**

- The pattern documents structure and behavior, not the correctness of the project's validation rules.
- The catalogue has not independently tested the component.

**Option evidence:** source-reviewed; last verified 2026-12-08; licence MIT.

### Use React Aria Components TextField

**Strategy:** 3. Installed framework or design system component · **Option id:** `react-aria-textfield`

React Aria Components provides a text field with documented label, description, error, and validation behavior for React applications already using React Aria.

**Applies to:** Platforms: web; Framework: react (version not specified); Dependency: react-aria-components (runtime)

**Compatibility:** Potential compatibility. Applies only when React and react-aria-components are already in use.

**Guidance:**

- Use the documented Label, Input, Text, and FieldError composition instead of separate hand-wired aria attributes.
- Provide a visible label; use a placeholder only as a formatting hint.
- Provide the error message through the component's documented validation state so it is associated with the field.
- Verify the rendered error and required state in the project's own theme.

**Sources:** [React Aria TextField](https://react-aria.adobe.com/TextField)

**Required dependencies (not installed automatically):**

- `react-aria-components` (runtime) — Only appropriate if the project has adopted React Aria or is evaluating it deliberately.

**Known limitations:**

- Adds a runtime dependency and component API.
- Vendor documentation is not an independent test of the project's form.
- The catalogue has not tested this component in an application.

**Option evidence:** source-reviewed; last verified 2026-12-08; licence Apache-2.0.

### Use the USWDS form patterns

**Strategy:** 3. Installed framework or design system component · **Option id:** `uswds-form`

USWDS documents form controls, hints, required indicators, and error states for projects already using the design system.

**Applies to:** Platforms: web; Design system: uswds (version not specified)

**Compatibility:** Potential compatibility. Applies only to projects already using USWDS.

**Guidance:**

- Use the documented label, hint, and error markup rather than reproducing the classes around an unlabeled input.
- Keep the hint and error text connected to the field as documented.
- Do not rely on the design system's visual error styling alone; the text and programmatic relationship are required.

**Sources:** [USWDS Form](https://designsystem.digital.gov/components/form/)

**Required dependencies (not installed automatically):**

- `@uswds/uswds` (runtime) — Only appropriate when USWDS is already the project's design system.

**Known limitations:**

- Documentation is not an independent assessment of the project's validation or wording.
- The catalogue has not independently tested the component.

**Option evidence:** source-reviewed; last verified 2026-12-08; licence SEE LICENSE IN LICENSE.md.

## Approaches to avoid

- Using placeholder text as the label.
- Replacing a visible label with an aria-label that says something different.
- Marking required fields only with an asterisk, a color, or a legend that is not programmatically associated.
- Showing errors only when the user leaves a field, before they have had a chance to complete the form.
- Moving focus to the first invalid field while hiding the error summary, or showing a summary with no links to the fields.
- Using role="alert" on every keystroke or on a container that re-announces the whole form.
- Disabling the submit button instead of explaining what is missing.
- Clearing all inputs after a failed submission.
- Setting autocomplete="off" on fields that collect the user's own information.

## How to verify a repair

Verification is layered. A passing automated result is evidence about the rules that ran; it is not a conformance result. Record what was not tested.

### Automated

- axe-core / `label` — Run on the rendered form, including fields revealed by conditional logic.
- axe-core / `select-name` — Run when the form uses select elements.
- axe-core / `autocomplete-valid` — Run when autocomplete tokens are present; a missing token requires manual review.
- axe-core / `form-field-multiple-labels` — Run to detect conflicting labels for one field.

### Behavioural

- Locate every field by its visible label and assert the accessible name matches.
- Submit an invalid value and assert the error text is present, associated with the field, and includes a correction where one is known.
- Correct the value, resubmit, and assert the error is removed and success is communicated.
- Assert required fields and expected formats are explained before submission.
- Assert valid input is preserved after a failed submission.

### Assistive technology

- Verify label, required state, instructions, and invalid state with at least one supported screen reader.
- Verify the error summary or error announcement identifies each invalid field and can move the user to it.
- Verify group labels are announced for radio and checkbox groups.

### Manual

- Confirm labels and instructions are understandable without prior knowledge of the form.
- Confirm error language is specific, plain, and actionable.
- Confirm the form does not rely on color, position, or motion to communicate required, invalid, or successful states.
- Confirm authentication has an accessible alternative where a cognitive test would otherwise be required.

### Evidence to record

- Record the field states tested: empty, partially complete, invalid, corrected, and successful.
- Record the browser, operating system, and screen reader versions for assistive-technology checks.
- Record any server-side validation that could not be exercised.

## Going beyond AA

WCAG 2.2 Level AA is the baseline. The following Level AAA criteria are opportunities, not AA obligations. Implementing one or more does not establish Level AAA conformance.

### 3.3.5 — Help

Provide contextual help for fields whose purpose or expected format is not obvious, available without completing the form first.

**Assessment:** automated none; manual required. **Status:** opportunity.

### 3.3.6 — Error Prevention (All)

For legal, financial, or data submissions, provide review, confirmation, or reversal for every submission rather than only the AA subset.

**Assessment:** automated none; manual required. **Status:** opportunity.

### 3.3.9 — Accessible Authentication (Enhanced)

Avoid requiring users to remember or transcribe information for authentication, and support password managers and copy-paste of one-time codes where the threat model permits.

**Assessment:** automated none; manual required. **Status:** assessment-required.

### 1.4.6 — Contrast (Enhanced)

With prefers-contrast: more, use enhanced text contrast for labels, hints, and error messages.

**Assessment:** automated partial; manual recommended. **Status:** opportunity.

## Upstream contribution opportunities

A merged or closed upstream item is not resolution. Resolution requires the supported release to be adopted and the user-facing behaviour to be retested.

- **drupal-form-render** — If a Drupal form's labels or errors are lost because of a core or contributed render pipeline, prepare an upstream issue with a minimal form and the rendered output.
 (owner: Drupal core or the contributed module maintainer; status: identified)
  - https://github.com/drupal/drupal/blob/11.x/core/lib/Drupal/Core/Render/Element/FormElement.php
- **design-system-error-pattern** — If an adopted design system's error pattern cannot associate a message with its field, contribute the relationship rather than reimplementing the pattern per product.
 (owner: The design system maintainer; status: identified)

## Evidence and sources

Sources are listed for provenance. They are not reproduced. `ai_scraping` records the source policy observed; `not-recorded` does not mean permission was granted.

- [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/) — W3C; type: standard; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [&lt;label&gt; HTML label element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/label) — MDN Web Docs; type: specification; AI scraping: allowed; licence: CC BY-SA 2.5; last verified: 2026-12-08
- [&lt;fieldset&gt; HTML field set element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/fieldset) — MDN Web Docs; type: specification; AI scraping: allowed; licence: CC BY-SA 2.5; last verified: 2026-12-08
- [autocomplete HTML attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/autocomplete) — MDN Web Docs; type: specification; AI scraping: allowed; licence: CC BY-SA 2.5; last verified: 2026-12-08
- [H44: Using label elements to associate text labels with form controls](https://www.w3.org/WAI/WCAG22/Techniques/html/H44) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [G131: Providing descriptive labels](https://www.w3.org/WAI/WCAG22/Techniques/general/G131) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [G83: Providing text descriptions to identify required fields that were not completed](https://www.w3.org/WAI/WCAG22/Techniques/general/G83) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [G85: Providing a text description when user input falls outside the required format or values](https://www.w3.org/WAI/WCAG22/Techniques/general/G85) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [G139: Creating a mechanism that allows users to jump to errors](https://www.w3.org/WAI/WCAG22/Techniques/general/G139) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [ARIA21: Using aria-invalid to Indicate An Error Field](https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA21) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- The project's existing form component or builder — This project; type: project-internal; AI scraping: not-recorded; licence: not recorded; last verified: not verified
- [Drupal 11.x FormElement render element](https://github.com/drupal/drupal/blob/11.x/core/lib/Drupal/Core/Render/Element/FormElement.php) — Drupal; type: api-documentation; AI scraping: restricted; licence: GPL-2.0-or-later; last verified: 2026-12-08
- [React Aria TextField](https://react-aria.adobe.com/TextField) — Adobe; type: component-documentation; AI scraping: restricted; licence: Apache-2.0; last verified: 2026-12-08
- [GOV.UK Design System Error summary](https://design-system.service.gov.uk/components/error-summary/) — GOV.UK; type: design-system; AI scraping: allowed; licence: MIT; last verified: 2026-12-08
- [USWDS Form](https://designsystem.digital.gov/components/form/) — U.S. Web Design System; type: design-system; AI scraping: allowed; licence: SEE LICENSE IN LICENSE.md; last verified: 2026-12-08

### Stable relationships

- `addresses` → `wcag:3.3.1` (exact)
- `addresses` → `wcag:3.3.2` (exact)
- `addresses` → `wcag:1.3.1` (exact)
- `detected-by` → `axe-core:label` (partial)
- `informed-by` → `w3c-technique:H44` (exact)
- `informed-by` → `w3c-technique:G83` (contextual)
- `verified-by` → `behavioral:form-label-association` (exact)
- `enhancement` → `wcag:3.3.9` (contextual)

## Known assessment gaps

- Automated rule expectations for the form label fixtures were executed on 2026-12-08 with axe-core 4.11.1 in headless Chromium; error association and recovery behavior were not exercised by those checks.
- No assistive-technology testing was performed for this record.
- Framework and design-system options were reviewed from vendor documentation only.
- Automated rules cannot judge whether labels and error messages are specific, understandable, or appropriately worded.
- Server-side validation, authentication, and multi-step data preservation require application-specific testing.

<details markdown="1">
<summary>Record metadata</summary>

- Record id: `forms`
- Schema version: `1.0`
- Review status: source-reviewed
- Last verified: 2026-12-08
- Review notes: External source URLs and axe rule identifiers were checked on 2026-12-08. WCAG mappings were checked against the WCAG 2.2 Recommendation. Automated fixture checks were executed on 2026-12-08 with axe-core 4.11.1 in headless Chromium. No assistive-technology testing was performed, so the record is not marked assistive-technology-tested. It is not marked fixture-tested because only the documented rule expectations, not every interaction state, were executed.

- Canonical YAML: [forms.yaml](../data/forms.yaml)
- Full catalogue: [catalogue.json](../generated/repair-patterns/catalogue.json)
- Compact index: [index.json](../generated/repair-patterns/index.json)

</details>
