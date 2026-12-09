---
title: Relationships for WCAG Spine
---

# Relationships for WCAG Spine

The repair catalogue does not duplicate WCAG text, ACT Rules, or external
component documentation. It records typed, stable relationships that a graph
consumer such as WCAG Spine can resolve against the canonical source.

```mermaid
flowchart TD
    accTitle: Repair catalogue relationship model
    accDescr: WCAG success criteria connect to ACT rules, documented failures, and W3C techniques. ACT rules and testing engine rules can detect barriers. Repair patterns address barriers and are verified by behavioural checks. Repair options are implemented by framework components and can be informed by upstream fixes.
    A[WCAG success criterion]
    B[ACT Rule]
    C[Testing engine rule]
    D[Documented failure or technique]
    E[Repair pattern]
    F[Component or framework implementation]
    G[Verification procedure]
    H[Upstream fix]
    A --> B
    A --> D
    B --> C
    C --> E
    D --> E
    E --> F
    E --> G
    E --> H
```

## Identifier grammar

Relationship targets use a prefix and a stable local identifier:

```text
wcag:<criterion>            wcag:4.1.2
act:<rule>                  act:97a4e1
axe-core:<rule>             axe-core:aria-dialog-name
alfa:<rule>                 alfa:<rule-id>
ibm-equal-access:<rule>     ibm-equal-access:<rule-id>
qualweb:<rule>              qualweb:<rule-id>
w3c-technique:<technique>   w3c-technique:H102
w3c-apg:<pattern>           w3c-apg:dialog-modal
behavioral:<check>          behavioral:dialog-open-and-name
pattern:<pattern>           pattern:dialogs
upstream:<opportunity>      upstream:drupal-dialog-upstream
component:<component>       component:native-dialog-element
```

Rules:

- The prefix identifies the namespace; the identifier is stable within it.
- Do not put a URL in a target. The source record carries the URL.
- Do not use a display label as an identity source.
- Engine rule identifiers are engine-specific. `aria-dialog-name` is an
  axe-core rule id; it is not a WCAG criterion and not a cross-engine id.
- A future identifier for an external component should use a source id or a
  documented component id, not a package display name.

## Relationship types

| Type | Meaning | Typical direction |
| --- | --- | --- |
| `addresses` | The repair pattern addresses the barrier that implicates this criterion or requirement | pattern → WCAG criterion |
| `detected-by` | A rule or check can detect part or all of the barrier | pattern → engine rule or behavioural check |
| `informed-by` | The repair is informed by a technique, authoring practice, or standard | pattern → technique or APG pattern |
| `verified-by` | A verification procedure is part of the pattern's contract | pattern → behavioural check |
| `implemented-by` | An implementation option realizes the repair | pattern → component or framework |
| `related-to` | A contextual or sibling relationship that is not a repair claim | pattern → pattern |
| `upstream-fix` | An upstream change is the responsible repair or a contribution opportunity | pattern → upstream reference |
| `enhancement` | An applicable AAA opportunity is associated with the pattern | pattern → WCAG criterion |

These types are deliberately few. Add a new type only when the existing types
cannot express the relationship without ambiguity.

## Strength

Every relationship has a `strength`:

- **`exact`** — the target is the same requirement or the same documented
  condition. Example: `addresses wcag:4.1.2` when the barrier is the absence of
  a programmatic name.
- **`partial`** — the target covers part of the barrier, or the barrier is one
  cause among several. Example: `detected-by axe-core:aria-dialog-name`; the
  rule detects a missing name, not focus management.
- **`contextual`** — the target is relevant only in some uses, or the
  relationship is informative rather than a mapping. Example: a technique that
  is one way to meet the requirement.

Do not mark a relationship `exact` merely because the rule and the criterion
appear together in a tool's documentation. A rule that maps to a criterion in
axe-core does not detect every failure of that criterion.

## Example

```yaml
relationships:
  - type: addresses
    target: wcag:4.1.2
    strength: exact

  - type: detected-by
    target: axe-core:aria-dialog-name
    strength: partial

  - type: informed-by
    target: w3c-technique:H102
    strength: contextual

  - type: informed-by
    target: w3c-apg:dialog-modal
    strength: contextual

  - type: verified-by
    target: behavioral:dialog-open-and-name
    strength: exact
```

The same relationships appear in the generated record and in the human-readable
pattern page. They are not maintained separately.

## How WCAG Spine can consume the data

WCAG Spine owns the canonical graph of requirements, rules, techniques, and
other accessibility knowledge. The catalogue supplies one direction of the
edges and the provenance for them.

A consumer should:

1. Read `generated/repair-patterns/catalogue.json` and treat `relationships` as
   edges.
2. Resolve `wcag:` targets against the canonical WCAG source, not against text
   copied into this catalogue.
3. Resolve `axe-core:` and other engine targets against the engine version it
   has installed or declared, and report an unknown rule as a version mismatch
   rather than a missing repair.
4. Preserve `strength`, `review.status`, and `last_verified`.
5. Keep unmatched targets visible. An ACT rule or APG pattern that this
   catalogue does not yet reference is a gap, not a deletion.
6. Avoid inferring that a pattern is accessible because it has an `addresses`
   edge to a success criterion.

## Mapping discipline

The catalogue records ACT rules only when the rule is listed in
`requirements.act_rules` and the relationship target uses `act:`. The first ten
records do not claim an ACT mapping for every barrier. Where no applicable ACT
rule was identified, the record says so in `assessment_gaps` rather than
inventing one.

The same discipline applies to W3C techniques:

- A technique is cited only when it is listed in `requirements.techniques` with
  its title and canonical URL.
- A technique informs a repair; it is not a conformance proof.
- A documented failure is cited as an example of the barrier, not as a complete
  enumeration of causes.

## Versioning and stability

- Relationship types and identifier prefixes are part of the catalogue's public
  contract. Changing their meaning requires a schema version change.
- A pattern id, barrier id, option id, or source id must not be reused for a
  different meaning.
- A deprecated pattern or option keeps its id and its relationships, with a
  `deprecated` status and a replacement reference where one exists.
- A consumer should tolerate additional relationship types it does not yet
  understand; it must not silently drop an unknown target.
- A consumer must not treat an unknown target as a removed requirement.

## What the graph does not prove

- A repair pattern does not establish that a project has implemented it.
- A framework component does not establish that the project uses it correctly.
- A behavioural check does not establish that the behaviour is correct for every
  user.
- A rule mapping does not establish that passing the rule satisfies the
  criterion.
- A source reference does not establish that the source is current, accurate, or
  licensed for reuse beyond the recorded policy.

The graph is a map of curated claims and evidence. It is not a certificate.
