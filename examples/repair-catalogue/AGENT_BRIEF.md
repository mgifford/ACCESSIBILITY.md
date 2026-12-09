---
title: Repair catalogue agent brief
---

# Repair catalogue agent brief

Use this page for routine prevention and repair work. Load the full
[catalogue README](./README.md) only when you need rationale, curation history,
or the complete data contract.

## Before you write code

1. Read the project's `ACCESSIBILITY.md` and the component's existing conventions.
2. Inspect the technology context: manifests, lockfiles, imports, component
   manifests, and user constraints. Distinguish declared, installed, detected,
   and unknown versions. Do not infer installation from documentation.
3. Search for an existing project component or installed framework component.
4. Retrieve a repair pattern with a bounded response profile:

```js
const results = findRepairPatterns(catalogue, {
  component: 'dialog',
  ruleId: 'aria-dialog-name',
  engine: 'axe-core',
  context,
  profile: 'repair',
});
```

5. Prefer native platform, existing project, installed framework or design
   system, upstream fix, established pattern, then a justified new
   implementation.
6. Verify the rendered state with the methods in the pattern's `verification`
   section. A source change is not verification.

## Compatibility states

- `confirmed`: the option matches the supplied context.
- `potential`: the option could apply, but a version or adoption decision is unresolved.
- `unknown`: the context is insufficient. Do not discard the option; request more context.
- `incompatible`: the supplied context does not match. Keep the reason visible.

Never install a dependency or change an external project without authorization.

## Response profiles

Use the smallest profile that answers the task:

- `summary` — identifier, barriers, requirements, review status, option ids,
  applicability, and rank.
- `repair` — implementation guidance, compatibility, dependencies, verification,
  and assessment gaps.
- `evidence` — sources, relationships, upstream references, detection, and review.
- `full` — the complete record. Request it only when needed.

## Required evidence

Record:

- pattern id and barrier ids;
- option id and why it was selected;
- engine, version, rules, browser, viewport, and tested state for automated and
  behavioural checks;
- screen reader, operating system, and browser for assistive-technology checks,
  or `untested`;
- manual judgement that remains;
- assessment gaps and any upstream contribution opportunity.

Do not claim WCAG conformance. Do not describe a repair as verified unless the
relevant test ran and the rendered behaviour was observed.

## When the catalogue does not cover the barrier

Use the applicable normative standard, state the gap, and follow
[Catalogue governance](./governance.md) if you are adding a record. Do not
invent a pattern id, source, rule id, or verification result.

## Full references

- [Catalogue entry points](./README.md)
- [Browse patterns](./browse.md)
- [Technology context](./technology-context.md)
- [Verification and evidence](./verification.md)
- [Deterministic retrieval](./retrieval.md)
- [Catalogue governance](./governance.md)
- [Future MCP contract](./mcp-contract.md)
