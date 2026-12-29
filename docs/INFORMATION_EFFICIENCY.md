---
title: Information efficiency review
layout: prose
permalink: /docs/INFORMATION_EFFICIENCY.html
---

# Information efficiency review

This review covers the repository state after the repair-catalogue implementation.
It measures canonical documentation, generated documentation, agent-facing
instructions, structured data, duplicate-content candidates, repeated source
URLs, and representative repair-retrieval payloads.

**Measured on 2026-12-08.** The audit tool is
[`.github/scripts/audit-information-efficiency.mjs`](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/.github/scripts/audit-information-efficiency.mjs).
Raw results:

- [Baseline JSON](./information-efficiency-baseline.json)
- [After JSON](./information-efficiency-after.json)

Token counts were **not** measured. The audit reports UTF-8 bytes and word
counts separately because token counts vary by model and tokenizer.

## Scope and method

Included:

- human-authored Markdown and the ACCESSIBILITY.md template;
- generated repair-pattern documentation;
- agent-facing instruction files;
- YAML and JSON data records;
- the repair catalogue's generated JSON and retrieval output.

Excluded:

- `.git`, `_site`, `.jekyll-cache`, and `.repair-research`;
- vendored dependencies and `node_modules`;
- lockfiles and third-party content;
- built HTML (reported separately from source content).

Duplicate detection is lexical after normalization: fenced code, HTML comments,
links, punctuation, and case are removed, and paragraphs shorter than 120
characters are ignored. It finds repeated text, not paraphrased duplication.
Findings are review candidates, not deletion instructions.

## Baseline and after

| Metric | Before | After | Change |
| --- | ---: | ---: | ---: |
| Canonical documentation | 94 files, 1,805,316 bytes, 221,719 words | 97 files, 1,868,915 bytes, 229,435 words | +3 files, +63,599 bytes, +7,716 words |
| Generated documentation | 12 files, 279,452 bytes, 35,027 words | 12 files, 280,122 bytes, 35,127 words | +670 bytes, +100 words |
| Default agent-facing files | 3 files, 48,075 bytes, 5,927 words | 3 files, 47,521 bytes, 5,852 words | −554 bytes, −75 words (−1.3%) |
| Optional agent task brief | none | 1 file, 3,150 bytes, 392 words | new |
| Catalogue source records | 106 records, 87 unique external URLs, 9 repeated | 106 records, 87 unique external URLs, 9 repeated | unchanged |
| Duplicate paragraph candidates | 5 | 5 | unchanged |
| Median retrieval payload, `full` | 33,477 bytes | 33,477 bytes | unchanged (default) |
| Median retrieval payload, `repair` | not available | 25,067 bytes | −25.1% vs `full` |
| Median retrieval payload, `summary` | not available | 4,013 bytes | −88.0% vs `full` |
| Median task input tokens | not measured | not measured | — |
| Median task total tokens | not measured | not measured | — |
| Task correctness | not measured | not measured | — |
| Verification completeness | not measured | not measured | — |

Canonical documentation grew because this review added the agent brief and this
report. That increase is not the optimization target: the target is the context
an agent loads for one task. Byte counts are a point-in-time snapshot; editing
this report changes the canonical total.

### Agent context

The default agent-facing set no longer includes the full repair-catalogue README.
A routine task can load the 3,150-byte
[agent brief](../examples/repair-catalogue/AGENT_BRIEF.md) instead of the
18,716-byte catalogue README, a reduction of 15,566 bytes for that guidance
alone. The full README remains the human and review entry point.

`AGENTS.md` was reduced from 42,257 to 41,703 bytes by tightening the new
prevention section and replacing repeated procedure text with a link to the
brief. It remains a large always-loaded file. Moving the routing table out of
`AGENTS.md` could reduce it further, but that would assume every consuming agent
follows links or inherits a scoped file. That assumption is not tested, so the
routing table was retained.

## Duplicate-content findings

The five lexical candidates are intentional repetition:

1. The WCAG 2.2 AA baseline and AAA stretch-goal statement in eight topic
   guides. Each guide is used standalone; removing the statement would make the
   guide's obligation level ambiguous.
2. The `wai-yaml-ld` standards reference list in five guides. It is a shared
   pointer to machine-readable standards, repeated so a copied guide remains
   usable.
3. The bug-reporting cross-reference in five guides. It is a one-line routing
   link, not duplicated procedure.
4. A WCAG criteria link list shared by the Maps and Mermaid guides.
5. A Mermaid version-host statement shared by two Mermaid guides.

These are retained. Consolidating them into a single include would make copied
guides depend on repository structure that downstream users do not have.

The catalogue has 106 source records: 96 external references to 87 unique URLs,
plus 10 project-internal sources. The nine repeated external references are the
WCAG 2.2 specification URL, cited once per pattern. The records are kept
self-contained so that one pattern can be read, validated, and consumed without
joining a separate source table. The generated index exposes the sources and
facets; a future source registry can be introduced without changing pattern ids.

## What changed

### Retrieval payloads

`findRepairPatterns` now supports four response profiles:

- `summary` — ids, barriers, requirements, review status, option ids,
  applicability, and rank;
- `repair` — guidance, compatibility, dependencies, verification, and gaps;
- `evidence` — sources, relationships, upstream references, detection, and
  review;
- `full` — the complete record.

`full` remains the default for compatibility. The summary profile is 88% smaller
than the full payload at the median; the repair profile is 25% smaller because
it intentionally retains the implementation and verification contract.

### Agent routing

- Added a compact [repair-catalogue agent brief](../examples/repair-catalogue/AGENT_BRIEF.md).
- Pointed `AGENTS.md` routing at the brief before the full catalogue README.
- Replaced repeated procedure explanations in the new `AGENTS.md` section with
  one link and the enforceable steps.
- Documented response profiles in the retrieval and MCP contract pages.

### Canonical sources and deterministic checks

- WCAG identifiers and levels are validated against a single
  `data/wcag-2.2.json` inventory extracted from the WCAG 2.2 Recommendation.
- axe rule identifiers are validated against the installed axe-core 4.11.1 rule
  list; rule documentation URLs must end with the rule id.
- Repair records reference sources by stable local ids and link to the trusted
  source registry through `trusted_source_id`.
- Documentation is generated from the canonical YAML; validation fails on stale
  generated files.
- Fixture expectations are executed against headless Chromium with axe-core, and
  the existing Reflow and Focus Visible suites are reused.
- The URL checker distinguishes 404/410 (broken), 401/403/429/bot challenge
  (blocked, manual verification), and network/5xx (temporary, do not delete).
- Duplicate and size reporting is deterministic and does not call an LLM.

### Accuracy corrections

- Corrected the axe-core `label` limitation after observing that axe-core 4.11.1
  accepts a non-empty placeholder as a label. The forms record now says so, and
  the failure fixture removes the placeholder so the rule can detect the missing
  relationship.
- Updated canonical URLs where vendor documentation moved: MDN HTML and SVG
  references, React Aria, Ariakit, Angular CDK, and Carbon.
- Recorded that Drupal.org documentation blocked automated access during review,
  so the Drupal claims rest on the Drupal 11.x source and carry an explicit
  limitation.
- Recorded that Guidepup 0.41.0 declares Node.js >=24 and
  `@guidepup/playwright` 0.21.0 declares `@playwright/test >=1.62.1`, while this
  repository pins Playwright 1.56.1 and Node.js >=20. Guidepup was not installed
  and no assistive-technology test was claimed.
- Kept the distinction between `MUST`/`SHOULD`/`MAY`/`UNKNOWN` implicit in the
  existing policy language rather than introducing a second requirement-level
  vocabulary that could conflict with `ACCESSIBILITY.md`.

## Representative retrieval tasks

The ten tasks below were run through the reference implementation on
2026-12-08. They measure serialized JSON size, not model context or token usage.

| Task | Patterns | Options | Full bytes | Repair bytes | Summary bytes |
| --- | ---: | ---: | ---: | ---: | ---: |
| Unnamed Drupal dialog | 1 | 7 | 33,477 | 27,137 | 4,019 |
| React form validation | 1 | 6 | 34,587 | 25,067 | 4,407 |
| Focus appearance AAA | 1 | 4 | 23,619 | 17,188 | 3,062 |
| USWDS navigation | 1 | 5 | 26,556 | 20,602 | 3,550 |
| Guidepup status message | 1 | 5 | 24,962 | 18,655 | 3,272 |
| Contrast across themes | 1 | 5 | 23,819 | 18,137 | 3,169 |
| Upstream component defect | 1 | 7 | 33,502 | 27,162 | 4,034 |
| Interpret axe finding | 1 | 7 | 33,787 | 27,447 | 4,013 |
| Native HTML component | 1 | 6 | 27,090 | 21,572 | 3,424 |
| Untested requirements | 1 | 7 | 33,787 | 27,447 | 4,013 |

Correctness, source accuracy, compatibility, verification completeness, and
defects introduced were **not** evaluated with a model or a human reviewer.
Those measures require the evaluation protocol in
[Repair catalogue effectiveness evaluation](../examples/repair-catalogue/evaluation.md).
Reporting payload size alone is not evidence of better repairs.

## Acceptance criteria

The changes preserve:

- WCAG 2.2 identifiers and levels, validated against the Recommendation;
- the AA baseline and separate AAA opportunity status;
- source provenance, review status, and assessment gaps;
- human-readable headings, landmarks, and navigation;
- the existing finding schema, fingerprint profiles, public URLs, and generated
  documentation contracts;
- `full` as the default retrieval profile, so existing consumers do not break.

They improve:

- task-level retrieval payload size;
- the separation between always-loaded agent instructions and optional task
  briefs;
- deterministic validation of WCAG ids, axe rules, generated files, fixtures,
  and URLs;
- the ability to retrieve evidence separately from implementation guidance.

No token-reduction quota was imposed, and no guide was shortened merely to
reduce its size.

## Prevention of future bloat

- [CONTRIBUTING.md](../CONTRIBUTING.md) now requires a search for existing
  guidance, reuse of canonical sources, concise descriptions, explicit
  applicability, stable references, evidence, and regeneration of derived
  content.
- [Catalogue governance](../examples/repair-catalogue/governance.md) prohibits
  bulk unreviewed AI-generated records and requires source review and assessment
  gaps.
- The audit script is available locally and runs as a non-blocking CI report with
  no size threshold.
- The repair catalogue build fails on stale generated output; the schema rejects
  unknown fields.
- The audit reports duplicate candidates and payload sizes rather than enforcing
  arbitrary budgets.

## Not done and remaining opportunities

- No model-based A–E evaluation was run. No token, cost, correctness, or
  regression claim is made.
- No tokenizer was installed. Only bytes and words are reported.
- The 94 existing topic guides were not rewritten in bulk. They are large, but
  the routing table means an agent should not load all of them for one task.
  A future editorial pass should target the largest guides that are most often
  loaded, using measured task traces rather than file size alone.
- `AGENTS.md` remains approximately 41 KB. Splitting the routing table requires
  testing representative agent environments to confirm link traversal or scoped
  instruction inheritance.
- Nine repeated catalogue source URLs remain for standalone records. A shared
  source registry would reduce them, but it would add a join to every consumer.
- Duplicate detection is lexical. Semantic near-duplicate detection and Markdown
  AST comparison are not implemented.
- The CI workflow was added but has not been executed on GitHub in this
  environment.
- Accessibility of the generated pages was checked with axe-core on 25 pages
  (0 A/AA rule violations), a 320-pixel Reflow risk check on 25 pages (no
  overflow indicators), and a Focus Visible risk check on 24 pages (173 visible
  changes, 0 confirmed missing, 19 inconclusive). A three-page forced-colors
  focus check found 15 visible changes, 0 confirmed missing, and 3 inconclusive.
  Text-spacing overrides produced no page-level overflow on 26 pages at two
  widths after a homepage CSS fix, and a dark-mode axe scan of 26 pages found no
  A/AA rule violations. These are not conformance results and do not cover
  assistive technology or manual task evaluation. Evidence is in
  [repair-catalogue-page-checks.json](./repair-catalogue-page-checks.json).

## Reproducing the measurements

```bash
cd examples/repair-catalogue
npm ci
npm run build

cd ../..
node .github/scripts/audit-information-efficiency.mjs \
  --out docs/information-efficiency-after.json \
  --measured-on YYYY-MM-DD
```

The script excludes vendored and built content. It writes deterministic JSON
except for the date supplied on the command line.

## Preference implementation follow-up (2026-12-09)

A second audit after the preference work is recorded in
[preference-information-efficiency.json](./preference-information-efficiency.json).
It added the preference policy, laboratory documentation, observatory
documentation and this report to canonical documentation.

| Metric | After repair catalogue (2026-12-08) | After preference work (2026-12-09) |
| :--- | ---: | ---: |
| Canonical documentation | 97 files, 1,868,915 bytes, 229,435 words | 103 files, 1,964,158 bytes, 240,915 words |
| Generated documentation | 12 files, 280,122 bytes, 35,127 words | 12 files, 288,912 bytes |
| Default agent-facing files | 3 files, 47,521 bytes, 5,852 words | 3 files, 48,433 bytes, 5,950 words |
| Duplicate paragraph candidates | 5 | 5 |
| Median retrieval payload, `full` | 33,477 bytes | 33,576 bytes |
| Median retrieval payload, `repair` | 25,067 bytes | 25,172 bytes |
| Median retrieval payload, `summary` | 4,013 bytes | 4,013 bytes |

These are point-in-time figures; editing this section changes the canonical
total. The canonical total grew by 95,243 bytes because six additional Markdown files (including the generated palette
contracts page) and the preference sections were added. The always-loaded agent set grew by 912
bytes. Duplicate candidates did not increase, and the summary retrieval payload
did not change. Token counts still were not measured.
