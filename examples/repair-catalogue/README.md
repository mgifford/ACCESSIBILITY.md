---
title: Accessibility Repair Catalogue
---

# Accessibility Repair Catalogue

> **Do not generate a new accessibility solution when a suitable, established
> solution already exists.**

This directory is the canonical, vendor-neutral repair catalogue for
[ACCESSIBILITY.md](https://mgifford.github.io/ACCESSIBILITY.md/). It connects
an accessibility barrier to the WCAG requirements it implicates, the detection
methods that can find it, the established repair options that fit the project's
technology, the verification evidence a repair needs, and the upstream work that
could prevent the barrier from returning.

The catalogue is a curated knowledge and evidence foundation. It is **not** a
testing engine, a component library, an MCP server, or a conformance claim.

## Start here

| If you need to… | Start with |
| --- | --- |
| Browse by component, WCAG criterion, engine rule, technology, strategy, or AAA opportunity | [Browse the repair catalogue](./browse.md) |
| Give a routine agent task a compact procedure | [Repair catalogue agent brief](./AGENT_BRIEF.md) |
| Give an agent the technology context it needs | [Technology context model](./technology-context.md) |
| Verify a repair and record evidence | [Verification and evidence](./verification.md) |
| Use deterministic, explainable retrieval | [Deterministic retrieval](./retrieval.md) |
| Consume the data from another tool | [Machine-readable contract](./mcp-contract.md) |
| Connect requirements, rules, techniques, and repairs | [Relationships for WCAG Spine](./relationships.md) |
| Add, review, update, or deprecate a record | [Catalogue governance](./governance.md) |
| Evaluate frameworks, component libraries, and design systems | [Component and design-system curation](./curation.md) |
| Understand the planned effectiveness evaluation | [Evaluation methodology](./evaluation.md) |
| Apply ATAG-inspired principles to AI-assisted development | [ATAG and AERT concepts](./atag-mapping.md) |
| See the regression fixtures | [Fixture manifest](./fixtures/manifest.json) and [fixture guidance](./fixtures/README.md) |

## What is in the first release

Ten curated patterns, each with barriers, WCAG 2.2 mappings, detection methods,
technology-specific repair options, incorrect approaches, verification
procedures, AAA opportunities, upstream contributions, source provenance, and
explicit assessment gaps:

| Pattern | Initial scope |
| --- | --- |
| [Buttons](./patterns/buttons.md) | Native semantics, accessible names, keyboard activation, toggle and disabled states |
| [Forms](./patterns/forms.md) | Labels, instructions, required fields, validation, error recovery, authentication context |
| [Dialogs](./patterns/dialogs.md) | Naming, focus management, dismissal, background inertness, announcements |
| [Navigation](./patterns/navigation.md) | Landmarks, skip links, current state, link purpose, mobile disclosure |
| [Focus indicators](./patterns/focus-indicators.md) | Visibility, contrast, obscuring, indicator appearance |
| [Color contrast](./patterns/color-contrast.md) | Text, non-text, themes, tokens, text over media |
| [Status messages](./patterns/status-messages.md) | Live regions, politeness, focus preservation, timeouts |
| [Target size](./patterns/target-size.md) | Minimum size, spacing, enhanced size, dense controls |
| [Responsive layouts](./patterns/responsive-layouts.md) | Reflow, zoom, text spacing, orientation, sticky content |
| [Images and SVG](./patterns/images-and-svg.md) | Contextual alternatives, decorative images, complex graphics, icons |

The catalogue is deliberately small enough to review. It should grow through
evidence and community contribution, not automated volume.

## Preferred repair hierarchy

Every repair option declares its position in this hierarchy. The catalogue does
not treat a library as better because it has better accessibility
documentation, and it does not replace an existing component merely because a
different one is more familiar to an agent.

1. **Native platform capability.** Use the platform element or API when it meets
   the functional and accessibility requirements.
2. **Existing project component.** Reuse and repair a suitable component
   already present in the project.
3. **Installed framework or design system.** Use a supported component or API
   from a framework or design system the project already depends on.
4. **Existing upstream fix.** Investigate supported upgrades, configuration
   changes, and upstream corrections before creating a local workaround.
5. **Established external implementation.** Adopt a maintained open-source
   implementation only when the earlier options are insufficient, and evaluate
   the whole trade-off.
6. **New implementation.** Create a new implementation only with a written
   justification explaining why every higher option is unsuitable.

Evaluate, in this order of thinking rather than as a numeric score:

- functional requirements and interaction model;
- installed dependencies and supported framework versions;
- browser and assistive-technology support;
- design-system consistency;
- accessibility evidence, including whether it is documentation or observed
  behaviour;
- licence, maintenance status, security, and performance;
- sustainability and migration cost;
- whether the fix belongs upstream rather than in this project.

The [Upstream First](https://github.com/mgifford/upstream-first) decision skill
governs where a fix belongs. This catalogue records the result of that
decision; it does not replace it.

## Project boundaries

| Project | Responsibility |
| --- | --- |
| **ACCESSIBILITY.md** (this repository) | Policy, canonical guidance, trusted sources, repair patterns, and verification contracts |
| [accessibility-skills](https://github.com/mgifford/accessibility-skills) | Executable agent procedures and workflows |
| [Open Scans](https://github.com/mgifford/open-scans) | Testing execution, findings, evidence collection, and reporting |
| WCAG Spine | Relationships between requirements, rules, techniques, and other accessibility knowledge |
| External component libraries | Maintained component implementations |
| External testing tools | Execution of specific testing capabilities |

This phase does **not** modify those projects. It publishes stable, documented
interfaces that they can consume later. No testing engine, component library,
or MCP server is implemented here.

## Prevention and remediation

The catalogue supports two workflows. Both treat verification as a separate
step from changing source code.

### Prevention: before implementing a component

1. Identify the functional requirements and the user tasks the component must support.
2. Derive the technology context from manifests, lockfiles, configuration, imports, and user constraints.
3. Retrieve the relevant repair patterns and their applicable options.
4. Evaluate native capabilities, existing project components, and installed framework or design-system components, in that order.
5. Investigate upstream fixes and supported upgrades before considering a new implementation.
6. Select the smallest implementation that meets the functional and accessibility requirements.
7. Identify the applicable WCAG 2.2 AA requirements and the relevant AAA opportunities.
8. Establish deterministic, behavioural, and assistive-technology regression checks where practical.
9. Implement and verify the rendered result in the states users will encounter.
10. Record evidence, remaining assessment gaps, and any upstream contribution.

### Remediation: when a defect is identified

1. Preserve the original evidence: the finding, page state, selector, tool version, and observation.
2. Identify the underlying barrier rather than the surface symptom.
3. Identify the responsible component, dependency, renderer, or design system.
4. Retrieve the applicable repair options for the technology context.
5. Evaluate upstream fixes, supported upgrades, and configuration changes before a local workaround.
6. Select the smallest appropriate correction.
7. Reproduce the original failure and confirm the diagnosis.
8. Implement the correction at the responsible source.
9. Repeat the original test under the same conditions.
10. Add a regression test where practical.
11. Identify the assessment gaps that remain: untested states, unavailable assistive technology, manual judgement.
12. Document upstream contribution opportunities and any temporary local divergence.

Changing the source code is not verification. An agent must not describe a
repair as verified unless the relevant test was executed and the rendered
behaviour was observed — and even then, only for the states and methods tested.

## Data model

There are three layers:

| Layer | Path | Role |
| --- | --- | --- |
| Canonical records | [`data/*.yaml`](https://github.com/mgifford/ACCESSIBILITY.md/tree/main/examples/repair-catalogue/data) | Human-maintained source of truth. One file per pattern. |
| Validation contracts | [`schemas/`](https://github.com/mgifford/ACCESSIBILITY.md/tree/main/examples/repair-catalogue/schemas) | JSON Schema for a repair record and a technology context. |
| Generated output | [`generated/repair-patterns/`](https://github.com/mgifford/ACCESSIBILITY.md/tree/main/examples/repair-catalogue/generated/repair-patterns) | `catalogue.json`, `index.json`, and the schema copies consumed by tools. |

Generated pages under [`patterns/`](./patterns/) and the generated
[`browse.md`](./browse.md) come from the canonical YAML. Do not edit generated
files directly. The build is deterministic and validation fails when generated
output is stale.

Stable public resources:

- [`generated/repair-patterns/index.json`](./generated/repair-patterns/index.json) — compact patterns and filter facets.
- [`generated/repair-patterns/catalogue.json`](./generated/repair-patterns/catalogue.json) — full records.
- [`generated/repair-patterns/schema.json`](./generated/repair-patterns/schema.json) — repair-record JSON Schema.
- [`generated/repair-patterns/technology-context.schema.json`](./generated/repair-patterns/technology-context.schema.json) — technology-context JSON Schema.

`catalogue.json` is an object with `schema_version`, `catalogue_version`,
`count`, and `patterns`. `index.json` adds a `facets` object keyed by
`component`, `wcag`, `engine`, `rule_id`, `framework`, `design_system`,
`strategy`, `verification_capability`, `review_status`, and `aaa`. Each facet
maps a value to an array of stable pattern ids.

These files are static. Basic use requires no LLM, embedding store, vector
database, external API, or MCP server.

Retrieval supports `summary`, `repair`, `evidence`, and `full` response
profiles. On 2026-12-08 the median serialized payload for the ten
representative tasks was 4,013 bytes (`summary`), 25,067 bytes (`repair`), and
33,477 bytes (`full`). See [Deterministic retrieval](./retrieval.md#response-profiles).

## Evidence and review status

Every record and every repair option carries a controlled review status:

- `proposed` — drafted; sources or mappings are not yet checked.
- `source-reviewed` — cited sources and mappings were checked against primary
  sources on the recorded date. This is not independent testing.
- `fixture-tested` — a deterministic fixture or behavioural check was executed
  for the tested state.
- `assistive-technology-tested` — the behaviour was observed with the recorded
  screen reader, browser, and operating system.
- `deprecated` — retained for history; not a current recommendation.

These are cumulative evidence steps, not a single accessibility score. A
component may have excellent documentation and no independent testing. A repair
may pass automated rules and still need human evaluation.

The first ten records are `source-reviewed` on 2026-12-08. Automated fixture
checks for the documented rule expectations were executed on 2026-12-08, but
the records remain `source-reviewed`: not every option or interaction state is
fixture-tested, and no assistive-technology testing was performed. See each
record's `assessment_gaps` and [Verification and evidence](./verification.md).

## WCAG 2.2 AA and AAA

WCAG 2.2 Level AA is the default target. Applicable Level AAA criteria are
recorded as opportunities, with automated and manual assessment expectations.
An unmet AAA opportunity is not an AA conformance failure, and implementing an
isolated AAA enhancement does not establish Level AAA conformance.

Enhanced contrast (1.4.6) applies when the user asks for it with
`prefers-contrast: more`. The default presentation stays at AA.

Each pattern also records what it cannot establish. Automated rules are mapped
to barriers, not to whole success criteria. A passing rule means that the rule
did not detect a violation in the tested state.

## Existing functionality reused

This release extends the repository rather than duplicating it.

| Existing capability | Location | Reusable functionality | Gap addressed or recorded |
| --- | --- | --- | --- |
| ACCESSIBILITY.md template | [`../ACCESSIBILITY-template.md`](../ACCESSIBILITY-template.md) | Project policy, enhanced defaults, evidence expectations | Adds concise repair-catalogue hooks |
| Agent instructions | [`../../AGENTS.md`](../../AGENTS.md) | Tool-neutral contract, routing, severity, handoff | Adds prevention and repair workflow |
| Finding schema | [`../schemas/`](../schemas/README.md) | Versioned finding record, evidence, policy classification | Catalogue records are a separate contract; findings can be linked by id rather than copied |
| Fingerprint profiles | [`../fingerprints/`](../fingerprints/README.md) | Stable pattern and occurrence identity | Pattern ids are human-readable and are not fingerprints; no fingerprint is fabricated |
| Trusted sources | [`../TRUSTED_SOURCES.yaml`](../TRUSTED_SOURCES.yaml) | Source metadata, curation fields, AI-scraping policy | Adds curated framework and design-system candidates |
| Component references | Trusted sources `resource_type: component` | Component review fields (`native_alternatives`, `test_evidence`, `curation_status`) | Catalogue repair options reference sources, not duplicate component records |
| Axe guidance | [`../AXE_RULES_REFERENCE.md`](../AXE_RULES_REFERENCE.md), [`../AXE_RULES_COVERAGE.md`](../AXE_RULES_COVERAGE.md) | Rule inventory and coverage context | Adds barrier-level repair mappings |
| Behavioural automation | [`../playwright/`](../playwright/README.md), [`../BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md`](../BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) | Tested Reflow and Focus Visible modules, 35 deterministic fixtures | Reused for focus and responsive patterns; other patterns get minimal fixtures |
| Manual testing | [`../MANUAL_ACCESSIBILITY_TESTING_GUIDE.md`](../MANUAL_ACCESSIBILITY_TESTING_GUIDE.md) | Manual procedure and evidence expectations | Referenced for human assessment; not duplicated |
| Beyond AA | [`../BEYOND_AA_BEST_PRACTICES.md`](../BEYOND_AA_BEST_PRACTICES.md) | AAA criteria, preferred defaults, trade-offs | Patterns link AAA opportunities to this canonical guide |
| Upstream-first policy | [`../../AGENTS.md`](../../AGENTS.md), [upstream-first](https://github.com/mgifford/upstream-first) | Decision hierarchy, divergence record | Repair options record upstream opportunities and status |
| Jekyll and search | [`../../_config.yml`](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/_config.yml), [`../../search-index.json`](../../search-index.json) | Site build, prose layout, client-side search | New pages are indexed automatically |
| Schema validation | [`../schemas/validate-accessibility-findings.mjs`](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/schemas/validate-accessibility-findings.mjs) | AJV and Node validation conventions | New validator follows the same pattern |
| Skills synchronization | [`.github/workflows/sync-check-accessibility-skills.yml`](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/.github/workflows/sync-check-accessibility-skills.yml) | Drift detection | Catalogue-to-skill work is recommended, not implemented here |
| Shared fixtures | [`../shared-fixtures/`](../shared-fixtures/README.md) | Cross-repository fixture handoff | Catalogue fixtures use the same minimal HTML convention |
| Sustainability policy | [`../../SUSTAINABILITY.md`](../../SUSTAINABILITY.md) | Small static data, build-time generation, minimal JavaScript | Catalogue uses static JSON and no client framework |

Known gaps in the existing infrastructure that this release does not close:

- No Guidepup integration exists in this repository, and Guidepup is not
  installed. Guidance is documented, but no assistive-technology test was run.
- The existing Reflow and Focus Visible modules are risk indicators, not
  conformance tests, and they do not cover component behaviour.
- There is no linking mechanism yet between a finding record and a repair
  pattern beyond a shared identifier convention.

## Validation

Requires Node.js 20 or later.

```bash
cd examples/repair-catalogue
npm ci
npx playwright install chromium   # required for the fixture tests
npm run build        # regenerate JSON and documentation
npm run validate     # schema, identifiers, mappings, generated consistency
npm run validate:urls # the above plus live source checks
npm test             # retrieval and fixture tests
```

The live URL check distinguishes:

- **broken** (HTTP 404 or 410): a validation error;
- **blocked** (401, 403, 429, bot challenge): a warning that requires manual verification;
- **temporary** (network error, timeout, 5xx): a warning that must not be treated
  as a broken reference or as a reason to delete a valid resource.

A clean validation run establishes data quality and internal consistency. It
does not establish WCAG conformance.

## Compatibility and migration

- **Additive:** existing guides, finding schemas, fingerprint profiles, URLs,
  and workflows are unchanged.
- **Stable identifiers:** pattern ids, barrier ids, option ids, and source ids
  are human-readable. Do not reuse an id for a different meaning. A breaking
  meaning change requires a new id and a deprecation record.
- **Versioning:** `schema_version` governs the record shape and is independent
  of `catalogue_version` and of downstream tool versions.
- **Generated output:** `catalogue.json` and `index.json` are versioned and
  regenerated; consumers should tolerate additional fields within the declared
  schema version.
- **Downstream:** the finding schema remains the evidence record. A future
  consumer can reference a pattern id or repair option id without importing the
  whole catalogue. No downstream repository is modified in this phase.

## Related documentation

- [Accessibility Finding Schema](../schemas/README.md)
- [Fingerprint Profiles](../fingerprints/README.md)
- [Behavioral Accessibility Automation](../BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md)
- [Manual Accessibility Testing](../MANUAL_ACCESSIBILITY_TESTING_GUIDE.md)
- [Beyond AA](../BEYOND_AA_BEST_PRACTICES.md)
- [Trusted Sources Registry](../../TRUSTED_SOURCES.md)
- [Sustainability Policy](../../SUSTAINABILITY.md)

## Reporting problems and contributing

The catalogue grows through review. Before adding a record:

1. Read [Catalogue governance](./governance.md).
2. Check that an existing pattern or option does not already cover the barrier.
3. Verify the sources and mappings, and record only what was checked.
4. Add a minimal fixture and a deterministic check where practical.
5. Run `npm run build`, `npm run validate`, and `npm test`.
6. State what was not tested in `assessment_gaps`.

Do not populate the catalogue with bulk AI-generated records. A small number of
reviewed, evidence-backed patterns is more useful than a large unverified
collection.
