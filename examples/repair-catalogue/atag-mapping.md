---
title: ATAG and AERT concepts for AI-assisted repair
---

# ATAG and AERT concepts for AI-assisted repair

The Authoring Tool Accessibility Guidelines (ATAG) 2.0 describe how authoring
tools should help authors produce accessible content and should themselves be
accessible. An AI coding agent is not an ATAG-conforming authoring tool merely
because it follows some of these ideas. This page records useful concepts, not a
conformance claim.

References:

- [Authoring Tool Accessibility Guidelines (ATAG) 2.0](https://www.w3.org/TR/ATAG20/) — W3C Recommendation.
- [Implementing ATAG 2.0](https://www.w3.org/TR/ATAG20-TECHS/) — W3C Working Group Note.
- [Techniques for Accessibility Evaluation and Repair Tools (AERT)](https://www.w3.org/TR/AERT/) — historical W3C Working Draft, not a current normative requirement.

## Why ATAG is relevant to an AI coding agent

ATAG Part B is about supporting authors. An AI agent that writes or repairs
interface code is participating in authoring: it decides what markup to create,
what to preserve, what to check, and what to tell the human. The catalogue
supports those decisions with context-aware repair patterns, but it does not
make the agent an authoring tool under ATAG.

## Selected Part B principles

### B.2.2 — Guide authors to produce accessible content

The agent should guide the author toward an accessible implementation rather
than merely producing code that looks correct.

In practice:

- Identify the barrier and the user impact before proposing code.
- Retrieve applicable repair patterns for the technology context.
- Prefer native capabilities and existing components over new implementation.
- Explain why an option is recommended and what it does not establish.
- Surface applicable WCAG 2.2 AA requirements and relevant AAA opportunities.
- Ask for a human decision when the repair changes editorial meaning, brand,
  security architecture, or product behaviour.

Anti-pattern: generating a new component because the model can, without
checking whether the project already has one.

### B.2.3 — Preserve accessibility information

When editing existing content or code, the agent should preserve the
accessibility information that is already present.

In practice:

- Preserve `alt`, `aria-label`, `aria-labelledby`, `aria-describedby`, roles,
  states, headings, table headers, captions, transcripts, and language
  attributes unless the change explicitly replaces them.
- Do not strip a visible label, a fieldset, or a skip link during a refactor.
- When replacing a component, carry over its accessible name, state, and
  keyboard behavior, and test the replacement.
- Do not "simplify" markup by removing accessibility attributes that are not
  understood.

Anti-pattern: a visual refactor that removes a heading, a label, or a focus
style because it was treated as decoration.

### B.2.4 — Provide accessible templates

The agent should start from an accessible template or component when one exists.

In practice:

- Prefer the project's own accessible component, then an installed framework or
  design-system component, then a documented native pattern.
- Use the catalogue's fixtures as test inputs, not as production templates.
- Do not present an unverified snippet as a reusable template.
- Record the source and version of a template so it can be updated.

### B.3.1 — Assist authors in checking for accessibility problems

The agent should help the author check the result, using the appropriate method.

In practice:

- Run deterministic rules that are available and report the engine version,
  rule set, and tested state.
- Run behavioural checks for focus, reflow, disclosure, and state changes.
- Use assistive-technology checks where the environment supports them.
- Distinguish `violations`, `incomplete`, `cantTell`, untested, and manual
  review.
- Never describe a clean automated result as conformance.
- Record what could not be checked.

Anti-pattern: claiming "accessibility verified" because an axe scan returned
zero violations.

### B.3.2 — Assist authors in repairing accessibility problems

The agent should help repair the problem at the responsible source.

In practice:

- Preserve the original evidence before changing code.
- Identify the barrier, the responsible component, and the dependency.
- Prefer the smallest correction that addresses the cause.
- Check whether the responsible fix is upstream.
- Reproduce the original failure and rerun the original test.
- Add a regression check where practical.
- Record remaining gaps and upstream contribution opportunities.

Anti-pattern: patching the rendered output in one page while the shared
component remains broken for every other page.

### B.4.1 — Ensure accessibility features are available

The agent should keep accessibility features available in what it generates.

In practice:

- Include a skip mechanism, landmarks, headings, labels, visible focus, and
  keyboard behavior when creating a page shell.
- Do not disable zoom, selection, or keyboard access as a shortcut.
- Keep status messages programmatically determinable.
- Ensure the generated interface remains usable in forced-colors mode, at
  zoom, and without JavaScript where practical.

### B.4.2 — Ensure documentation promotes accessible content production

The agent's documentation and handoff should explain how to produce and verify
accessible content.

In practice:

- Link to the canonical guidance instead of embedding a partial copy.
- Explain the verification method and its limitations.
- State what the agent did not test.
- Document any temporary local divergence and its removal condition.
- Provide a handoff that a human reviewer can act on.

## AERT concepts

AERT was an early W3C effort to describe evaluation and repair techniques for
accessibility tools. It is a historical Working Draft, not a current normative
standard, and it predates WCAG 2. Its useful concepts remain relevant:

- **Evaluation and repair are linked.** A finding is more useful when it leads
  to a repair, and a repair is more useful when it can be re-evaluated.
- **Checks need a defined scope.** A tool should say what it checked, what it
  could not check, and what requires human judgement.
- **Repair suggestions need context.** The same markup problem can have
  different correct repairs depending on the component's purpose.
- **Prioritization is a human decision.** A tool can rank or group findings, but
  severity and acceptable risk depend on user impact and context.
- **Preserve evidence.** A repair should not erase the evidence that the barrier
  existed.

These ideas informed the catalogue's separation of barrier, detection, repair,
verification, and review status. They are not implemented as an AERT-conforming
tool.

## What not to claim

Do not claim that:

- ACCESSIBILITY.md conforms to ATAG.
- An AI coding environment conforms to ATAG because it follows these
  principles.
- The catalogue is an authoring tool, an evaluation tool, or a repair tool in
  the ATAG sense.
- AERT is a current normative requirement.
- Following a principle guarantees accessible output.

The correct claim is narrower: the catalogue and the agent instructions apply
selected ATAG-inspired concepts to support human-reviewed accessibility
prevention and repair. Conformance requires a separate, scoped evaluation
against the applicable standard.
