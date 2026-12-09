---
title: "Browse the accessibility repair catalogue"
description: "Browse repair patterns by component, WCAG criterion, testing rule, technology, repair strategy, review status, and AAA opportunity."
---

# Browse the repair catalogue

Every repair pattern is a curated record connecting a user barrier to WCAG requirements, detection methods, established repair options, verification procedures, provenance, and AAA opportunities. Start from the situation that matches your work.

## Start with your situation

- **I am building a component.** Start with [Prevention and remediation workflows](../README.md#prevention-and-remediation) and then choose the component below.
- **I have an accessibility test failure.** Find the engine and rule below, then open the matching pattern.
- **I am working with a particular framework or design system.** Use the technology lists below; compatibility is evaluated against your own installed context.
- **I need to verify a repair.** Read [Verification and evidence](verification.md) and use the pattern's verification section.
- **I want to improve beyond WCAG AA.** Use the AAA list below. These are opportunities, not AA requirements.

## By component

- **button** — [buttons](patterns/buttons.md)
- **color-contrast** — [color-contrast](patterns/color-contrast.md)
- **dialog** — [dialogs](patterns/dialogs.md)
- **focus-indicator** — [focus-indicators](patterns/focus-indicators.md)
- **form** — [forms](patterns/forms.md)
- **image** — [images-and-svg](patterns/images-and-svg.md)
- **layout** — [responsive-layouts](patterns/responsive-layouts.md)
- **navigation** — [navigation](patterns/navigation.md)
- **status-message** — [status-messages](patterns/status-messages.md)
- **target** — [target-size](patterns/target-size.md)

## By WCAG 2.2 success criterion

- **1.1.1 Non-text Content** (Level A): Buttons, Images, icons, and SVG
- **1.3.1 Info and Relationships** (Level A): Buttons, Dialogs and modal overlays, Forms and validation, Navigation and landmarks
- **1.3.4 Orientation** (Level AA): Responsive layouts, zoom, and reflow
- **1.3.5 Identify Input Purpose** (Level AA): Forms and validation
- **1.4.1 Use of Color** (Level A): Color contrast, Focus indicators, Forms and validation, Images, icons, and SVG, Status messages and live regions
- **1.4.3 Contrast (Minimum)** (Level AA): Color contrast
- **1.4.4 Resize Text** (Level AA): Responsive layouts, zoom, and reflow
- **1.4.5 Images of Text** (Level AA): Color contrast, Images, icons, and SVG
- **1.4.6 Contrast (Enhanced)** (Level AAA): Color contrast
- **1.4.8 Visual Presentation** (Level AAA): Responsive layouts, zoom, and reflow
- **1.4.9 Images of Text (No Exception)** (Level AAA): Images, icons, and SVG
- **1.4.10 Reflow** (Level AA): Responsive layouts, zoom, and reflow, Pointer target size
- **1.4.11 Non-text Contrast** (Level AA): Color contrast, Focus indicators
- **1.4.12 Text Spacing** (Level AA): Responsive layouts, zoom, and reflow
- **2.1.1 Keyboard** (Level A): Buttons, Dialogs and modal overlays, Focus indicators, Navigation and landmarks
- **2.1.2 No Keyboard Trap** (Level A): Dialogs and modal overlays
- **2.2.1 Timing Adjustable** (Level A): Status messages and live regions
- **2.4.1 Bypass Blocks** (Level A): Navigation and landmarks
- **2.4.3 Focus Order** (Level A): Dialogs and modal overlays, Status messages and live regions
- **2.4.4 Link Purpose (In Context)** (Level A): Navigation and landmarks
- **2.4.6 Headings and Labels** (Level AA): Dialogs and modal overlays
- **2.4.7 Focus Visible** (Level AA): Buttons, Focus indicators, Navigation and landmarks
- **2.4.8 Location** (Level AAA): Navigation and landmarks
- **2.4.11 Focus Not Obscured (Minimum)** (Level AA): Focus indicators, Responsive layouts, zoom, and reflow
- **2.4.13 Focus Appearance** (Level AAA): Focus indicators
- **2.5.3 Label in Name** (Level A): Buttons
- **2.5.5 Target Size (Enhanced)** (Level AAA): Pointer target size
- **2.5.8 Target Size (Minimum)** (Level AA): Pointer target size
- **3.2.1 On Focus** (Level A): Status messages and live regions
- **3.2.3 Consistent Navigation** (Level AA): Navigation and landmarks
- **3.3.1 Error Identification** (Level A): Buttons, Forms and validation, Status messages and live regions
- **3.3.2 Labels or Instructions** (Level A): Forms and validation
- **3.3.3 Error Suggestion** (Level AA): Forms and validation
- **3.3.4 Error Prevention (Legal, Financial, Data)** (Level AA): Forms and validation
- **3.3.7 Redundant Entry** (Level A): Forms and validation
- **3.3.8 Accessible Authentication (Minimum)** (Level AA): Forms and validation
- **4.1.2 Name, Role, Value** (Level A): Buttons, Dialogs and modal overlays, Forms and validation, Images, icons, and SVG, Navigation and landmarks
- **4.1.3 Status Messages** (Level AA): Dialogs and modal overlays, Forms and validation, Status messages and live regions

## By automated engine and rule

### axe-core

- `area-alt`: Images, icons, and SVG
- `aria-command-name`: Buttons
- `aria-dialog-name`: Dialogs and modal overlays
- `aria-hidden-focus`: Dialogs and modal overlays
- `aria-input-field-name`: Forms and validation
- `aria-required-attr`: Buttons
- `aria-valid-attr-value`: Buttons
- `autocomplete-valid`: Forms and validation
- `button-name`: Buttons
- `color-contrast`: Color contrast
- `color-contrast-enhanced`: Color contrast
- `form-field-multiple-labels`: Forms and validation
- `heading-order`: Navigation and landmarks
- `image-alt`: Images, icons, and SVG
- `image-redundant-alt`: Images, icons, and SVG
- `input-image-alt`: Images, icons, and SVG
- `label`: Forms and validation
- `label-title-only`: Forms and validation
- `landmark-one-main`: Navigation and landmarks
- `landmark-unique`: Navigation and landmarks
- `link-name`: Navigation and landmarks
- `meta-viewport`: Responsive layouts, zoom, and reflow
- `nested-interactive`: Buttons
- `object-alt`: Images, icons, and SVG
- `region`: Navigation and landmarks
- `role-img-alt`: Images, icons, and SVG
- `scrollable-region-focusable`: Responsive layouts, zoom, and reflow
- `select-name`: Forms and validation
- `skip-link`: Navigation and landmarks
- `svg-img-alt`: Images, icons, and SVG
- `target-size`: Pointer target size

A rule identifier is an engine-specific detection aid, not a WCAG criterion. Passing a rule does not establish conformance.

## By framework, component library, or design system

- **angular**: Status messages and live regions
- **carbon**: Color contrast
- **drupal**: Dialogs and modal overlays, Forms and validation, Status messages and live regions
- **govuk**: Buttons, Color contrast, Focus indicators, Forms and validation, Navigation and landmarks
- **react**: Buttons, Dialogs and modal overlays, Forms and validation
- **uswds**: Buttons, Color contrast, Dialogs and modal overlays, Forms and validation, Images, icons, and SVG, Navigation and landmarks, Responsive layouts, zoom, and reflow
- **wordpress**: Status messages and live regions

## By repair strategy

- **1. Native platform capability**: Buttons, Color contrast, Dialogs and modal overlays, Focus indicators, Forms and validation, Images, icons, and SVG, Navigation and landmarks, Responsive layouts, zoom, and reflow, Status messages and live regions, Pointer target size
- **2. Existing project component**: Buttons, Color contrast, Dialogs and modal overlays, Focus indicators, Forms and validation, Images, icons, and SVG, Navigation and landmarks, Responsive layouts, zoom, and reflow, Status messages and live regions, Pointer target size
- **3. Installed framework or design system component**: Buttons, Color contrast, Dialogs and modal overlays, Focus indicators, Forms and validation, Images, icons, and SVG, Navigation and landmarks, Responsive layouts, zoom, and reflow, Status messages and live regions
- **3. Installed framework or platform API**: Dialogs and modal overlays, Forms and validation, Status messages and live regions
- **5. Established external pattern**: Buttons, Dialogs and modal overlays, Focus indicators, Navigation and landmarks, Responsive layouts, zoom, and reflow, Pointer target size

## By review status

- **source-reviewed**: Buttons, Color contrast, Dialogs and modal overlays, Focus indicators, Forms and validation, Images, icons, and SVG, Navigation and landmarks, Responsive layouts, zoom, and reflow, Status messages and live regions, Pointer target size

Review status is an evidence level. It is not an accessibility score, and `source-reviewed` does not mean independently tested.

## Level AAA opportunities

- **1.4.6 Contrast (Enhanced)**: Buttons, Color contrast, Dialogs and modal overlays, Focus indicators, Forms and validation, Images, icons, and SVG, Responsive layouts, zoom, and reflow, Status messages and live regions
- **1.4.8 Visual Presentation**: Color contrast, Responsive layouts, zoom, and reflow
- **1.4.9 Images of Text (No Exception)**: Color contrast, Images, icons, and SVG
- **2.2.3 No Timing**: Status messages and live regions
- **2.3.3 Animation from Interactions**: Dialogs and modal overlays, Status messages and live regions
- **2.4.8 Location**: Navigation and landmarks
- **2.4.9 Link Purpose (Link Only)**: Navigation and landmarks
- **2.4.12 Focus Not Obscured (Enhanced)**: Dialogs and modal overlays, Focus indicators, Navigation and landmarks, Responsive layouts, zoom, and reflow
- **2.4.13 Focus Appearance**: Buttons, Dialogs and modal overlays, Focus indicators, Navigation and landmarks, Pointer target size
- **2.5.5 Target Size (Enhanced)**: Buttons, Pointer target size
- **3.3.5 Help**: Forms and validation
- **3.3.6 Error Prevention (All)**: Forms and validation
- **3.3.9 Accessible Authentication (Enhanced)**: Forms and validation

## By user preference or user mechanism

- **any-hover**: Buttons, Responsive layouts, zoom, and reflow
- **any-pointer**: Buttons, Responsive layouts, zoom, and reflow
- **custom-style-sheets**: Responsive layouts, zoom, and reflow
- **forced-colors**: Buttons, Color contrast, Focus indicators, Status messages and live regions
- **hover**: Buttons, Responsive layouts, zoom, and reflow
- **pointer**: Buttons, Responsive layouts, zoom, and reflow
- **prefers-color-scheme**: Buttons, Color contrast, Focus indicators, Status messages and live regions
- **prefers-contrast**: Buttons, Color contrast, Focus indicators, Status messages and live regions
- **prefers-reduced-motion**: Focus indicators
- **text-spacing**: Responsive layouts, zoom, and reflow
- **user-selected-colours**: Color contrast
- **zoom**: Responsive layouts, zoom, and reflow

Preference applicability is project guidance. It is not a conformance level and does not replace the normative requirement.

## Machine-readable access

- [Compact index](generated/repair-patterns/index.json) — patterns and facets for filtering.
- [Full catalogue](generated/repair-patterns/catalogue.json) — complete canonical records as JSON.
- [Repair-pattern JSON Schema](generated/repair-patterns/schema.json) — validation contract.
- [Technology-context JSON Schema](generated/repair-patterns/technology-context.schema.json) — context contract.
- [Deterministic retrieval](lib/retrieve.mjs) — reference implementation of applicability and ranking.

These files are static. They do not require an LLM, an external API, or an MCP server.
