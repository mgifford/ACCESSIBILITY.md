---
title: ACCESSIBILITY.md
full_width: true
---

<header class="hero">
  <div class="wrap hero-grid">
    <div>
      <h1>ACCESSIBILITY.md</h1>
      <p class="lede">
        A simple, open format for documenting a project’s accessibility posture,
        automation, and contributor expectations.
      </p>
      <p class="lede">
        Think of ACCESSIBILITY.md as a <strong>README for accessibility</strong>:
        a predictable place for humans and AI coding agents to find your a11y
        standards.
      </p>
      <p class="lede">
        <strong>WCAG 2.2 AA is the baseline. Enhanced accessibility is the
        preferred direction.</strong>
      </p>
      <div class="cta-row">
        <a class="button primary" href="#framework">Explore Framework</a>
        <a class="button secondary" href="./examples/BEYOND_AA_BEST_PRACTICES.html">Go Beyond AA</a>
        <a class="button secondary" href="https://github.com/mgifford/ACCESSIBILITY.md">View on GitHub</a>
      </div>
    </div>
    <aside class="code-card" aria-label="Simple sample ACCESSIBILITY.md snippet">
      <h2>Simple Sample ACCESSIBILITY.md</h2>
      <p><a href="./examples/ACCESSIBILITY-template.md">See full ACCESSIBILITY-template.md</a></p>
      <pre tabindex="0"><code># ACCESSIBILITY.md

## Accessibility Target

- Baseline: WCAG 2.2 Level AA.
- Stretch goal: Applicable WCAG 2.2 Level AAA criteria.
- Prefer enhanced accessibility by default.
- Targeting a standard does not establish conformance.

## Contributor Expectations

- Implement practical accessibility enhancements beyond AA.
- Preserve existing accessibility strengths.
- Consider the needs of people with disabilities throughout development.
- Document significant barriers and deferred improvements.

## CI Guardrails

- Run automated accessibility checks.
- Block confirmed regressions according to project policy.
- Report AAA improvement opportunities separately.
- Do not treat automated results as conformance claims.

## Definition of Done

- Relevant accessibility requirements have been evaluated.
- Applicable AAA opportunities have been considered.
- Practical enhancements have been implemented.
- Relevant keyboard and assistive technology checks are complete.
- Remaining barriers and testing limitations are documented.</code></pre>
    </aside>
  </div>
</header>

<section class="notice-experimental" aria-label="Experimental status notice">
  <div class="wrap">
    <p class="notice-heading">⚠️ Experimental — Validate Before Use</p>
    <p>
      This project is <strong>still experimental</strong>. Most of the content on this site was generated with AI assistance
      and <strong>has not yet been fully validated in real-world conditions</strong>.
      Impacts may vary significantly depending on where and how it is implemented.
    </p>
    <p>
      <strong>Do not expect that simply adding an <code>ACCESSIBILITY.md</code> file will make your digital tool accessible.</strong>
      What it <em>can</em> do is signal to developers that accessibility matters, and make explicit what your development
      processes are and how they affect accessibility.
    </p>
    <p>
      People with direct experience conducting studies on the accessibility impact and cost implications of
      AI-assisted workflows should be involved before drawing conclusions from this work.
    </p>
    <p>
      <strong>Please share your experience</strong> — positive or negative — in the
      <a href="https://github.com/mgifford/ACCESSIBILITY.md/issues">issue queue</a>.
      Include links and references so claims can be examined and discussed by the community.
    </p>
  </div>
</section>

<section id="why">
  <div class="wrap">
    <h2>Why ACCESSIBILITY.md?</h2>
    <div class="prose">
      <p>
        README files are for broad project onboarding. ACCESSIBILITY.md adds a
        dedicated layer for accessibility status, known gaps, and enforcement
        workflows.
      </p>
      <p>
        Keeping this guidance explicit improves transparency for users, clarity
        for maintainers, and reliability for AI coding agents.
      </p>
      <p>
        ACCESSIBILITY.md works on its own, and alongside two companion standards:
      </p>
      <ul>
        <li><a href="https://mgifford.github.io/SUSTAINABILITY.md/">SUSTAINABILITY.md</a>: environmental and compute-efficiency constraints.</li>
        <li><a href="https://mgifford.github.io/STYLES.md/">STYLES.md</a>: voice, design tokens, and style rules for people and AI agents.</li>
      </ul>
    </div>
  </div>
</section>

<section id="repair">
  <div class="wrap">
    <h2>Prevent and repair accessibility barriers</h2>
    <div class="prose">
      <p>
        The <a href="./examples/repair-catalogue/README.html">Accessibility Repair Catalogue</a>
        connects a user barrier to WCAG 2.2 requirements, detection methods,
        established repair options for the technology already in use, verification
        procedures, and applicable AAA opportunities.
      </p>
      <p>
        <strong>Do not generate a new accessibility solution when a suitable,
        established solution already exists.</strong>
      </p>
      <p>
        <a class="button primary" href="./examples/repair-catalogue/browse.html">Browse repair patterns</a>
        <a class="button secondary" href="./examples/repair-catalogue/technology-context.html">Describe your technology context</a>
      </p>
    </div>
  </div>
</section>

<section id="structure">
  <div class="wrap">
    <h2>Repository Structure</h2>
    <div class="prose">
      <p>This repository is organized to help you quickly find what to adopt vs. what to reference:</p>
      <pre class="structure-code"><code class="language-plaintext">[Repository Root]
├── ACCESSIBILITY-template.md       ← Start here: customise for your project
├── AGENTS.md                       ← AI agent instructions
│
├── examples/                       ← Reference and adapt for your project
│   ├── BEYOND_AA_BEST_PRACTICES.md ← WCAG AAA criteria and enhanced defaults
│   ├── A11Y_SHIFT_LEFT_WORKFLOW.yml
│   ├── PRE_COMMIT_ACCESSIBILITY_SAMPLE.yaml
│   ├── TRUSTED_SOURCES.yaml
│   ├── repair-catalogue/          ← Repair patterns, JSON, schemas, fixtures
│   ├── Component best practices (SVG, forms, keyboard, diagrams)
│   └── Automation guides (axe-core, shift-left testing)
│
├── .github/workflows/              ← This repo's automation (reference)
├── _layouts/, _config.yml          ← Jekyll site (for documentation)
└── README.md                       ← Complete adoption guide</code></pre>
      <p>
        <a href="./examples/BEYOND_AA_BEST_PRACTICES.html"><strong>Beyond AA: Accessibility Best Practices</strong></a>
        explains how to implement applicable WCAG AAA criteria, preserve
        enhanced accessibility, and improve user experiences beyond minimum
        compliance.
      </p>
      <p>
        <strong>Key:</strong><br>
        📋 Reference and adapt: <code>ACCESSIBILITY-template.md</code>, files in <code>examples/</code><br>
        🤖 Discover relevant agent skills: see <a href="https://github.com/mgifford/accessibility-skills#available-skills">accessibility-skills</a><br>
        📖 Read for guidance: <code>README.md</code>, <code>AGENTS.md</code>, <code>CONTRIBUTING.md</code><br>
        🛠️ Jekyll/docs site: <code>_layouts/</code>, <code>_config.yml</code>, <code>assets/</code>, <code>index.md</code>
      </p>
    </div>
  </div>
</section>

<section id="framework">
  <div class="wrap">
    <h2>The Framework</h2>
    <div class="cards">
      <article class="card">
        <h3>Transparency &amp; Disclosure</h3>
        <p>
          Publish conformance level, assistive tech coverage, and known barriers.
        </p>
      </article>
      <article class="card">
        <h3>Operational Governance</h3>
        <p>
          Define issue taxonomy, severity triage, and accessibility Definition of
          Done. Decide whether a barrier's fix belongs locally or upstream with
          <a href="https://github.com/mgifford/upstream-first">Upstream First</a>,
          and track any temporary local fix until it is released and verified.
        </p>
      </article>
      <article class="card">
        <h3>Automated Guardrails</h3>
        <p>
          Enforce checks in CI and pre-commit workflows with documented rule
          coverage.
        </p>
      </article>
    </div>
    <div class="prose">
      <p>
        The AA target is a floor. Applicable WCAG AAA criteria are an explicit
        stretch goal: 7:1 text contrast when the user prefers more contrast,
        44-pixel pointer targets,
        unobscured focus, meaningful links and headings, and user-controlled
        motion by default. Individual AAA criteria can be elevated to project
        requirements, but satisfying some of them is not Level AAA conformance.
      </p>
      <p>
        <a href="./examples/BEYOND_AA_BEST_PRACTICES.html"><strong>Read the Beyond AA guide</strong></a>
        for the full set of 31 criteria, practical implementation defaults,
        contextual decisions, exceptions, and testing approaches.
      </p>
    </div>
  </div>
</section>

<section id="examples">
  <div class="wrap">
      <h2>Reference Examples</h2>

      <h3>Repair and Prevention</h3>
      <div class="cards">
      <a class="card" href="./examples/repair-catalogue/README.html">
        <article>
          <h3>Accessibility Repair Catalogue</h3>
          <p>Ten reviewed repair patterns with WCAG mappings, detection methods, technology-specific options, verification contracts, AAA opportunities, and machine-readable JSON</p>
        </article>
      </a>
      </div>

      <h3>Enhanced Accessibility</h3>
      <div class="cards">
      <a class="card" href="./examples/BEYOND_AA_BEST_PRACTICES.html">
        <article>
          <h3>Beyond AA: Accessibility Best Practices</h3>
          <p>Implement applicable WCAG 2.2 AAA criteria, preserve enhanced accessibility, and improve user experiences beyond minimum compliance</p>
        </article>
      </a>
      </div>

      <h3>Testing and Automation</h3>
      <div class="cards">
      <a class="card" href="./examples/CI_CD_ACCESSIBILITY_BEST_PRACTICES.html">
        <article>
          <h3>CI/CD Accessibility Best Practices</h3>
          <p>GitHub Actions, GitLab CI, Playwright, axe-core, Lighthouse CI, and AccessLint integration patterns for accessibility automation</p>
        </article>
      </a>
      <a class="card" href="./examples/PLAYWRIGHT_AXE_SETUP_PROMPT.html">
        <article>
          <h3>Playwright and axe-core Setup Prompt</h3>
          <p>Sample prompt for a coding agent to set up checks for WCAG 2.2 A and AA, axe-core best practices, and AAA contrast with prefers-contrast</p>
        </article>
      </a>
      <a class="card" href="./examples/AXE_RULES_COVERAGE.html">
        <article>
          <h3>Axe Rule Coverage</h3>
          <p>Complete reference of axe-core accessibility rules, categories, and WCAG mappings</p>
        </article>
      </a>
      <a class="card" href="./examples/SHIFT_LEFT_ACCESSIBILITY_AUTOMATION.html">
        <article>
          <h3>Shift-left Automation</h3>
          <p>Move accessibility testing earlier in your development workflow to catch issues sooner</p>
        </article>
      </a>
      <a class="card" href="./examples/MANUAL_ACCESSIBILITY_TESTING_GUIDE.html">
        <article>
          <h3>Manual Accessibility Testing Guide</h3>
          <p>Screen reader, keyboard, visual, Reflow, and focus testing techniques with step-by-step checklists</p>
        </article>
      </a>
      <a class="card" href="./examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.html">
        <article>
          <h3>Behavioral Accessibility Automation</h3>
          <p>Reusable, tested Playwright checks for Reflow risk and Focus Visible, with CI integration and result schemas</p>
        </article>
      </a>
      <a class="card" href="./examples/ACCESSIBILITY_BUG_REPORTING_BEST_PRACTICES.html">
        <article>
          <h3>Accessibility Bug Reporting Best Practices</h3>
          <p>Structured templates, JSON schema, and guidance for writing reproducible accessibility bug reports</p>
        </article>
      </a>
      </div>

      <h3>Content and Media</h3>
      <div class="cards">
      <a class="card" href="./examples/CONTENT_DESIGN_ACCESSIBILITY_BEST_PRACTICES.html">
        <article>
          <h3>Content Design Accessibility Best Practices</h3>
          <p>Plain language, page structure, readability, and content style guidance aligned with accessibility goals</p>
        </article>
      </a>
      <a class="card" href="./examples/PLAIN_LANGUAGE_ACCESSIBILITY_BEST_PRACTICES.html">
        <article>
          <h3>Plain Language Accessibility Best Practices</h3>
          <p>Sentence length, active voice, reading level targets, and structure-first writing for cognitive accessibility</p>
        </article>
      </a>
      <a class="card" href="./examples/IMAGE_ALT_TEXT_ACCESSIBILITY_BEST_PRACTICES.html">
        <article>
          <h3>Image Alt Text Accessibility Best Practices</h3>
          <p>Alt text decision tree, decorative vs. informative images, and complex image descriptions</p>
        </article>
      </a>
      <a class="card" href="./examples/AUDIO_VIDEO_ACCESSIBILITY_BEST_PRACTICES.html">
        <article>
          <h3>Audio/Video Accessibility Best Practices</h3>
          <p>Captions, transcripts, audio descriptions, and accessible media player implementation</p>
        </article>
      </a>
      <a class="card" href="./examples/SVG_ACCESSIBILITY_BEST_PRACTICES.html">
        <article>
          <h3>SVG Accessibility Best Practices</h3>
          <p>Accessible naming, decorative SVG, structured alternatives, and transformation safety</p>
        </article>
      </a>
      <a class="card" href="./examples/TABLES_ACCESSIBILITY_BEST_PRACTICES.html">
        <article>
          <h3>Tables Accessibility Best Practices</h3>
          <p>Semantic table markup, responsive patterns, sortable columns, and layout-table remediation</p>
        </article>
      </a>
      </div>

      <h3>Interaction and Navigation</h3>
      <div class="cards">
      <a class="card" href="./examples/KEYBOARD_ACCESSIBILITY_BEST_PRACTICES.html">
        <article>
          <h3>Keyboard Accessibility Best Practices</h3>
          <p>Keyboard interaction patterns, focus management, and roving tabindex for composite widgets</p>
        </article>
      </a>
      <a class="card" href="./examples/NAVIGATION_ACCESSIBILITY_BEST_PRACTICES.html">
        <article>
          <h3>Navigation Accessibility Best Practices</h3>
          <p>Landmark structure, skip links, aria-current, disclosure dropdowns, and breadcrumbs</p>
        </article>
      </a>
      <a class="card" href="./examples/ANCHOR_LINKS_ACCESSIBILITY_BEST_PRACTICES.html">
        <article>
          <h3>Anchor Links Accessibility Best Practices</h3>
          <p>Descriptive link text, focus management, skip links, and smooth-scroll animation with prefers-reduced-motion</p>
        </article>
      </a>
      <a class="card" href="./examples/FORMS_ACCESSIBILITY_BEST_PRACTICES.html">
        <article>
          <h3>Forms Accessibility Best Practices</h3>
          <p>Labels, fieldsets, validation, error association, and accessible form patterns</p>
        </article>
      </a>
      <a class="card" href="./examples/TOOLTIP_ACCESSIBILITY_BEST_PRACTICES.html">
        <article>
          <h3>Tooltip Accessibility Best Practices</h3>
          <p>ARIA tooltip pattern, keyboard interaction, and WCAG 1.4.13 compliance</p>
        </article>
      </a>
      <a class="card" href="./examples/ARIA_LIVE_REGIONS_BEST_PRACTICES.html">
        <article>
          <h3>ARIA Live Regions Best Practices</h3>
          <p>Polite vs assertive announcements, role="status" and role="alert" patterns, and framework timing</p>
        </article>
      </a>
      <a class="card" href="./examples/TOUCH_POINTER_ACCESSIBILITY_BEST_PRACTICES.html">
        <article>
          <h3>Touch and Pointer Accessibility Best Practices</h3>
          <p>Target size minimums, pointer cancellation, drag alternatives, and WCAG 2.5.x criteria</p>
        </article>
      </a>
      <a class="card" href="./examples/SPEECH_RECOGNITION_ACCESSIBILITY_BEST_PRACTICES.html">
        <article>
          <h3>Speech Recognition Accessibility Best Practices</h3>
          <p>WCAG 2.5.3 Label in Name, visible-accessible name alignment, and voice command testing</p>
        </article>
      </a>
      </div>

      <h3>Visual Design</h3>
      <div class="cards">
      <a class="card" href="./examples/COLOR_CONTRAST_ACCESSIBILITY_BEST_PRACTICES.html">
        <article>
          <h3>Color Contrast Accessibility Best Practices</h3>
          <p>WCAG 2.2 AA contrast requirements, APCA introduction, forced-colors mode, and CSS patterns</p>
        </article>
      </a>
      <a class="card" href="./examples/LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES.html">
        <article>
          <h3>Light/Dark Mode Best Practices</h3>
          <p>Color scheme support, contrast requirements, and system preference integration</p>
        </article>
      </a>
      <a class="card" href="./examples/USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.html">
        <article>
          <h3>User Personalization Best Practices</h3>
          <p>User preference controls, CSS media queries, and avoiding accessibility overlays</p>
        </article>
      </a>
      <a class="card" href="./examples/PRINT_ACCESSIBILITY_BEST_PRACTICES.html">
        <article>
          <h3>Print-Friendly Style Sheets Best Practices</h3>
          <p>CSS print media queries, page break control, link URL disclosure, and typography for paper</p>
        </article>
      </a>
      <a class="card" href="./examples/MODERN_CSS_THEME_ARCHITECTURE.html">
        <article>
          <h3>Modern CSS Theme Architecture</h3>
          <p>Semantic design tokens, browser-native features, and progressive enhancement for accessible theme systems</p>
        </article>
      </a>
      </div>

      <h3>Data Visualization</h3>
      <div class="cards">
      <a class="card" href="./examples/CHARTS_GRAPHS_ACCESSIBILITY_BEST_PRACTICES.html">
        <article>
          <h3>Charts and Graphs Accessibility Best Practices</h3>
          <p>Accessible charts, text alternatives, color-independent encoding, and keyboard-navigable visualizations</p>
        </article>
      </a>
      <a class="card" href="./examples/MAPS_ACCESSIBILITY_BEST_PRACTICES.html">
        <article>
          <h3>Maps Accessibility Best Practices</h3>
          <p>Accessible static and interactive maps, keyboard-operable controls, and indoor wayfinding</p>
        </article>
      </a>
      <a class="card" href="./examples/MERMAID_ACCESSIBILITY_BEST_PRACTICES.html">
        <article>
          <h3>Mermaid Accessibility Best Practices</h3>
          <p>accTitle, accDescr, structured alternatives, and transformation safety for diagrams</p>
        </article>
      </a>
      </div>

      <h3>Progressive Enhancement and Quality</h3>
      <div class="cards">
      <a class="card" href="./examples/PROGRESSIVE_ENHANCEMENT_BEST_PRACTICES.html">
        <article>
          <h3>Progressive Enhancement Best Practices</h3>
          <p>Build accessible, resilient web experiences starting from a solid HTML foundation</p>
        </article>
      </a>
      <a class="card" href="./examples/OPQUAST_DIGITAL_QUALITY_BEST_PRACTICES.html">
        <article>
          <h3>Opquast Digital Quality Best Practices</h3>
          <p>245 rules across 14 categories covering accessibility, security, performance, privacy, and web quality</p>
        </article>
      </a>
      </div>

      <h3>Resources</h3>
      <div class="cards">
      <article class="card">
        <h3><a href="./examples/TRUSTED_SOURCES.yaml">Trusted Sources Registry</a></h3>
        <p>Machine-readable source metadata for discovery and review, with <a href="https://github.com/mgifford/ACCESSIBILITY.md/blob/main/.github/TRUSTED_SOURCES_MAINTENANCE.md">automated monthly maintenance</a></p>
        <p>Includes <a href="https://github.com/mgifford/wai-yaml-ld">wai-yaml-ld</a> for machine-readable WCAG standards</p>
      </article>
      <a class="card" href="./examples/README.html">
        <article>
          <h3>Examples Index</h3>
          <p>Browse all accessibility best practice guides and examples in this repository</p>
        </article>
      </a>
      <a class="card" href="./BROWSER_SUPPORT.html">
        <article>
          <h3>Browser Support Policy</h3>
          <p>Evidence-based browser and assistive technology support matrix</p>
        </article>
      </a>
      </div>
  </div>
</section>

<section id="skills">
  <div class="wrap">
    <h2>Skills</h2>
    <div class="prose">
      <p>
        Human-readable guidance and examples remain here. No AI tool is required
        to use them. The companion repository
        <a href="https://github.com/mgifford/accessibility-skills#available-skills"><strong>accessibility-skills</strong></a>
        provides task-specific agent skills. Check project instructions and existing skills,
        and follow the <a href="https://github.com/mgifford/accessibility-skills#how-to-install-skills">installation options</a>
        only when authorized to install or activate new skills. If skills are unavailable,
        use the local and canonical guidance.
      </p>
      <p>
        The <a href="https://github.com/mgifford/accessibility-skills/blob/main/docs/OPERATING_MODEL.md">shared operating model</a>
        keeps agent evaluation evidence with the skills, and allows verified, transferable
        accessibility findings to inform these guides through reviewed changes.
      </p>
      <p>
        For deciding whether a fix belongs locally, in an installed capability, or
        upstream, see <a href="https://github.com/mgifford/upstream-first"><strong>Upstream First</strong></a>.
      </p>
    </div>
  </div>
</section>

<section id="adopt">
  <div class="wrap">
    <h2>How to Adopt</h2>
    <div class="prose">
      <p>Follow these steps to implement ACCESSIBILITY.md in your project:</p>
    </div>
    <div class="steps">
      <article class="step">
        <h3>1. Start with the Template</h3>
        <p>Begin with <a href="./examples/ACCESSIBILITY-template.md">ACCESSIBILITY-template.md</a>, customise it for your project, and place it at your repository root. Link it from your README.</p>
      </article>
      <article class="step">
        <h3>2. Set Up GitHub Workflows</h3>
        <p>
          Reference workflows from the <a href="./examples/README.html">examples/</a> directory. Test them in a branch or disposable repository before making them required. <code>A11Y_SHIFT_LEFT_WORKFLOW.yml</code> is an experimental reference — review and adapt it for your project.
        </p>
      </article>
      <article class="step">
        <h3>3. Configure AI Agents</h3>
        <p>
          Use <a href="./AGENTS.md">AGENTS.md</a> or equivalent project-level instructions.
          Check existing skills and select the relevant ones from
          <a href="https://github.com/mgifford/accessibility-skills#how-to-install-skills">accessibility-skills</a> when authorized.
          You can use the canonical guidance without installing skills.
        </p>
      </article>
      <article class="step">
        <h3>4. Add Pre-Commit Hooks</h3>
        <p>
          Reference <code>PRE_COMMIT_ACCESSIBILITY_SAMPLE.yaml</code> as a starting point. It is a minimal placeholder — review and adapt it for your project before use.
        </p>
      </article>
      <article class="step">
        <h3>5. Reference Component Guides</h3>
        <p>
          Adapt the best practice guides for forms, SVGs, keyboard navigation, light/dark mode, user personalization, and diagrams from the examples directory to your project's needs. Use the <a href="./examples/BEYOND_AA_BEST_PRACTICES.html">Beyond AA guide</a> to identify applicable Level AAA improvements rather than stopping at the AA minimum.
        </p>
      </article>
      <article class="step">
        <h3>6. Keep it Living</h3>
        <p>Update ACCESSIBILITY.md as your project evolves. Track metrics, document gaps, and maintain your commitment to accessibility.</p>
      </article>
    </div>
    <div class="prose steps-footer">
      <p><strong>For detailed instructions, see the <a href="https://github.com/mgifford/ACCESSIBILITY.md#how-to-adopt-this-in-your-project">step-by-step adoption guide</a> in the README.</strong></p>
    </div>
  </div>
</section>
