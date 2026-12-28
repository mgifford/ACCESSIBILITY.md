---
title: Accessibility finding visualization
---

# Accessibility finding visualization

**Status:** Proposed reference approach, reviewed against the FOSDEM draft
implementation on 2026-12-28. This is not a published finding interchange
standard or a validated shared library.

A comparison viewer can help a reviewer answer one practical question:
**Where should I look to understand the barrier and the proposed improvement?**
An optional annotation layer can display known accessibility findings over the
relevant Before and After views, with equivalent text and reproduction steps.
It is an inspection and education aid, not a scanner, a remediation overlay,
a substitute for assistive technology, or a conformance claim.

Read this guide with:

- [Accessibility finding tracking](ACCESSIBILITY_FINDING_TRACKING.md) for
  identity, actionability, lifecycle, and policy classification;
- [Fingerprint profiles](fingerprints/README.md) for the frozen correlation
  contracts;
- [Finding schema](schemas/README.md) for machine-readable interchange;
- [Technical evidence](ACCESSIBILITY_FINDING_EVIDENCE.md) and the
  [technical finding template](ACCESSIBILITY_TECHNICAL_FINDING_TEMPLATE.md)
  for reproducible evidence, Playwright MCP, and manual verification.

## Separate identity, evidence, and visual presentation

Treat visualization as a consumer of finding records. It must work equally
well with an axe-core or other engine result, manual inspection, a report
from a disabled person, or an observation investigated with browser tools.
A technical locator, automated rule, fingerprint, or WCAG mapping is not a
condition of valid intake.

The flow is:

1. Record the barrier and its evidence in the existing finding store.
2. Correlate findings using the canonical fingerprint profiles where enough
   stable information exists.
3. Create a small, project-owned presentation projection for reviewed
   findings selected for display. Reference the source record rather than
   copying it into a second source of truth.
4. Resolve the appropriate target or region separately in each comparison
   document and state. Get fresh geometry from the rendered document.
5. Present the marker, equivalent explanation, navigation, evidence,
   limitations, and expected improvement. Re-test independently of locating
   or displaying the marker.

| Identifier or datum | Purpose |
| --- | --- |
| Finding record ID or tracker reference | Identify the source record or tracked work. |
| Pattern fingerprint | Correlate a candidate shared pattern within a defined scope. |
| Occurrence fingerprint | Correlate an occurrence at a normalized location under a versioned profile. |
| Presentation key | Select an annotation or deep link within a particular viewer. |
| Raw locator, target geometry, screenshots | Locate or illustrate evidence in a particular document, state, and observation. |

Use the complete fingerprint digest and profile name for correlation; the
abbreviated display ID is not a unique identifier. A presentation key is not
a fingerprint. Neither an outline's position nor its ordinal number should
be hashed into one. Keep the existing `a11y/pattern/v1` and
`a11y/occurrence/v1` profiles unchanged. The pattern's `state_key` is a
stable product-intrinsic state, not theme, viewport, build, or browser.
A named occurrence test profile is allowed only when explicitly configured
under the existing profile contract. A changed selector, moved element,
different screenshot, or renumbered annotation must not in itself change
identity; follow the existing normalization and migration rules.

A record without fingerprints can still have a presentation projection
using a local record reference. Do not generate a plausible-looking digest,
claim equivalence from similar geometry, or invent an identity for a missing
record. A resolved target is evidence about location, not proof of a shared
root cause.

## Illustrative presentation projection

Use the existing finding schema (2.0 or 2.1, with the latter's optional policy
classification) as the interchange record. A viewer can maintain a separate
manifest keyed to its finding store, or use a project-owned absolute HTTP(S)
URI key in the schema's `extensions` field. Validate that extension locally.
Do not add a competing canonical schema or redefine fingerprint inputs to suit
the viewer.

This intentionally illustrative JSON is a presentation projection, **not** a
canonical finding record, a verified FOSDEM finding, or a proposed universal
format. Its record reference is fictional. It describes HTML locators for a
specific viewer; the source record supplies the barrier, provenance, impact,
test results, and review status.

```json
{
  "finding_ref": "urn:example:findings:footer-contrast",
  "presentation_key": "footer-contrast",
  "view": {
    "variant": "contrast-links",
    "route": "/",
    "conditions": { "site_theme": "light" }
  },
  "before": {
    "kind": "element",
    "selector": "footer .license",
    "label": "Footer license text"
  },
  "after": {
    "kind": "element",
    "selector": "footer .license",
    "label": "Corresponding footer text"
  },
  "instruction": "Compare the readability of the footer text.",
  "expected_after": "Text meets the applicable contrast requirement."
}
```

A projection may target one element, an intentional group, a named region,
or an expected absence. Keep the Before and After locators independent:
markup, names, order, and layout may change. Record the intended match
cardinality, target specificity, and reproduction state. If there is no
reliable element, show a named region or textual task, not a fabricated
rectangle. For example, a missing skip link could be described in relation
to the beginning of the page and the main content, with keyboard steps.
A missing accessible name, focus trap, announcement, or reading-order
problem may have no useful single visual target.

## Interpret results without overstating evidence

Evidence and visual location have independent states. Preserve source method,
review status, policy obligation, rule or criterion if applicable, recorded
conditions, observation time, version and build, and any uncertainty. See
the tracking guide for the authoritative actionability and lifecycle policy.

Distinguish these examples in the viewer:

| Condition | Presentation |
| --- | --- |
| Reviewed observation, target resolved | Explain the barrier and locate its actual target or region. |
| Engine incomplete result or unreviewed risk | Label as needing review, not a confirmed violation. |
| Enhanced accessibility opportunity | Identify the applicable requirement or aspiration, without assigning severity solely by conformance level. |
| Evidence unavailable, stale, or incompatible with the current state | Show the limitation; do not present a current verified claim. |
| Missing, ambiguous, invalid, hidden, offscreen, or expected absent target | Explain which case applies; never silently guess a match. |
| No matching violation recorded | Describe the scope and conditions of the actual check. Do not infer a fix or conformance. |
| After target resolved | Label as a corresponding comparison location. Only independent verification can establish the outcome. |

Check the actual frame document, route, build, conditions, and navigation
generation before drawing or correlating evidence. Suspend annotations while
a document is changing, outside the intended comparison, or unreadable.
Resolve selector chains in their intended frame and shadow-root context;
do not query individual parts as unrelated top-level selectors. In particular,
if an engine locator cannot be parsed, resolved, or confidently associated
with a presentation target, label the evidence as uncorrelated or page-level.
Do not silently treat an empty association as absence of a violation.
If a group only partly resolves or is visible, report that rather than
claiming every member was highlighted.

An annotation may describe the intended improvement even when the evidence
is historical. Make the recorded and current conditions explicit, including
effective theme, viewport, browser, and relevant interaction state. Do not
change a finding's status or regenerate its fingerprint because a marker is
not visible, a selector stops matching, or a viewer is toggled off.

## Design an accessible, non-invasive viewer

- Default to off. Use a native labeled toggle and expose the selection state.
  Keep a shareable deep link to the annotation, not just its ordinal.
- Provide a text list with a meaningful title, user impact, source and
  evidence status, conditions, reproduction steps, expected result,
  and any applicable standard reference. The list must be usable without
  seeing the marker.
- Provide keyboard-operable Previous, Next, and Locate actions. Preserve
  focus when redrawing or updating the list; announce essential selection
  changes and failures without repeated live-region noise. Locate may move
  the relevant frame's scroll position when explicitly requested, but must
  not move its keyboard focus or activate the tested UI. When both sides
  are located, use actual target positions rather than assuming equal scroll
  offsets locate equivalent content.
- Render numbered or distinct-pattern outlines in the viewer's own layer.
  Pair text and shape with color, use a neutral comparison marker for
  After, and avoid obscuring the tested content and focus indicators.
  Make purely visual markers inert and hidden from assistive technology;
  keep all controls and explanations in the viewer.
- Maintain WCAG 2.2 AA as the baseline for the viewer. Aim for enhanced
  contrast (1.4.6), robust visible and unobscured focus (2.4.12 and 2.4.13),
  and generous target sizes (2.5.5) where applicable. Respect forced colors,
  light and dark themes, reduced motion, text spacing, zoom, and reflow.
  Use system colors where appropriate; do not rely on color alone.
- Recalculate geometry after relevant frame loads, navigation, scroll,
  resizing, layout changes, and state changes while enabled. Account for
  fragmented inline boxes, clipping, and offscreen targets. Coalesce
  updates and remove listeners and markers when disabled. Do not run
  a scanner repeatedly merely to draw outlines.
- Keep the tested document's DOM, accessibility tree, semantics, styles,
  event handling, tab order, and measured appearance unchanged by the
  annotation feature. Disable annotations when collecting visual evidence
  of the original defect or measuring the tested content.

The FOSDEM pilot uses a same-origin parent-owned overlay. A different-origin
comparison must use an existing authorized, read-only transport to resolve
targets and return bounded geometry, or fall back to text and screenshots.
Validate the origin, source window, side, expected state, and request
identifier; discard stale or unsolicited responses. Do not weaken iframe
isolation, broaden script privileges, expose private content or permit
arbitrary remote code execution to make markers work.

[Sa11y](https://github.com/ryersondmp/sa11y) demonstrates useful approaches
for contextual explanations and navigation, including a
[custom check API](https://sa11y.netlify.app/developers/custom-checks/).
It is a content QA tool, not a required viewer dependency. In a before/after
lab, inserting annotations into the tested page risks changing the thing
being measured. Prefer the non-invasive viewer architecture for this use.

## Playwright and MCP as evidence authoring tools

Use [Playwright MCP](https://github.com/microsoft/playwright-mcp), or a
maintained Playwright test, to inspect the actual frame, reproduce the
barrier, identify semantic or CSS locators, capture relevant DOM and computed
styles, collect screenshots, and record the state transition. The technical
evidence guide explains how to preserve provenance and convert exploratory
observations to repeatable tests.

A Playwright MCP element reference or CDP node ID is session-specific.
Do not use it as a durable locator, fingerprint, or deep link. Preserve
the actual test conditions, stable locator candidates, steps, and review
decision. Capture actual keyboard interaction, focus behavior, and relevant
assistive technology observations where needed. An accessibility-tree
snapshot alone cannot establish what a screen reader announces or whether
visual contrast and focus appearance are adequate. Redact personal or
sensitive content, and do not publish unrestricted screenshots or raw DOM.

Neither MCP nor a language model belongs in the runtime path for viewing a
recorded finding. A static, reviewable manifest and deterministic browser
resolution should suffice. Detection and remediation remain independent.

## Pilot and review gates

Start with the FOSDEM comparison's contrast and link distinction variant.
See [FOSDEM issue #46](https://github.com/mgifford/FOSDEM-website/issues/46),
[the draft PR #47](https://github.com/mgifford/FOSDEM-website/pull/47), and
[its review pack at the reviewed revision](https://github.com/mgifford/FOSDEM-website/blob/c4398175717bd7cf4759ff02df41be21c090146a/tools/compare/ANNOTATION-REVIEW.md).

At the 2026-12-28 review, PR #47 was open and draft. Its Pages workflow
succeeded on commit `c439817`, and the author reports 80 viewer fixture
assertions, actual contrast snapshot selector checks, and representative
screenshots. It uses a project-local annotation manifest and structured
axe results, not the canonical finding schema or fingerprint profiles.
The independent manual-region fixture is useful evidence of the concept,
but the production manifest does not yet include a reviewed manual finding.
The draft does not claim that the public site is already serving the change.
This guide does not certify the implementation or independently reproduce
its browser checks.

Before generalizing the pilot, verify the following:

- The before/after finding can be located with the overlay off by following
  the same reproduction steps; test instrumentation and the viewer do not
  alter the tested content.
- At least one real manually identified barrier can be represented and
  located without requiring a scanner result; a missing element or
  behavioral barrier can be explained with a suitable region or steps.
- Recorded engine evidence can be correlated with the intended target;
  invalid or unresolved engine selector chains, stale or mismatched
  documents, and absent results remain distinct from an observed pass.
- A deep link, page change, reload, scroll, and layout or theme change
  select and locate the correct targets, including deliberately different
  Before and After positions. No stale markers appear on other pages.
- A keyboard user retains focus through list updates; real screen-reader
  sessions establish that the text alternative and status updates work.
  Verify text contrast, focus, forced colors, reduced motion, reflow,
  and zoom; distinguish viewer checks from checks of the site frames.
- A finding record and its existing fingerprints survive changes to
  annotation numbering, geometry, and the renderer without mutation.
  Where the producer does not yet export canonical identities, document
  a mapping rather than inventing digests.

Only after the pilot is accepted should
[Drupal Core Lab issue #203](https://github.com/mgifford/drupal-core-lab/issues/203)
proceed. Reuse its existing finding store and fingerprint logic, not the
FOSDEM format as another authoritative store. Adapt target resolution to
the Lab's distinct origins, existing explicit-origin messaging, recorded
checkpoints, AJAX and dialog state, and preference emulation. The same-origin
DOM calls from FOSDEM are not portable as-is. Record an explicit reuse and
security review before adopting a common package.

Design System Lab, Open Scans, Vital Core, and a shared library or normative
visualization schema are out of scope until the two pilots demonstrate a
stable need. Do not duplicate the schema, fingerprint profiles, or evidence
guide in each project.

## References

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [Finding tracking](ACCESSIBILITY_FINDING_TRACKING.md)
- [Technical evidence](ACCESSIBILITY_FINDING_EVIDENCE.md)
- [Playwright MCP](https://github.com/microsoft/playwright-mcp)
- [Sa11y custom checks](https://sa11y.netlify.app/developers/custom-checks/)

Available under the repository's [MIT License](../LICENSE).
