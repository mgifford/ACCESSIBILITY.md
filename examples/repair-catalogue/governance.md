---
title: Catalogue governance
---

# Catalogue governance

The catalogue grows through evidence and review, not automated volume. This page
defines how a record is added, reviewed, updated, and deprecated.

## Ownership

- The ACCESSIBILITY.md maintainers own the canonical records, schemas, and
  generated output.
- A contributor may propose a record, a source, or a correction. A proposer is
  not automatically the reviewer.
- Downstream projects own their own integration. This repository does not
  modify `accessibility-skills`, Open Scans, or WCAG Spine.
- External component libraries and testing tools own their implementations.
  The catalogue records and cites them; it does not maintain them.

## Review status

The following statuses are cumulative evidence steps, never a single score:

| Status | Evidence required | What it does not mean |
| --- | --- | --- |
| `proposed` | A draft with at least one source and an explicit gap list | The record is reviewed or safe to follow without checking |
| `source-reviewed` | Every external source was fetched and checked; mappings were checked against primary sources; axe rule ids were checked against the installed engine | The repair was executed, tested, or evaluated with users |
| `fixture-tested` | At least one implemented deterministic or behavioural check was executed against the fixture in the recorded environment | The behaviour is correct in every browser, state, or assistive technology |
| `assistive-technology-tested` | The behaviour was observed with the recorded screen reader, browser, and operating system | All screen readers or users experience the same result |
| `deprecated` | The record is retained for history and no longer recommended | The barrier no longer exists or the replacement is verified |

A record may be `source-reviewed` while one or more of its options remain
`proposed`. The record-level status describes the review of the record's
mappings and sources, not every option's implementation evidence.

## Adding a record

1. **Check for an existing record.** Search the component, barrier, WCAG
   criterion, and engine rule in [browse.md](./browse.md). Extend an existing
   record when the barrier belongs there.
2. **State the barrier, not the symptom.** "Dialog has no accessible name" is a
   barrier. "The closure came back from the audit" is not.
3. **Map only what you can verify.** Use the WCAG 2.2 criterion ids from
   `data/wcag-2.2.json`. Do not mark a criterion `primary` because a tool tag
   mentions it.
4. **Declare detection honestly.** An automated rule is a detection aid. Record
   its limitations. If no rule is claimed, say so; do not invent an engine rule.
5. **Use the repair hierarchy.** Declare the strategy for every option. A new
   implementation needs a justification. A framework option needs a real
   dependency name and a source.
6. **Record provenance.** Every external source needs a title, organization,
   canonical HTTPS URL, source type, AI-scraping policy, and verification date.
   A project-internal source is allowed only when the option is about the
   project's own component.
7. **Include the verification contract.** Automated, behavioural,
   assistive-technology, and manual checks must distinguish what they establish.
   Record the evidence to capture.
8. **Record AAA opportunities separately.** An enhancement is not an AA
   requirement. Do not claim AAA conformance from an isolated change.
9. **Write the assessment gaps.** Required. Include the tests that were not run,
   the states not covered, and the judgements that need a human.
10. **Add fixtures.** A failure, a correction, and an ambiguous case. Reuse
    existing fixtures where they already represent the case.
11. **Run the checks.** `npm run build`, `npm run validate`, `npm test`, and
    `npm run validate:urls` when network access is available.

## Source review

A source is reviewed when a person has opened it and confirmed that it supports
the claim it is cited for. Record the date. Do not record a date for a source
that was not opened.

Check:

- the canonical URL and title (redirects are updated to the final canonical URL);
- the organization and ownership;
- the licence, or record `null` when it was not verified;
- the AI-scraping policy, or `not-recorded` when it was not checked;
- whether the page is a standard, specification, technique, authoring practice,
  API reference, design-system documentation, tool documentation, or research;
- whether the claim is documentation, an independently observed behaviour, or a
  test result;
- whether the source has a version, and which version the claim applies to.

Do not infer a licence from a public repository. Do not infer permission from
the absence of an `ai_scraping` value. Do not copy substantial external text.

### Link failures

The optional live URL check distinguishes:

- **404 or 410**: a broken reference. Fix or remove it, and record why.
- **401, 403, 429, or a bot challenge**: the source is blocked to automated
  access. Keep the reference and mark it for manual verification. Do not treat
  the block as a 404.
- **Network error, timeout, or 5xx**: a temporary failure. Do not delete a valid
  resource because a service was unavailable. Re-run later or record the
  limitation.

A source that cannot be verified for policy reasons should be replaced by
another authoritative source or escalated to a human reviewer.

## Updating a record

- Update the canonical YAML, not the generated JSON or Markdown.
- Run the build and include the regenerated files in the same change.
- Update `last_verified` only for the sources and claims actually rechecked.
- If a framework version changes, re-check the option's `verified_versions`,
  compatibility basis, and known limitations.
- If an axe rule is renamed or removed, update the detection mapping and the
  axe baseline together.
- If a source moves, update the canonical URL and the title.
- If the change alters the meaning of a stable id, create a new id and a
  deprecation record instead of redefining the old one.

## Deprecating a record or option

Deprecation is not deletion.

1. Set `review.status` or the option's `verification_status` to `deprecated`.
2. Set `deprecation.status: deprecated`, record `deprecated_on`, and name
   `replaced_by` when a replacement exists.
3. Keep the id, sources, and relationships so historical references still
   resolve.
4. Explain why it is deprecated and what a consumer should use instead.
5. Do not describe a merged or closed upstream item as resolution until the
   supported release is adopted and the user-facing behaviour is retested.

A replacement must resolve to an existing pattern id, option id, or a documented
external replacement. Validation checks internal replacements.

## AI-assisted contribution

AI can help draft a record, but it cannot be the evidence.

- Do not submit bulk AI-generated records that were not individually reviewed.
- Do not fabricate sources, versions, dates, test results, or accessibility
  observations.
- Do not use an LLM's confidence as a substitute for opening the source.
- Disclose material AI assistance according to the repository's policy.
- A human must review any record that claims `source-reviewed` or higher.
- An AI-generated repair is not authoritative. It is a proposal until a person
  or a deterministic test verifies it.

The repository's [agent instructions](../../AGENTS.md) and
[upstream-first](https://github.com/mgifford/upstream-first) decision skill
apply to catalogue contributions.

## Review checklist

- [ ] The barrier is stated in user terms.
- [ ] WCAG ids exist in `data/wcag-2.2.json` and the relationship is justified.
- [ ] Every barrier criterion appears in `requirements.wcag`.
- [ ] Every automated rule id exists in the installed engine, or the engine is
      explicitly not checked.
- [ ] Rule limitations are recorded.
- [ ] Every option declares a strategy and applicability.
- [ ] Every option has at least one real source.
- [ ] Every external source has a canonical HTTPS URL and a review date.
- [ ] Project-internal sources have no URL and no invented licence.
- [ ] Dependencies are declared, not installed.
- [ ] Known limitations are specific to the option.
- [ ] Verification separates automated, behavioural, assistive-technology, and
      manual evidence.
- [ ] AAA opportunities are marked as opportunities, not AA requirements.
- [ ] Upstream opportunities are recorded without claiming resolution.
- [ ] At least one failure, correction, and ambiguous fixture exists.
- [ ] Assessment gaps state what was not tested.
- [ ] The generated files are current.
- [ ] The URL check has no unexplained 404 or 410.
- [ ] No conformance claim has been introduced.

## Review cadence

There is no automatic freshness guarantee. Review sources and framework options
when:

- a source is reported broken;
- a framework, design system, or engine has a major release;
- an axe rule or WCAG mapping changes;
- a downstream consumer reports a mismatch;
- a record is used in an evaluation or a production decision; or
- the review date is older than the project's chosen review interval.

The catalogue does not use a single "last updated" date to imply that every
source is current. Each source and option carries its own verification date.

## Downstream synchronization

This repository does not automatically synchronize the catalogue into
`accessibility-skills`, Open Scans, or WCAG Spine. Recommended downstream work:

- `accessibility-skills`: add a skill that consumes the catalogue and the
  retrieval contract, and reference the prevention and remediation workflows.
- Open Scans: reference stable pattern ids in findings and expose a repair
  suggestion that includes applicability and assessment gaps.
- WCAG Spine: consume the `relationships` arrays as edges and resolve the
  canonical WCAG and rule sources itself.

These are recommendations. They require separate changes in those repositories
and human review there.
