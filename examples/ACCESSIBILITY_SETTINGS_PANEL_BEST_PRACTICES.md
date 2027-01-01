---
title: Accessibility Settings Panel Best Practices
---

# Accessibility Settings Panel Best Practices

Settings complement an accessible default; they do not fix inaccessible
content or replace a person's browser, OS or assistive technology preferences.
Use the [preference policy](preferences/PREFERENCE_POLICY.md) for precedence,
privacy and independent preference dimensions. Do not infer a disability
from a setting.

## Choose a panel appropriate to the task

An inline preferences form or non-modal disclosure may be a simpler option
when the user needs to refer to the page while changing settings. Do not trap
Tab in a non-modal panel. Use a modal only when background interaction needs
to be suspended. Prefer the native `dialog` element with `showModal()`;
the [keyboard guide](KEYBOARD_ACCESSIBILITY_BEST_PRACTICES.md#9-modal-dialogs)
and [APG modal dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
describe the interaction requirements.

## Modal integration

- Provide an explicit, named opener and Close button. Give the dialog a stable
  name from its heading. Move focus inside on opening; a Close button can be a
  sensible initial focus for short panels, while a focusable heading may
  provide context for longer content. Do not make the entire dialog tabbable.
- Keep the background inert and prevent background scrolling. Let the panel
  scroll vertically when content grows. Restore the page scroll behaviour
  and focus to the opener or a logical replacement on close.
- Verify Tab and Shift+Tab cannot reach background controls, Escape dismisses
  the dialog, and Close and Reset remain reachable. Do not implement a
  competing custom focus trap when the native modal suffices.
- Prefer readable labels, native form controls, visible and programmatic
  states, and 44 × 44 CSS pixel targets when practical. WCAG AA has a separate
  target-size criterion with its own thresholds and exceptions.
- At 320 CSS pixels and with larger text, allow groups and labels to wrap
  and the panel to fill the viewport as needed. Do not set fixed heights on
  text containers. Test combined spacing, font and case changes while open.
- Hide options and their headings only when not applicable; do not hide
  a site-wide preference simply because its effect is not present on this
  page. If a focused option disappears, move focus to a logical remaining
  control inside the modal before hiding it.
- Reset only the settings this panel owns; do not clear all origin storage.
  Keep native control state synchronized and announce the reset once via a
  polite live region inside the dialog. Let native controls communicate
  their own states rather than repeating them through a live region.
- When scripts, persistence or modal support fail, keep the page usable.
  Report a persistence failure without losing the user's in-memory choices.

## Worked reference example

Open the [optional settings example](preferences/settings/index.html) (served
over HTTP or HTTPS). It reuses the shared semantic theme and demonstrates
System/Light/Dark, larger text, wider spacing, original capitalization,
optional reading font, reduced decoration and pause for its own automatic
text updates. It is not the storage-free preference laboratory.
A separate player integration can add the
[media capability rules](AUDIO_VIDEO_ACCESSIBILITY_BEST_PRACTICES.md#user-preferences-and-changing-player-capabilities)
where media is present; the example does not pretend to exercise playback.

The key pattern is a native dialog, an explicit opener and reset, and a
single status element inside the modal:

```html
<button id="open-settings" type="button" aria-haspopup="dialog">
  Accessibility settings
</button>
<dialog id="settings-panel" aria-labelledby="settings-title">
  <h2 id="settings-title" tabindex="-1">Accessibility settings</h2>
  <button type="button" id="close-settings">Close</button>
  <!-- Native, labelled preference controls -->
  <button type="button" id="reset-settings">Reset to defaults</button>
  <p role="status" id="reset-status"></p>
</dialog>
```

See the reference example scripts for initialization, persistence, reset,
focus restoration and progressive enhancement.

## Verification

Record browser, viewport, preference values, assistive technology and
whether the check actually ran. The automated test in the preference
tooling is a regression guard, not a conformance claim.

| Scenario | Expected observation |
| --- | --- |
| Open, Tab, reverse Tab, Escape, Close | Focus stays in the modal until dismissal; returns logically; page scrolling is restored |
| 320 CSS pixels with 175% site text and WCAG spacing overrides | All controls and headings remain readable, scrollable and reachable without horizontal page scroll |
| 200% resize and 320 CSS pixel reflow separately | No loss of function or content under the applicable WCAG tests |
| Forced colours, light/dark, reduced decoration | Focus, boundaries, and state remain distinguishable |
| Reset after explicit choices | Return to defaults; unrelated storage survives; one appropriate reset announcement; no loss of reading position |
| No scripts or failed storage | Readable defaults; no dead controls; storage failure leaves current choices usable |
| Remove an applicable component while its option is focused | Empty group hidden and focus moves logically within the modal |

A DOM or accessibility-tree check cannot establish what a screen reader
actually announces. Verify reset and state changes with real assistive
technology separately. See the [manual testing guide](MANUAL_ACCESSIBILITY_TESTING_GUIDE.md).

## Related guidance

- [Preference policy](preferences/PREFERENCE_POLICY.md)
- [Theme architecture](MODERN_CSS_THEME_ARCHITECTURE.md)
- [Keyboard accessibility](KEYBOARD_ACCESSIBILITY_BEST_PRACTICES.md)
- [Behavioural checks](BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md)
- [User personalization](USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.md)
