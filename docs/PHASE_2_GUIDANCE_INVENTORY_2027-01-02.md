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

## Phase 3 pilot disposition (2027-01-02)

**Proposed for independent maintainer review.** See [skills #90](https://github.com/mgifford/accessibility-skills/pull/90),
candidate `5664e7e5b62971f4d155118bd169552bcb701a19`, and [#217](https://github.com/mgifford/ACCESSIBILITY.md/issues/217).
Compare with the original, byte-identical pilot skills:
[light/dark](https://github.com/mgifford/accessibility-skills/blob/a0fb96f1dc5f183457758cd444c1ef3cb976965a/skills/light-dark-mode/SKILL.md)
and [personalization](https://github.com/mgifford/accessibility-skills/blob/a0fb96f1dc5f183457758cd444c1ef3cb976965a/skills/user-personalization/SKILL.md).
The source line ranges below are approximate boundaries of contiguous
original sections, not a line-by-line replacement. Review the linked
sections rather than copying prompt text into the upstream guides.

Classification: **duplicate** (human source already contains the rationale
or worked example); **agent-only** (routing, process or task-priority rubric
remains downstream); **incorrect/outdated** (do not propagate); **missing**
(transferable guidance not covered upstream, warranting a focused addition).
A row may contain more than one classification.

| Original block | Disposition and retained guidance | Canonical source, no-update rationale |
| --- | --- | --- |
| Light/dark opening, routing, no preview, mandate (1–50) | Agent-only routing; duplicate interaction/AA rules retained in Selection and interaction and Contrast and system preferences. | [Light/dark §§1–2](../examples/LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES.md#1-required-outcomes) already explains user choice, no preview, and applicable requirements. |
| Light/dark selector, keyboard, reviewed component, HTML/SVG (51–165) | Duplicate; native selection and available-action exception preserved. Removed full HTML, SVG and repeated explanation; registry is authoritative on component limitations. | [Selection models](../examples/LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES.md#theme-selection-models), [component option](../examples/LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES.md#pattern-c-use-a-reviewed-web-component), [worked selector](../examples/LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES.md#4-compact-systemlightdark-selector). |
| Light/dark defaults, storage, state, first paint (166–268) | Duplicate examples; portable precedence, scoped optional storage, selected vs resolved, invalid/denied storage, CSP and first-paint limits retained. | [JavaScript](../examples/LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES.md#javascript), [first paint](../examples/LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES.md#prevent-a-first-paint-theme-flash), [policy §§2–3](../examples/preferences/PREFERENCE_POLICY.md#2-contrast-policy). Existing worked code remains; no first-paint claim. |
| Light/dark tokens, CSS fallback and states (269–386) | Duplicate; keep complete fallback and distinct checked/focus cues in portable rules; removed lengthy token and styling examples. | [Tokens](../examples/LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES.md#3-theme-tokens-and-browser-integration), [focus](../examples/LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES.md#7-focus-and-interactive-states), [modern CSS](../examples/MODERN_CSS_THEME_ARCHITECTURE.md). |
| Light/dark forced/system colours and contrast (387–517) | Duplicate; forced-colour exceptions, system pairs, independent dimensions and thresholds remain. Incorrect example: fixed black/white more-contrast regardless of selected theme removed; do not promise author ratios in user-enforced colours. | [§§5–6](../examples/LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES.md#5-forced-colours-support), [policy](../examples/preferences/PREFERENCE_POLICY.md#2-contrast-policy). Corrected human source covers independent contrast and scheme. |
| Light/dark enhanced distinctions, naming, motion, ratios (518–631) | Duplicate optional cues, stable labels/status, rendered pair and contrast guidance retained. Incorrect blanket 0.01ms override removed; target nonessential motion without breaking event-driven state. | [Colour independence](../examples/LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES.md#8-colour-independence), [motion](../examples/LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES.md#11-motion-and-transitions), [personalization reduced motion](../examples/USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.md#reduced-motion). |
| Light/dark complete implementation (632–813) | Duplicate worked HTML/CSS/JS; keep minimal portable implementation rules, not a second copy of a partially complete example. | [Compact selector](../examples/LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES.md#4-compact-systemlightdark-selector), [preference examples](../examples/preferences/lab/index.html). |
| Light/dark failures, severity, testing (814–972) | Duplicate actionable failures and validation steps merged into selection, storage and verification; agent-only severity is task-oriented, not WCAG level. | [Testing](../examples/LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES.md#13-testing-expectations), [manual testing guide](../examples/MANUAL_ACCESSIBILITY_TESTING_GUIDE.md), [repair verification](../examples/repair-catalogue/verification.md). Native/AT and first-paint evidence remains open. |
| Light/dark beyond AA, checklist, criteria, references (973–end) | Duplicate criteria and exceptions still explicit; redundant checklist/reference list removed; incorrect/unsubstantiated standards horizon prediction removed (not a current WCAG rule). | [Beyond AA](../examples/LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES.md#14-beyond-aa-preferred-enhancements), [definition of done](../examples/LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES.md#15-definition-of-done), [contrast guide](../examples/COLOR_CONTRAST_ACCESSIBILITY_BEST_PRACTICES.md). |
| Personalization opening, core, severity, overlays, requirements (1–99) | Agent-only routing/severity; duplicate policy and overlay boundaries remain, including temporary locked-legacy mitigation not conformance. | [§§1–4](../examples/USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.md#1-required-outcomes), [§19 overlay](../examples/USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.md#19-do-not-confuse-personalization-with-an-overlay). |
| Personalization media features (100–227) | Duplicate media-query code; retained independent scheme, more/less/custom, visual cues, transparency, inversion, forced colours, motion and progressive enhancement. | [§§5–6](../examples/USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.md#5-respect-user-preference-media-features), [policy](../examples/preferences/PREFERENCE_POLICY.md), [modern CSS](../examples/MODERN_CSS_THEME_ARCHITECTURE.md). |
| Personalization editor, reviewed component, variables, layout (228–320) | Duplicate native HTML/CSS and component examples; preserved modal and nonmodal, accessible purpose, text rules, combined stress values and controls. | [§§7–8](../examples/USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.md#7-use-an-accessible-preference-editor), [settings guide](../examples/ACCESSIBILITY_SETTINGS_PANEL_BEST_PRACTICES.md), [§§10–12](../examples/USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.md#10-make-text-resizing-work-without-site-controls), [component registry](../TRUSTED_SOURCES.md#component-reference-curation). |
| Personalization storage and privacy (321–396) | Duplicate sanitize/read/apply code; versioned local-only allowlists, invalid/failed storage, CSP, first paint, reset, privacy and separate authorization for sync remain. | [§9 storage](../examples/USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.md#9-validate-apply-and-persist-values), [§17 privacy](../examples/USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.md#17-persist-preferences-without-creating-a-privacy-profile). |
| Personalization motion, fonts, reading, accessible presets, progressive enhancement, reduced data (397–460) | Duplicate rationale condensed; pause threshold/auto-update exception, independent media controls, fonts/languages, no silent removal, all presets and no-JS remain. | [§§12–16](../examples/USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.md#12-offer-font-choices-carefully), [§18](../examples/USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.md#18-use-progressive-enhancement), [reduced data](../examples/USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.md#reduced-data), [pause policy](../examples/preferences/PREFERENCE_POLICY.md#42-pause-moving-and-automatically-updating-content). |
| Personalization testing, common failures, enhanced criteria, checklist and references (461–end) | Duplicate test/risk checklist and failures consolidated; retain specific WCAG criteria/limits, actual states, combinations, evidence and human tests. Omit speculative future WCAG requirements. | [§§20–24](../examples/USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.md#20-testing), [manual testing](../examples/MANUAL_ACCESSIBILITY_TESTING_GUIDE.md), [Beyond AA](../examples/BEYOND_AA_BEST_PRACTICES.md). No benchmark results promoted. |

**Proposed decision: no-update to the substantive guides.** No missing
transferable human guidance identified in these reviewed blocks. The rich
human guides, reference code, original releases and source provenance are
unchanged. The two removed erroneous snippets and speculative claims are not
material to preserve upstream. The skills pilot retains portable rules;
the guides provide the detailed rationale, implementation and examples.
This is a source-preservation review, not a finding of equivalent model
outcomes. Review candidate diff and Phase 4 findings before promotion.

### Browser evidence boundary

The [2027-01-02 baseline browser run](https://github.com/mgifford/accessibility-skills/actions/runs/53335977929)
on the merged canonical commit `f56987facb14db3d9b3afd2faf13005796ad7f77`
installed the three pinned Playwright engines. Chromium, Firefox and WebKit
preference suites passed; overall 48/49 tests passed. The settings modal
assertion at `settings.test.mjs:195` reproduced `overflow: hidden` after
Escape and the dialog becoming hidden, the same unresolved #184 boundary.
Do not report browser verification as all-pass. Investigate close-event
ordering and actual restored scrolling rather than treating a suspected
race as a confirmed diagnosis. No native AT, native user settings or
cold-load filmstrip evidence added; #184, #185 and #215 remain open.
Downstream browser/evaluation provenance belongs in [skills #89](https://github.com/mgifford/accessibility-skills/pull/89).

AI assistance: ChatGPT (OpenAI), requested by Mike Gifford, reviewed the
paired candidate and existing source sections. No guide, normative reference,
reference implementation or release content altered by this disposition.
