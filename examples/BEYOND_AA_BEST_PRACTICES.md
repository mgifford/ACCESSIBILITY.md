---
title: "Beyond AA: Accessibility Best Practices"
description: How to implement applicable WCAG 2.2 Level AAA criteria, preserve enhanced accessibility, and improve user experience beyond minimum compliance.
---

# Beyond AA: Accessibility Best Practices

WCAG 2.2 Level AA is the baseline, not the ceiling. This guide explains how to
pursue applicable Level AAA success criteria in ordinary design, content, and
engineering work, and how to protect enhanced accessibility once it exists.

It is the canonical reference for accessibility beyond minimum conformance in
this repository. Topic guides remain the place for detailed implementation
patterns; this guide identifies the criteria, the user needs, the decisions, and
the evidence required.

> This is guidance, not a conformance test or a certification. Satisfying
> individual criteria — or many of them — does not establish Level AAA
> conformance. A conformance claim needs a defined scope, a complete
> evaluation, and evidence for every applicable requirement.

## 1. Purpose and scope

Use this guide to:

- decide which Level AAA success criteria are relevant to a change;
- choose a practical, maintainable implementation;
- separate everyday defaults from decisions that need design, content,
  product, security, or specialist input;
- avoid regressing enhanced accessibility that already exists; and
- report enhanced accessibility honestly, including what was not tested.

Use it with:

- [the project accessibility template](./ACCESSIBILITY-template.md), which
  records the baseline, stretch goal, elevated criteria, and deferred
  opportunities;
- the [topic guides](./README.md), which contain implementation detail;
- [Accessibility Finding Tracking](./ACCESSIBILITY_FINDING_TRACKING.md), which
  governs obligation, handling, evidence, severity, and lifecycle; and
- [CI/CD Accessibility](./CI_CD_ACCESSIBILITY_BEST_PRACTICES.md) and
  [Manual Accessibility Testing](./MANUAL_ACCESSIBILITY_TESTING_GUIDE.md) for
  verification.

### What this guide is not

- It is not a requirement that every project conform to Level AAA. WCAG does
  not recommend Level AAA as a general policy requirement for entire sites,
  because some content cannot satisfy every AAA criterion.
- It is not a claim that any project, page, or component in this repository
  conforms to Level AAA.
- It is not a replacement for the normative standard. Where this guide and
  [WCAG 2.2](https://www.w3.org/TR/WCAG22/) differ, WCAG 2.2 governs.
- It is not a checklist for a badge, score, or partial-conformance percentage.

## 2. Why accessibility should not stop at AA

Level AA covers the barriers most commonly addressed by law and procurement. It
does not cover every barrier people experience.

Several AAA criteria are cheap to satisfy during initial development and
expensive to retrofit:

- choosing an accessible color pair once, instead of reworking a design system;
- using native landmarks and headings, instead of adding ARIA later;
- making link text descriptive while writing content;
- setting a 44-pixel target on a new component;
- keeping focus visible when choosing a sticky header layout; and
- disabling non-essential motion when writing the first transition.

Other AAA criteria depend on context and may not be reasonable everywhere:
sign-language interpretation, extended audio description, and simplified
versions of complex text require production resources or specialist judgment.
That is an argument for scoping and prioritization, not for ignoring the
criteria.

W3C's caution about requiring full AAA conformance as a general policy is
commonly misread as a recommendation against individual AAA criteria. It is
not. The conformance level is a packaging decision; the user need behind each
criterion is independent of that packaging.

## 3. Individual criteria versus full conformance

| Concept | What it means | What it does not mean |
|---|---|---|
| Baseline target | The project commits to WCAG 2.2 Level AA plus applicable obligations. | That AA is sufficient for every user. |
| Stretch goal | The project actively pursues applicable AAA criteria. | That full AAA conformance is required. |
| Elevated criterion | A specific AAA criterion is made a project requirement. | That the project claims Level AAA. |
| Satisfied criterion | Evidence exists that a specific criterion is met in a defined scope. | That other criteria are met, or that the scope conforms. |
| Level AAA conformance | A whole-scope conformance claim under WCAG's conformance requirements. | A score, percentage, or list of satisfied criteria. |

WCAG conformance applies to complete pages and complete processes, not to
isolated components. A component can satisfy an AAA criterion while the process
that contains it fails an AA criterion.

WCAG 2.2 builds on WCAG 2.1 and WCAG 2.0. It removed Success Criterion 4.1.1
Parsing, which appeared at Level A in earlier versions. For a WCAG 2.2 target:

- do not cite 4.1.1 as a current AA requirement;
- do not treat its removal as permission for markup that breaks parsing or
  exposes incorrect names, roles, values, or relationships; and
- check older contracts, audits, and procurement language for a different
  version scope instead of silently applying the wrong requirement.

Level AAA in WCAG 2.2 consists of 31 success criteria. They are listed in
section 4 and described in sections 5 to 7.

## 4. The 31 WCAG 2.2 Level AAA success criteria

The implementation categories below are project recommendations, not W3C
classifications. They describe how much cross-functional work a criterion
usually needs.

| Success criterion | Implementation category |
|---|---|
| [1.2.6 Sign Language (Prerecorded)](https://www.w3.org/WAI/WCAG22/Understanding/sign-language-prerecorded.html) | Content-specific or specialist |
| [1.2.7 Extended Audio Description (Prerecorded)](https://www.w3.org/WAI/WCAG22/Understanding/extended-audio-description-prerecorded.html) | Content-specific or specialist |
| [1.2.8 Media Alternative (Prerecorded)](https://www.w3.org/WAI/WCAG22/Understanding/media-alternative-prerecorded.html) | Content-specific or specialist |
| [1.2.9 Audio-only (Live)](https://www.w3.org/WAI/WCAG22/Understanding/audio-only-live.html) | Content-specific or specialist |
| [1.3.6 Identify Purpose](https://www.w3.org/WAI/WCAG22/Understanding/identify-purpose.html) | Preferred default |
| [1.4.6 Contrast (Enhanced)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html) | Preferred default |
| [1.4.7 Low or No Background Audio](https://www.w3.org/WAI/WCAG22/Understanding/low-or-no-background-audio.html) | Content-specific or specialist |
| [1.4.8 Visual Presentation](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html) | Contextual design decision |
| [1.4.9 Images of Text (No Exception)](https://www.w3.org/WAI/WCAG22/Understanding/images-of-text-no-exception.html) | Preferred default |
| [2.1.3 Keyboard (No Exception)](https://www.w3.org/WAI/WCAG22/Understanding/keyboard-no-exception.html) | Preferred default |
| [2.2.3 No Timing](https://www.w3.org/WAI/WCAG22/Understanding/no-timing.html) | Preferred default |
| [2.2.4 Interruptions](https://www.w3.org/WAI/WCAG22/Understanding/interruptions.html) | Contextual design decision |
| [2.2.5 Re-authenticating](https://www.w3.org/WAI/WCAG22/Understanding/re-authenticating.html) | Contextual design decision |
| [2.2.6 Timeouts](https://www.w3.org/WAI/WCAG22/Understanding/timeouts.html) | Contextual design decision |
| [2.3.2 Three Flashes](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes.html) | Preferred default |
| [2.3.3 Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) | Preferred default |
| [2.4.8 Location](https://www.w3.org/WAI/WCAG22/Understanding/location.html) | Preferred default |
| [2.4.9 Link Purpose (Link Only)](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-link-only.html) | Preferred default |
| [2.4.10 Section Headings](https://www.w3.org/WAI/WCAG22/Understanding/section-headings.html) | Preferred default |
| [2.4.12 Focus Not Obscured (Enhanced)](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-enhanced.html) | Preferred default |
| [2.4.13 Focus Appearance](https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html) | Preferred default |
| [2.5.5 Target Size (Enhanced)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html) | Preferred default |
| [2.5.6 Concurrent Input Mechanisms](https://www.w3.org/WAI/WCAG22/Understanding/concurrent-input-mechanisms.html) | Preferred default |
| [3.1.3 Unusual Words](https://www.w3.org/WAI/WCAG22/Understanding/unusual-words.html) | Preferred default |
| [3.1.4 Abbreviations](https://www.w3.org/WAI/WCAG22/Understanding/abbreviations.html) | Preferred default |
| [3.1.5 Reading Level](https://www.w3.org/WAI/WCAG22/Understanding/reading-level.html) | Contextual design decision |
| [3.1.6 Pronunciation](https://www.w3.org/WAI/WCAG22/Understanding/pronunciation.html) | Contextual design decision |
| [3.2.5 Change on Request](https://www.w3.org/WAI/WCAG22/Understanding/change-on-request.html) | Preferred default |
| [3.3.5 Help](https://www.w3.org/WAI/WCAG22/Understanding/help.html) | Contextual design decision |
| [3.3.6 Error Prevention (All)](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-all.html) | Contextual design decision |
| [3.3.9 Accessible Authentication (Enhanced)](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-enhanced.html) | Contextual design decision |

## 5. Category 1: Preferred implementation defaults

These criteria should routinely influence new components, content, and design
systems. A contributor should normally implement them without waiting for a
separate accessibility decision, then report the result.

### 5.1 1.3.6 Identify Purpose

- **User need:** People using screen readers, switch access, voice control, and
  personalization tools navigate by region and control purpose. Understandable
  purpose reduces cognitive load.
- **Where it applies:** Content implemented with markup languages, including
  page regions, icons, inputs, and controls whose purpose can be expressed
  programmatically.
- **Preferred implementation:** Use native landmarks (`header`, `nav`, `main`,
  `footer`, `aside`, `search`), label repeated navigation regions, give
  icon-only controls an accessible name, and use the correct `autocomplete`
  tokens for known input purposes. Do not add redundant roles to native
  elements.
- **Exceptions and limits:** The criterion covers programmatic determination of
  purpose, not visual clarity by itself. A decorative icon does not need an
  accessible name merely because it is an icon.
- **Automation and manual assessment:** Automated rules partially check
  landmarks and accessible names. A person must confirm that the names reflect
  real purpose and that landmark use is sensible.
- **Related guidance:** [Navigation](./NAVIGATION_ACCESSIBILITY_BEST_PRACTICES.md),
  [Image Alternative Text](./IMAGE_ALT_TEXT_ACCESSIBILITY_BEST_PRACTICES.md),
  [Speech Recognition](./SPEECH_RECOGNITION_ACCESSIBILITY_BEST_PRACTICES.md).

### 5.2 1.4.6 Contrast (Enhanced)

- **User need:** Low-vision users, older users, and people on poor displays or
  in bright environments struggle with borderline contrast.
- **Where it applies:** All text and images of text, in every theme and state,
  including secondary text, labels, help text, errors, navigation, and links.
- **Preferred implementation:** With `prefers-contrast: more`, aim for 7:1 for
  normal text and 4.5:1 for large text. The default presentation meets AA. Test rendered pairs after opacity, gradients,
  overlays, and state styles.

| Text type | Default (AA) | `prefers-contrast: more` (AAA) |
|---|---|---|
| Normal text | 4.5:1 | 7:1 |
| Large text | 3:1 | 4.5:1 |

- **Preference condition:** `prefers-contrast: more` is the trigger for
  this target. The default presentation must already meet AA. Without that
  preference, AAA contrast is not expected. See
  [Preference Policy](./preferences/PREFERENCE_POLICY.md).
- **Exceptions and limits:** WCAG 1.4.6 defines exceptions for incidental
  text and logotypes. The exception is not a design target. Inactive controls
  are covered by the incidental exception, but disabled content that carries
  essential information still needs another way to be understood. There is no
  Level AAA counterpart to SC 1.4.11: non-text contrast remains 3:1. Do not
  describe a 4.5:1 non-text target as a normative AAA requirement.
- **Automation and manual assessment:** Axe-core `color-contrast-enhanced` can
  find some failures; it cannot resolve every background, image, or overlay.
  Manual measurement and theme-by-theme review remain necessary.
- **Related guidance:** [Color Contrast](./COLOR_CONTRAST_ACCESSIBILITY_BEST_PRACTICES.md),
  [Light and Dark Mode](./LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES.md),
  [Preference laboratory](./preferences/lab/index.html).

### 5.3 1.4.9 Images of Text (No Exception)

- **User need:** Real text can reflow, resize, translate, adapt to themes, and
  be read by assistive technology. Images of text cannot.
- **Where it applies:** Any text rendered inside an image, including headlines,
  quotations, tables, and text in screenshots.
- **Preferred implementation:** Use HTML text with CSS. When an image is
  unavoidable, provide an equivalent accessible alternative and keep the
  visible text in sync with the source.
- **Exceptions and limits:** The criterion permits images of text for pure
  decoration or where a particular presentation is essential to the
  information. Logotypes are considered essential. "It matches the brand" is
  not, by itself, evidence that a presentation is essential.
- **Automation and manual assessment:** No reliable automated rule establishes
  this. Review content and design assets, and inspect rendered pages.
- **Related guidance:** [Image Alternative Text](./IMAGE_ALT_TEXT_ACCESSIBILITY_BEST_PRACTICES.md),
  [Content Design](./CONTENT_DESIGN_ACCESSIBILITY_BEST_PRACTICES.md).

### 5.4 2.1.3 Keyboard (No Exception)

- **User need:** People who cannot use a pointer need every function available
  from a keyboard, at their own pace.
- **Where it applies:** All functionality, including drag-and-drop, canvas
  tools, media controls, and custom widgets.
- **Preferred implementation:** Build on native controls, provide keyboard
  alternatives to pointer-only interactions, avoid requiring specific
  keystroke timing, and keep focus visible and unobscured.
- **Exceptions and limits:** The criterion has no exception for particular
  content or functionality. If an interaction is inherently pointer-based, add
  an equivalent keyboard path rather than declaring the feature out of scope.
- **Automation and manual assessment:** Automated rules cannot traverse a task.
  Keyboard testing is required, including composite widgets and drag
  operations.
- **Related guidance:** [Keyboard](./KEYBOARD_ACCESSIBILITY_BEST_PRACTICES.md),
  [Touch and Pointer](./TOUCH_POINTER_ACCESSIBILITY_BEST_PRACTICES.md).

### 5.5 2.2.3 No Timing

- **User need:** People with motor, cognitive, or situational limitations need
  time to read and complete tasks without an arbitrary deadline.
- **Where it applies:** Interactive tasks, forms, quizzes, reservations, and
  time-limited workflows.
- **Preferred implementation:** Remove non-essential time limits. Where timing
  is inherent, make it as generous as possible and tell users in advance.
- **Exceptions and limits:** Timing may be essential to the event or activity,
  and the criterion excludes non-interactive synchronized media and real-time
  events. Security or contractual limits still need a clear explanation.
- **Automation and manual assessment:** Automation can sometimes detect timers
  but not whether they are essential. Manual task testing is required.
- **Related guidance:** [Forms](./FORMS_ACCESSIBILITY_BEST_PRACTICES.md),
  [User Personalization](./USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.md).

### 5.6 2.3.2 Three Flashes

- **User need:** People with photosensitive epilepsy can have seizures from
  flashing content.
- **Where it applies:** Animations, videos, GIFs, loading states, and
  interaction effects.
- **Preferred implementation:** Avoid flashing entirely. Do not introduce
  content that flashes more than three times in any one-second period.
- **Exceptions and limits:** There is no general exception. Testing must cover
  the rendered animation, not only the source file.
- **Automation and manual assessment:** Automated tools rarely evaluate flash
  rate reliably. Review media and animation with a person or a validated
  analysis method.
- **Related guidance:** [Audio and Video](./AUDIO_VIDEO_ACCESSIBILITY_BEST_PRACTICES.md).

### 5.7 2.3.3 Animation from Interactions

- **User need:** Motion can trigger vestibular symptoms, nausea, and
  distraction.
- **Where it applies:** Parallax, zoom, scaling, sliding panels, and other
  motion triggered by interaction.
- **Preferred implementation:** Default to subtle motion, and honor
  `prefers-reduced-motion` with targeted rules. Keep state changes
  understandable without animation.

```css
.expandable-panel {
  transition: opacity 180ms ease;
}

@media (prefers-reduced-motion: reduce) {
  .expandable-panel {
    transition: none;
  }
}
```

- **Exceptions and limits:** Motion that is essential to the functionality or
  information may remain, but provide an equivalent non-motion representation
  where practical.
- **Automation and manual assessment:** Emulating the preference is easy;
  deciding whether motion is essential is not. Combine automated checks with
  manual interaction testing.
- **Related guidance:** [Anchor Links](./ANCHOR_LINKS_ACCESSIBILITY_BEST_PRACTICES.md),
  [User Personalization](./USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.md).

### 5.8 2.4.8 Location

- **User need:** People need to know where they are within a site or process,
  especially when navigating with a screen reader, magnifier, or cognitive
  support.
- **Where it applies:** Multi-page sites, multi-step processes, documentation,
  and search results.
- **Preferred implementation:** Use descriptive page titles, breadcrumbs with
  `aria-current="page"`, a current navigation state that is not indicated by
  color alone, and clear step indicators.

```html
<nav aria-label="Breadcrumb">
  <ol>
    <li><a href="/">Home</a></li>
    <li><a href="/examples/">Examples</a></li>
    <li aria-current="page">Keyboard accessibility</li>
  </ol>
</nav>
```

- **Exceptions and limits:** A single-page site may satisfy this differently,
  but location within a long document still matters.
- **Automation and manual assessment:** Automated tools can verify some
  `aria-current` use but not whether the location information is meaningful.
  Manual review is required.
- **Related guidance:** [Navigation](./NAVIGATION_ACCESSIBILITY_BEST_PRACTICES.md),
  [Anchor Links](./ANCHOR_LINKS_ACCESSIBILITY_BEST_PRACTICES.md).

### 5.9 2.4.9 Link Purpose (Link Only)

- **User need:** Screen reader and speech users often navigate by a link list,
  where surrounding context is unavailable.
- **Where it applies:** Every link in content.
- **Preferred implementation:** Write link text that makes sense alone. Use
  the link text to name the destination, and avoid generic "read more",
  "click here", or repeated "learn more" where descriptive text is practical.

```html
<!-- Prefer this. -->
<a href="/examples/keyboard.html">
  Keyboard accessibility best practices
</a>

<!-- Avoid this when descriptive text is equally practical. -->
<a href="/examples/keyboard.html">Read more</a>
```

- **Exceptions and limits:** The criterion allows an exception where the link
  purpose would be ambiguous to users in general. That exception is narrow.
  Do not assume a surrounding card or sentence settles the question.
- **Automation and manual assessment:** Axe-core `identical-links-same-purpose`
  flags identical text with different destinations for review. It does not
  decide whether text is meaningful. Manual link-list review is required.
- **Related guidance:** [Anchor Links](./ANCHOR_LINKS_ACCESSIBILITY_BEST_PRACTICES.md),
  [Content Design](./CONTENT_DESIGN_ACCESSIBILITY_BEST_PRACTICES.md),
  [Navigation](./NAVIGATION_ACCESSIBILITY_BEST_PRACTICES.md).

### 5.10 2.4.10 Section Headings

- **User need:** Headings are a primary navigation mechanism for screen reader
  users and help everyone scan content.
- **Where it applies:** Sections of writing, including pages, articles,
  dialogs, and long documentation.
- **Preferred implementation:** Use real heading elements, a logical
  hierarchy, and descriptive section titles. Do not use styled paragraphs as
  headings.
- **Exceptions and limits:** Headings are not required for their own sake in
  very short content, and the criterion covers sections of writing rather than
  every user interface component.
- **Automation and manual assessment:** Automated rules can detect skipped
  levels; only a person can judge whether headings describe the sections.
- **Related guidance:** [Content Design](./CONTENT_DESIGN_ACCESSIBILITY_BEST_PRACTICES.md),
  [Plain Language](./PLAIN_LANGUAGE_ACCESSIBILITY_BEST_PRACTICES.md).

### 5.11 2.4.12 Focus Not Obscured (Enhanced)

- **User need:** Keyboard and switch users can lose their place when sticky
  headers, cookie banners, chat widgets, or overlays cover the focused control.
- **Where it applies:** Pages with sticky or fixed regions, dialogs, sticky
  footers, virtual keyboards, and scroll containers.
- **Preferred implementation:** Reserve space with `scroll-padding`, keep the
  entire focused component visible, and test at every breakpoint, zoom level,
  and text-spacing setting. Prefer layouts that do not overlay focusable
  content.
- **Exceptions and limits:** This is stricter than 2.4.11 Focus Not Obscured
  (Minimum), which only prohibits a component being entirely hidden. Author
  content is the concern; user-agent chrome is not.
- **Automation and manual assessment:** Bounding-box, clipping, and overlay
  analysis can produce evidence. A person must confirm the visible result and
  decide whether a tool result is a genuine obstruction.
- **Related guidance:** [Keyboard](./KEYBOARD_ACCESSIBILITY_BEST_PRACTICES.md),
  [Navigation](./NAVIGATION_ACCESSIBILITY_BEST_PRACTICES.md),
  [Behavioral Accessibility Automation](./BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md).

### 5.12 2.4.13 Focus Appearance

- **User need:** Keyboard users need a focus indicator they can find, including
  on low-vision and high-contrast setups.
- **Where it applies:** Every keyboard-focusable component with an
  author-controlled focus indicator.
- **Preferred implementation:** Use a persistent, high-contrast indicator with
  sufficient area and offset. Test the focused and unfocused pixels, not only
  the outline color.

```css
:root {
  --focus-indicator-width: 3px;
  --focus-indicator-offset: 3px;
  --focus-indicator-color: currentColor;
}

:focus-visible {
  outline: var(--focus-indicator-width) solid var(--focus-indicator-color);
  outline-offset: var(--focus-indicator-offset);
}

@media (forced-colors: active) {
  :focus-visible {
    outline-color: Highlight;
  }
}
```

- **Exceptions and limits:** The criterion applies when the indicator is
  visible. It does not apply where the user agent determines the indicator and
  the author cannot adjust it, or where neither the indicator nor its
  background is author-modified. A 3-pixel outline is a useful default, not a
  formula that guarantees the required area for every component.
- **Automation and manual assessment:** Screenshot difference, indicator area,
  and pixel-contrast checks can produce evidence. Automated tools cannot make
  the final judgment for every component.
- **Related guidance:** [Keyboard](./KEYBOARD_ACCESSIBILITY_BEST_PRACTICES.md),
  [Color Contrast](./COLOR_CONTRAST_ACCESSIBILITY_BEST_PRACTICES.md).

### 5.13 2.5.5 Target Size (Enhanced)

- **User need:** People with tremor, limited dexterity, or touch input need
  targets that are easy to hit.
- **Where it applies:** Pointer-operated controls, especially frequent actions
  in navigation, toolbars, and forms.
- **Preferred implementation:** Make the interactive area at least 44 by 44 CSS
  pixels. The visible icon may stay smaller; padding must belong to the
  interactive element. Respect the defined exceptions, and do not force inline
  links into 44-pixel boxes.

```css
:root {
  --preferred-target-size: max(44px, 2.75rem);
}

.button,
.icon-button {
  min-inline-size: var(--preferred-target-size);
  min-block-size: var(--preferred-target-size);
}
```

- **Exceptions and limits:** Equivalent control, inline text, unmodified user
  agent control, and essential presentation. 2.5.8 Target Size (Minimum) is the
  separate AA requirement, and its spacing exception has a specific geometric
  test.
- **Automation and manual assessment:** Rendered target dimensions and hit
  areas can be measured automatically. Applicability of the inline and
  equivalent exceptions needs human judgment.
- **Related guidance:** [Touch and Pointer](./TOUCH_POINTER_ACCESSIBILITY_BEST_PRACTICES.md),
  [Forms](./FORMS_ACCESSIBILITY_BEST_PRACTICES.md).

### 5.14 2.5.6 Concurrent Input Mechanisms

- **User need:** People switch between keyboard, touch, pointer, and speech;
  restricting modalities creates barriers.
- **Where it applies:** Responsive interfaces, input detection, and
  device-specific behavior.
- **Preferred implementation:** Support input modalities together. Do not
  disable touch because a keyboard is detected, and do not block speech or
  assistive input.
- **Exceptions and limits:** Restriction may be essential, required for
  security, or required to respect user settings. Record the reason.
- **Automation and manual assessment:** Test the same task with each supported
  input method. Automated checks alone cannot establish this.
- **Related guidance:** [Keyboard](./KEYBOARD_ACCESSIBILITY_BEST_PRACTICES.md),
  [Touch and Pointer](./TOUCH_POINTER_ACCESSIBILITY_BEST_PRACTICES.md),
  [Speech Recognition](./SPEECH_RECOGNITION_ACCESSIBILITY_BEST_PRACTICES.md).

### 5.15 3.1.3 Unusual Words

- **User need:** People with cognitive disabilities, people reading in a second
  language, and newcomers to a domain need definitions for jargon, idioms, and
  restricted meanings.
- **Where it applies:** Technical, legal, medical, and organizational content,
  and any specialized vocabulary.
- **Preferred implementation:** Define terms on first use, provide a glossary
  link, or use a visible inline explanation. Keep the definition near the term.
- **Exceptions and limits:** Not every common word needs a definition; the
  criterion concerns words used in an unusual or restricted way.
- **Automation and manual assessment:** Automation cannot judge which terms
  need definitions. Content review with the intended audience is required.
- **Related guidance:** [Plain Language](./PLAIN_LANGUAGE_ACCESSIBILITY_BEST_PRACTICES.md),
  [Content Design](./CONTENT_DESIGN_ACCESSIBILITY_BEST_PRACTICES.md).

### 5.16 3.1.4 Abbreviations

- **User need:** People may not recognize abbreviations, especially when screen
  readers pronounce them as words.
- **Where it applies:** Acronyms, initialisms, and shortened forms, especially
  on first use.
- **Preferred implementation:** Expand the abbreviation on first use and
  provide a glossary. The `abbr` element can supply an expansion where support
  is adequate, but do not rely on it alone.
- **Exceptions and limits:** Very widely understood forms may not need
  expansion in context.
- **Automation and manual assessment:** Some tooling can detect all-caps
  tokens; only a person can decide what needs expanding.
- **Related guidance:** [Plain Language](./PLAIN_LANGUAGE_ACCESSIBILITY_BEST_PRACTICES.md),
  [Content Design](./CONTENT_DESIGN_ACCESSIBILITY_BEST_PRACTICES.md).

### 5.17 3.2.5 Change on Request

- **User need:** Unexpected context changes disorient people, especially
  screen reader and cognitive users.
- **Where it applies:** Automatic redirects, auto-submitting forms,
  auto-opening dialogs, new windows, and content that changes on focus.
- **Preferred implementation:** Initiate context changes only on request.
  Where an automatic change is genuinely useful, provide a way to turn it off.
- **Exceptions and limits:** The criterion permits a turn-off mechanism instead
  of removing the behavior.
- **Automation and manual assessment:** Manual interaction testing is required;
  scanners cannot observe unexpected context changes.
- **Related guidance:** [Navigation](./NAVIGATION_ACCESSIBILITY_BEST_PRACTICES.md),
  [Forms](./FORMS_ACCESSIBILITY_BEST_PRACTICES.md).

## 6. Category 2: Contextual design and product decisions

These criteria should be considered explicitly when relevant features are
designed or modified. They often need a product, content, design, or specialist
decision, and some need legal or privacy input.

### 6.1 1.4.8 Visual Presentation

- **User need:** People with low vision, dyslexia, or cognitive disabilities
  need control over text presentation.
- **Where it applies:** Blocks of text, especially long-form content.
- **Preferred implementation:** Provide a mechanism for users to select
  foreground and background colors, keep line width to no more than 80
  characters (40 for CJK), avoid justified text, use line spacing of at least
  space-and-a-half within paragraphs, and paragraph spacing at least 1.5 times
  larger than line spacing. Text must resize to 200% without horizontal
  scrolling.
- **Exceptions and limits:** The mechanism may be supplied by the browser or
  user agent; content is not required to use these values by default. A
  65-character line is a reasonable design target, not the normative maximum.
  CSS `max-inline-size` is not a complete visual-presentation mechanism by
  itself.
- **Automation and manual assessment:** Measure rendered line lengths, test
  200% text resize, text-spacing overrides, and presentation controls. Some
  checks can be automated; the availability of a real user mechanism needs
  manual review.
- **Related guidance:** [User Personalization](./USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.md),
  [Light and Dark Mode](./LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES.md),
  [Content Design](./CONTENT_DESIGN_ACCESSIBILITY_BEST_PRACTICES.md).

### 6.2 2.2.4 Interruptions

- **User need:** Interruptions break concentration, can cause data loss, and
  are especially disruptive for people with cognitive or attention
  disabilities.
- **Where it applies:** Alerts, chat popups, promotional modals, auto-updating
  content, and notifications.
- **Preferred implementation:** Let users postpone or suppress non-emergency
  interruptions. Prefer a non-modal, polite notification with a persistent
  record.
- **Exceptions and limits:** Emergencies are excepted. Do not label marketing
  or convenience messages as emergencies.
- **Automation and manual assessment:** Manual testing of the interruption
  behavior is required; a scanner cannot evaluate timing and modality.
- **Related guidance:** [ARIA Live Regions](./ARIA_LIVE_REGIONS_BEST_PRACTICES.md),
  [User Personalization](./USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.md).

### 6.3 2.2.5 Re-authenticating

- **User need:** A session timeout should not destroy work or force a user to
  re-enter data.
- **Where it applies:** Authenticated forms, applications, and multi-step
  processes.
- **Preferred implementation:** Preserve user-entered data safely across
  re-authentication, or save progress. Combine with warning and extension
  behavior. Do not preserve sensitive data without a privacy and security
  decision.
- **Exceptions and limits:** Data preservation must respect privacy, security,
  and consent requirements. A security requirement does not remove the need to
  preserve the user's work where it can be stored safely.
- **Automation and manual assessment:** Simulate session expiry and verify
  preservation. This is behavioral testing, not a rule scan.
- **Related guidance:** [Forms](./FORMS_ACCESSIBILITY_BEST_PRACTICES.md),
  [Progressive Enhancement](./PROGRESSIVE_ENHANCEMENT_BEST_PRACTICES.md).

### 6.4 2.2.6 Timeouts

- **User need:** Users need to know how long an inactivity period lasts before
  data may be lost.
- **Where it applies:** Authenticated sessions, forms, and any workflow that
  expires.
- **Preferred implementation:** Warn users about inactivity limits that could
  cause data loss. Preserve data for more than 20 hours where privacy and
  security allow, or warn clearly.
- **Exceptions and limits:** The criterion allows data preservation for more
  than 20 hours as an alternative. Privacy regulation may require consent
  before preservation; involve privacy and legal owners.
- **Automation and manual assessment:** Simulate inactivity and verify the
  warning. Automated checks cannot confirm the clarity of the message.
- **Related guidance:** [Forms](./FORMS_ACCESSIBILITY_BEST_PRACTICES.md).

### 6.5 3.1.5 Reading Level

- **User need:** People with cognitive and learning disabilities, and people
  reading in a second language, need content they can understand.
- **Where it applies:** General-audience content, instructions, legal or
  medical explanations, and error messages.
- **Preferred implementation:** Write plainly. Where text requires reading
  ability beyond lower secondary education, provide supplemental content or a
  simpler version. Grade 8 is a common practical local target for general
  audiences, not an exact universal WCAG requirement.
- **Exceptions and limits:** Proper names and titles are removed from the
  assessment. Technical content may need a simplified companion rather than
  simplification that removes necessary meaning.
- **Automation and manual assessment:** Readability formulas are rough
  indicators only. Review with the intended audience, including people with
  cognitive disabilities, where possible.
- **Related guidance:** [Plain Language](./PLAIN_LANGUAGE_ACCESSIBILITY_BEST_PRACTICES.md),
  [Content Design](./CONTENT_DESIGN_ACCESSIBILITY_BEST_PRACTICES.md).

### 6.6 3.1.6 Pronunciation

- **User need:** When pronunciation changes meaning, people who use screen
  readers or read aloud need a way to identify it.
- **Where it applies:** Homographs, names, technical terms, and content in
  languages with ambiguous pronunciation.
- **Preferred implementation:** Provide a pronunciation guide, phonetic
  spelling, audio sample, or glossary entry where meaning depends on
  pronunciation.
- **Exceptions and limits:** The criterion applies only where meaning is
  ambiguous without the pronunciation.
- **Automation and manual assessment:** Content and language review is
  required; no reliable automated rule exists.
- **Related guidance:** [Plain Language](./PLAIN_LANGUAGE_ACCESSIBILITY_BEST_PRACTICES.md),
  [Content Design](./CONTENT_DESIGN_ACCESSIBILITY_BEST_PRACTICES.md).

### 6.7 3.3.5 Help

- **User need:** People need help at the point where they are stuck, not only
  on a separate help page.
- **Where it applies:** Forms, complex processes, authentication, and
  consequential actions.
- **Preferred implementation:** Provide context-sensitive help near the task,
  such as instructions, examples, and a link to relevant help that does not
  destroy entered data.
- **Exceptions and limits:** The criterion requires help to be available; the
  form it takes depends on the service.
- **Automation and manual assessment:** Manual task testing is required.
  Automated checks can confirm that a help link exists, not that it helps.
- **Related guidance:** [Forms](./FORMS_ACCESSIBILITY_BEST_PRACTICES.md),
  [Content Design](./CONTENT_DESIGN_ACCESSIBILITY_BEST_PRACTICES.md).

### 6.8 3.3.6 Error Prevention (All)

- **User need:** People need to avoid irreversible mistakes in submitted
  information.
- **Where it applies:** Any page that requires the user to submit information,
  including non-financial and non-legal submissions.
- **Preferred implementation:** Make submissions reversible, check entered data
  and offer correction, or provide a review-and-confirm step. Keep entered data
  when returning to the form.
- **Exceptions and limits:** At least one of Reversible, Checked, or Confirmed
  must be true. Confirmation must allow correction, not only a final "yes".
- **Automation and manual assessment:** Exercise submission, cancellation,
  reversal, and recovery manually. Automated rules cannot establish error
  prevention.
- **Related guidance:** [Forms](./FORMS_ACCESSIBILITY_BEST_PRACTICES.md).

### 6.9 3.3.9 Accessible Authentication (Enhanced)

- **User need:** Cognitive function tests — remembering a password, solving a
  puzzle, transcribing a code — exclude people with cognitive disabilities and
  burden everyone.
- **Where it applies:** Sign-in, registration, account recovery,
  re-authentication, and step-up verification.
- **Preferred implementation:** Support passkeys or another method that does
  not rely on a cognitive function test, allow password managers and paste,
  do not block autofill, and offer a mechanism to assist where a test is
  unavoidable. Preserve the account-security intent.
- **Exceptions and limits:** Alternative method or assistive mechanism. This is
  stricter than 3.3.8 Accessible Authentication (Minimum): the object
  recognition and user-provided-content allowances in 3.3.8 are not part of
  3.3.9, so those tests need a permitted alternative or mechanism here.
- **Automation and manual assessment:** Exercise supported authentication
  alternatives with keyboard, screen reader, and password manager. Automated
  checks cannot evaluate the authentication flow.
- **Related guidance:** [Forms](./FORMS_ACCESSIBILITY_BEST_PRACTICES.md),
  [User Personalization](./USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.md).

## 7. Category 3: Content-specific and specialist investments

These criteria may require additional production resources, specialist
expertise, or operational commitments. They should be identified during
planning, not after publication.

### 7.1 1.2.6 Sign Language (Prerecorded)

- **User need:** Deaf people who use a signed language as their first language
  may understand sign language more reliably than written captions.
- **Where it applies:** Prerecorded audio content in synchronized media,
  especially essential information, public services, and announcements.
- **Preferred implementation:** Provide sign-language interpretation in a
  visible, adequately sized region of the video, or an equivalent linked
  version. Use qualified interpreters and keep the signed content synchronized.
- **Exceptions and limits:** The criterion defines no exceptions. If the
  content has prerecorded audio in synchronized media, sign language is
  required for conformance at Level AAA; deciding not to produce it is a known
  gap, not a permitted exception.
- **Automation and manual assessment:** Specialist production and review are
  required. Automated tools cannot evaluate interpretation quality.
- **Related guidance:** [Audio and Video](./AUDIO_VIDEO_ACCESSIBILITY_BEST_PRACTICES.md).

### 7.2 1.2.7 Extended Audio Description (Prerecorded)

- **User need:** Blind and low-vision users need access to visual information
  when ordinary audio description cannot fit into existing pauses.
- **Where it applies:** Prerecorded video where essential visual information
  cannot be described without pausing the video.
- **Preferred implementation:** Produce extended audio description that pauses
  the video as needed and includes it in the player. Provide a transcript that
  includes the descriptions.
- **Exceptions and limits:** The criterion applies where pauses in foreground
  audio are insufficient. It does not require extended description where
  standard audio description already conveys the sense of the video.
- **Automation and manual assessment:** Specialist production and review are
  required, plus player testing with the description track enabled.
- **Related guidance:** [Audio and Video](./AUDIO_VIDEO_ACCESSIBILITY_BEST_PRACTICES.md).

### 7.3 1.2.8 Media Alternative (Prerecorded)

- **User need:** People who cannot see or hear the media, and people who
  process text better, need an equivalent alternative.
- **Where it applies:** All prerecorded synchronized media and prerecorded
  video-only media.
- **Preferred implementation:** Provide a complete text alternative that
  includes dialogue, speaker identification, and descriptions of significant
  sounds and visual information. Keep it synchronized with the published
  media.
- **Exceptions and limits:** The alternative must present equivalent
  information, not a summary. A captions file alone is not a media
  alternative.
- **Automation and manual assessment:** Specialist content review and
  synchronization checks are required.
- **Related guidance:** [Audio and Video](./AUDIO_VIDEO_ACCESSIBILITY_BEST_PRACTICES.md).

### 7.4 1.2.9 Audio-only (Live)

- **User need:** Deaf and hard-of-hearing users need equivalent information
  from live audio.
- **Where it applies:** Live audio-only streams, events, meetings, and
  broadcasts.
- **Preferred implementation:** Provide real-time captions, a live text
  alternative, or another equivalent alternative that presents the same
  information.
- **Exceptions and limits:** The criterion has no exceptions. If the event is
  live audio-only, an equivalent alternative is required for conformance.
- **Automation and manual assessment:** Operational capability and specialist
  staffing are required. Test the alternative in a realistic live run.
- **Related guidance:** [Audio and Video](./AUDIO_VIDEO_ACCESSIBILITY_BEST_PRACTICES.md).

### 7.5 1.4.7 Low or No Background Audio

- **User need:** People with hearing loss and people in noisy environments need
  foreground speech to remain intelligible.
- **Where it applies:** Prerecorded audio-only content that is primarily
  foreground speech, excluding audio CAPTCHAs, audio logos, and primarily
  musical vocalization.
- **Preferred implementation:** Remove background sound, provide a control to
  turn it off, or keep it at least 20 decibels below foreground speech, apart
  from occasional sounds lasting one or two seconds.
- **Exceptions and limits:** The three conditions above define applicability.
  The exception for occasional brief sounds is narrow.
- **Automation and manual assessment:** Audio measurement and listening review
  are required; this is not a browser-rule check.
- **Related guidance:** [Audio and Video](./AUDIO_VIDEO_ACCESSIBILITY_BEST_PRACTICES.md).

## 8. Progressive adoption and regression prevention

### 8.0 The improvement cycle

Treat accessibility as a cycle rather than a one-time pass:

1. Start from user needs and project requirements.
2. Meet the WCAG 2.2 A and AA baseline.
3. Apply the preferred AAA implementation defaults from category 1.
4. Make contextual AAA improvements where the feature and user need justify
   them.
5. Address inclusive-design needs beyond WCAG.
6. Gather evidence and user feedback.
7. Improve continuously, and repeat from step 1.

The cycle is progressive improvement, not a requirement to complete every AAA
criterion before considering broader user needs.

### 8.1 Adopt in tiers

| Tier | Criteria | Default expectation |
|---|---|---|
| Preferred defaults | Category 1 | Identify and implement during ordinary work. |
| Contextual decisions | Category 2 | Raise explicitly when the relevant feature is designed or changed. |
| Specialist investments | Category 3 | Identify during planning; require production and specialist ownership. |

Do not wait for a comprehensive AAA program to make a low-risk improvement.

### 8.2 Record a baseline before a redesign

Capture measurable enhanced accessibility before changing a shared component or
design token:

- text and non-text contrast ratios for key pairs;
- rendered target dimensions;
- focus indicator width, area, offset, and contrast change;
- whether focus is fully visible under sticky content;
- reduced-motion behavior;
- reading measure and line spacing.

A redesign that drops normal-text contrast from 8:1 to 4.6:1, or targets from 48
to 24 pixels, can still pass AA. It is still a regression to detect, report, and
review. For the preference policy in [section 5.2](#52-146-contrast-enhanced),
a reviewed change that keeps AA in default and less-contrast modes and achieves
AAA in the more-contrast mode is not a regression solely because the default
ratio is lower. Verify all relevant themes and states; honor stricter project
requirements and avoid unnecessary reductions in existing usable contrast.

### 8.3 Classify regressions

| Regression type | Example | Default treatment |
|---|---|---|
| Required accessibility | Keyboard trap, missing label, AA contrast failure | Blocking; fix before release. |
| Explicitly established enhanced requirement | A project required 7:1 and the change falls to 4.6:1 | Blocking under local policy. |
| Aspirational strength | A previously 48-pixel target reduced to 32 pixels | Visible, evaluated, and justified; not automatically blocking. |
| Improvement | Contrast raised from 4.8:1 to 7.2:1 | Record as achieved enhancement. |

Do not invent a score or alter fingerprint identity to support this. Report the
change, the measurement, the affected task, and the decision.

## 9. Accessibility beyond WCAG

WCAG is not the whole of accessibility. These practices matter independently of
whether they map to a success criterion:

- cognitive accessibility, including plain language and reduced memory demands;
- user personalization of text, spacing, themes, motion, and density;
- adjustable information density without hiding essential content;
- light, dark, increased-contrast, forced-color, and custom themes;
- reduced motion and user control of animation;
- customizable keyboard shortcuts;
- accessible print styles;
- progressive enhancement and useful behavior without JavaScript;
- low-bandwidth and low-data access to equivalent information;
- resilient forms and workflows that preserve work;
- accessible authoring experiences, informed by
  [ATAG](https://www.w3.org/TR/ATAG20/); and
- research and testing with people with disabilities.

These are not Level AAA success criteria. Do not label them as AAA criteria,
and do not use them as a substitute for a criterion that does apply.

Prefer improvements that benefit both accessibility and sustainability.
Simpler markup, fewer dependencies, and smaller assets usually help both.

## 10. Guidance for human contributors

During design and implementation:

1. Identify the required criteria and the applicable AAA opportunities.
2. Check whether an existing design token or component already provides an
   enhanced behavior. Reuse it instead of adding a competing pattern.
3. Implement low-risk improvements within scope.
4. Escalate decisions that change security architecture, brand identity,
   editorial meaning, information density, or application behavior.
5. Record significant deferred opportunities with an owner and review date.
6. Test the rendered result, not only the source.

Use [Accessibility Roles and Responsibilities Mapping
(ARRM)](https://www.w3.org/WAI/planning/arrm/) to identify who owns a decision.
Do not invent role mappings for your organization.

## 11. Guidance for AI agents

Agents should consider enhanced accessibility without being asked. For each new
or modified feature:

1. Identify relevant required accessibility criteria.
2. Identify applicable AAA opportunities.
3. Examine existing accessibility strengths that must be preserved.
4. Implement practical, low-risk enhancements within the requested scope.
5. Escalate meaningful trade-offs to the appropriate human decision-maker.
6. Evaluate the resulting implementation.
7. Report verified improvements, remaining opportunities, and testing
   limitations.

### Act without asking

- Choose a practical 44 by 44 CSS-pixel target for a new button.
- Reach 7:1 text contrast inside `@media (prefers-contrast: more)`.
- Use descriptive link text, real headings, and native landmarks.
- Honor reduced motion with a targeted rule.
- Preserve user input across validation and session expiry where it is safe.
- Support password managers and accessible authentication methods.

### Escalate instead of deciding alone

- security architecture and authentication policy;
- brand identity and logo treatment;
- editorial meaning, information density, or content simplification that
  changes what the organization communicates;
- application behavior, such as removing a timed process or changing a
  confirmation flow;
- data preservation that creates privacy or retention obligations;
- media production, sign language, translation, and specialist services.

Explain the opportunity, affected users, relevant criterion, proposed
implementation, alternatives, costs and risks, and the evidence required.

### Never

- invent user research, assistive technology testing, or conformance evidence;
- dismiss a barrier because its mapping is AAA;
- assign low severity automatically because a criterion is AAA;
- claim that a rule scan or a list of satisfied criteria proves conformance;
- add a dependency for a capability the platform already provides.

## 12. Reporting enhanced accessibility

Report enhanced accessibility separately from required findings:

- **Verified satisfied:** criterion, scope, evidence, date, and evaluator.
- **Confirmed opportunity:** the barrier or improvement, user impact, and
  criterion.
- **Requires evaluation:** an unresolved indicator, with its evidence status.
- **Not tested:** explicitly recorded, not inferred as passing.
- **Not applicable:** with a brief reason.

Where comparable evidence exists, show progress over time: newly achieved
enhancements, remaining opportunities, regressions, and deferred improvements.

Counts must name the unit (criteria, findings, pages, or components), the
scope, the denominator, and the evidence date. Do not publish an AAA score, an
"AAA percentage," or a partial-conformance badge.

See [Accessibility Finding Tracking](./ACCESSIBILITY_FINDING_TRACKING.md) and
[Accessibility Bug Reporting](./ACCESSIBILITY_BUG_REPORTING_BEST_PRACTICES.md).

## 13. Testing and evidence

### 13.1 Automated checks

Axe-core 4.11 includes three Level AAA rules, disabled by default:

| Rule | Relevant criterion | What it can and cannot do |
|---|---|---|
| `color-contrast-enhanced` | 1.4.6 | Finds some text contrast failures; cannot resolve every background, image, or overlay. |
| `identical-links-same-purpose` | 2.4.9 | Flags identical link text with different destinations for contextual review. |
| `meta-refresh-no-exceptions` | 2.2.4 and 3.2.5 | Flags meta refresh without exceptions; does not evaluate every timing or interruption behavior. |

Run baseline and enhanced scans separately. Keep incomplete results, verify
rule availability against the installed axe-core version, and never treat the
absence of violations as conformance. See
[CI/CD Accessibility](./CI_CD_ACCESSIBILITY_BEST_PRACTICES.md) for a
baseline-plus-enhanced example.

### 13.2 Behavioral and manual checks

| Opportunity | Practical assessment |
|---|---|
| 2.5.5 Enhanced targets | Measure rendered target dimensions and hit areas. |
| 2.4.12 Fully visible focus | Check bounding boxes, clipping, scrolling, and overlays. |
| 2.4.13 Focus appearance | Compare focused and unfocused screenshots; measure indicator area and contrast change. |
| 1.4.8 Visual presentation | Measure rendered line length; test 200% text resize and presentation controls. |
| 2.3.3 Reduced motion | Emulate the preference and exercise the interaction. |
| 2.5.6 Concurrent input | Complete the task with each supported input mechanism. |
| 2.2.5 Re-authentication | Simulate expiry and verify preservation of work. |
| 3.3.6 Error prevention | Exercise review, cancellation, reversal, and recovery. |
| 3.3.9 Accessible authentication | Exercise supported alternatives with keyboard, screen reader, and password manager. |

For checks that need contextual judgment, report evidence and unresolved
questions rather than a definitive pass or fail. Do not introduce a new testing
engine when existing infrastructure is sufficient.

## 14. Definition of Done

For a change that affects in-scope content or behavior:

- [ ] Required AA criteria were identified and evaluated.
- [ ] Applicable AAA criteria were identified.
- [ ] Low-risk enhancements were implemented, or a reason was recorded.
- [ ] Existing enhanced accessibility was preserved, or a regression was
      reported and reviewed.
- [ ] Decisions that needed design, content, product, security, or specialist
      input were escalated.
- [ ] Relevant automated checks ran, with tool version, rules, scope, and
      results recorded.
- [ ] Relevant keyboard, zoom, reflow, theme, contrast, and assistive technology
      checks were performed or handed off precisely.
- [ ] Incomplete results, untested criteria, limitations, and deferred
      opportunities are documented.
- [ ] No conformance claim, score, or percentage exceeds the evidence.
- [ ] Reporting separates required findings from enhanced opportunities and
      broader inclusive-design work.

## 15. Common failure modes

| Failure | Correct approach |
|---|---|
| Treating an AAA criterion as an AA requirement | Label its level accurately; classify it as `aspirational` under an AA target unless elevated. |
| Assigning minor severity to every AAA finding | Assess user impact; a criterion level is not a severity. |
| Claiming AAA conformance from a list of satisfied criteria | Make only a scoped, evidence-based claim, or describe the target and progress. |
| Requiring full AAA conformance universally | Pursue applicable criteria and document scoping decisions. |
| Ignoring a defined exception | Use the actual exception text and record the facts that support it. |
| Applying the AA minimum to a new design | Attempt the enhanced default first. |
| Adding a dependency or overlay | Prefer native platform capabilities and existing patterns. |
| Treating beyond-WCAG practice as a normative AAA criterion | Keep the distinction explicit. |
| Dropping an aspirational finding because it is not a blocker | Keep it visible in reporting with its evidence status. |
| Blocking every merge on every enhanced rule result | Gate only required criteria, explicit local requirements, or reviewed regressions. |

## 16. Related guides

- [Examples index](./README.md)
- [Beyond AA Evaluation Scenarios](./BEYOND_AA_EVALUATION_SCENARIOS.md)
- [Accessibility Finding Tracking](./ACCESSIBILITY_FINDING_TRACKING.md)
- [Accessibility Bug Reporting](./ACCESSIBILITY_BUG_REPORTING_BEST_PRACTICES.md)
- [CI/CD Accessibility](./CI_CD_ACCESSIBILITY_BEST_PRACTICES.md)
- [Manual Accessibility Testing](./MANUAL_ACCESSIBILITY_TESTING_GUIDE.md)
- [Behavioral Accessibility Automation](./BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md)
- [Color Contrast](./COLOR_CONTRAST_ACCESSIBILITY_BEST_PRACTICES.md)
- [Keyboard](./KEYBOARD_ACCESSIBILITY_BEST_PRACTICES.md)
- [Touch and Pointer](./TOUCH_POINTER_ACCESSIBILITY_BEST_PRACTICES.md)
- [Navigation](./NAVIGATION_ACCESSIBILITY_BEST_PRACTICES.md)
- [Anchor Links](./ANCHOR_LINKS_ACCESSIBILITY_BEST_PRACTICES.md)
- [Content Design](./CONTENT_DESIGN_ACCESSIBILITY_BEST_PRACTICES.md)
- [Plain Language](./PLAIN_LANGUAGE_ACCESSIBILITY_BEST_PRACTICES.md)
- [Forms](./FORMS_ACCESSIBILITY_BEST_PRACTICES.md)
- [User Personalization](./USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.md)
- [Light and Dark Mode](./LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES.md)
- [Audio and Video](./AUDIO_VIDEO_ACCESSIBILITY_BEST_PRACTICES.md)
- [Axe Rules Reference](./AXE_RULES_REFERENCE.md)

## References

### Normative

- [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/)
- [WCAG 2.2 conformance requirements](https://www.w3.org/TR/WCAG22/#conformance)
- [Understanding WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/)
- [WCAG 2.2 Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/)
- [WCAG 2.2 Techniques](https://www.w3.org/WAI/WCAG22/Techniques/)
- [Authoring Tool Accessibility Guidelines (ATAG) 2.0](https://www.w3.org/TR/ATAG20/)

### W3C guidance

- [Making Content Usable for People with Cognitive and Learning Disabilities](https://www.w3.org/TR/coga-usable/)
- [Accessibility Roles and Responsibilities Mapping (ARRM)](https://www.w3.org/WAI/planning/arrm/)
- [WAI: Evaluating Web Accessibility](https://www.w3.org/WAI/test-evaluate/)

### Machine-readable standards

- [wai-yaml-ld](https://github.com/mgifford/wai-yaml-ld)

### Informative discussion of AAA

- [WebAIM: Four Reasons to Give WCAG AAA a Second Look](https://webaim.org/blog/wcag-aaa-second-look/)
- [Bogdan Cerovac: Why is reaching WCAG level AAA not recommended?](https://cerovac.com/a11y/2024/08/why-is-reaching-wcag-level-aaa-not-recommended/)

These articles informed this guide's framing. They are not normative and do
not replace the W3C Recommendation.

---

This guide is available under the repository's [MIT License](../LICENSE).
