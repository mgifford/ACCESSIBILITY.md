---
title: 2027 Phase 2 canonical guidance inventory
---

# 2027 Phase 2 canonical guidance inventory (2027-01-02)

**Status:** preservation inventory for maintainer review, not a new
accessibility assessment. Companion: [accessibility-skills #79](https://github.com/mgifford/accessibility-skills/issues/79).
The canonical source was inspected at
[v1.0.0](https://github.com/mgifford/ACCESSIBILITY.md/releases/tag/v1.0.0),
[source tree at commit b4e405f0](https://github.com/mgifford/ACCESSIBILITY.md/tree/b4e405f0a88c2ec8c656c403b3cfb57069e3b053). Its paired skills snapshot
is [v1.0.0](https://github.com/mgifford/accessibility-skills/releases/tag/v1.0.0),
commit `95e6d6d947ecb1d740711c245e115ea05690aacf`. The separate corrected
full source pair (after [#228](https://github.com/mgifford/ACCESSIBILITY.md/pull/228)
and [skills #86](https://github.com/mgifford/accessibility-skills/pull/86)) is
canonical `88b96f4ef9bbd9145320cd428afc7a98b39f2a37`,
skills `cdb22361a152f7a23f1434d5b68ae4076a249a1a`.
The original tags remain unchanged.

This is a dated map for the two pilot skills (`light-dark-mode` and
`user-personalization`) and their supporting guidance. It is not a second
skill mapping, an evaluation corpus, or a reason to shorten human documents.
The source paths and section links below are to the existing readable
guides; use the tagged checkout for the exact historical text. The corrected
contrast policy remains the current source of truth.

## Preserve the human reference

WCAG success criteria are normative within the applicable conformance target.
Project-specific policy (including preference-triggered enhanced contrast)
is not a new WCAG requirement. Strategies, teaching examples and proposed
patterns must be labeled as such, even when a model already knows them.

| Preserved material (guide sections) | Audience and value | Type |
| --- | --- | --- |
| [Preference policy §§2–3](../examples/preferences/PREFERENCE_POLICY.md#2-contrast-policy): contrast thresholds, user-selected colours, softer presentation, precedence, persistence and first paint | Design-system maintainers and implementers; separates system defaults, explicit choices and failure/fallback behavior | Project policy with WCAG references; implementation advice |
| [Light/dark guide §§2–4](../examples/LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES.md#2-choose-an-implementation-pattern): choose system/explicit/component pattern, token fallback, native selector, worked SVG/HTML/CSS/JS, early initialization | Developers and designers; runnable patterns, trade-offs and fallback rationale | Worked examples and advice |
| [Light/dark guide §§5–13](../examples/LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES.md#5-forced-colours-support): forced colours, contrast preferences, focus/states, visual distinctions, SVG/images, complex scripts, motion, tables, testing | Testers and component maintainers; preserves edge cases and contextual exceptions | Advice, examples, testing methods |
| [Personalization §§3–9](../examples/USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.md#3-understand-the-preference-sources): preferences and controls, user agent support, forced colours, validation and storage | Product teams; decide when not to build controls and respect meaningful choices | Advice and implementation patterns |
| [Personalization §§10–20](../examples/USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.md#10-make-text-resizing-work-without-site-controls): resize, spacing, font/script support, motion, readable content, privacy and progressive enhancement | Content/UX teams, engineers and testers; preserve independent and combined tests; avoid disability inference/overlays | WCAG-linked requirements and context-specific advice |
| [Settings panel guide](../examples/ACCESSIBILITY_SETTINGS_PANEL_BEST_PRACTICES.md) and [worked settings example](../examples/preferences/settings/index.html) | Engineers and reviewers; modal/non-modal choice, focus, reset, conditional controls, scroll, storage and verification | Reference example; not production-ready without review |
| [Contrast guide §§4–11](../examples/COLOR_CONTRAST_ACCESSIBILITY_BEST_PRACTICES.md#4-text-contrast), [Beyond AA §5.2](../examples/BEYOND_AA_BEST_PRACTICES.md#52-146-contrast-enhanced) and [§8](../examples/BEYOND_AA_BEST_PRACTICES.md#8-progressive-adoption-and-regression-prevention) | Designers/testing teams; text vs non-text, rendered pairs, exception boundaries, local enhanced policy and regression comparisons | WCAG criteria and project policy; examples |
| [Modern CSS theme architecture](../examples/MODERN_CSS_THEME_ARCHITECTURE.md), [Preference laboratory](../examples/preferences/lab/index.html) and [palette contracts](../examples/preferences/palette-contracts.md) | Designers/developers; semantic tokens, CSS function support/fallback, system colours, measured comparison rather than assumed contrast | Reference implementation and deterministic measurements |
| [Keyboard §§5–10](../examples/KEYBOARD_ACCESSIBILITY_BEST_PRACTICES.md#5-keyboard-traps-and-restricted-focus), [Manual testing §§4–6](../examples/MANUAL_ACCESSIBILITY_TESTING_GUIDE.md#4-keyboard-only-testing-procedures) and [§8](../examples/MANUAL_ACCESSIBILITY_TESTING_GUIDE.md#8-documenting-test-results) | Testers and developers; keyboard, meaningful focus, dialog, reflow, spacing, screen-reader and evidence procedures | WCAG-linked guidance and human verification |
| [Media capabilities](../examples/AUDIO_VIDEO_ACCESSIBILITY_BEST_PRACTICES.md#user-preferences-and-changing-player-capabilities), [pause moving and automatically updating content](../examples/preferences/PREFERENCE_POLICY.md#42-pause-moving-and-automatically-updating-content) | Media producers and implementers; captions/transcripts, dynamic availability, no duplicate controls, independent pause/reduced motion | Advice/requirements tied to content capabilities |
| [Repair catalogue verification](../examples/repair-catalogue/verification.md) and [browse catalogue](../examples/repair-catalogue/browse.md) | Maintainers, test engineers and procurement/review teams; technology context, before/after checking, human/AT limits, provenance and expected preservation | Reviewable repair patterns and evidence contracts |

Do not remove these explanations, code examples, diagrams, source references,
exceptions or human decision points based on context cost. Phase 3
([#217](https://github.com/mgifford/ACCESSIBILITY.md/issues/217)) must classify
each candidate skill removal against the preserved source and record no-update
where a guide is already sufficient. No human guide is rewritten in this
inventory. Review a genuinely missing explanation in its owning guide rather
than copying the skill or benchmark.

## Reference implementation evidence and limitations

The [preference implementation report §§7–9](../docs/PREFERENCE_IMPLEMENTATION_REPORT.md#7-browser-environments-actually-tested)
contains the December 2026 actual browser environments, measured outcomes
and limitations; the [system colour observatory](../examples/preferences/observatory/README.md)
records browser/system-colour observations, unsupported states and historical
comparison rules. These are reference implementation observations, not
model accuracy or conformance results.

| Source | Evidence and boundary |
| --- | --- |
| Preference report, laboratory and palette contracts | Recorded Playwright 1.65.1 on macOS 27.2.1 arm64: Chromium 159.0.8154.6, Firefox 159.0, WebKit 27.2, 45 browser tests, 57 recorded checks passed, two unsupported, one inconclusive. Firefox more-contrast CSS did not apply under emulation; WebKit forced palette was not enforced. These are historical engine observations, not native settings or desktop AT. |
| Pinned v1.0.0 reference checks on 2027-01-02 | `cd examples/preferences && npm ci --ignore-scripts --no-audit --no-fund && npm run build:check && npm test` passed: 61/61 unit tests, 189 palette measurements, zero enforced failures, build artefacts current. Static/computed palette contracts do not prove rendered or native behavior. |
| [Observatory observation files](../examples/preferences/observatory/README.md#files) and [evidence status vocabulary](../examples/preferences/PREFERENCE_POLICY.md#11-evidence-status-vocabulary) | Preserve unresolved/unsupported pairs, browser differences and known limitations. No new observatory sampling in Phase 2. |
| [Repair verification](../examples/repair-catalogue/verification.md#the-layers) | Preserve fixtures, source/schema and retrieval contracts. The December report records fixture browser installation limitations separately from validation/retrieval; no new repair fixtures or AT results here. |
| [#184](https://github.com/mgifford/ACCESSIBILITY.md/issues/184): panel integration | Existing reference and guidance are preserved. Prior [main browser run](https://github.com/mgifford/ACCESSIBILITY.md/actions/runs/53211072363) recorded 48/49 checks, with modal scroll restoration failure; do not assume current behavior fixed. Reproduce open/close, focus/scroll restoration, conditional options and narrow layouts, including nested scrolling and screen reader. |
| [#185](https://github.com/mgifford/ACCESSIBILITY.md/issues/185): first paint/persistence | Early-script example and policy exist; actual first-paint verification, storage denial and persistence are still outstanding. Inspect a cold navigation, reload and preference change, including blocked storage and JS-disabled fallback. |
| [#215](https://github.com/mgifford/ACCESSIBILITY.md/issues/215): native/AT | Not run in Phase 2: native settings, switch announcements, real player track changes, combined resize/spacing/font/language, actual forced colours and motion. Record OS/browser/AT/version, task, expected/actual and limitations. |

Missing or uncertain guidance is a review candidate, not an instruction to
invent results: independently verify actual applied theme/contrast state
before scanning ([skills #84](https://github.com/mgifford/accessibility-skills/issues/84)),
complete the reference behavior checks in #184/#185/#215, and assess whether
the current guidance needs an additional worked example after evidence is
available. Identical contrast measurements alone cannot establish an
untested state. Native AT evidence and disabled-user research remain distinct
from deterministic checks. This inventory did not execute browser, real AT,
participant or model tests.

## Ownership and next review

The [pinned downstream baseline](https://github.com/mgifford/accessibility-skills/blob/938699b6ae87b186981aa7dcb5fbd7fd0d8f802b/docs/PHASE_2_BASELINE_2027-01-02.md) ([skills PR #88](https://github.com/mgifford/accessibility-skills/pull/88)) contains skill measurements, case provenance,
test sensitivity, model-run outcomes, coverage, and the proposed comparison
protocol. Do not duplicate those records here. Review it along with this
inventory before approving Phase 3. Preserve the full tagged revision, then
record each skill candidate's disposition and source links. Promote only
independently verified generalizable accessibility learning in [#221](https://github.com/mgifford/ACCESSIBILITY.md/issues/221).

AI assistance: ChatGPT (OpenAI), requested by Mike Gifford, reviewed and
inventoried source sections, ran pinned deterministic checks, and drafted the
preservation map. No guide content or reference implementation changed.
