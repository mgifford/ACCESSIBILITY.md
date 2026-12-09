# Project Learnings

This is a short, durable record of what the maintenance work on this repository
taught us. It is not a standard and not a conformance claim.

## Canonical ownership is the anchor

The most useful rule was the simplest: `examples/` owns shared accessibility
guidance, and the root owns the project's commitment and entry points. When a
guide, registry entry, and skill all tried to explain the same thing, the copies
drifted. Linking to one canonical place was easier to maintain and easier to
review.

## A registry is not a recommendation list

`TRUSTED_SOURCES.yaml` works as a discovery and review registry, not as a
certification or a "vetted" list. The useful metadata was authority basis,
licence, review date, status, and limitations — not a score. Large publishers
and popular projects are not automatically authoritative, and a README that
mentions WCAG is not evidence of accessibility.

Component references made this concrete. A component can be `reviewed` without
being `recommended-for-evaluation`, and neither state is a WCAG result. Record
what was actually tested; leave unknown values explicit.

## Separate project documentation from guidance

Moving project-specific material into `docs/` made the root easier to scan:

- policy, contribution, comparison, trusted sources, and guides stay visible;
- legacy redirects, historical reports, and contributor-only standards move to
  `docs/`;
- `docs/README.md` explains where to start.

Moving files changes URLs. Update internal links and the link checker in the
same change, and tell reviewers that external bookmarks need the new path.
Do not add root stubs just to preserve old paths; that recreates the clutter.

## Deterministic checks beat prose promises

The useful checks were:

- registry structure, duplicates, URLs, provenance, and curation fields;
- local Markdown links, including `docs/`;
- workflow wiring and report artifacts;
- a Jekyll build.

These checks catch structural mistakes. They do not prove accessibility
quality, component safety, or conformance. Keep that boundary in the report.

## Coordination lessons

- One canonical sync engine is easier to reason about than two comparison
  scripts.
- A recorded source commit is a review acknowledgement, not proof that a skill
  was regenerated.
- Intentional divergence and deferred review are different states and should
  not be collapsed into "synced".
- Merge order matters when a downstream repository records a commit from an
  unmerged branch. Prefer merge commits, or update the recorded commit after a
  squash.

## Cross-repository retirement and handoff

- Branch cleanup is recurring maintenance, not a one-time event. Automation
  recreates maintenance, dependabot, and cache branches. Agree on a cadence and
  check for active PRs or uncommitted work before deleting anything.
- Do not clean branches while another agent is working in the same checkout.
  Use a separate Git worktree for an isolated documentation change, or wait
  until the active work is committed.
- A missing sibling checkout is a hard stop for local synchronization. Do not
  guess a path or silently compare against an unrelated clone. Report the
  missing repository and the expected layout.
- Record lessons before deleting the branches that hold the context. Once the
  branches are gone, the reasoning is hard to reconstruct.
- When handing the skills repository to another maintainer, ask them to verify
  the current path, branch state, open PRs, and sync status before changing
  anything. A clean `main` is not proof that the downstream repository is still
  where the workflow expects it.

## Building a repair catalogue

The repair-catalogue work produced lessons that apply beyond the ten patterns:

- **Model the repair chain, not just the barrier.** A useful record needs the
  barrier, its WCAG relationships, detection methods, applicable repair
  options, verification procedures, provenance, and assessment gaps. A list of
  fixes without evidence is not a catalogue.
- **Keep evidence states distinct.** `source-reviewed`, `fixture-tested`, and
  `assistive-technology-tested` answer different questions. A record can be
  reviewed while its framework options remain untested. Do not collapse these
  states into one score or one "done" label.
- **Validate engine identifiers against the installed engine.** Axe rule ids
  and WCAG tags change between releases. Checking rule ids against the pinned
  package caught invented or stale mappings before publication.
- **A rule mapping is not a criterion mapping.** Axe's `label` rule accepted a
  placeholder-only field in 4.11.1, so the catalogue records that limitation and
  the failure fixture removes the placeholder. Passing a rule never establishes
  success with the criterion broadly.
- **Do not install a tool just to claim coverage.** Guidepup 0.41.0 requires
  Node.js >=24 and `@guidepup/playwright` 0.21.0 requires Playwright >=1.62.1;
  this repository pins older versions. Documenting the untested state was more
  accurate than upgrading the toolchain solely to tick a box.
- **Partial technology context is normal.** `unknown` compatibility must keep
  the option visible with a reason. Treating missing context as incompatibility
  silently removes useful repairs.
- **Response size is part of usability.** Returning a full record for one repair
  was wasteful. Summary, repair, evidence, and full profiles reduced the median
  task payload by 88% (summary) while keeping the complete evidence available.
- **Fixtures expose what prose hides.** The failure/correction/ambiguous
  fixtures made engine behavior and human-judgement boundaries explicit. Reuse
  existing Reflow and Focus Visible fixtures instead of duplicating them.
- **Generated documentation has its own failure modes.** Front-matter
  descriptions must be safe in HTML attributes, relative links must resolve
  from the generated page's directory, and excluding `lib/` or `tests/` from the
  Jekyll build can break published links that still exist in the source tree.
- **Link checkers must ignore dependency and build directories.** Adding a
  second `node_modules` tree made the existing checker report hundreds of
  third-party broken links. Excluding `node_modules`, `_site`, and caches is a
  correctness fix, not a convenience.
- **Test text spacing, not only width.** A 320-pixel Reflow check passed, but
  WCAG text-spacing overrides exposed a real homepage overflow caused by
  min-content sizing and an unbreakable title. The fix was a few CSS rules; the
  test was the valuable part.
- **Registry validators are worth running locally.** Component and tool entries
  need curation fields such as `progressive_enhancement`, `test_evidence`,
  `reviewed_version`, and `authority_basis`. The structure validator caught
  missing fields that a YAML syntax check would not.
- **A pinned browser toolchain also pins the runner OS.** Playwright 1.56.1 does
  not support the `ubuntu26.04` image behind `ubuntu-latest`; the catalogue
  workflow uses `ubuntu-24.04`, matching the existing behavioural workflow. A
  browser install that works locally can still fail in CI for this reason.
- **Metrics are snapshots.** Byte and word counts change whenever the report is
  edited. Record the method and date; do not present a self-referential count as
  a permanent fact.

See the [implementation report](./REPAIR_CATALOGUE_IMPLEMENTATION_REPORT.md) and
[information-efficiency review](./INFORMATION_EFFICIENCY.md) for the evidence.

## Adding preference-aware accessibility

- **A browser preference is a default, not a lock.** The operating-system
  setting selects the initial presentation; a site-level control is the user's
  override for that site and dimension. Keep System available, and do not remove
  the control because the default already matches.
- **Write the contrast policy before the CSS.** Separate the AA minimum, the
  SC 1.4.6 enhanced target and the SC 1.4.11 non-text 3:1 requirement. There is
  no 4.5:1 non-text AAA target. `less` still has to meet AA; `custom` means stop
  imposing the author palette rather than choosing a different one.
- **System colours are observations, not a palette you can trust.** The
  observatory measured system-colour pairs below AA, and WebKit returned some
  values as translucent. Do not hard-code resolved values, assume fixed
  hexadecimal colours, or use `GrayText` as a generic muted-text token. Confirm
  the used `color-scheme` before trusting a dark snapshot; emulation metadata
  alone is not enough.
- **Test the platform CI runs on.** A snapshot test compared a recorded macOS
  observation with `process.platform` and failed on Linux. Assert against the
  recorded environment, not the test runner.
- **`matchMedia` is not proof that CSS applied.** Firefox reported
  `prefers-contrast: more` while the media query did not affect styles under
  Playwright. Probe computed CSS, and record unsupported separately from a
  non-matching preference.
- **Source templates are linted too.** AccessLint read the laboratory template’s
  empty `tbody` before the build injected rows. Keep a placeholder data row and
  replace the whole row block at build time so the template is structurally
  valid and the output has no duplicate placeholder.
- **Path filters decide which checks re-run.** A test-only fix did not re-run the
  observatory until its workflow watched all preference paths. Include tests,
  lab assets and palettes, not only package and library files.
- **External link checks are flaky at the edges.** Narrow, documented exclusions
  for a specific NIST page and a LinkedIn article were better than suppressing a
  whole domain or editing unrelated citations. Keep the citation visible for
  human readers.
- **Keep optional code out of the core budget.** Splitting WCAG contrast math
  from OKLab and CIEDE2000 analysis, and lazy-loading the simulation, kept the
  laboratory inside its compressed targets. Measure the gzip level and state the
  method.
- **Never replace last-known-good browser data with an empty run.** A failed
  collection updates status and stale state; it must not overwrite the current
  snapshot or history. Compare equivalent environments so an operating-system
  change is not reported as a browser regression.

The evidence, tested environments and limitations are in the
[preference implementation report](./PREFERENCE_IMPLEMENTATION_REPORT.md).

## Reviewing critiques and optional enhancements

- **An LLM critique is a hypothesis list, not an audit.** The July map critique
  recommended mechanisms the guide already had and proposed false precision such
  as a single contrast ratio over basemap imagery. Check the canonical text and
  the normative requirement before accepting a claimed gap.
- **Separate the user barrier from the proposed mechanism.** A scroll trap and
  live-region overload are real problems; a mandatory canvas-to-DOM mirror or an
  AI vision contrast checker may create new ones. Keep the barrier, test the
  mechanism.
- **Let deterministic tools measure, not models.** Exact contrast needs declared
  colours, compositing assumptions and rendered tests. AI can suggest candidates;
  it must not invent a ratio, a simulation result or a browser observation.
- **Provenance is part of the recommendation.** A named source without a URL,
  version, date and licence is not actionable. The trusted-source registry is
  the place to record those facts before a component becomes guidance.
- **Optional JavaScript is a choice, not a default.** SkipTo and similar
  page-structure menus help long, complex pages with many landmarks and heading
  levels. Short, simple pages usually need only a visible-on-focus skip link.
  Present both options with their trade-offs and keep the no-JavaScript path.
- **A mutually exclusive choice is not a set of toggle buttons.** Use native
  radios or a native `select` for System/Light/Dark. `aria-pressed` on three
  independent buttons does not express one selected preference. If available-
  action buttons are used instead, define where focus goes when the activated
  button disappears and keep a persistent status.
- **Keep scope between guidance and automation.** This repository owns canonical
  guidance; `accessibility-skills` owns agent workflows. A map or preference
  “skill” is a downstream derivative, not a second guide.

## Verifying deployment and cleaning up

- **A merged pull request is not a deployed page.** Confirm the Pages build
  commit and inspect the live HTML with a cache-busting query. The selector and
  the observatory values were only proven live after checking the built commit.
- **Branch cleanup needs a merge check.** Delete local and remote feature
  branches only after confirming the PR merged; keep branches for open PRs and
  do not delete unrelated automation branches. Prune remotes so the next task
  does not start from stale refs.
- **Clean generated state separately from source changes.** Build output,
  dependency caches and temporary test scripts should stay untracked. Do not
  commit an observation or generated page merely because a local run rewrote it;
  review the data change first.

## What to preserve if this work is retired

- `examples/` as the canonical guidance location.
- `TRUSTED_SOURCES.yaml` as the only registry.
- The distinction between normative standards, guidance, research, tools, and
  component references.
- The habit of citing upstream maintainers instead of copying their work.
- The local link and registry checks, even if the larger workflow is retired.
