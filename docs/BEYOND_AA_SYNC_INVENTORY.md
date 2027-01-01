---
title: Beyond AA Cross-Repository Change Inventory
description: Canonical changes for the accessibility-skills synchronization after WCAG 2.2 AA became the baseline and AAA an explicit stretch goal.
layout: prose
---

# Beyond AA Cross-Repository Change Inventory

This inventory tells the later
[accessibility-skills](https://github.com/mgifford/accessibility-skills)
implementation what changed in this canonical repository, where it should land,
and what evidence the derivative should require.

It is a planning record. It does not:

- modify the companion repository;
- advance synchronization metadata;
- require every canonical change to produce a skill change; or
- replace the existing sync workflow.

A canonical change requires a recorded sync decision, not necessarily a skill
edit. Follow [SYNC_WORKFLOW.md](https://github.com/mgifford/accessibility-skills/blob/main/SYNC_WORKFLOW.md)
and the repository's [cross-repository synchronization rules](../AGENTS.md#cross-repository-synchronization).
Do not copy a canonical guide over a skill, and do not edit both repositories
during a read-only check.

## Status

| Field | Value |
|---|---|
| Prepared | 2026-12-08 |
| Canonical repository | `mgifford/ACCESSIBILITY.md` |
| Downstream repository | `mgifford/accessibility-skills` |
| Downstream changes applied | No |
| Sync metadata advanced | No |
| Canonical baseline | WCAG 2.2 Level AA |
| Canonical stretch goal | Applicable WCAG 2.2 Level AAA criteria |

## Summary

| Downstream destination | Primary canonical source | Priority |
|---|---|---|
| `ACCESSIBILITY-general` | [AGENTS.md](../AGENTS.md), [Beyond AA](../examples/BEYOND_AA_BEST_PRACTICES.md) | High |
| `color-contrast` | [Color Contrast](../examples/COLOR_CONTRAST_ACCESSIBILITY_BEST_PRACTICES.md) | High |
| `keyboard` | [Keyboard](../examples/KEYBOARD_ACCESSIBILITY_BEST_PRACTICES.md) | High |
| `touch-pointer` | [Touch and Pointer](../examples/TOUCH_POINTER_ACCESSIBILITY_BEST_PRACTICES.md) | High |
| `navigation` | [Navigation](../examples/NAVIGATION_ACCESSIBILITY_BEST_PRACTICES.md) | Medium |
| `anchor-links` | [Anchor Links](../examples/ANCHOR_LINKS_ACCESSIBILITY_BEST_PRACTICES.md) | Medium |
| `content-design` | [Content Design](../examples/CONTENT_DESIGN_ACCESSIBILITY_BEST_PRACTICES.md) | Medium |
| `plain-language` | [Plain Language](../examples/PLAIN_LANGUAGE_ACCESSIBILITY_BEST_PRACTICES.md) | Medium |
| `forms` | [Forms](../examples/FORMS_ACCESSIBILITY_BEST_PRACTICES.md) | High |
| `user-personalization` | [User Personalization](../examples/USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.md) | Medium |
| `light-dark-mode` | [Light and Dark Mode](../examples/LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES.md) | Medium |
| `audio-video` | [Audio and Video](../examples/AUDIO_VIDEO_ACCESSIBILITY_BEST_PRACTICES.md) | Medium |
| `manual-testing` | [Manual Testing](../examples/MANUAL_ACCESSIBILITY_TESTING_GUIDE.md) | High |
| `behavioral-a11y` | [Behavioral Accessibility Automation](../examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) | Medium |
| `axe-rules` | [Axe Rules Coverage](../examples/AXE_RULES_COVERAGE.md), [Axe Rules Reference](../examples/AXE_RULES_REFERENCE.md) | High |
| `ci-cd` | [CI/CD Accessibility](../examples/CI_CD_ACCESSIBILITY_BEST_PRACTICES.md) | High |
| `bug-reporting` | [Bug Reporting](../examples/ACCESSIBILITY_BUG_REPORTING_BEST_PRACTICES.md) | High |
| Planner workflow | [Beyond AA](../examples/BEYOND_AA_BEST_PRACTICES.md), [AGENTS.md](../AGENTS.md) | High |
| Critic / reviewer workflow | [Accessibility Reviewer](../agents/ACCESSIBILITY_REVIEWER.md) | High |
| Optional `beyond-aa` skill | [Beyond AA](../examples/BEYOND_AA_BEST_PRACTICES.md) | Recommended |

Each destination below uses the fields requested by the canonical change plan.
They are guidance for the derivative, not text to copy verbatim.

## `ACCESSIBILITY-general`

- **Canonical file:** [AGENTS.md](../AGENTS.md),
  [Beyond AA](../examples/BEYOND_AA_BEST_PRACTICES.md), [ACCESSIBILITY.md](../ACCESSIBILITY.md).
- **What changes:** The general skill must state that WCAG 2.2 AA is the
  baseline and applicable AAA criteria are an explicit stretch goal; require
  identification of AAA opportunities, default low-risk enhancements, regression
  protection, escalation of significant decisions, and separate reporting.
- **WCAG mappings:** Level AAA criteria generally; no single criterion.
- **Preferred defaults:** 7:1 normal-text contrast and 4.5:1 large text with
  `prefers-contrast: more` (AA otherwise), 44 by 44
  CSS-pixel targets, unobscured focus, real text, meaningful links and headings,
  reduced-motion support, concurrent input, accessible authentication.
- **Decision requirements:** security architecture, brand identity, editorial
  meaning, information density, application behavior, data preservation,
  specialist media and translation.
- **Verification:** A review of a component, page, or task identifies applicable
  AAA criteria; required findings and enhanced opportunities are separated; no
  conformance claim is inferred.

## `color-contrast`

- **Canonical file:** [Color Contrast](../examples/COLOR_CONTRAST_ACCESSIBILITY_BEST_PRACTICES.md).
- **What changes:** Keep the default at AA, and reach 7:1 normal text and 4.5:1
  large text with `prefers-contrast: more`; soften contrast for
  `prefers-contrast: less` without going below AA; check secondary text, navigation, links,
  labels, help text, errors, and interactive states in every theme; retain the WCAG 2.x contrast method and do not
  substitute APCA.
- **WCAG mappings:** 1.4.6 Contrast (Enhanced) (AAA); 1.4.3 and 1.4.11 remain the
  required baseline; 2.4.13 Focus Appearance (AAA) for indicator contrast.
- **Preferred defaults:** AA token pairs, with 7:1 / 4.5:1 pairs for
  `prefers-contrast: more`; measured pair documentation;
  light, dark, increased-contrast, and forced-color checks; separate enhanced
  rule results.
- **Decision requirements:** brand palette changes that alter identity; legal
  or contractual contrast thresholds; exceptions for logotypes or incidental
  text.
- **Verification:** Measured ratios per theme and state; baseline and enhanced
  axe results kept separate; incomplete results retained; no conformance claim.

## `keyboard`

- **Canonical file:** [Keyboard](../examples/KEYBOARD_ACCESSIBILITY_BEST_PRACTICES.md).
- **What changes:** Distinguish 2.4.7 (AA), 2.4.11 (AA), 2.4.12 (AAA), and
  2.4.13 (AAA); prefer fully unobscured focus; measure indicator area and
  focused-versus-unfocused pixel contrast; include 2.1.3 Keyboard (No
  Exception).
- **WCAG mappings:** 2.1.3, 2.4.12, 2.4.13 (AAA); 2.4.7 and 2.4.11 (AA).
- **Preferred defaults:** 3-pixel indicator with offset; visible in forced
  colors; sticky-header and overlay testing; keyboard alternatives to drag and
  pointer-only interactions.
- **Decision requirements:** layouts that require sticky overlays; composite
  widget behavior changes; disabling or remapping shortcuts.
- **Verification:** Complete keyboard task traversal, focus visibility under
  overlays, indicator geometry and pixel-contrast evidence, forced-colors check.

## `touch-pointer`

- **Canonical file:** [Touch and Pointer](../examples/TOUCH_POINTER_ACCESSIBILITY_BEST_PRACTICES.md).
- **What changes:** Prefer real 44 by 44 CSS-pixel targets; state the actual
  2.5.5 exceptions; add 2.5.6 Concurrent Input Mechanisms; do not claim inline
  links need 44-pixel boxes; measure rendered hit areas.
- **WCAG mappings:** 2.5.5 and 2.5.6 (AAA); 2.5.8 remains the AA requirement.
- **Preferred defaults:** `max(44px, 2.75rem)` targets; padding on the
  interactive element; icons unchanged; input modalities supported together.
- **Decision requirements:** essential or security-related input restrictions;
  designs that cannot enlarge a frequent control.
- **Verification:** Rendered target dimensions and hit areas at default size,
  zoom, text resizing, and translated labels; task completion with each input
  method.

## `navigation`

- **Canonical file:** [Navigation](../examples/NAVIGATION_ACCESSIBILITY_BEST_PRACTICES.md).
- **What changes:** Add location awareness (2.4.8), meaningful section headings
  (2.4.10), link purpose from link text alone (2.4.9), identifiable purposes
  (1.3.6), and change on request (3.2.5).
- **WCAG mappings:** 1.3.6, 2.4.8, 2.4.9, 2.4.10, 3.2.5 (AAA).
- **Preferred defaults:** Real breadcrumbs with `aria-current="page"`,
  descriptive links, consistent landmarks, no automatic context changes.
- **Decision requirements:** site information architecture; navigation labels
  that change editorial meaning; automatic redirects.
- **Verification:** Landmark and heading review, link-list review, breadcrumb
  state, no unexpected context change.

## `anchor-links`

- **Canonical file:** [Anchor Links](../examples/ANCHOR_LINKS_ACCESSIBILITY_BEST_PRACTICES.md).
- **What changes:** Prefer link text that makes sense alone (2.4.9), targeted
  reduced-motion behavior (2.3.3), strong focus appearance (2.4.13), fully
  visible focus after scrolling (2.4.12), and location awareness in tables of
  contents (2.4.8).
- **WCAG mappings:** 2.3.3, 2.4.8, 2.4.9, 2.4.12, 2.4.13 (AAA).
- **Preferred defaults:** Descriptive anchor text; `scroll-margin` offsets;
  no global animation-disabling hacks; visible focus after fragment navigation.
- **Decision requirements:** smooth-scroll product behavior; scroll-spy changes;
  heading permalink design.
- **Verification:** Keyboard fragment navigation, focus visibility, reduced
  motion emulation, screenshot difference where used as evidence only.

## `content-design`

- **Canonical file:** [Content Design](../examples/CONTENT_DESIGN_ACCESSIBILITY_BEST_PRACTICES.md).
- **What changes:** Add section headings (2.4.10), descriptive links (2.4.9),
  definitions for jargon and idioms (3.1.3), abbreviation expansions (3.1.4),
  reading-level alternatives (3.1.5), pronunciation help (3.1.6), and real text
  instead of images of text (1.4.9).
- **WCAG mappings:** 1.4.9, 2.4.9, 2.4.10, 3.1.3, 3.1.4, 3.1.5, 3.1.6 (AAA).
- **Preferred defaults:** Descriptive headings and links; glossaries; expanded
  acronyms on first use; plain-language summaries.
- **Decision requirements:** simplifying content that changes legal, medical, or
  editorial meaning; translation; brand voice.
- **Verification:** Content review with the intended audience; link-list and
  heading review; readability evidence labelled as an indicator, not a pass.

## `plain-language`

- **Canonical file:** [Plain Language](../examples/PLAIN_LANGUAGE_ACCESSIBILITY_BEST_PRACTICES.md).
- **What changes:** Present 3.1.5 as requiring supplemental content or a simpler
  version when text exceeds lower secondary reading ability; clarify that Grade 8
  is a common practical local target, not an exact universal WCAG requirement;
  add 3.1.3, 3.1.4, and 3.1.6.
- **WCAG mappings:** 3.1.3, 3.1.4, 3.1.5, 3.1.6 (AAA).
- **Preferred defaults:** Short sentences, common words, front-loaded meaning,
  definitions, expansions, pronunciation help where ambiguity affects meaning.
- **Decision requirements:** content simplification that changes meaning;
  specialist terminology; translation and localization.
- **Verification:** Audience review, readability indicators with limitations,
  glossary and abbreviation checks; do not claim 3.1.5 satisfaction from a
  readability score alone.

## `forms`

- **Canonical file:** [Forms](../examples/FORMS_ACCESSIBILITY_BEST_PRACTICES.md).
- **What changes:** Add context-sensitive help (3.3.5), error prevention for all
  submissions (3.3.6), safe re-authentication (2.2.5), timeout disclosure
  (2.2.6), enhanced accessible authentication (3.3.9), and 1.3.6 input purpose.
- **WCAG mappings:** 1.3.6, 2.2.5, 2.2.6, 3.3.5, 3.3.6, 3.3.9 (AAA); 2.5.5 for
  targets.
- **Preferred defaults:** Autocomplete tokens, help near the field, review and
  confirm or undo, preservation of work, passkeys and password managers, no
  puzzles.
- **Decision requirements:** authentication architecture, data retention and
  privacy, security controls, irreversible submissions.
- **Verification:** End-to-end task tests including validation, expiry,
  re-authentication, cancellation, and recovery; password-manager and keyboard
  tests; privacy and security review recorded.

## `user-personalization`

- **Canonical file:** [User Personalization](../examples/USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.md).
- **What changes:** Add 1.4.8 Visual Presentation (a real mechanism, not only
  CSS), 2.3.3 Animation from Interactions, 2.2.4 Interruptions, 2.5.6 Concurrent
  Input Mechanisms, and 1.4.6 enhanced contrast across user-selectable themes.
- **WCAG mappings:** 1.4.6, 1.4.8, 2.2.4, 2.3.3, 2.5.6 (AAA).
- **Preferred defaults:** Respect OS preferences; offer overrides; persist
  choices; do not override user preferences without consent; no global motion
  hacks.
- **Decision requirements:** preference storage and privacy; density changes;
  branding constraints on theme selection.
- **Verification:** Preference emulation and manual toggling; persistence;
  contrast in every theme; reduced motion; interruption controls.

## `light-dark-mode`

- **Canonical file:** [Light and Dark Mode](../examples/LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES.md).
- **What changes:** Meet AA in both themes, and 7:1 / 4.5:1 with
  `prefers-contrast: more`; test focus
  indicator contrast (2.4.13); support user-selectable foreground and background
  (1.4.8); keep real text (1.4.9).
- **WCAG mappings:** 1.4.6, 1.4.8, 1.4.9, 2.4.13 (AAA).
- **Preferred defaults:** System, light, and dark as one single-choice group;
  no flash of the wrong theme; same semantic tokens across themes; forced-colors
  and increased-contrast support.
- **Decision requirements:** brand color changes; manual theme selector behavior;
  user preference persistence.
- **Verification:** Contrast and focus measured in every theme; forced colors;
  preference persistence; no theme-specific information loss.

## `audio-video`

- **Canonical file:** [Audio and Video](../examples/AUDIO_VIDEO_ACCESSIBILITY_BEST_PRACTICES.md).
- **What changes:** Add 1.2.6 sign language, 1.2.7 extended audio description,
  1.2.8 media alternative, 1.2.9 live audio-only alternative, and 1.4.7 low or no
  background audio; distinguish these from the AA media requirements.
- **WCAG mappings:** 1.2.6, 1.2.7, 1.2.8, 1.2.9, 1.4.7 (AAA).
- **Preferred defaults:** Transcripts that include visual description; sign
  language where applicable; extended description where pauses are insufficient;
  live captions; clean foreground audio.
- **Decision requirements:** media production budget, interpreter and
  description services, editorial scope, live operational capability.
- **Verification:** Specialist review and player testing; synchronization;
  transcript accuracy; live rehearsal evidence. Do not claim completion because
  a caption file exists.

## `manual-testing`

- **Canonical file:** [Manual Accessibility Testing](../examples/MANUAL_ACCESSIBILITY_TESTING_GUIDE.md).
- **What changes:** Add enhanced checks for contrast, targets, fully visible
  focus, focus appearance, reading presentation, reduced motion, location and
  headings, link purpose, jargon, help and error prevention, re-authentication,
  and accessible authentication; require "not tested" reporting.
- **WCAG mappings:** 1.4.6, 1.4.8, 2.2.5, 2.2.6, 2.3.3, 2.4.8, 2.4.9, 2.4.10,
  2.4.12, 2.4.13, 2.5.5, 3.1.3, 3.1.4, 3.3.5, 3.3.6, 3.3.9 (AAA).
- **Preferred defaults:** Measure rather than eyeball; record criterion status;
  keep evidence scoped to page, state, theme, and build.
- **Decision requirements:** whether a specialized test or user research is
  required; severity judgments; conformance claims.
- **Verification:** Per-check evidence and explicit untested items; no
  conformance claim from a checklist.

## `behavioral-a11y`

- **Canonical file:** [Behavioral Accessibility Automation](../examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md).
- **What changes:** Add a section of enhanced checks that reuse existing
  infrastructure: rendered target dimensions, focus overlap/clipping geometry,
  focus appearance screenshot comparison, line length and resize, reduced-motion
  emulation, concurrent input, re-authentication, error prevention, and
  authentication alternatives.
- **WCAG mappings:** 1.4.8, 2.2.5, 2.3.3, 2.4.12, 2.4.13, 2.5.5, 2.5.6, 3.3.6,
  3.3.9 (AAA).
- **Preferred defaults:** Report evidence and unresolved questions for
  contextual checks; separate enhanced results from required findings; gate only
  deterministic failures or reviewed regressions.
- **Decision requirements:** introducing a new engine or dependency; elevating a
  criterion to a blocking gate.
- **Verification:** Executable checks with fixtures; `cantTell` preserved; a
  check demonstrated to fail on a known-broken fixture first.

## `axe-rules`

- **Canonical file:** [Axe Rules Coverage](../examples/AXE_RULES_COVERAGE.md),
  [Axe Rules Reference](../examples/AXE_RULES_REFERENCE.md).
- **What changes:** Document the three Level AAA rules
  (`color-contrast-enhanced`, `identical-links-same-purpose`,
  `meta-refresh-no-exceptions`), their mappings, default-disabled status,
  `withRules` versus `withTags`, and the need for contextual review; correct
  baseline examples that omit `wcag21a`.
- **WCAG mappings:** 1.4.6, 2.4.9, 2.2.4, 3.2.5 (AAA); tags `wcag2a`,
  `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`.
- **Preferred defaults:** Separate baseline and enhanced scans; preserve
  `incomplete`; record axe-core version.
- **Decision requirements:** whether an enhanced rule result blocks a merge;
  whether a criterion is elevated locally.
- **Verification:** Rule availability checked against the installed axe-core
  version (verified 4.11.1 in this change); no conformance claim from a clean
  scan.

## `ci-cd`

- **Canonical file:** [CI/CD Accessibility](../examples/CI_CD_ACCESSIBILITY_BEST_PRACTICES.md).
- **What changes:** Add a baseline-plus-enhanced Playwright/axe example with
  `wcag21a` in the baseline tags and the three AAA rules requested explicitly;
  retain incomplete and enhanced results; do not block routine merges on every
  aspirational finding.
- **WCAG mappings:** baseline tags plus 1.4.6, 2.4.9, 2.2.4, 3.2.5 (AAA).
- **Preferred defaults:** Required violations block; enhanced results report;
  explicit local requirements may block; tool versions and scope recorded.
- **Decision requirements:** changing the gate; elevating a criterion; accepting
  a regression.
- **Verification:** Tested workflow syntax; a run that demonstrates the enhanced
  scan executes; artifact or log evidence; no conformance claim.

## `bug-reporting`

- **Canonical file:** [Bug Reporting](../examples/ACCESSIBILITY_BUG_REPORTING_BEST_PRACTICES.md),
  [Finding Tracking](../examples/ACCESSIBILITY_FINDING_TRACKING.md).
- **What changes:** Report enhanced opportunities separately; require criterion
  status, obligation, evidence status, applicability, regression before/after,
  and decision owner; clarify that a AAA finding is `aspirational` unless
  elevated and is not automatically low severity.
- **WCAG mappings:** all AAA criteria as applicable.
- **Preferred defaults:** Keep the finding visible; do not suppress an
  unconfirmed result without the documented exception; preserve fingerprint
  identity.
- **Decision requirements:** obligation elevation; suppression; severity.
- **Verification:** A schema-valid finding record; correct classification examples
  unchanged; no fabricated evidence.

## Planner workflow

- **Canonical file:** [Beyond AA](../examples/BEYOND_AA_BEST_PRACTICES.md),
  [AGENTS.md](../AGENTS.md).
- **What changes:** The planner must identify applicable AAA criteria during
  requirements and design, propose low-risk defaults, and flag decisions that
  need product, content, security, or specialist input.
- **WCAG mappings:** the 31 AAA criteria, filtered by applicability.
- **Preferred defaults:** Enhanced targets, contrast, focus, headings, link
  text, motion, and input support in the initial plan.
- **Decision requirements:** scope, budget, media production, authentication
  architecture, brand, editorial meaning.
- **Verification:** A plan that lists required criteria, applicable enhanced
  opportunities, decisions, and evidence needed.

## Critic / reviewer workflow

- **Canonical file:** [Accessibility Reviewer](../agents/ACCESSIBILITY_REVIEWER.md).
- **What changes:** Perform three assessments (required, enhanced, broader
  inclusive design); keep deterministic and contextual evidence separate; avoid
  invented testing; correct severity so AAA findings are not automatically Low
  and clustered minor findings do not automatically become Critical.
- **WCAG mappings:** AA baseline plus applicable AAA criteria.
- **Preferred defaults:** Evidence-first findings; explicit "not tested" and
  "not applicable"; separate enhanced statuses.
- **Decision requirements:** conformance claims; severity; escalation; specialist
  review.
- **Verification:** Report structure includes scope, required findings, enhanced
  statuses, regressions, broader opportunities, limitations, and a statement of
  what was not established.

## Optional `beyond-aa` skill

A dedicated `beyond-aa` skill is useful for comprehensive reviews, but it must
not be the only place AAA consideration appears.

Recommendation:

- **Create it** as a compact decision aid: the 31 criteria by category, preferred
  defaults, escalation triggers, and reporting statuses.
- **Keep it optional.** `ACCESSIBILITY-general`, the topic skills, the planner,
  and the critic must each carry their share of the behavior. If the skill is not
  loaded, an agent must still consider applicable AAA criteria.
- **Do not duplicate** the full canonical guide. Link to it and keep the skill
  within the companion repository's normal skill size and structure.
- **Evaluate it** with the scenarios in
  [Beyond AA Evaluation Scenarios](../examples/BEYOND_AA_EVALUATION_SCENARIOS.md).

## Additional destinations discovered during implementation

| Downstream destination | Why | Suggested treatment |
|---|---|---|
| `image-alt-text` | 1.4.9 Images of Text and 2.4.9 link context interact with alternatives. | Add a short cross-reference to real text and descriptive links; do not duplicate. |
| `progressive-enhancement` | 2.2.5, 3.3.6, and beyond-WCAG resilience depend on progressive enhancement. | Add a cross-reference to preservation of work and error recovery. |
| `acr-reporting` | ACR/VPAT reporting must not overstate AAA or partial conformance. | Add a note that individual AAA criteria do not establish Level AAA. |
| `a11y-test` / testing workflow | Enhanced checks need executable evidence, not only prose. | Encode the enhanced behavioral checks and scenarios. |
| `a11y-workflow` | Orchestration should include an enhanced review step. | Add an enhanced assessment step after the required critique. |
| `upstream-first` | Enhanced accessibility can be lost through a dependency. | Add a cross-reference for recording an upstream regression or divergence. |

## Synchronization checklist

Before recording a sync decision:

- [ ] The canonical change is merged and its documentation builds.
- [ ] Each destination above has a decision: change, no change, or defer.
- [ ] No canonical guide was copied wholesale into a skill.
- [ ] The skill still labels AA as the baseline and AAA as a stretch goal.
- [ ] The skill does not claim conformance or invent testing evidence.
- [ ] Enhanced findings are classified as `aspirational` unless elevated.
- [ ] The skill does not require full AAA conformance universally.
- [ ] Synchronization metadata is advanced only after review.
- [ ] The changes are verified in the companion repository's own tests.

## Related records

- [Beyond AA Evaluation Scenarios](../examples/BEYOND_AA_EVALUATION_SCENARIOS.md)
- [Accessibility Finding Tracking](../examples/ACCESSIBILITY_FINDING_TRACKING.md)
- [Accessibility Finding Schema](../examples/schemas/README.md)
- [Fingerprint Profiles](../examples/fingerprints/README.md)
