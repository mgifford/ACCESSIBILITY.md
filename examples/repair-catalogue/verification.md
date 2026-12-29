---
title: Verification and evidence
---

# Verification and evidence

A repair is not "done" because the source code changed. It is verified only for
the states, methods, and environments that were actually exercised, and the
evidence must say what remains untested.

This page is the verification contract for the repair catalogue. It describes
what each layer can establish, how to record evidence, and how to avoid
converting a test result into a conformance claim.

## The layers

| Capability | Purpose | What it can establish | What it cannot establish |
| --- | --- | --- | --- |
| axe-core (or another rule engine) | Automated rule evaluation | That the specified rules did not detect a violation in the scanned state | That the page conforms, that the tested state is representative, or that untested criteria pass |
| Playwright | Browser interaction and behavioural assertions | That the rendered interaction behaved as asserted in the tested browser and state | That the behaviour is correct for every input method, browser, or assistive technology |
| Guidepup | Screen reader interaction and spoken output | That the recorded screen reader produced the observed output in the recorded environment | That all screen readers or users experience the same result |
| Virtual Screen Reader | Simulated screen reader behaviour | A fast approximation of the accessibility tree and navigation | Real assistive-technology behaviour or user experience |
| Human evaluation | Contextual judgement and usability | Whether the result is understandable, useful, and appropriate for the content and users | Statistical coverage, or conformance beyond the evaluated scope |

None of these layers replaces another. A clean automated result is not a
conformance result. A passing behavioural test is not a passing assistive-
technology test. An assistive-technology test is not a substitute for evaluation
with disabled people.

## 1. Deterministic rule verification

The repository's Playwright examples use axe-core 4.11.1. The current npm
release is newer; pin and record the version you actually run. Rule identifiers
and WCAG tags can change between releases.

```js
import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '@playwright/test';

test('dialog has no detected naming violations', async ({ page }) => {
  await page.goto('/fixtures/dialogs/accessible-name.html');
  await page.getByRole('button', { name: 'Open preferences' }).click();

  const results = await new AxeBuilder({ page })
    .withRules(['aria-dialog-name'])
    .analyze();

  expect(results.violations).toEqual([]);
  // incomplete results need review; do not treat them as passes.
  expect(results.incomplete).toEqual([]);
});
```

A passing result establishes only that the specified rule detected no violation
in the tested state. It does not establish that the dialog is named well, that
focus moves into it, or that WCAG 4.1.2 is satisfied.

The rule identifiers used by the catalogue are checked against the repository's
installed axe-core version during validation. That check proves the identifier
exists; it does not prove the rule is appropriate for the barrier.

## 2. Behavioural verification

Playwright can assert what a user would observe after an interaction: focus,
visibility, state, and focus restoration.

```js
import { test, expect } from '@playwright/test';

test('dialog has a name and restores focus', async ({ page }) => {
  await page.goto('/fixtures/dialogs/accessible-name.html');

  const trigger = page.getByRole('button', { name: 'Open preferences' });
  await trigger.click();

  const dialog = page.getByRole('dialog', { name: 'Preferences' });
  await expect(dialog).toBeVisible();

  // This initial-focus assertion is specific to this fixture's intended
  // behaviour. Do not generalise it to every dialog.
  await expect(dialog.getByRole('button', { name: 'Close' })).toBeFocused();

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});
```

`expect(locator).toBeHidden()` is the documented inverse of `toBeVisible()`.
`expect(locator).not.toBeVisible()` is a valid composition of documented APIs,
but `toBeHidden()` is the clearer named assertion.

Behavioural checks are still environment-specific. Record the browser version,
viewport, color mode, and any state setup. Do not assert a behaviour that the
fixture does not explicitly document; initial focus, dismissal, and
containment are product decisions, not universal dialog requirements.

The repository already provides:

- [`../playwright/reflow-risk.mjs`](../playwright/reflow-risk.mjs) — a Reflow risk indicator.
- [`../playwright/focus-visible-risk.mjs`](../playwright/focus-visible-risk.mjs) — a Focus Visible risk indicator.
- [`../playwright/fixtures/`](https://github.com/mgifford/ACCESSIBILITY.md/tree/main/examples/playwright/fixtures) — deterministic Reflow and Focus Visible fixtures.
- [`../BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md`](../BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) — the canonical result vocabulary, including `cantTell` and confirmed-for-instance findings.

The catalogue reuses those fixtures for the focus and responsive patterns. It
does not duplicate the modules.

## 3. Assistive-technology verification with Guidepup

Guidepup automates real screen readers. It is not installed in this repository,
and no Guidepup test was run for the first ten records. The following is
documented API shape, not executed evidence.

Observed on 2026-12-09:

- `@guidepup/guidepup` 0.41.0 declares Node.js `>=24`.
- `@guidepup/playwright` 0.21.0 declares peer dependencies `@playwright/test
  >=1.62.1` and `@guidepup/guidepup >=0.38.0`.
- This repository's Playwright examples pin Playwright 1.56.1 and declare Node.js
  `>=20`.

Adopting Guidepup therefore requires a deliberate toolchain upgrade and a
platform decision. Do not add it to a project merely to make a verification
checkbox pass.

### What Guidepup provides

- VoiceOver on macOS, NVDA on Windows, and Orca on Linux through one API.
- A Playwright fixture package (`@guidepup/playwright`) with `nvdaTest`,
  `voiceOverTest`, `orcaTest`, and `screenReaderTest`, plus `withGuidepup` for
  configuration.
- Navigation and spoken-output methods such as `start()`, `stop()`,
  `perform(command)`, `press(key)`, `lastSpokenPhrase()`,
  `spokenPhraseLog()`, and `capture(action)`.
- `navigateToWebContent()` in the Playwright integration, which moves the screen
  reader to the first element of the document body.

### Illustrative structure

```js
// Illustrative only. Guidepup is not installed in this repository.
import { nvdaTest as test } from '@guidepup/playwright';
import { expect } from '@playwright/test';

test('dialog announces its name', async ({ page, nvda }) => {
  await page.goto('/fixtures/dialogs/accessible-name.html');
  await page.getByRole('button', { name: 'Open preferences' }).click();

  await nvda.navigateToWebContent();
  const spoken = await nvda.spokenPhraseLog();

  // Assert meaning, not an identical speech string across products.
  expect(spoken.join(' ')).toContain('Preferences');
});
```

The exact API may change. Check the current [Guidepup documentation](https://www.guidepup.dev/)
and the installed package version before writing or running a test.

### What to record

- Screen reader and version.
- Operating system and version.
- Browser and version.
- The interaction performed and the state tested.
- The expected semantic information.
- The observed output or a concise paraphrase.
- Test limitations, including whether speech capture was complete
  (`capture: "initial"` captures only the first page of output by default) and
  whether the environment was headed or headless.
- That the test was not run, if the environment was unavailable. A missing
  Guidepup environment is an explicit `untested` status, never a pass.

Do not assert identical speech strings across screen readers, browsers, or
languages. Assert the presence and order of meaningful information, with a
recorded tolerance for phrasing differences.

### Known limitations

- Guidepup is platform-bound and needs a real screen reader; real-reader tests
  force headed browsers and serial execution.
- Orca does not implement `press()` or `type()`; calling them throws.
- The Virtual Screen Reader package is a simulation, not real assistive
  technology, and its own documentation says it should augment rather than
  replace real screen reader testing.
- Announcement timing and phrasing depend on the screen reader's settings,
  verbosity, language, and speed.

## 4. Human evaluation

Human evaluation answers questions no tool can:

- Is the accessible name accurate and useful in this context?
- Is the error language actionable for the person who will read it?
- Is the initial focus target appropriate for this task?
- Does the page remain understandable when magnified, reflowed, or read in a
  different language?
- Does the repair create a new barrier for a different group?

Human evaluation must be performed by someone with the relevant competence. It
does not require a contributor with a disability to disclose a disability or to
serve as the sole reviewer.

## Evidence record

Use this shape when reporting a repair, in an issue, pull request, or test
result. It is compatible with the repository's
[finding schema](../schemas/README.md) without duplicating it.

```yaml
repair:
  pattern_id: dialogs
  barrier_ids:
    - dialog-unnamed
  option_id: native-dialog-element
  change_summary: Added aria-labelledby and moved initial focus to the close control.

  automated:
    engine: axe-core
    version: 4.11.1
    rules:
      - aria-dialog-name
    state: dialog open
    result: no violations
    incomplete: 0

  behavioural:
    tool: playwright
    version: 1.56.1
    browser: Chromium
    assertions:
      - dialog is visible with the name "Preferences"
      - focus is on the Close control after open
      - Escape closes the dialog and restores focus to the trigger
    result: passed

  assistive_technology:
    status: untested
    reason: No supported screen reader environment was available.

  manual:
    status: performed
    reviewer_role: accessibility specialist
    finding: The dialog name matches the visible heading and the initial focus is appropriate.

  limitations:
    - The test covered the open and Escape states only.
    - The background inertness was not verified with a screen reader.
```

A record with `status: untested` is more useful than a fabricated pass. The
catalogue's `assessment_gaps` field exists for the same reason.

## What not to claim

Do not claim:

- WCAG conformance from an automated scan, a behavioural test, or an
  assistive-technology test alone.
- That a repair is verified because the code compiles or the test file exists.
- That a screen reader announced something when no screen reader was run.
- That every dialog, form, or button is fixed because one fixture passed.
- That a component library is accessible because its documentation says so.
- That a passing rule covers the whole success criterion it references.
- That an AAA enhancement establishes Level AAA conformance.

## Related guidance

- [Manual Accessibility Testing](../MANUAL_ACCESSIBILITY_TESTING_GUIDE.md)
- [Behavioral Accessibility Automation](../BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md)
- [CI/CD Accessibility Best Practices](../CI_CD_ACCESSIBILITY_BEST_PRACTICES.md)
- [Accessibility Bug Reporting](../ACCESSIBILITY_BUG_REPORTING_BEST_PRACTICES.md)
- [Accessibility Finding Tracking](../ACCESSIBILITY_FINDING_TRACKING.md)
- [Beyond AA](../BEYOND_AA_BEST_PRACTICES.md)
