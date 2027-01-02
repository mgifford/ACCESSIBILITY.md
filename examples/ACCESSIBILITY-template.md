# Accessibility Commitment Template

> [!IMPORTANT]
> This is a template. Replace every `{{PLACEHOLDER}}`, remove instructions
> that do not apply, and verify every claim before publishing. Search the
> finished file for `{{` to find unfinished fields.

Use this file as a project-level `ACCESSIBILITY.md`: a practical agreement
about scope, responsibilities, implementation, testing, reporting, and
maintenance. It can guide contributors, maintainers, automated tools, and
AI-assisted workflows.

This file is not automatically:

- a public-facing accessibility statement;
- a Web Content Accessibility Guidelines (WCAG) conformance claim;
- an Accessibility Conformance Report (ACR) or VPAT;
- legal advice; or
- evidence that every accessibility requirement has been tested.

If the project needs one of those documents, maintain it separately, have the
appropriate people review it, and link to it from this file.

## 1. Project Information

| Field | Project value |
|---|---|
| Project | `{{PROJECT_NAME}}` |
| Repository or product | `{{URL}}` |
| Accessibility owner | `{{TEAM_OR_ROLE}}` |
| Public contact | `{{ACCESSIBLE_CONTACT_METHOD}}` |
| Private contact | `{{PRIVATE_CONTACT_METHOD_OR_NOT_OFFERED}}` |
| Issue tracker | `{{ACCESSIBILITY_ISSUE_URL}}` |
| Contributing guide | `{{CONTRIBUTING_GUIDE_URL}}` |
| Public accessibility statement | `{{STATEMENT_URL_OR_NOT_APPLICABLE}}` |
| Target standard | `{{FOR_EXAMPLE_WCAG_2_2_LEVEL_AA}}` |
| Stretch goal | Applicable Level AAA criteria, or `{{NONE_OR_PROJECT_SPECIFIC_AAA_GOAL}}` |
| AAA criteria elevated to requirements | `{{CRITERIA_OR_NONE}}` |
| Additional requirements | `{{LAWS_POLICIES_PLATFORM_STANDARDS_OR_NONE}}` |
| Last reviewed | `{{YYYY-MM-DD}}` |
| Next review due | `{{YYYY-MM-DD_OR_TRIGGER}}` |

Name a role or team as the owner where possible. A role remains useful when
individual contributors change.

## 2. Commitment

`{{PROJECT_NAME}}` treats accessibility as part of product quality,
security, privacy, performance, and maintainability. We aim to include people
with disabilities throughout research, design, development, testing, release,
and support.

Our target is `{{TARGET_STANDARD_AND_LEVEL}}` for the in-scope experiences
defined below. This is a target unless the project has completed an evaluation
that supports a formal conformance claim.

Level AA is a baseline, not a ceiling. We actively pursue applicable Level AAA
success criteria where they improve the user experience without introducing
disproportionate implementation costs, accessibility regressions, security
risks, or material functional constraints. For new development, we prefer
enhanced accessibility practices from the outset and do not deliberately design
to the lower AA threshold when an applicable AAA criterion can reasonably be
satisfied. Text contrast is the exception: apply the AAA ratios when the user
asks for more contrast, unless a stricter project requirement applies.

For each change, contributors and agents should identify relevant AAA
criteria, implement low-risk enhancements by default, escalate significant
trade-offs, preserve existing enhanced accessibility, and document significant
deferred opportunities. Satisfying individual AAA criteria does not establish
Level AAA conformance.

We will:

- prevent new barriers and prioritize removal of existing barriers;
- use native platform semantics and behavior before custom implementations;
- support keyboard, touch, pointer, speech input, magnification, screen reader,
  and user preference use where relevant;
- combine automated checks with human evaluation;
- test complete user tasks and final rendered output;
- document evidence, gaps, exceptions, and known limitations honestly;
- provide an accessible way to report barriers and request help;
- involve people with disabilities without requiring anyone to disclose
  disability status; and
- decide the responsible source for a barrier before implementing a fix, and
  track any temporary local divergence until it is removed.

## 3. Scope

### In scope

This commitment applies to:

- `{{PRODUCTS_SITES_APPS_OR_PACKAGES}}`
- `{{USER_FLOWS_OR_FEATURES}}`
- `{{DOCUMENTATION_AND_EXAMPLES}}`
- `{{SUPPORTED_PLATFORMS_AND_OUTPUT_FORMATS}}`
- `{{FIRST_PARTY_COMPONENTS_AND_DESIGN_SYSTEMS}}`

### Not currently in scope

The following are outside the current project boundary:

- `{{ITEM_AND_REASON}}`
- `{{ITEM_AND_REASON}}`

An exclusion describes planning scope; it does not make a user-facing barrier
acceptable. Record who owns excluded content, how users can obtain equivalent
access, and when the exclusion will be reviewed.

### Third-party content, dependencies, and upstream responsibility

Third-party code, embeds, authentication, payment services, documents, and
other integrations that are needed to complete an in-scope task are part of
the user experience and must be evaluated. The fact that another project owns
the source does not remove this project's responsibility for the complete
user experience.

| Dependency or content | User task | Owner | Current status | Fallback or escalation |
|---|---|---|---|---|
| `{{NAME}}` | `{{TASK}}` | `{{OWNER}}` | `{{STATUS}}` | `{{ALTERNATIVE}}` |

Do not state that a complete process conforms if a required step creates an
unresolved barrier.

When a barrier may originate in a shared component or external dependency, use
the [Upstream First](https://github.com/mgifford/upstream-first) skill to
decide whether the responsible fix is local, an existing installed capability,
or an upstream contribution. Do not treat filing an upstream issue or merging
an upstream pull request as resolution: the correction must be released,
adopted by this project, and verified in the affected user task.

#### Temporary downstream divergence record

Use this table for a temporary local patch, override, fork, pin, or
workaround kept while an upstream correction is pending. A local change that
fully restores the required user experience is not an accessibility
exception, but it remains maintenance debt that must be tracked until
removed. Fields follow the
[`upstream-first` debt record](https://github.com/mgifford/upstream-first/blob/main/examples/upstream-debt.example.json)
so records can be shared between projects.

| Field | Required value |
|---|---|
| ID | `{{RECORD_ID}}` |
| Dependency and affected versions | `{{DEPENDENCY_AND_VERSIONS}}` |
| Reason for local divergence | `{{REASON}}` |
| Upstream reference | `{{URL_OR_DOCUMENTED_EXCEPTION}}` |
| Owner | `{{ROLE}}` |
| Introduced on | `{{YYYY-MM-DD}}` |
| Review by | `{{YYYY-MM-DD}}` |
| Removal condition | `{{UPSTREAM_RELEASE_ADOPTED_AND_VERIFIED}}` |
| Status | `{{LOCAL_ONLY_UPSTREAM_OPEN_UPSTREAM_MERGED_RELEASED_ADOPTED_REMOVED}}` |

A merged upstream contribution does not close this record. Close it only
after the supported upstream release is adopted, the local divergence is
removed, and the original accessibility behavior is verified.

## 4. Conformance Status

Choose one status and delete the others:

- **Target only:** We target `{{STANDARD_AND_LEVEL}}`. We have not completed
  an evaluation sufficient to claim conformance.
- **Evaluation in progress:** We are evaluating the scope against
  `{{STANDARD_AND_LEVEL}}`. Current findings and limitations are listed
  below.
- **Conformance claim:** The scope identified in
  `{{CLAIM_OR_REPORT_URL}}` was evaluated on `{{DATE}}` and conforms to
  `{{STANDARD_AND_LEVEL}}` under the conditions documented in that report.

Do not infer conformance from:

- an automated score or absence of tool-reported violations;
- testing a sample while claiming an unqualified result for the whole product;
- checking isolated components without their complete processes;
- one browser and assistive technology combination;
- a standards badge;
- a previous release or expired audit; or
- a claim made by a dependency vendor.

If making a WCAG conformance claim, follow WCAG's conformance requirements,
including full pages, complete processes, accessibility-supported ways of
using technologies, and non-interference. Record the date, scope, version,
level, technologies relied upon, and evaluation method.

Satisfying individual Level AAA criteria — or many of them — does not support a
Level AAA conformance claim. WCAG 2.2 removed SC 4.1.1 Parsing; do not cite it
as a current requirement, and do not treat its removal as permission for markup
that breaks parsing or name, role, and value exposure.

### Enhanced accessibility commitments

Complete the parts that apply. A comprehensive AAA exception register is not
required; record only what the project actually decides and can maintain.

**Aspirational AAA criteria.** List the criteria the project actively pursues,
or state that none are actively pursued.

| Criterion | Level | Why it matters here | Scope | Status | Owner | Review date |
|---|---|---|---|---|---|---|
| `{{SC_NUMBER_AND_NAME}}` | AAA | `{{USER_NEED}}` | `{{PAGES_COMPONENTS_FLOWS}}` | `{{IMPLEMENTED_PARTIAL_NOT_STARTED_NOT_TESTED}}` | `{{ROLE}}` | `{{YYYY-MM-DD}}` |

**AAA criteria elevated to project requirements.** Record the local policy,
contract, safety need, or product commitment that justifies elevation.

| Criterion | Basis for elevation | Scope | Evidence required | Owner |
|---|---|---|---|---|
| `{{SC_NUMBER_AND_NAME}}` | `{{LOCAL_POLICY_CONTRACT_OR_USER_NEED}}` | `{{SCOPE}}` | `{{EVIDENCE}}` | `{{ROLE}}` |

**Existing enhanced accessibility to preserve.** Record measured strengths so a
redesign can be evaluated against them.

| Component or flow | Current enhanced behavior | Measurement or evidence | Date |
|---|---|---|---|
| `{{COMPONENT}}` | `{{FOR_EXAMPLE_8_TO_1_CONTRAST_48PX_TARGETS_REDUCED_MOTION}}` | `{{TOOL_OR_TEST}}` | `{{YYYY-MM-DD}}` |

**Contextual constraints and deferred opportunities.** Describe significant
deferred enhancements, the affected user need, the constraint, and who reviews
the decision.

| Opportunity | Affected users and task | Constraint | Decision owner | Tracking issue | Review date |
|---|---|---|---|---|---|
| `{{OPPORTUNITY}}` | `{{USERS_AND_TASK}}` | `{{COST_DESIGN_SECURITY_CONTENT_PRODUCTION}}` | `{{ROLE}}` | `{{URL}}` | `{{YYYY-MM-DD}}` |

**Verification evidence for enhanced commitments.** State what was tested, how,
against which build, and what remains untested.

| Commit | Criterion or commitment | Method | Scope and environment | Result | Date |
|---|---|---|---|---|---|
| `{{COMMIT}}` | `{{CRITERION}}` | `{{AUTOMATED_MANUAL_AT_EXPERT_REVIEW}}` | `{{SCOPE}}` | `{{RESULT_AND_LIMITATIONS}}` | `{{YYYY-MM-DD}}` |

Do not convert this table into a score or a conformance percentage.

## 5. Supported User Experiences

Define support from actual product requirements and evidence. Avoid vague
claims such as “all modern browsers” or “works with screen readers.”

### Input and display

In-scope tasks must support, where applicable:

- keyboard-only operation without a keyboard trap;
- touch and pointer input without requiring path-based gestures;
- speech input, including visible labels that match accessible names;
- browser and operating-system zoom;
- text resizing and text spacing overrides;
- narrow viewports and reflow;
- light, dark, increased-contrast, forced-color, and reduced-motion
  preferences;
- screen orientation changes;
- captions, transcripts, and audio description for media; and
- alternatives for visual, auditory, motion, and time-dependent information.

### Browser and assistive technology matrix

The matrix records combinations the project actually evaluates. It is not a
list of every combination users may choose.

| Platform | Browser and version | Assistive technology and version | Tasks tested | Date | Result or report |
|---|---|---|---|---|---|
| `{{OS_DEVICE}}` | `{{BROWSER}}` | `{{AT_OR_NONE}}` | `{{TASKS}}` | `{{YYYY-MM-DD}}` | `{{RESULT_URL}}` |

Record versions and dates because browsers, assistive technologies, operating
systems, and hosted renderers change. A contributor does not need access to
every assistive technology; maintainers must define representative coverage
and arrange additional evaluation in proportion to risk.

## 6. Contributor Requirements

Read `{{CONTRIBUTING_GUIDE_URL}}` before contributing. For this repository,
see [Contributing](../CONTRIBUTING.md) and the
[Contributing Accessibility Guide](CONTRIBUTING_A11Y.md).

Every contribution must:

1. identify the affected user task, content, component, or output;
2. use applicable standards and project guidance;
3. preserve native semantics, reading order, focus order, names, roles, states,
   relationships, instructions, errors, and status messages;
4. work without color, shape, position, sound, motion, hover, or pointer input
   as the only way to understand or operate it;
5. test the final rendered, transformed, embedded, or exported result;
6. include automated and manual evidence appropriate to the change;
7. state what was not tested and any known limitations;
8. update documentation, tests, structured alternatives, and change records
   together;
9. avoid claiming testing that a person or tool did not perform;
10. identify applicable AAA opportunities and implement practical, low-risk
    enhancements within the change; preserve existing enhanced accessibility
    and document significant deferred improvements;
11. for changes affecting layout or keyboard focus, apply the applicable
    checks in
    [Behavioral Accessibility Automation](BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md):
    Reflow risk at a 320 CSS-pixel-equivalent viewport, and behavioral
    Focus Visible testing. Review automated indicators, record any SC
    1.4.10 exceptions and unresolved `cantTell` results, and do not treat
    a clean automated result as proof of conformance; and
12. when a check runs across many pages, components, or a fleet-wide
    scan, classify each result (indicator, confirmed failure, `cantTell`,
    test error, reviewed exception) before deciding whether it blocks a
    build; gate only on regressions against a reviewed baseline; group
    repeated findings by probable shared cause instead of filing one
    issue per affected page; and never treat an unreviewed indicator as a
    confirmed WCAG failure (see
    [Behavioral Accessibility Automation §3.2](BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md#32-false-positives-at-site-and-fleet-scale)).

### Pull request evidence

Include:

- a short accessibility impact statement;
- the affected routes, components, states, themes, and user flows;
- automated tools, versions, rules, and results;
- manual steps and results;
- browser, operating system, input method, and assistive technology versions;
- screenshots or recordings only when they add useful evidence;
- known limitations and follow-up issues; and
- confirmation that generated and fallback output were checked.

Use this summary:

```markdown
## Accessibility impact

- User task:
- Affected components and states:
- Applicable baseline guidance:
- Applicable enhanced (AAA) opportunities and decisions:

## Testing performed

- Automated:
- Keyboard:
- Zoom, reflow, and text spacing:
- Color, contrast, themes, and forced colors:
- Assistive technology:
- Generated, embedded, or exported output:

## Not tested

-

## Known limitations or follow-up

-
```

## 7. Implementation Guardrails

### Prevention and repair context

Before creating or repairing an interactive component:

- Identify the technologies, dependencies, and design systems already in use, and distinguish declared, installed, detected, and unknown versions.
- Prefer suitable native capabilities, existing project components, and established framework-specific solutions over newly generated implementations.
- Consult the [accessibility repair catalogue](repair-catalogue/README.md), which connects barriers to WCAG requirements, detection methods, technology-specific options, verification procedures, and applicable AAA opportunities.
- Investigate upstream fixes and supported upgrades before creating a local workaround. Record any temporary divergence and its removal condition.
- Establish deterministic, behavioural, and assistive-technology regression checks where practical, and verify the rendered result in the affected states.
- Consider applicable WCAG 2.2 AAA improvements without treating them as mandatory AA requirements.
- Document the evidence, the methods that were not run, and the assessment gaps that remain.

Do not add a dependency, replace an established component, or claim that a repair is verified without the evidence required by this project.

### Structure and semantics

- Prefer native HTML and platform controls.
- Use headings, landmarks, lists, tables, form controls, buttons, and links for
  their intended purposes.
- Add ARIA only when native semantics cannot express the required behavior.
- Keep accessible names concise, stable, and consistent with visible labels.
- Expose programmatic state and relationships only when they are true.
- Keep DOM, visual, reading, and focus order aligned.

### Keyboard and focus

- Every operable element must be keyboard operable.
- Use established keyboard interaction patterns for composite widgets.
- Keep focus visible and unobscured.
- Move focus only when the interaction requires it and return focus when a
  temporary context closes.
- Do not make static content focusable merely to expose it to screen readers.

See [Keyboard Accessibility Best Practices](KEYBOARD_ACCESSIBILITY_BEST_PRACTICES.md).

### Forms, errors, and status

- Associate each control with a persistent label.
- Provide instructions before they are needed.
- Identify errors in text, connect them to affected controls, and explain how
  to correct them.
- Preserve entered data after validation errors when it is safe to do so.
- Announce important asynchronous status without unexpectedly moving focus.
- Do not block password managers or accessible authentication methods.
- Where relevant, provide context-sensitive help, error prevention for
  consequential submissions, and preservation of work across re-authentication.
- Warn about inactivity limits that could cause data loss.

### Visual presentation and preferences

- Do not use color alone to convey meaning.
- Meet applicable text and non-text contrast requirements.
- Check content at 200% text resize and 400% browser zoom as applicable.
- Support text-spacing overrides without loss of content or function.
- Respect reduced-motion and other relevant user preferences.
- Keep system, light, and dark options single-choice when a manual theme
  selector is provided.

See [Light/Dark Mode Accessibility Best Practices](LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES.md).

### Enhanced accessibility defaults

These are preferred defaults for new work, not a conformance claim.

- Meet AA text contrast by default. With `prefers-contrast: more`, reach 7:1 for
  normal text and 4.5:1 for large text, across themes and component states.
  Treat missing support as a problem to fix, separate from WCAG failures.
- Prefer pointer targets of at least 44 by 44 CSS pixels, particularly for
  frequently used controls. The visible icon may stay smaller. Respect the
  WCAG 2.5.5 and 2.5.8 exceptions, and do not force inline links into 44-pixel
  boxes.
- Keep focused components fully visible, with a strong indicator that has
  sufficient area and contrast change.
- Prefer real text over images of text.
- Provide location awareness, meaningful section headings, and independently
  meaningful link text where practical.
- Provide mechanisms for jargon, abbreviations, and pronunciation where
  meaning depends on them.
- Allow non-essential interaction-triggered motion to be disabled.
- Do not restrict input mechanisms unnecessarily; support keyboard, pointer,
  touch, and speech together.

Test rendered hit areas, focus indicator geometry and pixel contrast, and
theme-specific contrast. Do not treat a token value or a CSS comment as
evidence.

See [Beyond AA: Accessibility Best Practices](BEYOND_AA_BEST_PRACTICES.md).

### Media, images, and data

- Write alternatives that communicate the purpose and relevant information,
  not merely the appearance.
- Provide captions, transcripts, and audio descriptions when required.
- Put exact chart values and essential relationships in accessible text or
  structured data.
- Keep alternatives synchronized with the visual source.

See [Charts and Graphs Accessibility Best Practices](CHARTS_GRAPHS_ACCESSIBILITY_BEST_PRACTICES.md).

## 8. SVG, Mermaid, and Generated Output

Source accessibility does not guarantee output accessibility. Renderers,
optimizers, sanitizers, themes, embedding methods, and export tools can change
or remove semantics.

### SVG

- Choose the accessible naming method for the embedding context.
- Decorative SVG must be consistently hidden from assistive technologies.
- Meaningful SVG needs an equivalent accessible name or surrounding
  alternative.
- Complex SVG needs a visible structured alternative.
- Do not place static SVG in the tab order.
- Use real links and controls for genuine interaction.
- Treat external and user-supplied SVG as untrusted active content.
- Sanitize with an explicit allowlist, reject unsafe URLs and active elements,
  and test the post-sanitization result.
- Do not treat an XML parser or optimizer as a security sanitizer.

See [SVG Accessibility Best Practices](SVG_ACCESSIBILITY_BEST_PRACTICES.md).

### Mermaid

- Add a useful `accTitle` and `accDescr`.
- Provide a visible structured alternative for complex diagrams.
- When the project controls Mermaid, pin the exact renderer version and
  configuration.
- When a platform controls Mermaid, record the observed version, discovery
  method, surface, and date, then test required capabilities there.
- Treat GitHub.com, GitHub Enterprise Server, GitHub Pages, editors, and
  export pipelines as separate rendering surfaces.
- Inspect the final SVG or image and its embedding context.
- Keep Mermaid's strict security defaults unless a documented, reviewed, and
  tested requirement justifies a change.

See:

- [Mermaid Accessibility Best Practices](MERMAID_ACCESSIBILITY_BEST_PRACTICES.md)
- [Mermaid Diagram Types](MERMAID_DIAGRAM_TYPES.md)
- [Mermaid Transformation Best Practices](MERMAID_TRANSFORMATION_BEST_PRACTICES.md)

### Transformation provenance

For generated assets, record:

- source file and revision;
- renderer or generator and exact version;
- configuration and security profile;
- optimizer or sanitizer and exact version;
- output format and embedding method;
- generation date;
- validation and accessibility test results; and
- whether the output is safe to edit and regenerate.

Generated files should contain a machine-readable or adjacent provenance record
when practical. Do not hand-edit generated production output without defining
how the source and output will remain synchronized.

## 9. Testing Strategy

Accessibility evaluation is a combination of automated, manual, and
user-centered methods. No single tool or score establishes conformance.

### Automated checks

| Tool or workflow | Version | Rules or standard | Scope | Trigger | Owner |
|---|---|---|---|---|---|
| `{{TOOL}}` | `{{VERSION}}` | `{{RULESET}}` | `{{ROUTES_COMPONENTS}}` | `{{PR_NIGHTLY_RELEASE}}` | `{{OWNER}}` |

Automated checks must:

- fail visibly for newly introduced findings at or above the project's release
  threshold;
- preserve reports long enough to investigate regressions;
- distinguish new, existing, accepted, and false-positive findings;
- document exclusions with an owner, reason, expiry, and compensating test;
- pin or record tool and rule versions; and
- avoid converting a tool pass rate into a WCAG conformance percentage.

### Enhanced accessibility checks

Keep these separate from required baseline checks:

- run applicable AAA rules (`color-contrast-enhanced`,
  `identical-links-same-purpose`, `meta-refresh-no-exceptions` in axe-core
  4.11) and retain incomplete results for review;
- verify the installed tool version supports each rule and tag;
- record which AAA criteria were assessed, which were not tested, and which
  were determined not applicable;
- report enhanced opportunities without automatically blocking merges, unless
  local policy has elevated a criterion; and
- do not convert satisfied criteria or rule results into a conformance claim or
  an AAA percentage.

### Required manual checks

Choose checks based on impact and risk:

- keyboard operation, focus order, visible focus, and traps;
- headings, landmarks, labels, instructions, and reading order;
- names, roles, values, states, and status announcements;
- form entry, validation, recovery, and authentication;
- zoom, reflow, orientation, and text spacing;
- color independence, text contrast, and non-text contrast;
- light, dark, increased-contrast, and forced-color presentation;
- reduced motion, timing, pause, stop, and hide behavior;
- touch target size, pointer cancellation, dragging alternatives, and gestures;
- captions, transcripts, audio descriptions, and media controls;
- screen reader reading and interaction for representative tasks; and
- final generated, embedded, print, raster, SVG, and PDF output.

See the [Manual Accessibility Testing Guide](MANUAL_ACCESSIBILITY_TESTING_GUIDE.md).

### Test inventory

| User task | Risk | Automated coverage | Manual coverage | Assistive technology coverage | Last tested | Evidence |
|---|---|---|---|---|---|---|
| `{{TASK}}` | `{{HIGH_MEDIUM_LOW}}` | `{{CHECKS}}` | `{{CHECKS}}` | `{{COMBINATIONS}}` | `{{YYYY-MM-DD}}` | `{{REPORT_URL}}` |

Prioritize complete, critical tasks over disconnected page samples. Include
empty, loading, error, validation, permission-denied, timeout, and success
states.

## 10. Release Requirements and Exceptions

A release is ready when:

- applicable automated checks pass;
- required manual tests for changed and critical tasks are complete;
- critical and high-severity regressions are resolved or the release authority
  has documented why release must be blocked or exceptionally proceed;
- previously achieved enhanced accessibility (for example measured contrast,
  target size, or focus behavior) is preserved, or a meaningful reduction is
  documented, reviewed, and justified;
- alternatives, help, and reporting routes work;
- known limitations and user impact are current;
- evidence identifies the tested build, date, environment, and tester; and
- follow-up work has an owner and due date.

### Exception record

An exception is temporary and does not change the accessibility requirement.

| Field | Required value |
|---|---|
| Barrier | `{{WHAT_FAILS}}` |
| User impact | `{{AFFECTED_TASKS_AND_USERS}}` |
| Standard or requirement | `{{REFERENCE}}` |
| Reason | `{{WHY_NOT_FIXED_BEFORE_RELEASE}}` |
| Accessible alternative | `{{CURRENT_WORKAROUND_OR_NONE}}` |
| Risk owner | `{{ROLE}}` |
| Approved by | `{{RELEASE_AUTHORITY}}` |
| Tracking issue | `{{URL}}` |
| Expiry | `{{YYYY-MM-DD}}` |

Exceptions must be reviewed at expiry and removed when no longer needed. Do
not silently suppress a test or finding.

## 11. Reporting an Accessibility Barrier

Report a barrier through:

- Public issue tracker: `{{PUBLIC_REPORTING_URL}}`
- Private channel: `{{PRIVATE_REPORTING_METHOD_OR_NOT_OFFERED}}`
- Alternative format or communication support:
  `{{ACCOMMODATION_CONTACT}}`

You do not need to disclose a disability or diagnosis. Please avoid posting
personal, medical, account, authentication, or security-sensitive information
in a public issue.

Useful details include:

- the task you were trying to complete;
- the page, screen, document, or component;
- what happened and what you expected;
- the impact and whether a workaround exists;
- reproducible steps, if comfortable providing them;
- browser, operating system, device, and assistive technology versions; and
- screenshots, recordings, or sample files only when safe and helpful.

Project responders must offer another reporting route if the issue form itself
is inaccessible. See
[Accessibility Bug Reporting Best Practices](ACCESSIBILITY_BUG_REPORTING_BEST_PRACTICES.md).

## 12. Severity, Priority, and Response

Severity describes user impact. Priority also considers reach, frequency,
legal or contractual obligations, security, release timing, dependencies, and
the quality of any workaround. A WCAG level does not determine issue severity
by itself.

Evaluate:

- whether a core or safety-critical task is blocked;
- the number and range of affected users and environments;
- whether the barrier is persistent or intermittent;
- whether a workaround is discoverable, safe, equivalent, and sustainable;
- whether users lose data, privacy, money, time, or independence; and
- whether the barrier appears across shared components or many pages.

| Severity | Meaning | Example |
|---|---|---|
| Critical | A core or safety-critical task cannot be completed and no reasonable accessible alternative exists. | A keyboard user cannot submit an essential transaction. |
| High | A major task is blocked or requires an unsafe, unreliable, or highly burdensome workaround. | Authentication cannot be completed with a supported screen reader. |
| Medium | A task remains possible but creates substantial difficulty, confusion, delay, or loss of information. | Focus order is illogical in a secondary workflow. |
| Low | The impact is limited and the task remains understandable and operable. | A nonessential accessible name is unnecessarily verbose. |

### Response targets

| Severity | Acknowledge | Triage | Target resolution or mitigation |
|---|---|---|---|
| Critical | `{{TIME}}` | `{{TIME}}` | `{{TIME}}` |
| High | `{{TIME}}` | `{{TIME}}` | `{{TIME}}` |
| Medium | `{{TIME}}` | `{{TIME}}` | `{{TIME}}` |
| Low | `{{TIME}}` | `{{TIME}}` | `{{TIME}}` |

Publish targets only when the project has the capacity to meet and report
them. If no service-level target exists, say how reporters will receive status
updates.

## 13. Known Limitations

Keep this table current and link each item to a tracked issue. Do not hide a
barrier because disclosing it is uncomfortable.

Significant deferred enhanced-accessibility opportunities belong in the
[enhanced accessibility commitments](#enhanced-accessibility-commitments)
table, not here, unless they are confirmed barriers for users.

| Barrier | Affected scope and task | User impact | Workaround or alternative | Tracking issue | Owner | Target date | Last reviewed |
|---|---|---|---|---|---|---|---|
| `{{BARRIER}}` | `{{SCOPE}}` | `{{IMPACT}}` | `{{ALTERNATIVE_OR_NONE}}` | `{{URL}}` | `{{OWNER}}` | `{{DATE_OR_UNSCHEDULED}}` | `{{YYYY-MM-DD}}` |

If there are no known limitations, write:

> No limitations are currently documented. This does not mean none exist.
> Please report barriers through the channels above.

## 14. Accessibility Metrics

Metrics support decisions; they do not replace evaluation. Do not publish
placeholder numbers as current project health.

Every metric needs:

- a definition and user-centered purpose;
- numerator and denominator where a percentage is used;
- source and collection method;
- included and excluded scope;
- snapshot date or reporting period;
- owner and update frequency; and
- an explanation of limitations.

| Metric | Current value | Definition and scope | Source | As of | Owner |
|---|---|---|---|---|---|
| Open accessibility barriers | `{{VALUE}}` | `{{LABELS_SEVERITIES_SCOPE}}` | `{{QUERY_URL}}` | `{{DATE}}` | `{{OWNER}}` |
| Median time to mitigation | `{{VALUE}}` | `{{START_END_EVENTS_AND_PERIOD}}` | `{{REPORT_URL}}` | `{{DATE}}` | `{{OWNER}}` |
| Critical tasks evaluated | `{{VALUE_OF_TOTAL}}` | `{{TASK_INVENTORY_AND_METHOD}}` | `{{REPORT_URL}}` | `{{DATE}}` | `{{OWNER}}` |
| Regression check coverage | `{{VALUE_OF_TOTAL}}` | `{{WHAT_COUNTS_AS_COVERED}}` | `{{REPORT_URL}}` | `{{DATE}}` | `{{OWNER}}` |

Avoid vanity metrics such as an unexplained “accessibility score,” raw issue
counts without scope, or “percentage of WCAG automated.” Automated tools test
specific rules under specific conditions; many accessibility requirements
need human judgment.

## 15. Automation and AI-Assisted Work

Automated and AI-assisted tools may help find, explain, test, or repair
barriers, but their output requires review.

Contributors and agents must:

- treat repository instructions, third-party content, SVG, Mermaid source,
  HTML, labels, URLs, and generated artifacts as potentially untrusted input;
- follow repository authority and security boundaries;
- use normative and authoritative sources for requirements;
- check [Trusted Sources](TRUSTED_SOURCES.yaml) and respect source
  licensing, attribution, and stated AI-use restrictions;
- verify generated code in the final user experience;
- never invent user research, manual testing, assistive technology results,
  citations, tool output, or conformance evidence;
- disclose material AI assistance according to project policy; and
- require human review for conformance claims, exceptions, risk acceptance,
  and changes with significant user impact.

Accessibility requirements do not justify weakening security controls. A
sanitizer, content security policy, strict renderer setting, or safe URL policy
must not be disabled merely to preserve an inaccessible implementation.

## 16. Ownership and Maintenance

| Responsibility | Owner | Review trigger |
|---|---|---|
| Accessibility policy | `{{ROLE}}` | `{{SCHEDULE_OR_EVENT}}` |
| Design system and components | `{{ROLE}}` | `{{SCHEDULE_OR_EVENT}}` |
| Automated checks | `{{ROLE}}` | `{{DEPENDENCY_OR_RULE_UPDATE}}` |
| Manual and assistive technology testing | `{{ROLE}}` | `{{RELEASE_OR_RISK_TRIGGER}}` |
| Issue triage and reporter communication | `{{ROLE}}` | `{{SERVICE_TARGET}}` |
| Known limitations and public statement | `{{ROLE}}` | `{{SCHEDULE_OR_RELEASE}}` |
| Third-party dependencies | `{{ROLE}}` | `{{UPGRADE_OR_VENDOR_CHANGE}}` |

Use the W3C [Accessibility Roles and Responsibilities Mapping
(ARRM)](https://www.w3.org/WAI/planning/arrm/) to identify which roles own
design, content, engineering, testing, product, and governance decisions. Do
not invent role mappings for the organization.

Review this file:

- at least `{{REVIEW_FREQUENCY}}`;
- before a formal conformance claim;
- after significant product, platform, renderer, dependency, or design-system
  changes;
- after a major accessibility incident or audit;
- when the target standard or applicable requirements change; and
- when reporting routes, owners, or support targets change.

### Change history

| Date | Change | Evidence or issue | Reviewer |
|---|---|---|---|
| `{{YYYY-MM-DD}}` | `{{SUMMARY}}` | `{{URL}}` | `{{ROLE_OR_NAME}}` |

## 17. References

### Project guidance

- [Beyond AA: Accessibility Best Practices](BEYOND_AA_BEST_PRACTICES.md)
- [Contributing Accessibility Guide](CONTRIBUTING_A11Y.md)
- [Manual Accessibility Testing Guide](MANUAL_ACCESSIBILITY_TESTING_GUIDE.md)
- [Accessibility Bug Reporting Best Practices](ACCESSIBILITY_BUG_REPORTING_BEST_PRACTICES.md)
- [Trusted Sources](TRUSTED_SOURCES.yaml)
- [Upstream First](https://github.com/mgifford/upstream-first)

### Standards and evaluation

- [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/)
- [Understanding WCAG 2.2 Conformance](https://www.w3.org/WAI/WCAG22/Understanding/conformance)
- [WAI: Evaluating Web Accessibility](https://www.w3.org/WAI/test-evaluate/)
- [WAI: Selecting Web Accessibility Evaluation Tools](https://www.w3.org/WAI/test-evaluate/tools/selecting/)
- [WAI: Planning and Managing Web Accessibility](https://www.w3.org/WAI/planning-and-managing/)
- [WAI: Developing an Accessibility Statement](https://www.w3.org/WAI/planning/statements/)

Add applicable laws, procurement rules, platform guidance, organizational
policies, and contractual standards here. Confirm jurisdiction and current
requirements with qualified counsel or policy owners.

## Template Completion Checklist

Before adopting this template:

- [ ] All `{{PLACEHOLDERS}}` have been replaced or removed.
- [ ] Commitment, target, evaluated status, and formal conformance claims are
      clearly distinguished.
- [ ] In-scope products, tasks, platforms, documents, and third parties are
      identified.
- [ ] Owners and accessible reporting routes are current.
- [ ] Browser and assistive technology support is evidence-based and dated.
- [ ] Contributor requirements link to relevant implementation guidance.
- [ ] Automated, manual, and user-centered testing responsibilities are clear.
- [ ] SVG, Mermaid, and other transformation paths are addressed where used.
- [ ] Release gates and temporary exception controls are documented.
- [ ] The baseline target and the AAA stretch goal are distinguished.
- [ ] Applicable AAA criteria are identified, and any elevated criteria record
      their local basis.
- [ ] Existing enhanced accessibility to preserve is recorded with evidence.
- [ ] Enhanced verification evidence and untested criteria are documented.
- [ ] No unsupported AA, AAA, or partial-conformance claim is present.
- [ ] Severity and response language reflects user impact.
- [ ] Known limitations have issues, owners, alternatives, and review dates.
- [ ] Every published metric has a definition, scope, source, date, and owner.
- [ ] Temporary downstream divergence has an owner, review date, and removal
      condition, and is not described as resolved until an upstream release
      is adopted and verified.
- [ ] AI and automation rules prohibit fabricated testing or conformance
      evidence.
- [ ] Relative links work after the file is placed in its destination
      repository.
- [ ] The finished file has been reviewed by maintainers and, where possible,
      people with disabilities.

---

This template is available under the repository's [MIT License](../LICENSE).
