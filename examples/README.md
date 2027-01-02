---
title: Examples Index
---

# Examples Directory

This index helps you browse all example assets used by `ACCESSIBILITY.md`.
Reference and adapt these examples for your project — they are not copy-paste solutions.

Looking for an external standard, research source, tool, or evaluation method?
Start with the task-based [resource discovery guide](../TRUSTED_SOURCES.md#finding-resources-by-task)
rather than searching this whole directory. The registry is a discovery aid,
not a vetted list or an endorsement.

## Enhanced Accessibility (Beyond AA)

- [BEYOND_AA_BEST_PRACTICES](./BEYOND_AA_BEST_PRACTICES.md) - Canonical guide to the 31 WCAG 2.2 Level AAA success criteria, preferred implementation defaults, contextual decisions, specialist investments, exceptions, regression prevention, and reporting
- [BEYOND_AA_EVALUATION_SCENARIOS](./BEYOND_AA_EVALUATION_SCENARIOS.md) - Review scenarios and expected outcomes for enhanced accessibility decisions, regressions, and negative cases

## Repair and Prevention

- [repair-catalogue/README](./repair-catalogue/README.md) — Context-aware repair patterns connecting barriers to WCAG requirements, detection methods, technology-specific options, verification contracts, AAA opportunities, provenance, and explicit assessment gaps
- [Browse the repair catalogue](./repair-catalogue/browse.md) - Browse by component, WCAG criterion, engine rule, technology, repair strategy, review status, and AAA opportunity
- [Technology context model](./repair-catalogue/technology-context.md) - How agents describe declared, installed, detected, and unknown technology versions
- [Verification and evidence](./repair-catalogue/verification.md) - axe-core, Playwright, Guidepup, and human evaluation, with what each layer can and cannot establish
- [Deterministic retrieval](./repair-catalogue/retrieval.md) - Reference implementation with explicit compatibility states and transparent ranking
- [Catalogue governance](./repair-catalogue/governance.md) - Adding, reviewing, updating, and deprecating records
- [Repair-pattern schema](./repair-catalogue/schemas/repair-pattern.schema.json) and [technology-context schema](./repair-catalogue/schemas/technology-context.schema.json)
- [Generated JSON](./repair-catalogue/generated/repair-patterns/index.json) - Compact index, facets, and full catalogue for tools; static and usable without an LLM
- [Fixture manifest](./repair-catalogue/fixtures/manifest.json) - Failure, correction, and ambiguous fixtures for the ten patterns

## Testing and Automation

- [CI_CD_ACCESSIBILITY_BEST_PRACTICES](./CI_CD_ACCESSIBILITY_BEST_PRACTICES.md)
- [AXE_RULES_COVERAGE](./AXE_RULES_COVERAGE.md)
- [AXE_RULES_REFERENCE](./AXE_RULES_REFERENCE.md)
- [SHIFT_LEFT_ACCESSIBILITY_AUTOMATION](./SHIFT_LEFT_ACCESSIBILITY_AUTOMATION.md)
- [MANUAL_ACCESSIBILITY_TESTING_GUIDE](./MANUAL_ACCESSIBILITY_TESTING_GUIDE.md)
- [BEHAVIORAL_ACCESSIBILITY_AUTOMATION](./BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) - Reflow risk and Focus Visible behavioral testing, with reusable tested [Playwright modules](./playwright/README.md)
- [ACCESSIBILITY_BUG_REPORTING_BEST_PRACTICES](./ACCESSIBILITY_BUG_REPORTING_BEST_PRACTICES.md)
- [ACCESSIBILITY_FINDING_TRACKING](./ACCESSIBILITY_FINDING_TRACKING.md) - Canonical model for tracker IDs, scan request/run IDs, occurrence and pattern fingerprints, display IDs, legacy identifier migration, and the actionability policy distinguishing valid intake from remediation-ready findings
- [ACCESSIBILITY_FINDING_EVIDENCE](./ACCESSIBILITY_FINDING_EVIDENCE.md) - Reproducible technical evidence, Playwright MCP, and maintained verification
- [ACCESSIBILITY_FINDING_VISUALIZATION](./ACCESSIBILITY_FINDING_VISUALIZATION.md) - Proposed non-invasive annotations for before/after comparison viewers, referencing existing findings and fingerprints
- [fingerprints/README](./fingerprints/README.md) - Normative `a11y/pattern/v1` and `a11y/occurrence/v1` fingerprint contracts, RFC 8785 canonicalization, and executable golden test vectors
- [schemas/README](./schemas/README.md) - Versioned JSON Schema (`schema_version: "2.0"` with the `2.1` policy object) for machine-readable accessibility findings, with validated complete, minimal, manual, and policy-classification examples
- [migrations/ACCESSIBILITY_MIGRATION_PROFILES](./migrations/ACCESSIBILITY_MIGRATION_PROFILES.md) - Verified `drupal-core` and `open-scans` legacy identifier formats, gaps, and migration requirements for adopting the fingerprint profiles
- [GITHUB_ACCESSIBILITY_SCANNER_INTEGRATION](./GITHUB_ACCESSIBILITY_SCANNER_INTEGRATION.md)
- [TEST_COVERAGE](./TEST_COVERAGE.md)
- [RULES_SUMMARY](./RULES_SUMMARY.md)

## Content and Media

- [CONTENT_DESIGN_ACCESSIBILITY_BEST_PRACTICES](./CONTENT_DESIGN_ACCESSIBILITY_BEST_PRACTICES.md)
- [PLAIN_LANGUAGE_ACCESSIBILITY_BEST_PRACTICES](./PLAIN_LANGUAGE_ACCESSIBILITY_BEST_PRACTICES.md)
- [IMAGE_ALT_TEXT_ACCESSIBILITY_BEST_PRACTICES](./IMAGE_ALT_TEXT_ACCESSIBILITY_BEST_PRACTICES.md)
- [AUDIO_VIDEO_ACCESSIBILITY_BEST_PRACTICES](./AUDIO_VIDEO_ACCESSIBILITY_BEST_PRACTICES.md)
- [SVG_ACCESSIBILITY_BEST_PRACTICES](./SVG_ACCESSIBILITY_BEST_PRACTICES.md)
- [TABLES_ACCESSIBILITY_BEST_PRACTICES](./TABLES_ACCESSIBILITY_BEST_PRACTICES.md)

## Interaction and Navigation

- [KEYBOARD_ACCESSIBILITY_BEST_PRACTICES](./KEYBOARD_ACCESSIBILITY_BEST_PRACTICES.md)
- [NAVIGATION_ACCESSIBILITY_BEST_PRACTICES](./NAVIGATION_ACCESSIBILITY_BEST_PRACTICES.md)
- [ANCHOR_LINKS_ACCESSIBILITY_BEST_PRACTICES](./ANCHOR_LINKS_ACCESSIBILITY_BEST_PRACTICES.md)
- [FORMS_ACCESSIBILITY_BEST_PRACTICES](./FORMS_ACCESSIBILITY_BEST_PRACTICES.md)
- [TOOLTIP_ACCESSIBILITY_BEST_PRACTICES](./TOOLTIP_ACCESSIBILITY_BEST_PRACTICES.md)
- [ARIA_LIVE_REGIONS_BEST_PRACTICES](./ARIA_LIVE_REGIONS_BEST_PRACTICES.md)
- [TOUCH_POINTER_ACCESSIBILITY_BEST_PRACTICES](./TOUCH_POINTER_ACCESSIBILITY_BEST_PRACTICES.md)
- [SPEECH_RECOGNITION_ACCESSIBILITY_BEST_PRACTICES](./SPEECH_RECOGNITION_ACCESSIBILITY_BEST_PRACTICES.md)

## Visual Design

- [COLOR_CONTRAST_ACCESSIBILITY_BEST_PRACTICES](./COLOR_CONTRAST_ACCESSIBILITY_BEST_PRACTICES.md)
- [LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES](./LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES.md)
- [USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES](./USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.md)
- [PRINT_ACCESSIBILITY_BEST_PRACTICES](./PRINT_ACCESSIBILITY_BEST_PRACTICES.md)
- [MODERN_CSS_THEME_ARCHITECTURE](./MODERN_CSS_THEME_ARCHITECTURE.md)

## User Preferences and Colour Independence

- [Accessibility settings panel best practices](./ACCESSIBILITY_SETTINGS_PANEL_BEST_PRACTICES.md): accessible modal and non-modal integration, reset, focus, reflow and conditional controls.


- [Preference Policy](./preferences/PREFERENCE_POLICY.md) — canonical contrast, precedence, system-colour, colour-vision and privacy policy
- [Preference laboratory](./preferences/lab/index.html) — accessible comparison implementation, palette inspector and live system-colour reference
- [Palette contracts](./preferences/palettes.json) and [measured contracts](./preferences/palette-contracts.json) — machine-readable token relationships and outcomes
- [Browser preference inventory](./preferences/browser-preferences.json) — media features, CSS features, system colours, BCD revision and tool limits
- [System Colour Observatory](./preferences/observatory/index.html) — longitudinal browser observations and deduplicated review alerts
- [Preference toolkit index](./preferences/README.md) — build, test and downstream contracts

### Cross-cutting preference guidance

Open only the guides relevant to the task. These source sections are useful to
people as well as agents; the companion's
[shared-source mapping](https://github.com/mgifford/accessibility-skills/blob/main/VOCABULARY_SYNC.md)
owns the consumer inventory and reviewed revisions.

| Task | Canonical source |
| --- | --- |
| Preference precedence, storage, privacy | [Browser defaults](./preferences/PREFERENCE_POLICY.md#31-browser-preferences-are-defaults-not-locks), [optional persistence and first paint](./preferences/PREFERENCE_POLICY.md#32-optional-persistence-and-first-paint) |
| Contrast, forced colours, theme architecture | [Preference policy](./preferences/PREFERENCE_POLICY.md#2-contrast-policy), [modern CSS evaluation](./MODERN_CSS_THEME_ARCHITECTURE.md#modern-css-evaluation), [colour contrast](./COLOR_CONTRAST_ACCESSIBILITY_BEST_PRACTICES.md) |
| Panel, reset, focus and controls | [Settings panel integration](./ACCESSIBILITY_SETTINGS_PANEL_BEST_PRACTICES.md), [switches and visible state](./KEYBOARD_ACCESSIBILITY_BEST_PRACTICES.md#switches-and-visible-state) |
| Typography, spacing and decoration | [Combined typography and decoration checks](./preferences/PREFERENCE_POLICY.md#41-combined-typography-and-decoration-checks), [project style standards](../docs/STYLES.md#34-user-preferences) |
| Pause, reduced motion and media | [Moving and automatically updating content](./preferences/PREFERENCE_POLICY.md#42-pause-moving-and-automatically-updating-content), [player capabilities](./AUDIO_VIDEO_ACCESSIBILITY_BEST_PRACTICES.md#user-preferences-and-changing-player-capabilities) |
| Testing and evidence | [Behavioral automation](./BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md), [manual screen reader testing](./MANUAL_ACCESSIBILITY_TESTING_GUIDE.md#5-screen-reader-testing-procedures), [evidence status vocabulary](./preferences/PREFERENCE_POLICY.md#11-evidence-status-vocabulary) |

The [settings panel integration issue #184](https://github.com/mgifford/ACCESSIBILITY.md/issues/184),
[first-paint evidence issue #185](https://github.com/mgifford/ACCESSIBILITY.md/issues/185)
and [native settings and actual AT verification issue #215](https://github.com/mgifford/ACCESSIBILITY.md/issues/215)
track outstanding evidence. A documentation or skill sync change does not establish those results.

## Data Visualization

- [CHARTS_GRAPHS_ACCESSIBILITY_BEST_PRACTICES](./CHARTS_GRAPHS_ACCESSIBILITY_BEST_PRACTICES.md)
- [MAPS_ACCESSIBILITY_BEST_PRACTICES](./MAPS_ACCESSIBILITY_BEST_PRACTICES.md)
- [MERMAID_ACCESSIBILITY_BEST_PRACTICES](./MERMAID_ACCESSIBILITY_BEST_PRACTICES.md)
- [MERMAID_DIAGRAM_TYPES](./MERMAID_DIAGRAM_TYPES.md)
- [MERMAID_TRANSFORMATION_BEST_PRACTICES](./MERMAID_TRANSFORMATION_BEST_PRACTICES.md)

## Progressive Enhancement and Quality

- [PROGRESSIVE_ENHANCEMENT_BEST_PRACTICES](./PROGRESSIVE_ENHANCEMENT_BEST_PRACTICES.md)
- [OPQUAST_DIGITAL_QUALITY_BEST_PRACTICES](./OPQUAST_DIGITAL_QUALITY_BEST_PRACTICES.md)

## Contributing and Guidance

- [CONTRIBUTING_A11Y](./CONTRIBUTING_A11Y.md)
- [COPILOT_AGENT_MODE_GUIDE](./COPILOT_AGENT_MODE_GUIDE.md)
- [Upstream First](https://github.com/mgifford/upstream-first) - decision skill for whether a barrier's responsible fix is local, an installed capability, or an upstream contribution; see the [template's divergence record](./ACCESSIBILITY-template.md#temporary-downstream-divergence-record) for tracking temporary local patches

## YAML / Workflow Assets

- [A11Y_SHIFT_LEFT_WORKFLOW.yml](./A11Y_SHIFT_LEFT_WORKFLOW.yml)
- [AGENT_BOOTSTRAP_WORKFLOW.yml](./AGENT_BOOTSTRAP_WORKFLOW.yml) - GitHub Actions `workflow_dispatch` that launches the Copilot coding agent to auto-generate ACCESSIBILITY.md
- [AGENT_REMEDIATION_WORKFLOW.yml](./AGENT_REMEDIATION_WORKFLOW.yml) - GitHub Actions workflow triggered by accessibility issue label events; invokes Copilot coding agent to propose a fix as a draft PR
- [BROWSER_TESTING_WORKFLOW.yml](./BROWSER_TESTING_WORKFLOW.yml) - Multi-browser accessibility testing
- [PRE_COMMIT_ACCESSIBILITY_SAMPLE.yaml](./PRE_COMMIT_ACCESSIBILITY_SAMPLE.yaml)
- [TRUSTED_SOURCES.yaml](./TRUSTED_SOURCES.yaml) - Machine-readable source metadata for discovery and review (not a vetted list), with automated monthly maintenance. See the [human-readable guide](../TRUSTED_SOURCES.md), including [resource discovery by task](../TRUSTED_SOURCES.md#finding-resources-by-task) and [registry ownership](../TRUSTED_SOURCES.md#registry-ownership-and-cross-repository-synchronization). Includes procurement requirements from [CivicActions Open Requirements Library](https://github.com/CivicActions/open-practice/blob/main/open-requirements-library/accessibility.md). See [maintenance documentation](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/.github/TRUSTED_SOURCES_MAINTENANCE.md).

## Prompt Starters and Agent Tasks

- [COPILOT_BOOTSTRAP_AGENT_PROMPT.md](./COPILOT_BOOTSTRAP_AGENT_PROMPT.md) - Structured task description for the Copilot coding agent bootstrap workflow
- [COPILOT_REMEDIATION_AGENT_PROMPT.md](./COPILOT_REMEDIATION_AGENT_PROMPT.md) - Structured agent task descriptions for automated accessibility fix PRs (image-alt, label, link-name, heading-order, color-contrast, aria-required-attr)
- [ACCESSIBILITY_PROMPT_STARTER.md](./ACCESSIBILITY_PROMPT_STARTER.md)
- [PLAYWRIGHT_AXE_SETUP_PROMPT.md](./PLAYWRIGHT_AXE_SETUP_PROMPT.md) - Sample prompt for setting up Playwright and axe-core checks, including best practices, `prefers-contrast: more`, and AAA contrast
- [Contrast preferences prompt](./COLOR_CONTRAST_ACCESSIBILITY_BEST_PRACTICES.md#sample-prompt-add-contrast-preferences-to-an-existing-design) - Short prompt for adding `prefers-contrast: more` and `less` to an existing design

## Action Playbook

- [Action Playbook](../action-playbook.md) - Practical workflow guide for teams and AI agents

## AI Agent Skills

Discover [topic-specific skills](https://github.com/mgifford/accessibility-skills#available-skills) and follow the [agent discovery and authorization process](../AGENTS.md#cross-repository-synchronization). The documentation above is usable independently of any skills or AI tool.
