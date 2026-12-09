---
title: Component and design-system curation
---

# Component and design-system curation

This page records the candidate frameworks, component libraries, design systems,
and guidance sources reviewed for the repair catalogue. It is **not** a ranking,
an endorsement, or a claim that a library is accessible.

The machine-readable discovery entry for each source is in
[`../TRUSTED_SOURCES.yaml`](../TRUSTED_SOURCES.yaml). Catalogue repair options
link to those entries through `trusted_source_id`.

## Evaluation questions

For every candidate:

- Is the canonical URL current, and does it resolve?
- Is the project actively maintained, archived, or a successor?
- What licence applies to the code and to the documentation?
- Which components does it actually cover for the barrier?
- Which technologies and versions does it support?
- Is accessibility documentation available, and is it documentation or
  independently observed behaviour?
- Are tests available, and were they executed for this review?
- What known limitations or migration costs apply?

"Reviewed" below means the documentation, licence, version, and maintenance
metadata were inspected on 2026-12-08. It does not mean the component was
installed, tested in an application, or evaluated with assistive technology.

## Frameworks and component libraries

| Candidate | Licence | Version observed | Maintenance | Used in a pattern | Notes |
| --- | --- | --- | --- | --- | --- |
| [React Aria](https://react-aria.adobe.com/) | Apache-2.0 | react-aria-components 1.23.0 | Active | Yes — dialogs, buttons, forms | Documentation covers keyboard and focus behavior. The consuming application still owns content, labels, and routing. |
| [Radix Primitives](https://www.radix-ui.com/primitives) | MIT | @radix-ui/react-dialog 1.3.4 | Active | Yes — dialogs | Unstyled primitives; the project owns styling, headings, and focus decisions. |
| [Ariakit](https://ariakit.com/) | MIT | @ariakit/react 0.4.44 | Active | No | Dialog documentation reviewed as a candidate. Not added to the first ten patterns. |
| [Angular CDK](https://material.angular.dev/cdk/a11y/overview) | MIT | @angular/cdk 22.3.2 | Active | Yes — status messages | Provides focus and live-announcement utilities. Does not choose message content or priority. |
| [Angular Material](https://material.angular.dev/) | MIT | @angular/material 22.3.2 | Active | No | Evaluated as part of the Angular ecosystem; CDK is the narrower dependency used by the catalogue. |
| [Reka UI](https://reka-ui.com/) | MIT | reka-ui 2.12.0 | Active | No | Vue primitives evaluated as a candidate. Not used by a pattern yet. |
| [Headless UI](https://headlessui.com/) | MIT | @headlessui/react 2.2.10 | Active | No | React and Vue components evaluated as a candidate. Not used by a pattern yet. |
| [Lion](https://lion-web.netlify.app/) | MIT | @lion/ui 0.28.0 | Active | No | Web component library evaluated as a candidate. Shadow DOM and styling need project testing. |
| [Web Awesome](https://webawesome.com/) | MIT | @awesome.me/webawesome 3.15.0 | Active | No | Recorded as the maintained successor to Shoelace. Shoelace is archived upstream; do not adopt the archived package by default. |
| [Deque Cauldron](https://github.com/dequelabs/cauldron) | MPL-2.0 | Documentation reviewed | Active | No | React design system evaluated as a candidate. Documentation and tests are not an independent assessment of a consuming product. |
| [Drupal core](https://github.com/drupal/drupal) | GPL-2.0-or-later | 11.x source | Active | Yes — dialogs, forms, status | Form API, announce helper, and dialog API inspected in source. No Drupal site was run. Drupal.org documentation blocked automated access. |
| [Wagtail](https://docs.wagtail.org/) | BSD-3-Clause | 8.1.1 docs | Active | No | Evaluated; no dedicated accessibility component catalogue was established in this review. Templates and editor components remain project responsibilities. |
| [WordPress core](https://developer.wordpress.org/coding-standards/wordpress-coding-standards/accessibility/) | GPL-2.0-or-later | Core script reviewed | Active | Yes — status messages | Coding standards and the `wp.a11y` helper were inspected. No WordPress site was run. |

## Design systems

| Candidate | Licence | Version observed | Maintenance | Used in a pattern | Notes |
| --- | --- | --- | --- | --- | --- |
| [USWDS](https://designsystem.digital.gov/) | See repository LICENSE | @uswds/uswds 3.14.0 | Active | Yes — dialogs, buttons, forms, navigation, images | Government component and pattern guidance. The design system does not decide the project's content, labels, or validation rules. |
| [GOV.UK Design System](https://design-system.service.gov.uk/) | MIT | govuk-frontend 6.6.0 | Active | Yes — buttons, forms, navigation, focus | Strong documented patterns for error summaries, headers, skip links, and focus states. Coverage is UK-service-oriented. |
| [NHS Design System](https://service-manual.nhs.uk/design-system) | MIT | nhsuk-frontend 10.7.2 | Active | No | Evaluated as a candidate for UK health services. Not used by a pattern yet. |
| [GC Design System](https://design-system.canada.ca/) | MIT | @gcds-core/components 1.7.1 | Active | No | Evaluated as a candidate for Government of Canada services. Not used by a pattern yet. |
| [Canada.ca design](https://design.canada.ca/) | Government of Canada terms | Web guidance | Active | No | Evaluated as design guidance; not a component package used by the catalogue. |
| [Carbon](https://www.carbondesignsystem.com/) | Apache-2.0 | @carbon/styles 1.121.0 | Active | Yes — color contrast | Token and theme guidance reviewed. Token documentation does not verify a project's composited colors. |
| [PatternFly](https://www.patternfly.org/) | MIT | @patternfly/react-core 6.7.0 | Active | No | Evaluated as a candidate. Not used by a pattern yet. |

## Standards and technology-independent guidance

| Source | Role | Use in the catalogue |
| --- | --- | --- |
| [WCAG 2.2](https://www.w3.org/TR/WCAG22/) | Normative standard | Criterion identifiers and levels are validated against the Recommendation. |
| [WCAG 2.2 Techniques](https://www.w3.org/WAI/WCAG22/Techniques/) | Informative techniques and documented failures | Cited as implementation guidance, never as a conformance proof. |
| [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/) | Informative authoring patterns | Cited for established interaction behavior, with a preference for native elements. |
| [W3C ACT Rules](https://www.w3.org/WAI/standards-guidelines/act/rules/) | Testable rules | Cited only when a rule was identified; no blanket mapping is claimed. |
| [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/Accessibility) | Platform and API documentation | Cited for element and attribute behavior. |
| [Inclusive Components](https://inclusive-components.design/) | Component design guidance | Candidate guidance; not a component library or conformance test. |
| [Accessibility Developer Guide](https://www.accessibility-developer-guide.com/) | Developer guidance | Candidate guidance. |
| [The A11Y Project](https://www.a11yproject.com/) | Community guidance and checklists | Discovery and orientation. |
| [Deque axe-core](https://github.com/dequelabs/axe-core) | Automated engine | Rule identifiers are validated against the installed version. |
| [Guidepup](https://www.guidepup.dev/) | Screen reader automation | Documented; not installed and not executed in this repository. |
| [Playwright](https://playwright.dev/) | Browser automation | Used for the existing behavioural suites and the catalogue fixture checks. |

## Deliberate exclusions

- **Shoelace** is archived upstream. The maintained successor, Web Awesome, is
  recorded instead. Existing Shoelace consumers need a migration review, not a
  new recommendation.
- **Overlay-only "accessibility" products** are not treated as repairs. They do
  not fix the underlying component, and they can introduce new barriers.
- **Unmaintained component libraries** are not added to repair options merely
  because they once documented accessibility.
- **A component library is not a conformance shortcut.** Adopting a library does
  not make a product conform, and the catalogue does not say that it does.

## What was not done

- No framework or design-system component was installed in an application and
  tested with assistive technology for this review.
- No independent security review, performance benchmark, or licence legal review
  was performed.
- No claim is made that a listed project covers every barrier in a pattern.
- Version numbers are point-in-time observations from npm or source inspection
  on 2026-12-08; they can change.

## Adding a candidate

1. Verify the canonical URL, title, owner, licence, and current version.
2. Check whether the project is archived, deprecated, or superseded.
3. Review the accessibility documentation and whether tests exist.
4. Record known limitations and native alternatives.
5. Add the entry to `TRUSTED_SOURCES.yaml` with `curation_status` and a review
   note.
6. Add a repair option only when it is needed for a barrier and the review
   supports the claim. Add its `trusted_source_id` to the option's source.
7. Do not describe a candidate as accessible, endorsed, or conformant.
