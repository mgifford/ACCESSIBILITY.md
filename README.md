# ACCESSIBILITY.md

> **The open standard for project accessibility transparency, governance, and AI-assisted inclusion.**

Just as `SECURITY.md` defines how to handle vulnerabilities, **`ACCESSIBILITY.md`** defines the inclusive state of a project. It is a human and machine-readable manifest that tracks a project’s commitment to accessibility (a11y) through metrics, guardrails, and automated enforcement.

It is one of three companion standards:

| Standard | Purpose |
| :--- | :--- |
| [ACCESSIBILITY.md](https://github.com/mgifford/ACCESSIBILITY.md) | Inclusion requirements and contributor guardrails |
| [SUSTAINABILITY.md](https://github.com/mgifford/sustainability.md) | Environmental and compute-efficiency constraints |
| [STYLES.md](https://github.com/mgifford/STYLES.md) | Voice, design tokens, and AI agent style rules |

> **For AI coding agents:** discover [topic-specific accessibility skills](https://github.com/mgifford/accessibility-skills#available-skills). See the [shared operating model](https://github.com/mgifford/accessibility-skills/blob/main/docs/OPERATING_MODEL.md) for the responsibilities of both repositories.

---

> [!WARNING]
> **⚠️ Experimental — Validate Before Use**
>
> This project is **still experimental**. Most of the content on this site was generated with AI assistance and **has not yet been fully validated in real-world conditions**. Impacts may vary significantly depending on where and how it is implemented.
>
> **Do not expect that simply adding an `ACCESSIBILITY.md` file will make your digital tool accessible.** What it _can_ do is signal to developers that accessibility matters, and make explicit what your development processes are and how they affect accessibility.
>
> People with direct experience conducting studies on the accessibility impact and cost implications of AI-assisted workflows should be involved before drawing conclusions from this work.
>
> **Please share your experience** — positive or negative — in the [issue queue](https://github.com/mgifford/ACCESSIBILITY.md/issues). Include links and references so claims can be examined and discussed by the community.

---

## 🚀 Quick start

**New to this project?** Here's what you need:

1. **Copy the template** → Start with [ACCESSIBILITY-template.md](./examples/ACCESSIBILITY-template.md)
2. **Add CI workflows** → Copy from [examples/](./examples/) directory
3. **Configure AI agents** → Use [AGENTS.md](./AGENTS.md) as a guide
4. **Read the framework** → Continue below to understand the approach
5. **Review the registry** → [TRUSTED_SOURCES.yaml](./examples/TRUSTED_SOURCES.yaml)
6. **Go beyond AA** → Apply [Beyond AA: Accessibility Best Practices](./examples/BEYOND_AA_BEST_PRACTICES.md)

For repeatable adoption, choose a reviewed [versioned release](https://github.com/mgifford/ACCESSIBILITY.md/releases)
instead of rolling `main`. The historical `2026-final` snapshot remains
available. See the [release policy and pinning instructions](./CONTRIBUTING.md#versioned-releases)
for matching skills, reviewing changes and upgrading.

**WCAG 2.2 AA is the baseline. Enhanced accessibility is the preferred direction.**
The template and agent instructions treat applicable Level AAA criteria as a
stretch goal: low-risk, high-value improvements are expected by default, while
significant trade-offs are escalated to a human. Satisfying individual AAA
criteria does not establish Level AAA conformance.

**Looking for specific files?** See the [Repository Structure](#-repository-structure) below.

**Additional resources:**
- Installation: [INSTALL.txt](./INSTALL.txt)
- Procurement: [Section 508 Requirements for Government Contracts](https://github.com/CivicActions/open-practice/blob/main/open-requirements-library/accessibility.md)
- Comparison with complementary resources: [COMPARISONS.md](./COMPARISONS.md)
- Project maintenance and contributor docs: [docs/README.md](./docs/README.md)
- Resource discovery by task: [TRUSTED_SOURCES.md](./TRUSTED_SOURCES.md#finding-resources-by-task)

### Find the right entry point

| I need… | Start here |
| --- | --- |
| A project accessibility commitment or policy | [ACCESSIBILITY template](./examples/ACCESSIBILITY-template.md) |
| Guidance for pursuing WCAG AAA criteria beyond the AA baseline | [Beyond AA guide](./examples/BEYOND_AA_BEST_PRACTICES.md) |
| Component implementation guidance | [Examples index](./examples/README.md) |
| Concise AI coding skills | [Skills index](https://github.com/mgifford/accessibility-skills#available-skills) and [task-based routing](./AGENTS.md#topic-guide-routing) |
| Accessibility evaluation methods | [Manual testing guide](./examples/MANUAL_ACCESSIBILITY_TESTING_GUIDE.md) and [Microsoft ACT](https://github.com/microsoft/Microsoft-Accessibility/tree/main/Accessibility-Considerations-Toolkit) |
| Testing tools and CI checks | [CI/CD guidance](./examples/CI_CD_ACCESSIBILITY_BEST_PRACTICES.md) and the [trusted-source registry](./TRUSTED_SOURCES.md) |
| Existing accessible web components to evaluate | [Component reference curation](./TRUSTED_SOURCES.md#component-reference-curation) |
| Research and user-centred design guidance | [Comparison and resource categories](./COMPARISONS.md#resource-categories-are-not-interchangeable) |

The registry is a discovery aid. It does not make every listed source
authoritative, current, or licensed for reuse. Check the source and its licence
before relying on it.

---

## 📁 Repository structure

This repository is organized to separate **content you adopt** from **project documentation**:

```
[Repository Root]
├── ACCESSIBILITY.md                ← Our own accessibility commitment
├── AGENTS.md                       ← AI agent instructions (copy/adapt)
├── CONTRIBUTING.md                 ← How to contribute to this project
├── SUSTAINABILITY.md               ← Sustainability policy
├── BROWSER_SUPPORT.md              ← Browser support guidelines
├── COMPARISONS.md                  ← Comparison with similar projects
├── README.md                       ← This file
│
├── docs/                           ← Project maintenance and contributor docs
│   ├── README.md                   ← Index
│   ├── DEFINITION_OF_DONE.md       ← Report readiness checklist
│   ├── STYLES.md                   ← Design and content standards
│   ├── COMPARISON_WITH_KREERC.md   ← Legacy redirect to COMPARISONS.md
│   └── archive/                    ← Historical project records
│
├── examples/                       ← Copy these to your project
│   ├── ACCESSIBILITY-template.md             ← Start here: copy this template
│   ├── BEYOND_AA_BEST_PRACTICES.md           ← WCAG AAA criteria and enhanced defaults
│   ├── A11Y_SHIFT_LEFT_WORKFLOW.yml          ← GitHub Actions workflow
│   ├── PRE_COMMIT_ACCESSIBILITY_SAMPLE.yaml  ← Pre-commit hooks
│   ├── TRUSTED_SOURCES.yaml                  ← Discovery/review registry (not a vetted list)
│   ├── repair-catalogue/                     ← Context-aware repair patterns, JSON, schemas, fixtures
│   ├── AUDIO_VIDEO_ACCESSIBILITY_BEST_PRACTICES.md ← Component guides
│   ├── ANCHOR_LINKS_ACCESSIBILITY_BEST_PRACTICES.md
│   ├── CI_CD_ACCESSIBILITY_BEST_PRACTICES.md
│   ├── COLOR_CONTRAST_ACCESSIBILITY_BEST_PRACTICES.md
│   ├── CONTENT_DESIGN_ACCESSIBILITY_BEST_PRACTICES.md
│   ├── SVG_ACCESSIBILITY_BEST_PRACTICES.md
│   ├── FORMS_ACCESSIBILITY_BEST_PRACTICES.md
│   ├── KEYBOARD_ACCESSIBILITY_BEST_PRACTICES.md
│   ├── LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES.md
│   ├── USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.md
│   ├── MANUAL_ACCESSIBILITY_TESTING_GUIDE.md
│   ├── MERMAID_ACCESSIBILITY_BEST_PRACTICES.md
│   ├── AXE_RULES_COVERAGE.md                 ← Automation reference
│   ├── SHIFT_LEFT_ACCESSIBILITY_AUTOMATION.md
│   └── README.md                             ← Examples index
│
├── .github/workflows/              ← This repo's automation (reference)
│   ├── link-check.yml              ← Weekly link validation
│   └── maintain-trusted-sources.yml ← Monthly TRUSTED_SOURCES maintenance
├── _layouts/                       ← Jekyll theme (for documentation site)
├── _config.yml                     ← Jekyll config (for documentation site)
├── assets/                         ← Site assets (for documentation site)
├── index.md                        ← Landing page (for documentation site)
├── prompt-generator.md             ← Interactive prompt builder
└── action-playbook.md              ← Practical workflow guide
```

**Key:**
- ✅ **Copy to your project**: `ACCESSIBILITY-template.md`, files in `examples/`
- 📖 **Read for guidance**: `README.md`, `AGENTS.md`, `CONTRIBUTING.md`, `COMPARISONS.md`
- 🛠️ **Jekyll/docs site**: `_layouts/`, `_config.yml`, `assets/`, `index.md`

---

## 🚀 Why this exists

Modern software is built by two groups: **Humans** and **AI Agents**. Currently, neither has a reliable place to look for a project's accessibility "Source of Truth."

1.  **For Users:** It provides transparency on what works, what doesn't, and how to report barriers.
2.  **For Maintainers:** It standardizes how a11y debt is tracked and how contributors are expected to code.
3.  **For AI Agents:** It provides explicit "System Instructions" for LLMs (like Copilot, Cursor, or GPT-4) to ensure they don't generate inaccessible code patterns.

---

## 🛠 The framework

An effective `ACCESSIBILITY.md` file acts as a **Living Commitment**, covering three core pillars:

### 1. Transparency and disclosure
* **Conformance Level:** Current WCAG status (e.g., 2.2 AA), the applicable Level AAA criteria you pursue as a stretch goal, and which criteria you have elevated to project requirements.
* **Known Gaps:** Honest disclosure of current barriers.
* **Assistive Tech:** Actively tested with.

### 2. Operational governance
* **Taxonomy:** Standardized labels for issues (e.g., `accessibility`, `color-contrast`).
* **Definition of Done:** Requirement that no PR is merged without passing a11y linting.
* **Severity Matrix:** How a11y bugs are prioritized compared to feature requests.
* **Upstream-first responsibility:** Determine where a barrier originates (local code, a shared component, or a dependency), contribute reusable corrections to the responsible project when viable, and track any temporary local fix until it is released, adopted, and verified. See [Upstream First](https://github.com/mgifford/upstream-first) and the [downstream divergence record](./examples/ACCESSIBILITY-template.md#temporary-downstream-divergence-record).

### 3. Automated guardrails (the AI bridge)
* **CI/CD Integration:** Links to workflows running `axe-core` or `Lighthouse`.
* **Baseline and enhanced results:** Keep required AA checks separate from enhanced (AAA) rule results, preserve incomplete results, and do not gate every aspirational finding ([Beyond AA](./examples/BEYOND_AA_BEST_PRACTICES.md), [CI/CD guidance](./examples/CI_CD_ACCESSIBILITY_BEST_PRACTICES.md)).
* **Axe Rules Coverage:** Explicit mapping of which rules are automated ([Example](./examples/AXE_RULES_COVERAGE.md)).
* **GitHub Accessibility Scanner:** AI-powered accessibility scans with issue creation via `github/accessibility-scanner` ([Integration Guide](./examples/GITHUB_ACCESSIBILITY_SCANNER_INTEGRATION.md)).
* **Shift-Left Prevention:** Stop accessibility regressions before merge with pre-commit hooks and CI gates ([Guide](./examples/SHIFT_LEFT_ACCESSIBILITY_AUTOMATION.md)).
* **Copy-Ready Samples:** Starter files for CI and local guardrails ([Workflow](./examples/A11Y_SHIFT_LEFT_WORKFLOW.yml), [pre-commit config](./examples/PRE_COMMIT_ACCESSIBILITY_SAMPLE.yaml)).
* **Trusted Source Registry:** Machine-readable discovery and review metadata for accessibility references, with authority, licensing, and AI-use fields ([YAML](./examples/TRUSTED_SOURCES.yaml); see the [human-readable guide](./TRUSTED_SOURCES.md)). Inclusion is not an endorsement or proof of authority. The registry also points to [wai-yaml-ld](https://github.com/mgifford/wai-yaml-ld) for structured WCAG/ARIA/ATAG standards data and the [CivicActions Open Requirements Library](https://github.com/CivicActions/open-practice/blob/main/open-requirements-library/accessibility.md) for procurement requirements.
* **Link Integrity Checks:** Scheduled and PR-time validation of documentation links ([Workflow](./.github/workflows/link-check.yml)).
* **Best Practice Reference:** Project-specific guidance for complex components like [CI/CD pipelines](./examples/CI_CD_ACCESSIBILITY_BEST_PRACTICES.md), [audio/video](./examples/AUDIO_VIDEO_ACCESSIBILITY_BEST_PRACTICES.md), [anchor links](./examples/ANCHOR_LINKS_ACCESSIBILITY_BEST_PRACTICES.md), [ARIA live regions](./examples/ARIA_LIVE_REGIONS_BEST_PRACTICES.md), [color contrast](./examples/COLOR_CONTRAST_ACCESSIBILITY_BEST_PRACTICES.md), [content design](./examples/CONTENT_DESIGN_ACCESSIBILITY_BEST_PRACTICES.md), [image alt text](./examples/IMAGE_ALT_TEXT_ACCESSIBILITY_BEST_PRACTICES.md), [SVGs](./examples/SVG_ACCESSIBILITY_BEST_PRACTICES.md), [Mermaid diagrams](./examples/MERMAID_ACCESSIBILITY_BEST_PRACTICES.md), [keyboard interactions](./examples/KEYBOARD_ACCESSIBILITY_BEST_PRACTICES.md), [light/dark modes](./examples/LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES.md), [navigation](./examples/NAVIGATION_ACCESSIBILITY_BEST_PRACTICES.md), [plain language](./examples/PLAIN_LANGUAGE_ACCESSIBILITY_BEST_PRACTICES.md), [tables](./examples/TABLES_ACCESSIBILITY_BEST_PRACTICES.md), [touch and pointer](./examples/TOUCH_POINTER_ACCESSIBILITY_BEST_PRACTICES.md), [user personalization](./examples/USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.md), [forms](./examples/FORMS_ACCESSIBILITY_BEST_PRACTICES.md), [maps](./examples/MAPS_ACCESSIBILITY_BEST_PRACTICES.md), [charts and graphs](./examples/CHARTS_GRAPHS_ACCESSIBILITY_BEST_PRACTICES.md), [tooltips](./examples/TOOLTIP_ACCESSIBILITY_BEST_PRACTICES.md), [print styles](./examples/PRINT_ACCESSIBILITY_BEST_PRACTICES.md), [digital quality (Opquast)](./examples/OPQUAST_DIGITAL_QUALITY_BEST_PRACTICES.md), [accessibility bug reporting](./examples/ACCESSIBILITY_BUG_REPORTING_BEST_PRACTICES.md), and [Copilot agent mode](./examples/COPILOT_AGENT_MODE_GUIDE.md).
* **Manual Testing Guide:** Comprehensive procedures for keyboard-only and screen reader testing, with step-by-step workflows for validating accessibility beyond automated tools ([Guide](./examples/MANUAL_ACCESSIBILITY_TESTING_GUIDE.md)).

---

## 📊 The "living metric" table
We recommend including a dynamic table in your file to track progress. This turns a static statement into a measurable pulse.

| Metric | Status / Source |
| :--- | :--- |
| **A11y Issue Health** | `Open: 12` / `Closed (Last 30d): 8` |
| **Automated Pass Rate** | `96%` (via GitHub Actions) |
| **CI/CD Enforcement** | 🛑 **Strict** (Build fails on a11y errors) |
| **Contributor Guide** | [Read the A11y Guide](./examples/CONTRIBUTING_A11Y.md) |

---

## 📖 How to adopt this in your project

This repository provides templates and guidance to help you implement `ACCESSIBILITY.md` in your own projects.

### Step 1: Add ACCESSIBILITY.md to your repository

**Option A: Start with the template**
1. Copy [ACCESSIBILITY-template.md](./examples/ACCESSIBILITY-template.md) to your repository root
2. Rename it to `ACCESSIBILITY.md`
3. Customize the sections to match your project's current state
4. Link it from your `README.md`

**Option B: Use the interactive prompt generator**
- Visit [prompt-generator.md](./prompt-generator.md) for a form-based tool
- Or use [examples/ACCESSIBILITY_PROMPT_STARTER.md](./examples/ACCESSIBILITY_PROMPT_STARTER.md) for guidance

**Option C: Bootstrap with a Copilot coding agent** *(recommended for maintainers rolling out ACCESSIBILITY.md at scale)*
1. Copy [examples/AGENT_BOOTSTRAP_WORKFLOW.yml](./examples/AGENT_BOOTSTRAP_WORKFLOW.yml) to `.github/workflows/` in your repository
2. Trigger it via **Actions → Bootstrap ACCESSIBILITY.md → Run workflow**
3. The Copilot coding agent analyses your repo, fills in the template, and opens a **draft PR** for human review
4. Review the draft PR, verify every `[ASSUMED: …]` annotation, and merge

> **Requires** a GitHub Copilot Individual, Business, or Enterprise subscription with the coding agent feature enabled.
> See [examples/COPILOT_BOOTSTRAP_AGENT_PROMPT.md](./examples/COPILOT_BOOTSTRAP_AGENT_PROMPT.md) for the full agent task description and permissions guide.

### Step 2: Set up GitHub workflows (CI/CD automation)

Copy the workflows that match your needs from the `examples/` directory:

**Basic setup:**
```bash
# Copy the main accessibility workflow
cp examples/A11Y_SHIFT_LEFT_WORKFLOW.yml .github/workflows/
```

**Additional workflows:**
- **Browser testing**: Copy `examples/BROWSER_TESTING_WORKFLOW.yml` for multi-browser a11y checks
- **Playwright and axe-core setup**: Give your coding agent the [sample setup prompt](./examples/PLAYWRIGHT_AXE_SETUP_PROMPT.md)
- **Link checking**: See `.github/workflows/link-check.yml` (already in this repo) as a reference

**Workflow features:**
- ✅ Runs axe-core accessibility tests on every PR
- ✅ Fails builds on critical accessibility issues
- ✅ Provides detailed reports for fixing issues

Learn more: [SHIFT_LEFT_ACCESSIBILITY_AUTOMATION.md](./examples/SHIFT_LEFT_ACCESSIBILITY_AUTOMATION.md)

### Step 3: Configure AI coding assistants

Help your AI tools (GitHub Copilot, Cursor, Claude, Codex, etc.) respect accessibility standards:

**For Cursor or similar tools:**
1. Copy [AGENTS.md](./AGENTS.md) to your repository root
2. Or create `.cursorrules` with instructions from AGENTS.md
3. Customize component-specific guides as needed

**For GitHub Copilot:**
- Add ACCESSIBILITY.md reference to your project documentation
- Copilot will automatically read it for context

**What AI agents get:**
- WCAG 2.2 AA baseline requirements, plus applicable AAA criteria to consider and implement by default where low risk
- Component-specific best practices (forms, SVGs, diagrams, keyboard, light/dark modes)
- Asset optimization guidelines
- Testing requirements

See the full guide: [AGENTS.md](./AGENTS.md)

### Step 4: Add pre-commit hooks (optional but recommended)

Catch accessibility issues before they're committed:

```bash
# Copy the pre-commit configuration
cp examples/PRE_COMMIT_ACCESSIBILITY_SAMPLE.yaml .pre-commit-config.yaml

# Install pre-commit (if not already installed)
pip install pre-commit

# Install the hooks
pre-commit install
```

### Step 5: Add component-specific best practices

Copy relevant guides to your project's documentation:

- **Repair and prevention**: [examples/repair-catalogue/README.md](./examples/repair-catalogue/README.md) — context-aware repair patterns, technology options, verification contracts, AAA opportunities, and machine-readable JSON
- **Accessibility bug reporting**: [examples/ACCESSIBILITY_BUG_REPORTING_BEST_PRACTICES.md](./examples/ACCESSIBILITY_BUG_REPORTING_BEST_PRACTICES.md)
- **Anchor links**: [examples/ANCHOR_LINKS_ACCESSIBILITY_BEST_PRACTICES.md](./examples/ANCHOR_LINKS_ACCESSIBILITY_BEST_PRACTICES.md)
- **Audio/Video**: [examples/AUDIO_VIDEO_ACCESSIBILITY_BEST_PRACTICES.md](./examples/AUDIO_VIDEO_ACCESSIBILITY_BEST_PRACTICES.md)
- **Charts and graphs**: [examples/CHARTS_GRAPHS_ACCESSIBILITY_BEST_PRACTICES.md](./examples/CHARTS_GRAPHS_ACCESSIBILITY_BEST_PRACTICES.md)
- **Beyond AA (WCAG AAA criteria, defaults and decisions)**: [examples/BEYOND_AA_BEST_PRACTICES.md](./examples/BEYOND_AA_BEST_PRACTICES.md)
- **Color contrast**: [examples/COLOR_CONTRAST_ACCESSIBILITY_BEST_PRACTICES.md](./examples/COLOR_CONTRAST_ACCESSIBILITY_BEST_PRACTICES.md)
- **CI/CD pipelines**: [examples/CI_CD_ACCESSIBILITY_BEST_PRACTICES.md](./examples/CI_CD_ACCESSIBILITY_BEST_PRACTICES.md)
- **Content Design**: [examples/CONTENT_DESIGN_ACCESSIBILITY_BEST_PRACTICES.md](./examples/CONTENT_DESIGN_ACCESSIBILITY_BEST_PRACTICES.md)
- **Forms**: [examples/FORMS_ACCESSIBILITY_BEST_PRACTICES.md](./examples/FORMS_ACCESSIBILITY_BEST_PRACTICES.md)
- **SVGs**: [examples/SVG_ACCESSIBILITY_BEST_PRACTICES.md](./examples/SVG_ACCESSIBILITY_BEST_PRACTICES.md)
- **Keyboard navigation**: [examples/KEYBOARD_ACCESSIBILITY_BEST_PRACTICES.md](./examples/KEYBOARD_ACCESSIBILITY_BEST_PRACTICES.md)
- **Light/Dark mode**: [examples/LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES.md](./examples/LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES.md)
- **Tooltips**: [examples/TOOLTIP_ACCESSIBILITY_BEST_PRACTICES.md](./examples/TOOLTIP_ACCESSIBILITY_BEST_PRACTICES.md)
- **User Personalization**: [examples/USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.md](./examples/USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.md)
- **Mermaid diagrams**: [examples/MERMAID_ACCESSIBILITY_BEST_PRACTICES.md](./examples/MERMAID_ACCESSIBILITY_BEST_PRACTICES.md)
- **Manual testing**: [examples/MANUAL_ACCESSIBILITY_TESTING_GUIDE.md](./examples/MANUAL_ACCESSIBILITY_TESTING_GUIDE.md)
- **Maps**: [examples/MAPS_ACCESSIBILITY_BEST_PRACTICES.md](./examples/MAPS_ACCESSIBILITY_BEST_PRACTICES.md)
- **Progressive enhancement**: [examples/PROGRESSIVE_ENHANCEMENT_BEST_PRACTICES.md](./examples/PROGRESSIVE_ENHANCEMENT_BEST_PRACTICES.md)
- **Digital quality (Opquast)**: [examples/OPQUAST_DIGITAL_QUALITY_BEST_PRACTICES.md](./examples/OPQUAST_DIGITAL_QUALITY_BEST_PRACTICES.md)

### Step 6: Reference trusted sources

Copy the accessibility source discovery and review registry.

```bash
cp examples/TRUSTED_SOURCES.yaml docs/
```

This provides:
- Machine-readable WCAG standards via [wai-yaml-ld](https://github.com/mgifford/wai-yaml-ld)
- Procurement requirements via [CivicActions Open Requirements Library](https://github.com/CivicActions/open-practice/blob/main/open-requirements-library/accessibility.md)
- Curated accessibility references for AI systems

### Resources for this repository

**Contributing to this project:**
* **[CONTRIBUTING.md](./CONTRIBUTING.md):** How to contribute, including accessibility accommodations
* **[ACCESSIBILITY.md](./ACCESSIBILITY.md):** This repository's own accessibility commitment
* **[SUSTAINABILITY.md](./SUSTAINABILITY.md):** Digital sustainability and AI usage policy
* **[BROWSER_SUPPORT.md](./BROWSER_SUPPORT.md):** Browser version support guarantees

**Building the documentation site:**
* **[INSTALL.txt](./INSTALL.txt):** Local setup and Jekyll build instructions

**Reference materials:**
* **[action-playbook.md](./action-playbook.md):** Practical workflow guide for teams
* **[examples/README.md](./examples/README.md):** Complete index of all examples

---

## 🔄 Automated quality maintenance

### TRUSTED_SOURCES.yaml monthly maintenance

The [TRUSTED_SOURCES.yaml](./examples/TRUSTED_SOURCES.yaml) file is automatically maintained via a [monthly GitHub Action](./.github/workflows/maintain-trusted-sources.yml) that:

- **Validates URLs**: Checks for 404 errors with a two-strike removal policy
  - First 404 → marked as "not active"
  - Second 404 → removed from the list
- **Enriches metadata**: Automatically fills in missing owner, license, and freshness information
- **Quality checks**: Validates YAML structure and ensures data consistency
- **Creates PRs**: All changes are reviewed by maintainers before merging

This ensures the trusted resources list remains high-quality and up-to-date without manual maintenance overhead.

📖 **[Full maintenance documentation](./.github/TRUSTED_SOURCES_MAINTENANCE.md)**

---

## 🤖 AI agent integration

To ensure your AI coding assistant respects your accessibility standards, add this to your `.cursorrules`, `AGENTS.md`, or system prompt:

> *"Before modifying or creating UI components, read `ACCESSIBILITY.md`. Identify the technologies and components already in use, prefer native and existing solutions, and consult the accessibility repair catalogue before generating a new implementation. Meeting WCAG 2.2 AA is the baseline: also identify applicable AAA criteria and implement practical, low-risk enhancements such as 7:1 contrast, 44-pixel targets, and unobscured focus. Preserve existing accessibility strengths, follow the component-specific best practices in the examples directory, and report any significant trade-offs. Do not claim conformance. Optimize assets and use AI judiciously."*

For a comprehensive guide on AI agent instructions for this project, see [AGENTS.md](./AGENTS.md).

### Machine-readable standards for AI

For LLMs to provide more accurate, standards-grounded accessibility guidance, consider using [**wai-yaml-ld**](https://github.com/mgifford/wai-yaml-ld) as a structured source of truth. This repository provides machine-readable YAML/JSON-LD artifacts of W3C WAI standards (WCAG, ATAG, UAAG, ARIA, HTML, CSS) that help AI agents:
* Map implementation choices to specific standards relationships
* Separate normative vs informative references
* Produce auditable, standards-aligned recommendations
* Explain the reasoning behind accessibility advice

The [repair catalogue](./examples/repair-catalogue/README.md) adds a stable,
static JSON contract for curated repair patterns and a deterministic retrieval
reference implementation. It is usable without an LLM or an MCP server.

### Research: AI and digital accessibility

For a broad view of where AI intersects with accessibility research, Robert Dodd's analysis of 137 academic papers is a useful starting point:

> **[The Current State of Digital Accessibility Research and AI: What 137 Papers Tell Us](https://www.linkedin.com/pulse/current-state-digital-accessibility-research-ai-what-137-robert-dodd-qb7ie)** — Robert Dodd surveys the academic literature to map research trends, gaps, and opportunities where AI tools are being applied to digital accessibility.

---

## 🧩 AI Agent Skills

The [examples index](./examples/README.md) points to the canonical human-readable
guidance, rationale, standards references, implementation examples and testing
methods. Keep this knowledge available to people regardless of what a model
already knows; no skill installation or AI tool is required.

The companion [accessibility-skills](https://github.com/mgifford/accessibility-skills#available-skills)
repository maintains portable, task-specific skills. Follow the
[agent discovery and authorization process](./AGENTS.md#cross-repository-synchronization)
and the companion's [installation options](https://github.com/mgifford/accessibility-skills#how-to-install-skills).
There are no prebuilt `.skill` archives. If skills are unavailable, the
[topic guides](./examples/README.md) are usable directly, including the
[cross-cutting preference guidance](./examples/README.md#cross-cutting-preference-guidance).

### Agent evaluation corpus

The evaluation prompts, reference fixtures, model adapters, and rendered checks
live with the skills in
[accessibility-skills](https://github.com/mgifford/accessibility-skills/tree/main/evals)
so they stay versioned together. Start with the
[evaluation guide](https://github.com/mgifford/accessibility-skills/blob/main/docs/EVALUATING_AGENT_ACCESSIBILITY.md)
and the [page-level rendered cases](https://github.com/mgifford/accessibility-skills/blob/main/docs/PAGE_EVALS.md).

The corpus is exploratory. It combines deterministic reference checks, rendered
Chromium and axe-core checks, and optional recorded model runs. It is not a model
ranking, a WCAG conformance result, or evidence that a skill improves outcomes
without a recorded comparison. This repository links to the corpus and does not
copy its cases or maintain a parallel evaluation set.

The [shared operating model](https://github.com/mgifford/accessibility-skills/blob/main/docs/OPERATING_MODEL.md)
defines the reviewed loop in both directions. Agent performance evidence stays
with the skills; implementation, native OS, browser, assistive technology and
participant evidence about this repository's reference examples belongs here.
An actual product retains its own evaluation evidence. Reproducible,
transferable accessibility discoveries may be proposed back to the appropriate
guide in a reviewed PR, with linked provenance, licensing, methods and
limitations. Raw model logs and scores are not copied upstream.

---

## 🤖 AI Disclosure

This section documents which AI tools have been used in the development and maintenance of this repository, and in what capacity. Per this project's [AGENTS.md](./AGENTS.md) and [SUSTAINABILITY.md](./SUSTAINABILITY.md), AI usage must be disclosed transparently.

> This project is a **documentation and template repository**. No AI runs at runtime when users read or adopt these files, and no browser-based AI is embedded in the project itself.

### LLMs used to build this project

| Tool | Provider | Used for |
|------|----------|----------|
| **GitHub Copilot Coding Agent** | GitHub / Microsoft (Claude models via Anthropic) | Creating and maintaining documentation files, adding best-practice guides, refactoring content, managing pull requests, and performing repository maintenance tasks |
| **GitHub Copilot Coding Agent (GPT-5.4 mini)** | GitHub Copilot / OpenAI | Updating the CI/CD accessibility example to match the upstream `accessibility-skills` CI/CD skill and validating the resulting diff |
| **DeepSeek Harness (deepseek-flash)** | DeepSeek | Drafting the Beyond AA policy and guide, updating topic guides and agent instructions, improving the published site, and running link, axe-core, Playwright and Jekyll validation. All changes reviewed by a human before merge |
| **Claude Code** | Anthropic (Claude) | Repairing broken site and Mermaid links, extending the local link checker, linking the companion standards, and hardening GitHub Actions settings |
| **ChatGPT** | OpenAI | Drafting the Phase 0 operating model, Phase 1 skill routing and canonical source inventory, the versioned release workflow, clarification of the contrast preference policy, the Phase 2 canonical preservation inventory, and the Phase 3 preservation disposition; changes submitted for maintainer review |

### Notes

- **Runtime AI**: None. This is a static documentation project; no AI is invoked when users read or use the files.
- **Browser-based AI**: None. No client-side or browser-based AI features are embedded in this project.
- **Human oversight**: All AI-generated content is reviewed by the repository maintainer before merging. The warning at the top of this file notes: *"Most of the content on this site was generated with AI assistance and has not yet been fully validated in real-world conditions."*

### How to update this disclosure

If you use an AI tool when contributing to this repository, please add or update the entry in the table above in your pull request. See [AGENTS.md](./AGENTS.md) for the full instruction.

---

## 🤝 Contributing

We are looking for feedback on the taxonomy and automation workflows. 
* **Read the guide:** See [CONTRIBUTING.md](./CONTRIBUTING.md).
* **Found a gap?** Open an issue.
* **Have a better workflow?** Send a PR.
* **Using this?** Let us know so we can add you to the "Adopters" list.

## Related Projects

These are complementary resources, not equivalents or endorsements. See
[COMPARISONS.md](./COMPARISONS.md) for scope, licensing, and limitations.

- [Microsoft Accessibility Considerations Toolkit](https://github.com/microsoft/Microsoft-Accessibility/tree/main/Accessibility-Considerations-Toolkit) — research-informed access considerations and evaluation methodology organized around EN 301 549 Functional Performance Statements; not a WCAG compliance tool or a representation of disabled people
- [Mike Mai's Agent Skills](https://github.com/mikemai2awesome/agent-skills)
- [Intopia's Web Accessibility Skill](https://github.com/Intopia/intopia-web-accessibility-skill/)
- [A11y Spec-First Coding](https://github.com/LaurenceRLewis/a11y-spec-first-skill)
- [A11y Skills Collection](https://github.com/mgifford/accessibility-skills) - Paired version of this one.
- [A11y.md](https://github.com/fecarrico/A11Y.md)
- [iOS Agent Skill]( https://github.com/dadederk/iOS-Accessibility-Agent-Skill)
- [Accessibility Agents](https://github.com/Community-Access/accessibility-agents)
- [Awesome Copilot A11y Instructions](https://github.com/github/awesome-copilot/blob/main/instructions/a11y.instructions.md)
- [AccessLint skills](https://github.com/AccessLint/skills)
- [Upstream First](https://github.com/mgifford/upstream-first) - agent skills for deciding whether a fix belongs locally, upstream, or in an existing dependency
- [Open Scans](https://github.com/mgifford/open-scans) - testing execution, findings, and evidence collection; the repair catalogue does not replace it
- [WCAG Spine](https://github.com/mgifford/wcag-spine) - relationships between requirements, rules, and techniques; the catalogue publishes compatible relationship data but does not modify it

## Cross-repository synchronization

`examples/` in this repository is the canonical source for the topic guides.
[accessibility-skills](https://github.com/mgifford/accessibility-skills)
contains concise derivatives. Each skill records its canonical source and sync
status in `skills/<name>/SYNC.md`; shared finding terminology, schemas, and
fingerprints are tracked in `VOCABULARY_SYNC.md`.

The deterministic sync engine lives in
[`accessibility-skills/scripts/sync-check.sh`](https://github.com/mgifford/accessibility-skills/blob/main/scripts/sync-check.sh).
This repository's
[sync workflow](./.github/workflows/sync-check-accessibility-skills.yml) checks
out that repository and runs the same engine against this checkout. It reports
drift; it does not rewrite skill content or mark a skill synchronized. The
skills repository owns the actionable drift issue so the same finding is not
filed in both repositories.

A skill is a distillation, not a copy. A changed canonical guide requires a
reviewed decision (update, no update needed, intentional divergence, or
deferred) before the skill's metadata is advanced.

The repair catalogue is not automatically synchronized into
`accessibility-skills`, Open Scans, or WCAG Spine. Recommended downstream
integration work is documented in
[examples/repair-catalogue/governance.md](./examples/repair-catalogue/governance.md#downstream-synchronization)
and requires separate, reviewed changes in those repositories.

### Local development

The skills repository provides a local-first CLI that discovers this checkout
from an explicit path, `ACCESSIBILITY_MD_DIR`, `sync.config.yaml`, or a sibling
directory:

```bash
cd ../accessibility-skills
npm run sync:status
npm run sync:diff -- --skill forms
npm run sync:review -- --skill forms --decision no-update --note "No material change"
npm run sync:validate
npm run sync:report -- --output sync-report.md
```

No model, network request, GitHub credential, or monorepo is required. See
[SYNC_WORKFLOW.md](https://github.com/mgifford/accessibility-skills/blob/main/docs/SYNC_WORKFLOW.md)
for discovery precedence, statuses, review decisions, and PR order. The
optional agent prompt is
[UPDATE_SKILL_FROM_CANONICAL.md](https://github.com/mgifford/accessibility-skills/blob/main/prompts/UPDATE_SKILL_FROM_CANONICAL.md).

## 📄 License

This project is licensed under the [MIT License](./LICENSE).
