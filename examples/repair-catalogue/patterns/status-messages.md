---
title: "Repair pattern: Status messages and live regions"
description: "A status message reports a change without taking focus: 'Saved', '3 results', 'Item removed', or 'Payment failed'. The barrier is a message that exists visually but never reaches assistive technology, or one that interrupts, repeats, or disappears before it can be understood."
---

# Status messages and live regions

> **Review status:** source-reviewed · **Last verified:** 2026-12-08 · **Pattern id:** `status-messages`

A status message reports a change without taking focus: "Saved", "3 results", "Item removed", or "Payment failed". The barrier is a message that exists visually but never reaches assistive technology, or one that interrupts, repeats, or disappears before it can be understood.

**Scope:** Success, progress, count, loading, save, delete, and validation-summary messages. Polite status regions, assertive alerts, logs, and framework announcer APIs. Messages that appear after an asynchronous action without moving focus.

**Out of scope:** Field-level validation messages, which are covered by the forms pattern. Modal dialogs and alerts that take focus, which are covered by the dialogs pattern. Native operating-system notifications outside the page.

## What users experience

### The status message is not programmatically determinable

**Barrier id:** `status-not-announced`

A message is inserted or changed visually without role="status", role="alert", aria-live, or an equivalent API, so assistive technology does not announce it.

**User impact:** Screen reader users do not know whether an action succeeded, failed, or is still in progress, and may repeat an action or abandon the task.

**Related WCAG:** [4.1.3 Status Messages](https://www.w3.org/TR/WCAG22/#status-messages) (Level AA)

### The message interrupts or fails to announce at the right time

**Barrier id:** `status-wrong-politeness`

A routine success message uses role="alert" and interrupts the user, or an error message uses a polite region and is never announced because the user has moved on.

**User impact:** Assertive messages can cut off speech and disorient users; polite messages can be missed entirely. Both undermine trust in the interface.

**Related WCAG:** [4.1.3 Status Messages](https://www.w3.org/TR/WCAG22/#status-messages) (Level AA); [3.3.1 Error Identification](https://www.w3.org/TR/WCAG22/#error-identification) (Level A)

### The message moves focus unexpectedly

**Barrier id:** `status-focus-stolen`

Showing a status message moves focus to the message, the top of the page, or a control, interrupting the user's current task.

**User impact:** Keyboard and screen reader users lose their place. Users who were typing may enter text in the wrong field or trigger an unintended action.

**Related WCAG:** [3.2.1 On Focus](https://www.w3.org/TR/WCAG22/#on-focus) (Level A); [2.4.3 Focus Order](https://www.w3.org/TR/WCAG22/#focus-order) (Level A)

### The message relies on color, icon, or motion alone

**Barrier id:** `status-visual-only`

Success or failure is shown with a green check, a red border, a spinner, or a toast animation without text that conveys the same information.

**User impact:** Users who cannot see the color, icon, or animation miss the result. In forced-colors mode the visual cue may disappear.

**Related WCAG:** [1.4.1 Use of Color](https://www.w3.org/TR/WCAG22/#use-of-color) (Level A); [4.1.3 Status Messages](https://www.w3.org/TR/WCAG22/#status-messages) (Level AA)

### The message disappears before it can be read

**Barrier id:** `status-disappears`

A toast or banner vanishes after a short fixed delay with no way to pause, extend, or retrieve it.

**User impact:** People who read slowly, use magnification, or need more processing time miss the message. Screen readers may not finish announcing it before the node is removed.

**Related WCAG:** [2.2.1 Timing Adjustable](https://www.w3.org/TR/WCAG22/#timing-adjustable) (Level A); [4.1.3 Status Messages](https://www.w3.org/TR/WCAG22/#status-messages) (Level AA)

### The same message is announced more than once

**Barrier id:** `status-duplicate`

A message container combines role="alert" with aria-live="assertive", or both the container and its child are live, causing repeated announcements.

**User impact:** Duplicate speech is confusing and slows navigation, especially for screen reader users processing a sequence of updates.

**Related WCAG:** [4.1.3 Status Messages](https://www.w3.org/TR/WCAG22/#status-messages) (Level AA)

## Requirements and detection

### WCAG success criteria

- [4.1.3 Status Messages](https://www.w3.org/TR/WCAG22/#status-messages) (Level AA) — relationship: **primary**. Status messages must be programmatically determinable through role or properties without receiving focus.
- [3.3.1 Error Identification](https://www.w3.org/TR/WCAG22/#error-identification) (Level A) — relationship: **relevant**. Error messages must be identified in text and described to the user.
- [3.2.1 On Focus](https://www.w3.org/TR/WCAG22/#on-focus) (Level A) — relationship: **relevant**. Receiving focus must not automatically trigger a change of context.
- [2.4.3 Focus Order](https://www.w3.org/TR/WCAG22/#focus-order) (Level A) — relationship: **relevant**. Focus order must remain meaningful when asynchronous messages appear.
- [1.4.1 Use of Color](https://www.w3.org/TR/WCAG22/#use-of-color) (Level A) — relationship: **relevant**. Status must not be conveyed by color, icon, or motion alone.
- [2.2.1 Timing Adjustable](https://www.w3.org/TR/WCAG22/#timing-adjustable) (Level A) — relationship: **contextual**. A time limit on a message that removes information may need to be adjustable, unless an exception applies.

### W3C techniques

- [ARIA22: Using role=status to present status messages](https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA22)
- [ARIA23: Using role=log to identify sequential information updates](https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA23)
- [ARIA19: Using ARIA role=alert or Live Regions to Identify Errors](https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA19)
- [F103: Failure of Success Criterion 4.1.3 due to providing status messages that cannot be programmatically determined through role or properties](https://www.w3.org/WAI/WCAG22/Techniques/failures/F103)

### Automated rules

No automated rule is claimed for this pattern. That is not evidence that an engine cannot detect part of it; it means this catalogue does not rely on an automated mapping here.

### Behavioural checks

- **status-message-announced** (documented-only) — Trigger an asynchronous action that produces a status message and inspect the rendered live region, its text, and its role after the update. Confirm focus did not move.

  - Expected: The message exists in a live region with the intended politeness and atomicity, and focus remains on the triggering control.
  - Fixture: [fixtures/status-messages/missing-live-region.html](../fixtures/status-messages/missing-live-region.html)
- **status-message-replaced** (documented-only) — Trigger two successive updates and confirm both are announced or the latest replaces the previous one as intended, without duplicate announcements.

  - Expected: Each intended update is announced once.
  - Fixture: [fixtures/status-messages/polite-status.html](../fixtures/status-messages/polite-status.html)

### Assistive technology checks

- **status-announcement** — With a supported screen reader, trigger a success message, a progress update, and an error message, and confirm each is announced without moving focus.
 (voiceover, nvda)
  - Expected: The message is announced once, at the intended priority, without a focus change.
- **status-log-navigation** — For a log of sequential updates, navigate the log and confirm the messages are available in order.
 (voiceover, nvda)

### Manual checks

- Confirm the message conveys the result in text and does not rely on color, icon, or animation alone.
- Confirm the message remains available long enough to read and can be retrieved if it disappears.
- Confirm a routine success does not interrupt the user, and an urgent error is announced promptly.
- Confirm the message does not move focus or change context.
- Confirm repeated updates do not produce duplicate announcements.
- Confirm the message remains usable at 200% zoom and in forced-colors mode.

## Recommended solutions

Options are listed in the repository's preferred repair hierarchy: native platform first, then existing project and installed framework capabilities, then upstream fixes, established patterns, and finally a new implementation.

### Use a persistent role="status" region and update its text

**Strategy:** 1. Native platform capability · **Option id:** `native-status-role`

A role="status" region is implicitly polite and atomic. Render the region before the update, then change its text so assistive technology announces the new message without moving focus.

**Applies to:** Platforms: web; Dependency: aria-live-region (platform)

**Compatibility:** Confirmed compatibility. ARIA live regions are supported by current screen readers and browsers, with product-specific timing and verbosity differences.

**Verified versions:** current Chromium, current Firefox, current Safari

**Guidance:**

- Render an empty role="status" element in the initial page and write the message text into it after the action completes.
- Use role="alert" only for urgent, time-sensitive errors; do not use it for routine success messages.
- Do not put role="alert" and aria-live="assertive" on the same element; choose one mechanism.
- Keep the message concise and include the outcome, not only an icon or color.
- Do not move focus to the status region. If the message requires action, provide a link or button and let the user choose.
- Keep the message visible long enough to read, and provide a way to review a message that disappears.
- Prefer &lt;output&gt; only for the result of a calculation; do not use it as a generic toast container.

**Sources:** [ARIA: status role](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/status_role); [ARIA: aria-live attribute](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-live); [&lt;output&gt; HTML output element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/output); [ARIA22: Using role=status to present status messages](https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA22); [F103: Failure of Success Criterion 4.1.3 due to providing status messages that cannot be programmatically determined through role or properties](https://www.w3.org/WAI/WCAG22/Techniques/failures/F103)

**Known limitations:**

- Announcement timing and phrasing vary by screen reader and browser.
- A region that is inserted with its text already present may not be announced; the region should exist before the update.
- If the message is removed too quickly, the screen reader may not finish announcing it.
- A live region cannot repair a message that is vague or missing.

**Option evidence:** source-reviewed; last verified 2026-12-08.

### Use the project's existing announcer or notification helper

**Strategy:** 2. Existing project component · **Option id:** `existing-project-announcer`

If the project already has a shared announcer, toast, or notification helper, correct its live-region behavior once instead of adding a second announcement mechanism.

**Applies to:** Technology-agnostic; applicability is decided from project context.

**Compatibility:** Potential compatibility. Applicability depends on the project's existing notification infrastructure, which the catalogue cannot inspect.

**Guidance:**

- Find the shared announcer or notification component and check whether it creates a persistent live region.
- Fix the politeness, atomicity, duplicate-announcement, and timeout behavior in the shared helper.
- Make the helper require a text message and reject icon-only notifications.
- Verify the shared component with a screen reader, not only with a visual test.
- Do not add a second toast library to fix one message.

**Sources:** The project's existing announcer or notification helper

**Known limitations:**

- The catalogue cannot verify the project's helper or its consumers.
- A shared change can affect many messages and needs regression coverage.

**Option evidence:** proposed; no verification date recorded.

### Use the Angular CDK LiveAnnouncer

**Strategy:** 3. Installed framework or design system component · **Option id:** `angular-cdk-live-announcer`

Angular CDK provides a LiveAnnouncer service for projects already using Angular Material or the CDK.

**Applies to:** Platforms: web; Framework: angular (version not specified); Dependency: @angular/cdk (runtime)

**Compatibility:** Potential compatibility. Applies only when Angular and the CDK are already in use.

**Guidance:**

- Use the documented LiveAnnouncer service rather than inserting an ad hoc live region in each component.
- Announce a concise message after the action completes, and choose polite or assertive deliberately.
- Verify the announcement with a screen reader in the project's own application shell.
- Do not use the service to announce every keystroke or every visual change.

**Sources:** [Angular CDK accessibility](https://material.angular.dev/cdk/a11y/overview)

**Required dependencies (not installed automatically):**

- `@angular/cdk` (runtime) — Only appropriate if the project already uses Angular Material or the CDK.

**Known limitations:**

- Adds an Angular-specific API and requires the CDK to be an accepted dependency.
- The service does not choose message content or politeness for the product.
- The catalogue has not tested this service in an application.

**Option evidence:** source-reviewed; last verified 2026-12-08; licence MIT.

### Use Drupal's existing announce API

**Strategy:** 3. Installed framework or platform API · **Option id:** `drupal-announce`

Drupal core provides Drupal.announce() to place a message in a live region. Use it where the project already runs Drupal instead of adding a separate announcement library.

**Applies to:** Platforms: web; Framework: drupal (11.x)

**Compatibility:** Potential compatibility. Applies to Drupal projects that use the core announce API. The Drupal 11.x source was inspected, but no Drupal site was run.

**Verified versions:** 11.x source inspected

**Guidance:**

- Call Drupal.announce() with a concise, translated message after the asynchronous action completes.
- Use the documented priority only for genuinely urgent messages; keep routine updates polite.
- Do not remove or duplicate the core live region; inspect the rendered DOM after the update.
- Test the announcement with a screen reader; the API does not validate the message content.

**Sources:** [Drupal 11.x announce JavaScript](https://github.com/drupal/drupal/blob/11.x/core/misc/announce.js)

**Required dependencies (not installed automatically):**

- `drupal` (platform) — Drupal core provides the announce API; themes or contributed modules may alter it.

**Known limitations:**

- Drupal.announce() is a messaging helper; it does not decide whether a message is necessary or well worded.
- The catalogue did not run a Drupal site or verify a specific release.

**Option evidence:** proposed; no verification date recorded; licence GPL-2.0-or-later.

### Use WordPress's wp.a11y.speak()

**Strategy:** 3. Installed framework or platform API · **Option id:** `wordpress-wp-a11y-speak`

WordPress core exposes wp.a11y.speak() for accessible announcements in admin and theme JavaScript. Use it where the project already runs WordPress rather than adding a separate announcer.

**Applies to:** Platforms: web; Framework: wordpress (version not specified)

**Compatibility:** Potential compatibility. Applies to WordPress projects whose scripts run in an environment where wp.a11y is available. The WordPress core script was inspected, but no WordPress site was run.

**Guidance:**

- Call wp.a11y.speak() with a concise message after the asynchronous action completes.
- Choose the documented politeness option deliberately; keep routine success messages polite.
- Confirm the message is translated and does not rely on an icon or color.
- Test the rendered announcement with a screen reader.

**Sources:** [WordPress a11y script](https://github.com/WordPress/WordPress/blob/master/wp-includes/js/dist/a11y.js)

**Required dependencies (not installed automatically):**

- `wordpress` (platform) — WordPress core provides wp.a11y; the script must be enqueued.

**Known limitations:**

- The script may not be loaded on the front end unless the theme or plugin enqueues it.
- The catalogue did not run a WordPress site or verify a specific release.

**Option evidence:** proposed; no verification date recorded; licence GPL-2.0-or-later.

## Approaches to avoid

- Adding a toast that is only visual, with no live region and no persistent text.
- Using role="alert" for routine success messages.
- Combining role="alert" and aria-live="assertive" on the same element.
- Inserting a live region and its message at the same time, so the message is not announced.
- Moving focus to the message or to the top of the page when it appears.
- Removing the message after a short fixed timeout with no way to retrieve it.
- Announcing every keystroke or every minor visual change.
- Treating a visual toast test as evidence that screen reader users are informed.

## Preference applicability

Status meaning must survive every colour scheme, contrast level and forced palette. Text prefixes, icons and roles carry the meaning; colour is supplementary.

**Evidence level:** implemented. This is not a conformance result.

**Media features and user mechanisms:** `prefers-color-scheme`, `prefers-contrast`, `forced-colors`

**Semantic token relationships:** `--error`, `--error-surface`, `--warning`, `--warning-surface`, `--success`, `--success-surface`, `--text`

### Project policy

- Name the state in text, for example Error or Success, and do not rely on the colour name.
- Keep status text and boundaries visible in forced colours.
- Do not use GrayText as a generic muted status colour.

### Non-colour cues that must remain

- Error, Warning and Success text prefixes.
- Distinct status icons.
- role alert or role status where appropriate.

### Preference-specific verification

- Confirm the status remains understandable with colour removed.
- Confirm the status remains visible in both light and dark forced palettes.
- Confirm a live region announces the change without moving focus.

### Applicable AAA opportunities (not AA requirements)

- Provide explicit guidance on the next step and preserve the message until it is no longer relevant.

### Limitations

- Colour vision simulation is supplementary and cannot represent every person's perception.
- Automated checks do not establish that the message is understandable.

**Laboratory example:** [Preference laboratory](../../preferences/lab/index.html)

## How to verify a repair

Verification is layered. A passing automated result is evidence about the rules that ran; it is not a conformance result. Record what was not tested.

### Automated

No check is claimed in this layer for this pattern.

### Behavioural

- Trigger the action and assert the message text exists in a live region with the expected role and politeness.
- Assert focus remains on the triggering control after the message appears.
- Trigger two updates and assert each intended message is announced once.
- Assert a disappearing message remains available long enough to read or can be retrieved.

### Assistive technology

- Verify the message is announced without a focus change with at least one supported screen reader.
- Verify urgent errors are announced promptly and routine success messages do not interrupt.
- Verify a sequential log can be navigated in order.

### Manual

- Confirm the message states the outcome in plain text and does not rely on color, icon, or animation.
- Confirm the message is timely, specific, and not duplicated.
- Confirm a message that disappears has a retrieval mechanism or a sufficient timeout.
- Confirm the message remains usable at 200% zoom and in forced-colors mode.

### Evidence to record

- Record the action, message, role, politeness, and whether focus moved.
- Record the screen reader, browser, and operating system used.
- Record the timing between the action and the announcement.
- Treat a visual check as insufficient evidence for 4.1.3.

## Going beyond AA

WCAG 2.2 Level AA is the baseline. The following Level AAA criteria are opportunities, not AA obligations. Implementing one or more does not establish Level AAA conformance.

### 2.2.3 — No Timing

Avoid fixed time limits on messages that convey information; if a message must disappear, provide a way to pause, extend, or retrieve it.

**Assessment:** automated none; manual required. **Status:** opportunity.

### 2.3.3 — Animation from Interactions

Respect prefers-reduced-motion for toast, slide-in, and progress animations, and allow non-essential animation to be disabled.

**Assessment:** automated partial; manual required. **Status:** opportunity.

### 1.4.6 — Contrast (Enhanced)

With prefers-contrast: more, use enhanced contrast for status text and strengthen icons, especially when the message is small or transient.

**Assessment:** automated partial; manual recommended. **Status:** opportunity.

## Upstream contribution opportunities

A merged or closed upstream item is not resolution. Resolution requires the supported release to be adopted and the user-facing behaviour to be retested.

- **announcer-upstream** — If a shared notification component cannot create a persistent live region or cannot avoid duplicate announcements, contribute the behavior upstream rather than adding an announcer per feature.
 (owner: The component maintainer; status: identified)
- **drupal-announce-upstream** — If Drupal.announce() or a contributed messaging module loses the live region in a specific rendering path, prepare an upstream issue with the rendered DOM and the expected announcement.
 (owner: Drupal core or the contributed module maintainer; status: identified)
  - https://github.com/drupal/drupal/blob/11.x/core/misc/announce.js

## Evidence and sources

Sources are listed for provenance. They are not reproduced. `ai_scraping` records the source policy observed; `not-recorded` does not mean permission was granted.

- [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/) — W3C; type: standard; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [ARIA: status role](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/status_role) — MDN Web Docs; type: specification; AI scraping: allowed; licence: CC BY-SA 2.5; last verified: 2026-12-08
- [ARIA: aria-live attribute](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-live) — MDN Web Docs; type: specification; AI scraping: allowed; licence: CC BY-SA 2.5; last verified: 2026-12-08
- [&lt;output&gt; HTML output element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/output) — MDN Web Docs; type: specification; AI scraping: allowed; licence: CC BY-SA 2.5; last verified: 2026-12-08
- [ARIA22: Using role=status to present status messages](https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA22) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [ARIA23: Using role=log to identify sequential information updates](https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA23) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [F103: Failure of Success Criterion 4.1.3 due to providing status messages that cannot be programmatically determined through role or properties](https://www.w3.org/WAI/WCAG22/Techniques/failures/F103) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [Drupal 11.x announce JavaScript](https://github.com/drupal/drupal/blob/11.x/core/misc/announce.js) — Drupal; type: api-documentation; AI scraping: restricted; licence: GPL-2.0-or-later; last verified: 2026-12-08
- [Angular CDK accessibility](https://material.angular.dev/cdk/a11y/overview) — Angular; type: api-documentation; AI scraping: restricted; licence: MIT; last verified: 2026-12-08
- [WordPress a11y script](https://github.com/WordPress/WordPress/blob/master/wp-includes/js/dist/a11y.js) — WordPress; type: api-documentation; AI scraping: restricted; licence: GPL-2.0-or-later; last verified: 2026-12-08
- The project's existing announcer or notification helper — This project; type: project-internal; AI scraping: not-recorded; licence: not recorded; last verified: not verified

### Stable relationships

- `addresses` → `wcag:4.1.3` (exact)
- `informed-by` → `w3c-technique:ARIA22` (exact)
- `informed-by` → `w3c-technique:F103` (exact)
- `verified-by` → `behavioral:status-message-announced` (partial)
- `enhancement` → `wcag:2.2.3` (contextual)

## Known assessment gaps

- Structural fixture checks for live-region presence and absence were executed on 2026-12-08 in headless Chromium. They confirm markup, not announcement. No screen reader tested whether the message was spoken.
- No assistive-technology testing was performed for this record.
- Framework and platform options were reviewed from source or documentation only.
- Automated engines do not reliably evaluate whether a status message is announced, timely, or meaningful; no axe rule is claimed for this pattern.
- Announcement timing varies by screen reader and browser and requires product-specific testing.

<details markdown="1">
<summary>Record metadata</summary>

- Record id: `status-messages`
- Schema version: `1.0`
- Review status: source-reviewed
- Last verified: 2026-12-08
- Review notes: External source URLs were checked on 2026-12-08. WCAG mappings were checked against the WCAG 2.2 Recommendation. This record intentionally claims no automated axe rule for status announcement. Structural fixture checks were executed on 2026-12-08, but no screen reader tested whether a message was spoken, so the record is not marked assistive-technology-tested. It is not marked fixture-tested because announcement behavior was not executed.

- Canonical YAML: [status-messages.yaml](../data/status-messages.yaml)
- Full catalogue: [catalogue.json](../generated/repair-patterns/catalogue.json)
- Compact index: [index.json](../generated/repair-patterns/index.json)

</details>
