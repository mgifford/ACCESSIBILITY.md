---
title: Repair catalogue implementation report
layout: prose
permalink: /docs/REPAIR_CATALOGUE_IMPLEMENTATION_REPORT.html
---

# Repair catalogue implementation report

Implementation date: 2026-12-08. Scope: the
[Accessibility Repair Catalogue](../examples/repair-catalogue/README.md) and the
repository integration required to use it. A separate
[information-efficiency review](./INFORMATION_EFFICIENCY.md) covers the
repository-wide optimization work.

This report separates what was implemented from what was proposed, measured, or
left untested.

## 1. Existing functionality discovered

The repository already had substantial accessibility infrastructure. The
catalogue extends it rather than creating a parallel system.

| Existing capability | Location | Reuse | Gap |
| --- | --- | --- | --- |
| ACCESSIBILITY.md template | [examples/ACCESSIBILITY-template.md](../examples/ACCESSIBILITY-template.md) | Project policy, enhanced defaults, evidence expectations | No repair-catalogue hooks |
| Agent instructions | [AGENTS.md](../AGENTS.md) | Tool-neutral contract, routing, severity, handoff | No prevention and repair procedure |
| Finding schema | [examples/schemas/](../examples/schemas/README.md) | Versioned evidence record and validation conventions | No link from a finding to a repair pattern |
| Fingerprint profiles | [examples/fingerprints/](../examples/fingerprints/README.md) | Stable pattern and occurrence identity | Pattern ids are not fingerprints and do not replace them |
| Trusted sources | [examples/TRUSTED_SOURCES.yaml](../examples/TRUSTED_SOURCES.yaml) | Source metadata, curation fields, AI-scraping policy | No framework/design-system coverage for repair options |
| Component references | Trusted sources `resource_type: component` | Curation fields and native alternatives | Only three entries before this work |
| Axe guidance | [examples/AXE_RULES_REFERENCE.md](../examples/AXE_RULES_REFERENCE.md) | Rule inventory and coverage | No barrier-to-repair mapping |
| Behavioural automation | [examples/playwright/](../examples/playwright/README.md), [examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md](../examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) | Tested Reflow and Focus Visible modules, 35 fixtures | No component-level fixtures or checks |
| Manual testing | [examples/MANUAL_ACCESSIBILITY_TESTING_GUIDE.md](../examples/MANUAL_ACCESSIBILITY_TESTING_GUIDE.md) | Manual procedure and evidence expectations | Not component-specific |
| Beyond AA | [examples/BEYOND_AA_BEST_PRACTICES.md](../examples/BEYOND_AA_BEST_PRACTICES.md) | AAA criteria, defaults, trade-offs | No pattern linkage |
| Upstream-first policy | AGENTS.md and [upstream-first](https://github.com/mgifford/upstream-first) | Decision hierarchy and divergence record | Not encoded in data |
| Jekyll site and search | `_config.yml`, `_layouts/`, `search-index.json` | Build, prose layout, client-side search | No generated catalogue pages |
| Schema validation | [examples/schemas/validate-accessibility-findings.mjs](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/schemas/validate-accessibility-findings.mjs) | AJV and Node conventions | No catalogue validator |
| Skills synchronization | `.github/workflows/sync-check-accessibility-skills.yml` | Drift reporting | Catalogue-to-skill work is recommended, not implemented |
| Shared fixtures | [examples/shared-fixtures/](../examples/shared-fixtures/README.md) | Cross-repository fixture convention | Only one unreviewed contrast fixture |
| Sustainability policy | [SUSTAINABILITY.md](../SUSTAINABILITY.md) | Small static data, build-time generation | No catalogue-specific budget |

The full inventory, including known gaps, is in the
[catalogue README](../examples/repair-catalogue/README.md#existing-functionality-reused).

## 2. Architectural decisions

1. **YAML is the canonical source.** One file per pattern in
   `examples/repair-catalogue/data/`; JSON and human-readable pages are generated.
   Validation fails on stale generated output.
2. **Two JSON Schemas.** `repair-pattern.schema.json` governs records;
   `technology-context.schema.json` governs context. Both are versioned
   independently of the catalogue release.
3. **Static JSON, no service.** `catalogue.json`, `index.json`, the schema copies,
   and the retrieval module are static files. No MCP server, database, embedding
   model, or API is implemented.
4. **Deterministic retrieval.** `lib/retrieve.mjs` evaluates declared
   applicability against context and returns `confirmed`, `potential`, `unknown`,
   or `incompatible` with reasons. It never installs dependencies.
5. **Four response profiles.** `summary`, `repair`, `evidence`, and `full` reduce
   task-level payloads while preserving access to the complete record. `full`
   remains the default.
6. **Evidence statuses are cumulative, not scored.** `proposed`,
   `source-reviewed`, `fixture-tested`, `assistive-technology-tested`, and
   `deprecated` describe distinct evidence steps.
7. **Sources are local records with registry links.** A pattern can be read
   without joining an external table; `trusted_source_id` links to the canonical
   registry.
8. **Reuse before new implementation.** Every repair option declares its position
   in the six-level hierarchy. Framework and design-system options declare real
   dependency names and versions.
9. **Fixtures are minimal and documented.** Each has a failure, correction, and
   ambiguous case. Existing Reflow and Focus Visible fixtures are reused.
10. **No conformance claim.** Automated, behavioural, assistive-technology, and
    manual evidence are separate; each record states its assessment gaps.

## 3. Files created or modified

### Created

- `examples/repair-catalogue/`:
  - `README.md`, `AGENT_BRIEF.md`, `browse.md`, `technology-context.md`,
    `verification.md`, `retrieval.md`, `mcp-contract.md`, `relationships.md`,
    `governance.md`, `evaluation.md`, `curation.md`, `atag-mapping.md`;
  - `data/` — ten pattern YAML files, `wcag-2.2.json`, `engines.json`,
    `technology-context.example.yaml`;
  - `schemas/` — two JSON Schemas;
  - `scripts/build.mjs`, `scripts/validate.mjs`;
  - `lib/retrieve.mjs`;
  - `tests/retrieval.test.mjs`, `tests/fixtures.test.mjs`;
  - `fixtures/` — ten pattern directories, 25 new HTML fixtures,
    `manifest.json`, `README.md`;
  - `generated/repair-patterns/` — `catalogue.json`, `index.json`, two schema
    copies;
  - `patterns/` — ten generated pattern pages and an index.
- `docs/INFORMATION_EFFICIENCY.md`, the audit JSON files, and `docs/repair-catalogue-page-checks.json`.
- `docs/REPAIR_CATALOGUE_IMPLEMENTATION_REPORT.md` (this report).
- `.github/scripts/audit-information-efficiency.mjs`.
- `.github/workflows/information-efficiency.yml` and `.github/workflows/repair-catalogue.yml`.

### Modified

- `AGENTS.md` — prevention and repair contract, routing to the compact brief.
- `examples/ACCESSIBILITY-template.md` — concise prevention and repair guidance.
- `examples/README.md`, `README.md`, `index.md` — navigation and entry points.
- `examples/TRUSTED_SOURCES.yaml` — 20 curated framework, design-system, tool,
  and standards entries; registry validation passes.
- `TRUSTED_SOURCES.md` — catalogue source integration.
- `CONTRIBUTING.md` — canonical-source and information-efficiency rules.
- `docs/README.md` — links to the efficiency review and this report.
- `docs/LEARNINGS.md` — durable lessons from the catalogue and verification work.
- `_config.yml` — Jekyll exclusions for dependencies and build scripts.
- `.github/scripts/check_local_links.py` and its tests — exclude `node_modules`,
  `_site`, and cache directories from link discovery.

## 4. Existing functionality reused

- The repository's axe-core 4.11.1 and Playwright 1.56.1 versions.
- The existing Reflow and Focus Visible modules and their 35 fixtures.
- The existing fixture conventions: a complete HTML document and an explicit
  expected verdict in a comment.
- The existing finding schema and fingerprint contracts, without modification.
- The existing trusted-source registry and its curation vocabulary.
- The existing Jekyll prose layout, search index, and site CSS.
- The AJV validation pattern from `examples/schemas`.
- The local link checker and registry maintenance tests.

## 5. Repair patterns implemented

Ten records, 62 barriers, 49 repair options, 72 relationships, and 16 upstream
opportunities:

| Pattern | Options | Primary scope |
| --- | ---: | --- |
| Buttons | 6 | Native semantics, names, keyboard activation, toggle and disabled states |
| Forms | 6 | Labels, instructions, required fields, errors, autocomplete, authentication context |
| Dialogs | 7 | Naming, focus, dismissal, background inertness, announcements |
| Navigation | 5 | Landmarks, skip links, current state, link purpose, mobile disclosure |
| Focus indicators | 4 | Visibility, contrast, obscuring, focus appearance |
| Color contrast | 5 | Text, non-text, themes, tokens, text over media |
| Status messages | 5 | Live regions, politeness, focus preservation, timeouts |
| Target size | 3 | Minimum size, spacing, enhanced size, dense controls |
| Responsive layouts | 4 | Reflow, zoom, text spacing, orientation, sticky content |
| Images and SVG | 4 | Contextual alternatives, decorative graphics, complex images, icons |

## 6. Sources reviewed

- **WCAG 2.2 Recommendation:** 87 success-criterion sections extracted, including
  removed 4.1.1; 86 active criteria (31 A, 24 AA, 31 AAA).
- **axe-core 4.11.1:** 104 installed rules; every claimed axe rule id was checked
  against the installed rule list.
- **Live source check:** 133 unique URLs fetched; 0 broken (404/410), 0 blocked,
  0 temporary failures.
- **Trusted sources:** 20 new curated entries, including React Aria, Radix,
  Ariakit, Angular CDK, Reka UI, Headless UI, Lion, Web Awesome, USWDS, GOV.UK,
  NHS, GC Design System, Drupal, Wagtail, WordPress, axe-core, Guidepup, and
  Playwright. Registry structure validation and 11 maintenance test suites pass.
- **Version observations:** npm and GitHub metadata observed 2026-12-08. These
  are point-in-time observations, not guarantees.

## 7. Tests executed and actual results

| Check | Result |
| --- | --- |
| `npm run build:check` (catalogue) | 16 generated files current |
| `npm run validate` (catalogue) | 10 patterns, 49 options, 106 sources, 72 relationships, 16 generated files; 0 errors |
| `npm run validate:urls` | 133 URLs; 0 broken, 0 blocked, 0 temporary |
| `npm test` (catalogue) | 48 tests passed, 0 failed (20 retrieval, 28 fixture/manifest) |
| `npm test` (existing Playwright suite) | 32 tests passed, 0 failed |
| `bundle exec jekyll build` | Built successfully |
| axe-core scan of generated pages | 25 pages, 0 WCAG A/AA rule violations; no assistive-technology or conformance claim |
| Reflow behavioural check | 25 pages at a 320×720 viewport; 25 `no-overflow-detected`, 0 overflow indicators |
| Text-spacing check | 26 pages at 320 and 1280 CSS pixels with WCAG overrides; 52/52 no page-level overflow after fixing the homepage |
| Focus Visible behavioural check | 24 pages, 192 tab stops: 173 `visible-change-detected`, 0 confirmed missing, 19 `cantTell` (one per page, inconclusive) |
| Forced-colors focus check | 3 pages, 18 tab stops: 15 `visible-change-detected`, 0 confirmed missing, 3 `cantTell` |
| Dark-mode axe scan | 26 pages, 0 WCAG A/AA rule violations |
| Local link checker | 110 Markdown files; no broken local links |
| Link checker tests | 8/8 passed |
| Finding schema validation | Schema compiled; 3 valid examples, 8 policy examples, 1 shared fixture, 13 expected invalid examples; fingerprints match |
| Fingerprint contract | 26/26 vectors passed |
| Trusted-source maintenance tests | 11/11 suites passed |
| Registry structure validation | Passed (209 sources) |
| Workflow YAML parse | Passed |

## 8. Tests that could not be executed

- **Guidepup / real screen reader:** not installed. Guidepup 0.41.0 requires
  Node.js >=24 and `@guidepup/playwright` 0.21.0 requires
  `@playwright/test >=1.62.1`; this repository pins Playwright 1.56.1 and
  declares Node.js >=20. No assistive-technology result is claimed.
- **Manual keyboard and screen reader evaluation of the catalogue pages:** not
  performed beyond the automated axe scan.
- **Full forced-colors, Windows High Contrast, 400% zoom, and dark-mode visual
  inspection:** not performed. A forced-colors focus-indicator check was run on
  three pages; it found no confirmed missing indicator, with three inconclusive
  stops.
- **Manual keyboard task evaluation of the generated pages:** not performed. The
  behavioural Focus Visible check observed 192 tab stops but did not evaluate
  task completion, reading order, or screen reader output.
- **Framework components in a real application:** none installed or exercised.
- **Drupal, WordPress, or Wagtail sites:** no site was run; Drupal and WordPress
  claims rest on source inspection.
- **Model-based effectiveness evaluation (configurations A–E):** methodology
  published, no results.
- **The new CI workflows on GitHub:** both files were added and their YAML was
  parsed, but they were not executed on GitHub in this environment. The
  commands they run were executed locally, including `npm ci`.

## 9. Accessibility assessment gaps

- The generated pages were scanned with axe-core WCAG A/AA tags. Zero violations
  is not conformance, and it does not cover assistive technology, zoom, or
  reading order.
- A 320-pixel Reflow check found no page-level overflow on 25 pages. The Reflow
  module is a risk indicator and does not prove SC 1.4.10.
- Text-spacing overrides at 320 and 1280 CSS pixels initially exposed a homepage
  overflow caused by the hero grid's min-content width and an unbreakable title.
  The fix adds `min-width: 0` to the hero grid children, allows the title to
  wrap, and constrains the step grid and structure code. All 52 page/width
  checks then showed no page-level overflow.
- A dark-mode axe scan of 26 pages found no WCAG A/AA rule violations. This is
  not a visual dark-mode review.
- A Focus Visible check observed 192 tab stops across 24 pages: 173 visible
  changes, 0 confirmed missing indicators, and 19 `cantTell`. In a sampled page,
  the inconclusive stop was the first stop, the skip link, which moves from
  off-screen into the viewport; the module leaves scroll-into-view handling to
  the caller. A `cantTell` result is inconclusive, not a pass and not evidence
  of a missing indicator. A further forced-colors check observed 18 stops,
  with 15 visible changes and 3 `cantTell`.
- Behavioural results are in
  [docs/repair-catalogue-page-checks.json](./repair-catalogue-page-checks.json).
- The ten pattern records are `source-reviewed`. Automated fixture checks were
  executed for documented rule expectations, but the records are not marked
  `fixture-tested` because not every option or interaction state was exercised.
- No assistive-technology testing was performed for any pattern.
- Alt text, error wording, dialog naming quality, and initial-focus
  appropriateness remain human judgements.
- Text over gradients, text spacing, focus appearance, and live-region
  announcements remain partially or wholly manual.
- The catalogue itself has not been evaluated with disabled users.

## 10. Applicable AAA improvements

Thirty-one AAA opportunities across 13 criteria are recorded:
1.4.6, 1.4.8, 1.4.9, 2.2.3, 2.3.3, 2.4.8, 2.4.9, 2.4.12, 2.4.13, 2.5.5,
3.3.5, 3.3.6, and 3.3.9. They are marked `opportunity`,
`assessment-required`, or `implemented` where applicable. None is presented as
an AA requirement, and no AAA conformance is claimed.

## 11. Compatibility and migration considerations

- The work is additive. Existing guides, finding schema, fingerprint profiles,
  URLs, and workflows are unchanged.
- `full` remains the default retrieval profile. Consumers that ignore `profile`
  see no behaviour change.
- Stable ids are introduced for patterns, barriers, options, and sources. They
  must not be reused for a different meaning.
- `schema_version` governs the record shape; `catalogue_version` governs the
  dataset. They are independent axes.
- Generated JSON is deterministic; validation fails if it is stale.
- The new `TRUSTED_SOURCES.yaml` entries are additive. Registry validation
  confirms 209 sources and no duplicate ids or URLs.
- The link checker now ignores dependency and build directories; this fixes a
  deterministic failure introduced by new `node_modules`.

## 12. Known limitations

- Framework and design-system options were reviewed from vendor documentation
  and package metadata only; none was tested in an application.
- Drupal.org documentation blocked automated access. Drupal claims rest on
  Drupal 11.x source inspection and are marked `proposed` where appropriate.
- axe-core's `label` rule accepts a non-empty placeholder as a label; this is
  recorded as a limitation and reflected in the fixture.
- The Guidepup toolchain incompatibility above prevents real screen reader
  automation in the current repository environment.
- The catalogue has 106 source records, including nine repeats of the WCAG 2.2
  URL. They are retained for standalone records.
- `AGENTS.md` remains large (about 41 KB). The compact task brief reduces
  task-level context but does not shrink the always-loaded contract.
- No semantic near-duplicate detector is implemented; duplicate detection is
  lexical.
- No MCP server exists. The contract is documentation only.
- The added CI workflows have not run on GitHub.

## 13. Recommended downstream changes

These require separate, reviewed changes in the other repositories.

### accessibility-skills

- Add a skill that consumes `catalogue.json` and `lib/retrieve.mjs`, using the
  `repair` profile by default and `summary` for triage.
- Reference the prevention and remediation workflows and the technology-context
  contract.
- Add the compact agent brief as the routine entry point rather than copying the
  full catalogue.

### Open Scans

- Reference stable pattern and barrier ids in findings.
- Attach a repair suggestion with applicability, ranking reasons, known
  limitations, and assessment gaps.
- Do not convert a scan result into a conformance or repair-verification claim.

### WCAG Spine

- Consume `relationships` as typed edges with `strength`.
- Resolve WCAG and engine targets against its own canonical data and installed
  engine versions.
- Keep unmatched targets visible as gaps rather than deleting them.

## 14. Upstream contribution opportunities

Sixteen opportunities are recorded. Recurring themes:

- **Drupal:** dialog naming/focus, Form API error association, and announce
  behavior in core or contributed modules.
- **Design systems:** focus tokens that fail contrast or are removed; dialog
  components that cannot expose a meaningful name; error patterns that cannot
  associate a message with its field; layout components that force overflow.
- **Component libraries:** icon components that cannot distinguish decorative
  from meaningful use; notification helpers that cannot create a persistent live
  region.
- **Testing tools:** rule gaps for focus visibility, status announcement, and
  target spacing.

A merged upstream item is not resolution until a supported release is adopted
and the user-facing behaviour is retested.

## 15. Information-efficiency review

The [efficiency review](./INFORMATION_EFFICIENCY.md) measured the repository
before and after targeted changes.

Key measured results:

- default agent-facing instructions fell from 48,075 to 47,255 bytes;
- the optional task brief is 3,150 bytes, replacing an 18,716-byte catalogue
  README for routine tasks;
- median retrieval payload fell from 33,477 bytes (`full`) to 25,067 bytes
  (`repair`, −25%) and 4,013 bytes (`summary`, −88%);
- duplicate paragraph candidates remained at five, all intentional;
- 106 source records reference 87 unique external URLs, with nine repeats of
  WCAG 2.2.

No token, cost, correctness, or energy result is reported. Those were not
measured.

## 16. Assumptions and unresolved decisions

- All verification dates use 2026-12-08, the date the sources and fixtures were
  checked.
- "Source-reviewed" means sources, URLs, and mappings were checked. It does not
  mean independent or assistive-technology testing.
- Framework versions are npm observations on 2026-12-08, not project-specific
  support guarantees.
- Drupal 11.x source is treated as representative of the supported Drupal
  integration; a real site may differ.
- The ten patterns are a first release, not a complete catalogue. No effort was
  made to populate hundreds of records.
- AA remains the baseline; AAA entries are opportunities.
- No legal, procurement, or licence advice is provided. Licences are recorded as
  observed and remain the user's responsibility to verify.
- Whether to adopt a framework or design system is a human product decision, not
  a retrieval result.
- A future MCP server, if built, must preserve static-data parity and the
  read-only, evidence-first contract.

## 17. Definition-of-done status

| Criterion | Status |
| --- | --- |
| Existing functionality inventoried and reused | Complete |
| Ten useful repair patterns | Complete |
| Machine-readable and schema-validated | Complete |
| Human documentation generated from canonical records | Complete |
| Technology-specific repair options | Complete |
| Axe-core, Guidepup, and Playwright guidance integrated without duplication | Axe and Playwright integrated; Guidepup guidance documented, not installed or executed |
| Verification requirements and gaps explicit | Complete |
| AAA opportunities represented | Complete |
| Stable identifiers and provenance | Complete |
| Published documentation accessible | Automated scan clean; manual and assistive-technology assessment not performed |
| Existing tests continue to pass | Verified for schema, fingerprint, link, catalogue, and Playwright suites |
| No unnecessary testing engine, component library, or MCP server | Complete |
| Future downstream integrations documented | Complete |

This report does not claim WCAG conformance for the catalogue, the generated
documentation, or any project that adopts it.
