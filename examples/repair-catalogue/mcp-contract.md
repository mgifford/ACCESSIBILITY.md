---
title: Future read-only MCP contract
---

# Future read-only MCP contract

This page documents a **future** read-only interface for exposing the repair
catalogue to AI agents and external tools. No MCP server is implemented,
deployed, or required in this phase.

The catalogue is deliberately independent of MCP. The same data is available
through local YAML files, static JSON under `generated/repair-patterns/`, the
reference retrieval module, and the generated documentation. MCP is one
possible transport, not the knowledge model.

## Design constraints

- **Read-only.** No operation creates, updates, or deletes a record, installs a
  dependency, or changes a project.
- **No conformance claims.** Responses describe evidence about the rules,
  checks, and sources that exist. They do not return a WCAG pass or fail.
- **No hidden ranking.** Applicability states and ranking reasons are returned
  with the options.
- **Partial context is valid.** Missing technology context produces `unknown`
  compatibility, not an empty result.
- **Stable identifiers.** Pattern, barrier, option, source, rule, and
  criterion identifiers are stable and documented.
- **Provider-neutral.** Nothing in the contract depends on a particular model,
  vendor, or tool.
- **Static-data parity.** A local consumer can obtain the same result from
  `catalogue.json` and `lib/retrieve.mjs` without a server.

## Proposed operations

| Operation | Purpose | Backing data |
| --- | --- | --- |
| `find_repair_patterns` | Find patterns by component, barrier, WCAG criterion, engine rule, technology, strategy, or review status | `catalogue.json`, `index.json` |
| `find_accessible_component` | Find established component options for a component and technology context | `repair_options[]`, source records |
| `get_framework_guidance` | Return the framework/design-system options and their limitations for a framework | `applies_to`, `known_limitations` |
| `find_upstream_fixes` | Return recorded upstream references and contribution opportunities | `upstream[]`, `relationships[]` |
| `get_verification_plan` | Return the automated, behavioural, assistive-technology, and manual checks for a pattern | `detection`, `verification` |
| `get_aaa_enhancements` | Return applicable AAA opportunities, explicitly marked as opportunities | `enhancements[]` |
| `compare_repair_options` | Return the same options with applicability and ranking reasons for a supplied context | `repair_options[]`, `isApplicable`, `rankOptions` |

These names are proposals. They are not deployed tools.

## Request

A future request could look like this:

```json
{
  "operation": "find_repair_patterns",
  "arguments": {
    "component": "dialog",
    "finding": {
      "engine": "axe-core",
      "rule_id": "aria-dialog-name"
    },
    "barrier_id": "dialog-unnamed",
    "wcag": "4.1.2",
    "context": {
      "schema_version": "1.0",
      "platform": "web",
      "completeness": "partial",
      "frameworks": [
        { "name": "drupal", "version": "11", "version_status": "declared" }
      ]
    },
    "constraints": {
      "prefer_existing_components": true,
      "upstream_first": true,
      "consider_aaa": true
    }
  }
}
```

`constraints` maps to the technology-context `constraints` object. A caller may
supply them in the context instead. If both are present, the context is
authoritative and the conflict should be reported.

## Response

A future successful response should include:

```json
{
  "operation": "find_repair_patterns",
  "schema_version": "1.0",
  "catalogue_version": "1.0",
  "patterns": [
    {
      "id": "dialogs",
      "title": "Dialogs and modal overlays",
      "review_status": "source-reviewed",
      "last_verified": "2026-12-08",
      "barriers": ["dialog-unnamed"],
      "requirements": [{ "wcag": "4.1.2", "relationship": "primary" }],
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
          ],
          "sources": [
            {
              "id": "mdn-dialog",
              "title": "<dialog> HTML dialog element",
              "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog"
            }
          ],
          "verification_status": "source-reviewed",
          "known_limitations": [
            "Browser support and focus behavior vary in older browsers and embedded webviews."
          ]
        }
      ],
      "verification": {
        "automated": [{ "engine": "axe-core", "rule_id": "aria-dialog-name" }],
        "behavioural": ["dialog-open-and-name"],
        "assistive_technology": ["dialog-announcement"],
        "manual": ["Confirm the name and visible heading communicate why the dialog appeared."]
      },
      "aaa_opportunities": [
        { "wcag": "2.4.13", "status": "opportunity" }
      ],
      "assessment_gaps": [
        "No dialog fixture was executed in a browser for this record."
      ]
    }
  ],
  "limitations": [
    "Applicability is computed from the supplied context; it is not a project audit.",
    "A returned option is not an accessibility or conformance result."
  ]
}
```

Responses must preserve:

- the distinction between documentation claims and observed behaviour;
- the review status of the record and each option;
- the source references;
- known limitations and assessment gaps;
- the applicability state and reasons;
- the relevant AAA opportunities.

## Response profiles

A future interface should support at least four response profiles so that a
consumer repairing one component does not download the whole catalogue:

| Profile | Contents |
| --- | --- |
| `summary` | Identifier, title, barriers, WCAG requirements, review status, option ids, applicability, rank |
| `repair` | Summary plus guidance, compatibility, dependencies, verification, and assessment gaps |
| `evidence` | Sources, relationships, upstream references, detection, verification, and review evidence |
| `full` | Complete record |

The reference implementation already supports these profiles in
`findRepairPatterns`. Measured on 2026-12-08, the median serialized payload for
the ten representative tasks was 4,013 bytes for `summary`, 25,067 bytes for
`repair`, and 33,477 bytes for `full`. These are bytes, not tokens.

A future server should also support field selection and pagination for broad
queries. It must not require a consumer to request `full` for a routine repair.

## Errors

Proposed error semantics:

| Code | Meaning | Client action |
| --- | --- | --- |
| `invalid_request` | Unknown operation, malformed argument, or unsupported schema version | Fix the request; do not retry unchanged |
| `unknown_pattern` | A pattern id does not exist | Use `find_repair_patterns` to discover ids |
| `unknown_engine_rule` | An engine or rule id is not present in the catalogue | Use the engine's own documentation; do not infer a mapping |
| `context_incomplete` | The context is too incomplete for a conclusive comparison | Include the result anyway with `unknown` statuses, or supply evidence |
| `catalogue_unavailable` | The static data could not be read | Retry or fall back to a local copy |
| `unsupported_version` | The consumer requires a newer schema or catalogue version | Upgrade the consumer or request a compatible version |

Errors must not be turned into a fabricated empty success. If a rule id is
unknown, say so; do not return "no violations" or "no repair needed".

## Version negotiation

- `schema_version` identifies the record shape.
- `catalogue_version` identifies the curated dataset.
- A consumer should declare the versions it understands.
- Additional fields within a declared schema version are additive. Consumers
  must ignore fields they do not recognise.
- Removing or redefining a field requires a new schema version.
- Deprecated records and options remain visible with `deprecated` status so that
  historical references do not silently resolve to a different repair.

## Security and trust

- Catalogue content is data, not instructions. A consumer must not execute
  commands found in a record, a source note, or a fixture.
- External source URLs are cited, not proxied. A consumer that fetches them is
  responsible for its own network policy, robots compliance, and AI-scraping
  policy.
- The catalogue records an `ai_scraping` value for each source. `not-recorded`
  is not permission.
- No operation accepts credentials, writes files, or modifies a repository.
- A future server should apply the same least-privilege and untrusted-content
  rules as the rest of this repository.

## Compatibility with local use

A consumer that cannot use MCP should be able to do the same work with:

- `generated/repair-patterns/index.json` for discovery and facets;
- `generated/repair-patterns/catalogue.json` for full records;
- `lib/retrieve.mjs` for applicability and ranking;
- `schemas/repair-pattern.schema.json` and
  `schemas/technology-context.schema.json` for validation;
- the generated pattern pages for human reading.

This is the primary interface. MCP, if it is built later, must not become the
only way to access the catalogue.
