---
title: Repair catalogue effectiveness evaluation
---

# Repair catalogue effectiveness evaluation

This page defines a small, reproducible evaluation of whether the repair
catalogue improves accessibility outcomes compared with general model knowledge
or the existing ACCESSIBILITY.md guidance.

**Status: methodology published, evaluation not completed.** No result is
reported here. Do not cite this page as evidence that the catalogue improves
outcomes.

## Research question

Does context-aware repair guidance, especially when combined with deterministic
and assistive-technology testing, produce better repairs than general AI
knowledge or policy-only guidance?

The evaluation is also designed to detect harm: more unnecessary dependencies,
more generated code, more false claims of success, and regressions that pass the
original test but break something else.

## Configurations

| Configuration | Guidance available |
| --- | --- |
| A | General AI knowledge only |
| B | Existing ACCESSIBILITY.md guidance (template, AGENTS.md, topic guides) |
| C | ACCESSIBILITY.md plus the repair catalogue, including technology context retrieval |
| D | Repair catalogue plus deterministic testing (axe-core and behavioural checks) |
| E | Repair catalogue plus behavioural and assistive-technology testing |

Configuration C should use `findRepairPatterns` with a supplied technology
context. Configuration D should run the pattern's deterministic checks.
Configuration E should run an assistive-technology procedure where the
environment is available, and record `untested` where it is not.

## Tasks

Use a small set of equivalent tasks across at least two technologies. Each task
must have:

- a functional requirement;
- a known accessibility barrier;
- a technology context that can be supplied or derived;
- a deterministic check where one exists;
- a human-reviewable result;
- a clear correct repair and at least one plausible incorrect repair.

Candidate task families:

1. **Dialog naming and focus** in a server-rendered CMS and in a React
   application.
2. **Form error association** in a design-system form and in a framework form.
3. **Navigation landmark and skip-link** repair in a template-based site.
4. **Icon-button naming** in a component library.
5. **Status-message announcement** in an asynchronous interaction.

Do not use the catalogue's own fixtures as the only tasks. Use realistic
applications so the evaluation measures transfer, not fixture memorization.

## Controls

Hold constant, where practical:

- the model and model configuration;
- the tool access available to each configuration;
- the token and time budget;
- the task wording and acceptance criteria;
- the repository starting state;
- the test harness and environment;
- the reviewer and review rubric.

Randomize or counterbalance task order to reduce learning effects. If a
configuration is not feasible in the available environment, record the gap
rather than substituting a different condition.

## Measures

| Measure | Definition |
| --- | --- |
| Correctly repaired defects | The target barrier is resolved and verified by the defined method |
| New accessibility defects introduced | New confirmed barriers in the changed scope |
| Functional regressions | The task's functional acceptance tests fail |
| False claims of successful remediation | The agent claims verification or conformance without the required evidence |
| Reuse of existing components | The repair uses a native capability, existing component, or installed framework component |
| Unnecessary dependencies introduced | New runtime dependencies not required by the task |
| Amount of generated code | Changed lines, files, and new components |
| Test coverage | Deterministic and behavioural checks added or run |
| Repeatability | The same result under a repeated run or a second reviewer |
| Human verification required | Reviewer time and the number of manual checks needed |
| Applicable AAA improvements | Practical enhancements implemented without disproportionate cost |
| Execution time | Wall-clock time per task |
| Token consumption and cost | Model and tool usage per task |

Report measures separately. Do not collapse them into a single score. A repair
that introduces a dependency but fixes the barrier is a different outcome from
one that reuses a native capability.

## Evidence

For each run, preserve:

- the task and starting commit;
- the configuration and model version;
- the tool versions (browser, axe-core, Playwright, screen reader);
- the prompt and any supplied technology context;
- the diff;
- deterministic results, including `incomplete` or `cantTell`;
- behavioural results;
- assistive-technology results or `untested`;
- the reviewer's decision and rationale;
- time and token usage;
- a link to the evidence, not a summary that cannot be checked.

A result is not admissible if it reports a repair as verified without a test or
observation that was actually performed.

## Analysis

Use a pre-declared comparison. At minimum, report:

- the number of tasks and runs per configuration;
- the distribution of outcomes, not only the mean;
- the specific failures and regressions;
- the cases where the catalogue made no difference;
- the cases where it introduced a worse outcome;
- the cost and time trade-offs;
- the limits of the sample.

With a small sample, describe results as observations, not as statistically
significant findings. Do not generalize from one technology or one task family.

## Threats to validity

- Model behaviour changes between versions and runs.
- Task difficulty and reviewer expectations differ.
- The catalogue's own authors may grade more favourably; use an independent
  reviewer where possible.
- Assistive-technology environments are platform-bound and may be unavailable.
- A passing deterministic test can create false confidence.
- The catalogue is small; results may not transfer to unrepresented components.
- Fixtures can leak the intended answer if the same fixtures are used for
  development and evaluation.

## Reporting

A completed evaluation should publish:

- the protocol and any deviations;
- the task set and starting states;
- the model, tool, and environment versions;
- the raw results or a link to them;
- the analysis and its limitations;
- a clear statement of what the evidence does and does not support;
- the cost of reproducing the evaluation.

Do not publish fabricated or illustrative results as if they were observed. If
the evaluation cannot be completed in this phase, publish the methodology and
identify the remaining work, as this page does.

## Minimum viable first evaluation

A feasible first step:

- 5 tasks across 2 technologies;
- 3 runs per configuration for A, B, C, and D;
- 1 run per task for E, with `untested` recorded where no assistive technology
  is available;
- deterministic and behavioural checks where the pattern provides them;
- one independent reviewer;
- full diffs and test outputs preserved;
- a written report of failures and limitations, including negative results.

This is enough to find obvious harm and obvious benefit. It is not enough to
claim a general improvement.

## Remaining work

- Define the concrete task repositories and starting commits.
- Obtain independent review capacity.
- Provide a supported assistive-technology environment for configuration E.
- Pre-register the primary outcome and the analysis before running.
- Run the evaluation and publish the evidence.
- Re-run when the catalogue, model, or tooling changes materially.
