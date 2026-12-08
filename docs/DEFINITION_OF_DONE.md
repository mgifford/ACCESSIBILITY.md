---
title: Definition of Done for Accessibility Reports
layout: prose
---

# Definition of Done (Report)

Use this checklist to decide when an accessibility report is ready to publish.

## 1) Scope and goals are clear

- [ ] The report purpose is stated in plain language.
- [ ] The audience (maintainers, contributors, users, procurement, etc.) is identified.
- [ ] The time period covered by the report is defined.
- [ ] Success criteria are explicit (what "good" looks like).

## 2) Evidence is complete and traceable

- [ ] Findings are tied to concrete evidence (issue links, commits, CI logs, test runs, screenshots, or notes).
- [ ] Every claim can be traced to a source.
- [ ] Known limitations and assumptions are documented.
- [ ] Open risks and unresolved items are listed with owners.

## 3) Accessibility quality checks are included

- [ ] Relevant WCAG 2.2 AA criteria are referenced for key findings.
- [ ] Applicable WCAG 2.2 AAA criteria are reported separately as enhanced
      opportunities, using verified satisfied, confirmed opportunity, requires
      evaluation, not tested, or not applicable — never as a conformance claim.
- [ ] Required findings and enhanced opportunities are clearly distinguished.
- [ ] Automated checks are reported (or marked "not run" with a reason).
- [ ] Manual checks are reported (keyboard and screen reader spot checks at minimum).
- [ ] For layout or keyboard-focus changes, Reflow risk (320 CSS-pixel-equivalent viewport) and behavioral Focus Visible testing were applied per [Behavioral Accessibility Automation](../examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md), with indicators reviewed and any exceptions or unresolved `cantTell` results recorded — not treated as conformance.
- [ ] If the report covers many pages, components, or a fleet-wide scan, findings are grouped into probable root-cause clusters and reported as unique findings with affected-instance counts, not one row per affected page (see [Behavioral Accessibility Automation §3.2](../examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md#32-false-positives-at-site-and-fleet-scale)).
- [ ] Critical or High accessibility issues are clearly flagged.
- [ ] Severity reflects user impact rather than WCAG level; no AAA finding is
      Low merely because it is AAA, and clustered minor findings are not
      upgraded to Critical without assessing the actual task.
- [ ] Enhanced rule results and `incomplete`/`cantTell` results are retained and
      reviewed, not silently discarded.
- [ ] Regressions from previously achieved enhanced accessibility are reported
      with before-and-after evidence where available.
- [ ] No accessibility score, AAA percentage, or partial-conformance badge is
      presented as conformance.

## 4) Actions and accountability are defined

- [ ] Each recommendation has a clear owner.
- [ ] Priority/severity is assigned (Critical/High/Medium/Low).
- [ ] Target timelines or milestones are defined.
- [ ] Follow-up tracking method is stated (issues, project board, roadmap).

## 5) Publication readiness is met

- [ ] The report is internally reviewed.
- [ ] Language is concise, inclusive, and actionable.
- [ ] Links resolve correctly.
- [ ] AI assistance is disclosed if used.

## Done criteria

The report is **done** when all checklist items above are complete, or when any exceptions are explicitly documented with:

1. a reason,
2. an owner, and
3. a target date for closure.
