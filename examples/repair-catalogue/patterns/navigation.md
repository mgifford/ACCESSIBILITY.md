---
title: "Repair pattern: Navigation and landmarks"
description: "Navigation barriers are about orientation and escape: can a keyboard or screen reader user find the navigation, skip repeated content, tell where they are, understand where a link goes, and operate a collapsed menu without a pointer?"
---

# Navigation and landmarks

> **Review status:** source-reviewed · **Last verified:** 2026-12-08 · **Pattern id:** `navigation`

Navigation barriers are about orientation and escape: can a keyboard or screen reader user find the navigation, skip repeated content, tell where they are, understand where a link goes, and operate a collapsed menu without a pointer?

**Scope:** Primary, secondary, footer, breadcrumb, and in-page navigation regions. Landmark structure, skip links, current-page indication, and mobile disclosure menus. Link purpose for navigational links.

**Out of scope:** Application menu bars and complex composite widgets; those need a dedicated pattern. Page titles and heading quality beyond the navigation region. In-page anchor links, which have their own guidance.

## What users experience

### Navigation is not exposed as a landmark

**Barrier id:** `nav-no-landmark`

A navigation region is built from divs and list items without a &lt;nav&gt; landmark or an equivalent named navigation role, or multiple navigation regions have no distinguishable names.

**User impact:** Screen reader users cannot jump to navigation or tell one navigation region from another, so they must traverse the page linearly.

**Related WCAG:** [1.3.1 Info and Relationships](https://www.w3.org/TR/WCAG22/#info-and-relationships) (Level A); [2.4.1 Bypass Blocks](https://www.w3.org/TR/WCAG22/#bypass-blocks) (Level A)

### There is no way to bypass repeated navigation

**Barrier id:** `nav-no-bypass`

Every page repeats a long navigation block and provides no skip link, heading structure, or landmark shortcut to the main content.

**User impact:** Keyboard and screen reader users must pass the same links on every page, which is slow and fatiguing and can make the main content hard to reach.

**Related WCAG:** [2.4.1 Bypass Blocks](https://www.w3.org/TR/WCAG22/#bypass-blocks) (Level A)

### The current page or section is not programmatically indicated

**Barrier id:** `nav-current-not-exposed`

The current item is styled differently but has no aria-current, or the visual state is the only indication.

**User impact:** Users who cannot see the styling cannot tell where they are within the site, increasing disorientation.

**Related WCAG:** [1.3.1 Info and Relationships](https://www.w3.org/TR/WCAG22/#info-and-relationships) (Level A); [2.4.8 Location](https://www.w3.org/TR/WCAG22/#location) (Level AAA)

### Link purpose is unclear out of context

**Barrier id:** `nav-link-purpose-unclear`

Navigation links use generic text such as "More", "Read more", or "Click here", or an icon link has no accessible name.

**User impact:** Screen reader users who list links, and speech input users who select by name, cannot distinguish destinations.

**Related WCAG:** [2.4.4 Link Purpose (In Context)](https://www.w3.org/TR/WCAG22/#link-purpose-in-context) (Level A); [4.1.2 Name, Role, Value](https://www.w3.org/TR/WCAG22/#name-role-value) (Level A)

### Navigation order or labeling changes between pages

**Barrier id:** `nav-inconsistent`

The same navigation appears in a different order, with different labels, or in a different location across a set of pages.

**User impact:** Users must re-learn the navigation on every page, which is especially costly for people with cognitive disabilities and for keyboard users who rely on consistent tab order.

**Related WCAG:** [3.2.3 Consistent Navigation](https://www.w3.org/TR/WCAG22/#consistent-navigation) (Level AA)

### A collapsed navigation menu cannot be operated by keyboard

**Barrier id:** `nav-mobile-menu-inoperable`

A hamburger button opens a menu only on click, does not expose aria-expanded, does not move focus into the menu, or cannot be closed with the keyboard.

**User impact:** Keyboard and switch users cannot reach the site's navigation on narrow screens, effectively locking them out of the site.

**Related WCAG:** [2.1.1 Keyboard](https://www.w3.org/TR/WCAG22/#keyboard) (Level A); [4.1.2 Name, Role, Value](https://www.w3.org/TR/WCAG22/#name-role-value) (Level A)

## Requirements and detection

### WCAG success criteria

- [2.4.1 Bypass Blocks](https://www.w3.org/TR/WCAG22/#bypass-blocks) (Level A) — relationship: **primary**. A mechanism must be available to bypass repeated blocks of content.
- [1.3.1 Info and Relationships](https://www.w3.org/TR/WCAG22/#info-and-relationships) (Level A) — relationship: **primary**. Navigation regions, lists, and current state must be programmatically determinable.
- [2.4.4 Link Purpose (In Context)](https://www.w3.org/TR/WCAG22/#link-purpose-in-context) (Level A) — relationship: **primary**. Link purpose must be determinable from the link text or its programmatic context.
- [4.1.2 Name, Role, Value](https://www.w3.org/TR/WCAG22/#name-role-value) (Level A) — relationship: **relevant**. Navigation controls must expose name, role, and state, including expanded state.
- [2.1.1 Keyboard](https://www.w3.org/TR/WCAG22/#keyboard) (Level A) — relationship: **relevant**. Navigation and its disclosure controls must be keyboard operable.
- [3.2.3 Consistent Navigation](https://www.w3.org/TR/WCAG22/#consistent-navigation) (Level AA) — relationship: **relevant**. Repeated navigation must appear in the same relative order across pages.
- [2.4.7 Focus Visible](https://www.w3.org/TR/WCAG22/#focus-visible) (Level AA) — relationship: **relevant**. Focus in navigation must be visible.
- [2.4.8 Location](https://www.w3.org/TR/WCAG22/#location) (Level AAA) — relationship: **contextual**. Location within a set of pages should be available; this is AAA but strongly related to current-state handling.

### W3C techniques

- [G1: Adding a link at the top of each page that goes directly to the main content area](https://www.w3.org/WAI/WCAG22/Techniques/general/G1)
- [G123: Adding a link at the beginning of a block of repeated content to go to the end of the block](https://www.w3.org/WAI/WCAG22/Techniques/general/G123)
- [ARIA11: Using ARIA landmarks to identify regions of a page](https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA11)
- [G141: Organizing a page using headings](https://www.w3.org/WAI/WCAG22/Techniques/general/G141)
- [G130: Providing descriptive headings](https://www.w3.org/WAI/WCAG22/Techniques/general/G130)

### Automated rules

- **axe-core / `landmark-one-main`** — [rule documentation](https://dequeuniversity.com/rules/axe/4.11/landmark-one-main)
  - Limitation: Best-practice rule: checks for a main landmark. It does not check that navigation regions are named or that the landmark structure matches the visual layout.

  - Barriers this rule can detect: `nav-no-landmark`
- **axe-core / `region`** — [rule documentation](https://dequeuniversity.com/rules/axe/4.11/region)
  - Limitation: Best-practice rule: checks that page content is contained by landmarks. It does not evaluate whether the region is the right one.

  - Barriers this rule can detect: `nav-no-landmark`
- **axe-core / `landmark-unique`** — [rule documentation](https://dequeuniversity.com/rules/axe/4.11/landmark-unique)
  - Limitation: Detects landmarks of the same type without distinguishing names. It does not require a navigation landmark to exist.

  - Barriers this rule can detect: `nav-no-landmark`
- **axe-core / `skip-link`** — [rule documentation](https://dequeuniversity.com/rules/axe/4.11/skip-link)
  - Limitation: Checks that a skip link's target exists and is focusable. It cannot confirm that the target is the start of the main content or that the link is usable.

  - Barriers this rule can detect: `nav-no-bypass`
- **axe-core / `link-name`** — [rule documentation](https://dequeuniversity.com/rules/axe/4.11/link-name)
  - Limitation: Detects links with no discernible text. It cannot judge whether the text is descriptive or whether repeated link names have different purposes.

  - Barriers this rule can detect: `nav-link-purpose-unclear`
- **axe-core / `heading-order`** — [rule documentation](https://dequeuniversity.com/rules/axe/4.11/heading-order)
  - Limitation: Best-practice rule: detects skipped heading levels. It does not check whether headings describe the navigation or content.

  - Barriers this rule can detect: `nav-no-bypass`

> A rule pass means only that the rule did not detect a violation in the tested state. It does not establish WCAG conformance.

### Behavioural checks

- **nav-skip-link** (documented-only) — Load a page, press Tab once, and confirm a skip link becomes visible and moves focus to the main content when activated.

  - Expected: The skip link is the first focusable element and moves focus to the main landmark.
  - Fixture: [fixtures/navigation/landmarks.html](../fixtures/navigation/landmarks.html)
- **nav-mobile-disclosure** (documented-only) — At a narrow viewport, open the navigation disclosure with the keyboard, confirm aria-expanded changes, move through the links, and close it with the documented key.

  - Expected: The disclosure is keyboard operable and its expanded state is exposed.
  - Fixture: [fixtures/navigation/mobile-disclosure.html](../fixtures/navigation/mobile-disclosure.html)
- **nav-current-state** (documented-only) — Confirm the current page's navigation item exposes aria-current and is distinguishable without color.

  - Expected: The current item has aria-current="page" and a non-color indicator.
  - Fixture: [fixtures/navigation/landmarks.html](../fixtures/navigation/landmarks.html)

### Assistive technology checks

- **nav-landmark-navigation** — With a supported screen reader, list the landmarks and confirm each navigation region has a distinct, meaningful name and that main content is reachable.
 (voiceover, nvda)
  - Expected: Navigation landmarks are listed by name and the main landmark is available.
- **nav-heading-navigation** — Navigate by headings through a page and confirm the navigation and main content have a usable heading structure.
 (voiceover, nvda)

### Manual checks

- Confirm the skip link is visible on focus and moves focus, not just the viewport, to the main content.
- Confirm multiple navigation regions have distinct names that describe their purpose.
- Confirm the current page is indicated by more than color.
- Confirm link text makes sense when read out of context.
- Confirm the navigation order is consistent across a representative set of pages.
- Confirm the mobile menu can be opened, traversed, and closed with the keyboard.

## Recommended solutions

Options are listed in the repository's preferred repair hierarchy: native platform first, then existing project and installed framework capabilities, then upstream fixes, established patterns, and finally a new implementation.

### Use native navigation landmarks and a real skip link

**Strategy:** 1. Native platform capability · **Option id:** `native-navigation-landmarks`

A &lt;nav&gt; element with a distinct aria-label, a &lt;main&gt; target, and a first-focusable skip link provide the required structure without a dependency.

**Applies to:** Platforms: web; Dependency: html-navigation-elements (platform)

**Compatibility:** Confirmed compatibility. Native navigation elements, skip links, and aria-current are supported by current browsers and assistive technologies.

**Verified versions:** current Chromium, current Firefox, current Safari

**Guidance:**

- Wrap each navigation region in &lt;nav&gt; and give each one a short aria-label that distinguishes it, such as "Primary" and "Footer".
- Use a real &lt;a href="#main-content"&gt; skip link as the first focusable element; make the target a &lt;main id="main-content" tabindex="-1"&gt;.
- Make the skip link visible on focus, not permanently hidden or revealed only by pointer hover.
- Use a list for a set of navigation links when the list semantics help; do not add list roles to divs.
- Use aria-current="page" for the current page and a matching non-color visual indicator.
- Use a native &lt;button&gt; with aria-expanded and aria-controls for a collapsed mobile menu; do not use role="menu" for site navigation.
- Keep repeated navigation in the same relative order across pages.

**Sources:** [&lt;nav&gt; HTML navigation section element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/nav); [G1: Adding a link at the top of each page that goes directly to the main content area](https://www.w3.org/WAI/WCAG22/Techniques/general/G1); [G123: Adding a link at the beginning of a block of repeated content to go to the end of the block](https://www.w3.org/WAI/WCAG22/Techniques/general/G123); [ARIA11: Using ARIA landmarks to identify regions of a page](https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA11); [Disclosure (Show/Hide) Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/)

**Known limitations:**

- Landmark names and link text are content decisions that require human review.
- A skip link must be tested in the rendered page; a correct-looking link can fail if the target is not focusable.
- Mobile disclosure behavior needs its own keyboard and screen reader testing.

**Option evidence:** source-reviewed; last verified 2026-12-08.

### Repair the navigation component the project already uses

**Strategy:** 2. Existing project component · **Option id:** `existing-project-navigation`

Correct the shared header or navigation component so every page inherits the landmark names, skip link, current state, and disclosure behavior.

**Applies to:** Technology-agnostic; applicability is decided from project context.

**Compatibility:** Potential compatibility. Applicability depends on the project's existing navigation components, which the catalogue cannot inspect.

**Guidance:**

- Find the shared header, navigation, breadcrumb, and footer components.
- Add or correct the landmark names in the shared component rather than on individual pages.
- Make the skip link and current-state handling part of the component contract.
- Test the mobile disclosure once in the shared component and once in a representative page.
- Record any temporary divergence if the component is maintained outside the project.

**Sources:** The project's existing navigation component

**Known limitations:**

- The catalogue cannot verify the component structure or its callers.
- A shared navigation change can affect every page and needs broad regression coverage.

**Option evidence:** proposed; no verification date recorded.

### Use the GOV.UK Design System header and skip link

**Strategy:** 3. Installed framework or design system component · **Option id:** `govuk-header`

GOV.UK Frontend documents a header, service navigation, and skip link with established markup and keyboard behavior for projects already using the design system.

**Applies to:** Platforms: web; Design system: govuk (version not specified)

**Compatibility:** Potential compatibility. Applies only to projects already using GOV.UK Frontend.

**Guidance:**

- Use the documented header and skip link components rather than rebuilding their markup.
- Keep the skip link as the first focusable element and point it at the main content container.
- Use the documented navigation item current-state handling, or add aria-current="page" where the product supplies it.
- Confirm the mobile menu behavior in the project's own responsive layout.

**Sources:** [GOV.UK Design System Header](https://design-system.service.gov.uk/components/header/); [GOV.UK Design System Skip link](https://design-system.service.gov.uk/components/skip-link/)

**Required dependencies (not installed automatically):**

- `govuk-frontend` (runtime) — Only appropriate when GOV.UK Frontend is already the project's design system.

**Known limitations:**

- The component documents structure and behavior but not the project's navigation labels or information architecture.
- The catalogue has not independently tested the component.

**Option evidence:** source-reviewed; last verified 2026-12-08; licence MIT.

### Use the USWDS header component

**Strategy:** 3. Installed framework or design system component · **Option id:** `uswds-header`

USWDS documents a header with navigation and mobile menu behavior for projects already using the design system.

**Applies to:** Platforms: web; Design system: uswds (version not specified)

**Compatibility:** Potential compatibility. Applies only to projects already using USWDS.

**Guidance:**

- Use the documented header markup and initialization rather than recreating the menu behavior.
- Provide meaningful navigation landmark names and current-page state where the component supports them.
- Test the mobile menu open, traverse, and close behavior with a keyboard.
- Keep the skip link or bypass mechanism available even if the header component does not provide one.

**Sources:** [USWDS Header](https://designsystem.digital.gov/components/header/)

**Required dependencies (not installed automatically):**

- `@uswds/uswds` (runtime) — Only appropriate when USWDS is already the project's design system.

**Known limitations:**

- The header component does not decide the project's navigation labels or current-page logic.
- The catalogue has not independently tested the component.

**Option evidence:** source-reviewed; last verified 2026-12-08; licence SEE LICENSE IN LICENSE.md.

### Use the APG disclosure pattern for a collapsed navigation menu

**Strategy:** 5. Established external pattern · **Option id:** `apg-disclosure-navigation`

The APG disclosure pattern documents the button, expanded state, and show/hide behavior for a mobile navigation menu without misusing an application menu role.

**Applies to:** Platforms: web

**Compatibility:** Potential compatibility. Applies when a custom collapsed navigation menu is required and can be implemented and tested.

**Guidance:**

- Use a button with aria-expanded and aria-controls for the trigger.
- Keep the navigation links as ordinary links; do not apply role="menu" or role="menuitem" to site navigation.
- Ensure the menu can be opened, traversed, and closed with the keyboard.
- Prefer a native button and CSS/HTML disclosure when the platform can provide it.

**Sources:** [Disclosure (Show/Hide) Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/)

**Known limitations:**

- The APG is informative guidance, not a component or a conformance test.
- Disclosure behavior must be maintained and tested across viewports.

**Option evidence:** source-reviewed; last verified 2026-12-08; licence W3C Document License.

## Approaches to avoid

- Using role="menu" and role="menuitem" for ordinary site navigation.
- Hiding the skip link with display:none or visibility:hidden so it can never receive focus.
- Pointing the skip link at a container that is not focusable, so only the viewport moves.
- Adding tabindex="1" or other positive tabindex values to bring navigation first.
- Indicating the current page only with color or a background change.
- Using an icon-only hamburger button with no accessible name.
- Rebuilding the same navigation component separately on each page.
- Removing navigation links on mobile instead of providing a disclosure.

## How to verify a repair

Verification is layered. A passing automated result is evidence about the rules that ran; it is not a conformance result. Record what was not tested.

### Automated

- axe-core / `landmark-one-main` — Run on each distinct page template, not only the home page.
- axe-core / `region` — Run to detect content outside landmarks.
- axe-core / `skip-link` — Run with the skip link present in the rendered page.
- axe-core / `link-name` — Run on navigation and icon links.

### Behavioural

- Press Tab once and assert the skip link is focused and visible.
- Activate the skip link and assert focus, not only scroll position, reaches the main content.
- At a narrow viewport, open and close the navigation disclosure with the keyboard and assert aria-expanded changes.
- Assert the current page item exposes aria-current and is not distinguished by color alone.
- Compare navigation order across two representative page templates.

### Assistive technology

- Verify the landmarks list and navigation names with at least one supported screen reader.
- Verify heading navigation reaches the main content and distinguishes navigation regions.
- Verify the mobile disclosure announces its name and expanded state.

### Manual

- Confirm link text is meaningful when read out of context.
- Confirm the navigation labels reflect the site's information architecture.
- Confirm the skip link target is the start of the main content, not a wrapper that includes navigation.
- Confirm the navigation remains usable at 200% zoom, with increased text spacing, and at a 320 CSS-pixel viewport.

### Evidence to record

- Record the page templates tested and their viewport widths.
- Record the screen reader, browser, and operating system for assistive-technology checks.
- Record whether the skip link was tested by keyboard activation, not only by inspecting the markup.

## Going beyond AA

WCAG 2.2 Level AA is the baseline. The following Level AAA criteria are opportunities, not AA obligations. Implementing one or more does not establish Level AAA conformance.

### 2.4.8 — Location

Provide a clear indication of the user's location within the site, such as a current-page indicator and breadcrumb, not only a page title.

**Assessment:** automated none; manual required. **Status:** opportunity.

### 2.4.9 — Link Purpose (Link Only)

Make link purpose determinable from the link text alone, without relying on surrounding context.

**Assessment:** automated partial; manual required. **Status:** opportunity.

### 2.4.12 — Focus Not Obscured (Enhanced)

Keep the focused navigation item fully visible when sticky headers or footers could obscure it.

**Assessment:** automated none; manual required. **Status:** opportunity.

### 2.4.13 — Focus Appearance

Provide a strong focus indicator for navigation links and the disclosure button.

**Assessment:** automated none; manual required. **Status:** opportunity.

## Upstream contribution opportunities

A merged or closed upstream item is not resolution. Resolution requires the supported release to be adopted and the user-facing behaviour to be retested.

- **navigation-component-upstream** — If a shared or vendor navigation component cannot expose a named landmark, a skip link, or current-page state, contribute the capability upstream rather than patching every page.
 (owner: The component maintainer; status: identified)

## Evidence and sources

Sources are listed for provenance. They are not reproduced. `ai_scraping` records the source policy observed; `not-recorded` does not mean permission was granted.

- [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/) — W3C; type: standard; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [&lt;nav&gt; HTML navigation section element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/nav) — MDN Web Docs; type: specification; AI scraping: allowed; licence: CC BY-SA 2.5; last verified: 2026-12-08
- [G1: Adding a link at the top of each page that goes directly to the main content area](https://www.w3.org/WAI/WCAG22/Techniques/general/G1) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [G123: Adding a link at the beginning of a block of repeated content to go to the end of the block](https://www.w3.org/WAI/WCAG22/Techniques/general/G123) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [ARIA11: Using ARIA landmarks to identify regions of a page](https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA11) — W3C WAI; type: technique; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [Disclosure (Show/Hide) Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/) — W3C WAI; type: authoring-practice; AI scraping: allowed; licence: W3C Document License; last verified: 2026-12-08
- [GOV.UK Design System Header](https://design-system.service.gov.uk/components/header/) — GOV.UK; type: design-system; AI scraping: allowed; licence: MIT; last verified: 2026-12-08
- [GOV.UK Design System Skip link](https://design-system.service.gov.uk/components/skip-link/) — GOV.UK; type: design-system; AI scraping: allowed; licence: MIT; last verified: 2026-12-08
- [USWDS Header](https://designsystem.digital.gov/components/header/) — U.S. Web Design System; type: design-system; AI scraping: allowed; licence: SEE LICENSE IN LICENSE.md; last verified: 2026-12-08
- The project's existing navigation component — This project; type: project-internal; AI scraping: not-recorded; licence: not recorded; last verified: not verified

### Stable relationships

- `addresses` → `wcag:2.4.1` (exact)
- `addresses` → `wcag:1.3.1` (exact)
- `addresses` → `wcag:2.4.4` (exact)
- `detected-by` → `axe-core:landmark-one-main` (partial)
- `detected-by` → `axe-core:skip-link` (partial)
- `informed-by` → `w3c-technique:G1` (exact)
- `informed-by` → `w3c-apg:disclosure` (contextual)
- `verified-by` → `behavioral:nav-skip-link` (exact)
- `enhancement` → `wcag:2.4.8` (contextual)

## Known assessment gaps

- Automated landmark, skip-link, and link-name rule expectations were executed on 2026-12-08 with axe-core 4.11.1 in headless Chromium; the mobile disclosure open state was exercised, but skip-link activation and cross-page consistency were not.
- No assistive-technology testing was performed for this record.
- Design-system options were reviewed from vendor documentation only.
- Automated rules cannot judge whether landmarks are meaningfully named, whether link text is descriptive, or whether the navigation order is consistent.
- Information architecture and current-page logic require project-specific review.

<details markdown="1">
<summary>Record metadata</summary>

- Record id: `navigation`
- Schema version: `1.0`
- Review status: source-reviewed
- Last verified: 2026-12-08
- Review notes: External source URLs and axe rule identifiers were checked on 2026-12-08. WCAG mappings were checked against the WCAG 2.2 Recommendation. Automated fixture checks were executed on 2026-12-08 with axe-core 4.11.1 in headless Chromium. No assistive-technology testing was performed, so the record is not marked assistive-technology-tested. It is not marked fixture-tested because only the documented rule expectations, not every interaction state, were executed.

- Canonical YAML: [navigation.yaml](../data/navigation.yaml)
- Full catalogue: [catalogue.json](../generated/repair-patterns/catalogue.json)
- Compact index: [index.json](../generated/repair-patterns/index.json)

</details>
