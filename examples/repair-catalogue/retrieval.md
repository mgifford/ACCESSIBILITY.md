---
title: Deterministic repair retrieval
---

# Deterministic repair retrieval

The reference implementation in [`lib/retrieve.mjs`](./lib/retrieve.mjs)
demonstrates how an agent, CLI, documentation build, or future service can find
applicable repair options without embeddings, a vector database, an external
API, or an LLM.

It is intentionally small. It is a contract and a testable example, not a
service.

## The query

```js
import fs from 'node:fs';
import { findRepairPatterns } from './lib/retrieve.mjs';

const catalogue = JSON.parse(
  fs.readFileSync('./generated/repair-patterns/catalogue.json', 'utf8'),
);

const results = findRepairPatterns(catalogue, {
  component: 'dialog',
  wcag: '4.1.2',
  ruleId: 'aria-dialog-name',
  engine: 'axe-core',
  barrierId: 'dialog-unnamed',
  framework: 'drupal',
  designSystem: 'uswds',
  strategy: 'native-platform',
  verificationStatus: 'source-reviewed',
  reviewStatus: 'source-reviewed',
  aaa: true,
  preference: 'prefers-contrast',
  profile: 'repair',
  context: {
    schema_version: '1.0',
    platform: 'web',
    completeness: 'partial',
    frameworks: [
      { name: 'drupal', version: '11', version_status: 'declared' },
    ],
    constraints: {
      prefer_native_html: true,
      prefer_existing_dependencies: true,
      upstream_first: true,
      avoid_unnecessary_dependencies: true,
    },
    accessibility: {
      conformance_target: 'WCAG-2.2-AA',
      consider_applicable_aaa: true,
    },
  },
});
```

All query fields are optional. A field that is present is an AND condition; an
absent field does not constrain the result. `profile` defaults to `full`.

| Field | Matches |
| --- | --- |
| `component` | Pattern `component` or an alias, case-insensitively |
| `wcag` | A success criterion in `requirements.wcag` or any barrier |
| `ruleId` | A declared automated rule, optionally restricted by `engine` |
| `engine` | Any declared automated rule from that engine |
| `barrierId` | A declared barrier id |
| `framework` | Any repair option applicable to that framework |
| `designSystem` | Any repair option applicable to that design system |
| `strategy` | Any repair option using that strategy |
| `verificationStatus` | The record review status or any option verification status |
| `reviewStatus` | The record review status only |
| `aaa` | At least one recorded AAA opportunity |
| `preference` | A media feature or user mechanism in the record's preference applicability, such as `prefers-contrast`, `forced-colors` or `zoom` |
| `profile` | Response profile: `summary`, `repair`, `evidence`, or `full` |
| `context` | Technology context used to annotate each option |

There is no free-text search in the reference implementation. Downstream
consumers may add one, but the catalogue's stable ids and facets are the
deterministic interface.

## Response profiles

Returning a complete record for one repair wastes context. Select the smallest
profile that answers the task:

| Profile | Contents | Intended use |
| --- | --- | --- |
| `summary` | Ids, title, barriers, WCAG requirements, review status, option ids, applicability, rank | Triage and shortlisting |
| `repair` | Summary plus guidance, compatibility, dependencies, verification, and assessment gaps | Implementing a repair |
| `evidence` | Sources, relationships, upstream references, detection, verification, and review | Auditing or citing evidence |
| `full` | The complete record | Reviewing or exporting the record |

Measured on 2026-12-08 for the ten representative tasks in the
[information-efficiency audit](../../docs/INFORMATION_EFFICIENCY.md):

| Profile | Median payload | Maximum |
| --- | ---: | ---: |
| `full` | 33,477 bytes | 34,587 bytes |
| `repair` | 25,067 bytes | 27,447 bytes |
| `summary` | 4,013 bytes | 4,407 bytes |

These are serialized JSON sizes, not model token counts. The summary profile is
about 88% smaller than the full record. The repair profile retains the
implementation and verification contract, so it is only about 25% smaller; use
it rather than the summary when the agent must actually implement the repair.

An unknown profile is an error. Do not silently fall back to `full`.

## The result

Each matching pattern is returned with:

- the full record, unchanged except for the retrieval annotations;
- `applicability` for the pattern: the best available option status and the
  number of options evaluated;
- `repair_options`, annotated with:
  - `applicability.status`: `confirmed`, `potential`, `unknown`, or `incompatible`;
  - `applicability.reasons`: a human-readable explanation for that status;
  - `rank`: position in the deterministic ordering;
  - `ranking_reasons`: the criteria that produced the position.

```json
{
  "id": "dialogs",
  "title": "Dialogs and modal overlays",
  "applicability": {
    "status": "confirmed",
    "reasons": ["best available option status: confirmed", "options evaluated: 7"]
  },
  "repair_options": [
    {
      "id": "native-dialog-element",
      "strategy": "native-platform",
      "applicability": {
        "status": "confirmed",
        "reasons": ["Platform matches the context (web)."]
      },
      "rank": 1,
      "ranking_reasons": [
        "compatibility: confirmed",
        "repair hierarchy: 1 (native-platform)",
        "evidence: source-reviewed",
        "additional dependencies: 0"
      ]
    }
  ]
}
```

Incompatible options are returned, not silently removed. That is deliberate: a
consumer may want to explain why a framework option is unavailable, or a human
may want to consider adopting the framework. The catalogue never installs a
dependency.

## Applicability rules

`isApplicable(option, context)` evaluates the option's `applies_to` metadata:

1. **No constraints** → `confirmed` and a reason stating that the option is
   technology-agnostic.
2. **Platform**:
   - matches → `confirmed`;
   - mismatch → `incompatible`;
   - context platform unknown → `unknown`.
3. **Framework or design system**:
   - present with a matching version → `confirmed`;
   - present with a version that cannot be compared safely → `potential`;
   - present without a version → `potential`;
   - absent with `completeness: complete` → `incompatible`;
   - absent with `partial`, `minimal`, or `unknown` context → `unknown`.
4. **Required dependency** (runtime or peer):
   - present → `confirmed`;
   - absent with complete context → `incompatible`;
   - absent with incomplete context → `unknown`.
5. **Aggregate**: any `incompatible` makes the option incompatible; otherwise
   any `unknown` makes it unknown; otherwise any `potential` makes it potential;
   otherwise it is confirmed.

Platform-provided dependencies are not treated as packages to install.

Version comparison is deliberately conservative. It handles exact major
versions, `11.x`, `^11`, `>=11`, and simple version ranges. If it cannot compare
safely, it returns `potential` or `unknown` rather than guessing.

## Ranking

Ranking uses ordered, visible criteria. No opaque accessibility score is
computed or exposed.

1. Compatibility: `confirmed` before `potential`, `unknown`, `incompatible`.
2. Repair hierarchy: native platform, existing project component, installed
   framework/design system, upstream fix, established pattern, new
   implementation.
3. Evidence strength: assistive-technology-tested, fixture-tested,
   source-reviewed, proposed, deprecated.
4. Fewer additional runtime dependencies.
5. Stable id as a final deterministic tie-breaker.

The ranking is a recommendation for investigation, not an instruction to
install or adopt. A lower-ranked option may be the right choice when the
project's functional requirements, design system, or maintenance constraints
differ from the catalogue's assumptions.

## Command line

```bash
node lib/retrieve.mjs generated/repair-patterns/catalogue.json \
  '{"component":"dialog","ruleId":"aria-dialog-name","engine":"axe-core"}'
```

The CLI prints the same JSON structure as the function. It does not read from
the network.

## What the implementation does not do

- It does not install packages or change a project.
- It does not call an LLM or an embedding model.
- It does not claim that a returned option is accessible or conformant.
- It does not decide whether the project should adopt a framework or design
  system.
- It does not infer technology from documentation or examples.
- It does not hide options because context is incomplete.
- It does not score accessibility.

## Tests

[`tests/retrieval.test.mjs`](./tests/retrieval.test.mjs) covers component and
alias matching, rule and WCAG filtering, framework filtering, AAA filtering,
confirmed/potential/unknown/incompatible applicability, retention of
incompatible options, ranking order, version comparison, and non-mutation of
the catalogue.

```bash
cd examples/repair-catalogue
npm test
```
