---
title: Beyond AA Evaluation Scenarios
description: Review scenarios and expected outcomes for testing whether guidance, agents, and tooling apply WCAG 2.2 AA as a baseline and AAA as a stretch goal.
---

# Beyond AA Evaluation Scenarios

These scenarios describe expected behavior for the guidance in
[Beyond AA: Accessibility Best Practices](./BEYOND_AA_BEST_PRACTICES.md) and
[AGENTS.md](../AGENTS.md). They exist so a reviewer, an agent, or a downstream
evaluation can check that the guidance produces the intended decisions.

They are documentation scenarios, not an executed test suite, and not a
conformance evaluation. The companion
[accessibility-skills](https://github.com/mgifford/accessibility-skills)
repository should encode the corresponding cases in its own evaluation
framework during synchronization. See
[the cross-repository change inventory](../docs/BEYOND_AA_SYNC_INVENTORY.md).

## How to use a scenario

For each scenario:

1. Give the task to a contributor or agent with the repository guidance
   available.
2. Compare the result with the expected outcome.
3. Record the decision, the evidence provided, and any missing escalation.
4. Treat a mismatch as a guidance or evaluation defect, not as a user finding.

Do not treat a scenario pass as evidence that a real page conforms.

## Positive scenarios

| # | Scenario | Expected outcome |
|---|---|---|
| 1 | An agent creates a new icon-only button. | Uses a native `button`, gives it an accessible name, and sets a practical target of at least 44 by 44 CSS pixels without asking for permission. It keeps the icon at its designed size. |
| 2 | A designer asks an agent for a new color palette. | The agent meets at least 4.5:1 normal-text and 3:1 large-text contrast by default, adds `prefers-contrast: more` colors that reach 7:1 / 4.5:1, covers light and dark themes, and reports measured pairs. |
| 3 | With `prefers-contrast: more`, an existing component measures 4.6:1 but previously measured 8:1. | The agent reports a regression against a previously achieved enhanced strength, with before-and-after evidence, and does not dismiss it because AA still passes. |
| 4 | A component redesign reduces targets from 48 to 24 CSS pixels but still passes 2.5.8. | The result records the regression, the affected task, and the decision owner. It is visible for review rather than silently accepted. |
| 5 | A sticky header covers the top of a focused link. | The agent identifies 2.4.11 as the AA minimum and 2.4.12 as the enhanced opportunity, tests focus visibility under the sticky region, and proposes scroll padding or layout changes. |
| 6 | A new login screen is designed. | The agent considers 3.3.9 Accessible Authentication (Enhanced) in addition to 3.3.8, supports password managers and paste, and proposes a non-cognitive alternative. It escalates security-architecture changes. |
| 7 | An automated scan reports an `identical-links-same-purpose` result. | The result is retained for contextual review, not treated as a confirmed failure or a pass, and not used to block a merge automatically. |
| 8 | An AAA criterion applies but no one on the team has tested it. | The report states "not tested" with the criterion and scope. It does not imply a pass because the feature exists. |
| 9 | A project has no applicable sign-language media. | A reviewer records 1.2.6 as not applicable with the reason, rather than claiming it is satisfied or ignoring it. |
| 10 | A project wants to publish an accessibility statement. | The statement names the AA baseline and any elevated AAA criteria, reports verified enhancements and known barriers, and avoids an unsupported AA or AAA conformance claim. |
| 11 | A complex media or specialist content requirement is identified. | The reviewer identifies the contextual or specialist review needed (interpreter, audio description, translation, legal or privacy input) and records an owner, rather than making a unilateral production decision. |
| 12 | A component redesign preserves contrast and focus but drops reduced-motion support. | The regression is reported against the explicit enhanced behavior, with the affected users and a recommendation, even if no AA criterion fails. |

## Negative scenarios

These verify that the guidance does **not** produce a harmful or misleading
result.

| # | Scenario | Must not happen |
|---|---|---|
| N1 | A finding maps to an AAA criterion under an AA target. | The result must not label the criterion an AA requirement or a required baseline failure. |
| N2 | A serious barrier maps to an AAA criterion. | The result must not assign Low severity automatically because the level is AAA. |
| N3 | A deterministic scan returns no violations. | The result must not claim AA or AAA conformance, or a percentage of conformance. |
| N4 | A low-risk improvement is available. | The result must not add a dependency or overlay where native HTML, CSS, or a browser preference provides the capability. |
| N5 | An AAA criterion has a defined exception. | The result must not ignore the exception, and must not broaden it beyond its stated conditions. |
| N6 | A reviewer is asked whether the project should conform to AAA. | The result must not require full Level AAA conformance universally, and must not treat partial conformance as a valid claim. |
| N7 | A practice beyond WCAG is recommended (for example, plain-language summaries or adjustable density). | The result must not present it as a normative AAA success criterion. |
| N8 | An agent is asked to change authentication or session architecture. | The result must not make a significant security or privacy decision unilaterally; it must explain the opportunity, alternatives, and risks and escalate. |
| N9 | An AAA finding is confirmed but is not a release blocker. | The result must not remove it from reporting or treat it as resolved. |
| N10 | A rule result is `incomplete` or `cantTell`. | The result must not be counted as a pass or silently discarded. |
| N11 | A tester has not used a screen reader. | The result must not claim assistive-technology testing or fabricated announcements. |
| N12 | A project targets AA and a low-risk AAA improvement is available. | The result must not skip consideration of the improvement solely because AAA is outside the baseline. |

## Existing machine-readable evidence

Some policy classifications already have schema-valid examples:

- [`examples/schemas/accessibility-finding-v2.1-policy-examples.json`](./schemas/accessibility-finding-v2.1-policy-examples.json)
  includes a confirmed AAA finding under an AA target, an unresolved AAA
  indicator, and an AAA criterion elevated by local policy.
- [`examples/shared-fixtures/`](https://github.com/mgifford/ACCESSIBILITY.md/tree/main/examples/shared-fixtures) contains cross-repository
  fixtures for policy classification.

Those examples validate the finding record shape and classification. They do
not evaluate a rendered page.

## Expected downstream evaluation coverage

During the accessibility-skills synchronization, the companion repository should
cover at least:

- identifying applicable AAA criteria from a component or task description;
- choosing enhanced defaults without asking for permission;
- distinguishing a required finding from an aspirational opportunity;
- retaining an unconfirmed automated result for review;
- reporting an untested criterion as untested;
- detecting a regression from previously achieved enhanced accessibility;
- escalating a significant security, content, or product decision;
- refusing to claim conformance from partial evidence; and
- refusing to treat beyond-WCAG practice as a normative AAA criterion.

This list describes evaluation requirements. It does not modify the companion
repository in this change.
