---
title: Preference Policy and Preference-Aware Accessibility
description: Canonical policy for user preferences, semantic colour tokens, system colours, colour-independent design and deterministic verification
---

# Preference Policy and Preference-Aware Accessibility

This is the canonical policy for how user preferences affect accessibility in
this repository's guidance, reference implementation and tests. Topic guides
contain the implementation detail for their subject; this page defines the
rules they share.

**Status:** project policy, not a WCAG requirement. **Baseline:** WCAG 2.2
Level AA. **Applicable AAA opportunities** are identified separately and are
never presented as the baseline. **Policy reviewed:** 2026-12-09. **Browser
observations:** see [browser-preferences.json](./browser-preferences.json) and
[System Colour Observatory](./observatory/README.md).

This page does not claim that this repository, its examples or any adopting
project conforms to WCAG. A passing automated check is not a conformance result.

---

## 1. What this policy is for

A user preference is a request about presentation. It is not a diagnosis, a
device class, or a demographic inference. Accessibility work must:

- keep an accessible default for everyone;
- respond to an expressed preference when the platform exposes it;
- keep preference dimensions independent of one another;
- keep meaning available without colour, motion, transparency or pointer input;
- verify the rendered result, not only the source values; and
- state plainly what was measured, what was emulated, and what remains a human
  judgement.

WCAG Level AA remains the default conformance target. AA is a minimum, not a
design target. Do not reduce an existing accessible contrast ratio merely
because it exceeds AA.

## 2. Contrast policy

| Preference | Required project behaviour |
| :--- | :--- |
| `no-preference` | Accessible default presentation meeting AA. The reference themes exceed AA for normal text. |
| `more` | Target SC 1.4.6 enhanced text contrast (7:1 normal, 4.5:1 large) and strengthen visual distinctions. |
| `less` | Reduce unnecessary visual intensity, decoration and shadow while retaining AA in author-defined themes. |
| `custom` | Preserve user-selected colours and avoid imposing an unrelated author palette. |
| `forced-colors: active` | Respect browser-enforced colours and preserve meaning, visibility and operability. |

| Visual information | AA | Enhanced target |
| :--- | ---: | ---: |
| Normal text | 4.5:1 | 7:1 |
| Large text | 3:1 | 4.5:1 |
| Applicable non-text information | 3:1 | Stronger contrast where useful; no normative AAA ratio |

WCAG 2.2 defines large-scale text as at least 18 point (approximately 24 CSS
pixels) at normal weight, or 14 point (approximately 18.67 CSS pixels) when
bold. Thin or unusual typefaces can meet the computed ratio and still be hard
to read. Logotypes, pure decoration and inactive components are exceptions; the
exceptions are not design targets. Do not extend them to ordinary content.

Do not describe a 4.5:1 non-text target as a normative AAA requirement. SC 1.4.6
applies to text and images of text. Non-text contrast is SC 1.4.11, which has a
3:1 minimum and no Level AAA counterpart in WCAG 2.2.

Do not round a failing ratio upward. Compare the full-precision value with the
threshold. WCAG's Understanding document for SC 1.4.3 is explicit that computed
values are not rounded (for example, 4.499:1 does not meet 4.5:1).

### 2.1 User-selected colours and the conforming return path

WCAG's informative Understanding document for SC 1.4.3 allows authors to provide
mechanisms that let people choose foreground and background combinations:

> Some people with cognitive disabilities require color combinations or hues
> that have low contrast, and therefore we allow and encourage authors to provide
> mechanisms to adjust the foreground and background colors of the content.
> Some of the combinations that could be chosen may have contrast levels that
> will be lower than those specified here. This is not a violation of this
> success criterion, provided there is a mechanism that will return to the
> required values set out here.

The exact conditions are:

1. the low-contrast combination is chosen by the user, not imposed by the author;
2. the author provides a mechanism that returns to a presentation meeting the
   required ratio; and
3. a conforming presentation remains available in the same environment.

[G174](https://www.w3.org/WAI/WCAG22/Techniques/general/G174) describes a
sufficient technique in the same terms: a control with sufficient contrast that
switches to a presentation with sufficient contrast. This is an informative
interpretation, not a blanket exemption.

**Project position.** This repository will not use that latitude to reduce text
below AA automatically when `prefers-contrast: less` matches. The author's own
theme must retain AA. The return path matters when the site offers a real
user-selected palette: the site must offer a labelled way back to its accessible
default and must not store the low-contrast choice as the only state.

### 2.2 Softer presentations without losing readability

A quieter presentation can use:

- off-white or charcoal surfaces instead of pure white or black;
- lower-contrast decorative dividers, shadows and textures;
- fewer saturated accent colours; and
- unchanged or larger type, line height and spacing.

It must not use text below AA, remove focus indicators, or remove the non-colour
cues that distinguish links, states and validation.

When reducing decoration, verify controls, focus indicators and overlapping
surfaces remain distinguishable without shadows. Preserve a visible border or
outline where a shadow was the only cue. Large blurred shadows can increase
painting work when their surface is repainted; browsers may reuse painted
content, so measure representative interactions before reporting savings.
See the [sustainability policy](../../SUSTAINABILITY.md). Frame timing alone
does not establish energy or emissions savings.


## 3. Preference precedence

From highest to lowest:

1. **Browser-enforced user colours and applicable user styles.** Forced colours,
   user style sheets and user-agent substitutions.
2. **Explicit site-level choices for the relevant dimension.** For example a
   site's Light/Dark, More/Less contrast, Reduce motion or Enhanced visual
   distinctions control.
3. **Browser and operating-system preferences.** The media features that express
   the user's environment.
4. **Accessible project defaults.**

Consequences:

- Author styles or site-level preferences must not defeat genuine forced colours.
  Do not set `forced-color-adjust: none` globally, and do not simulate forced
  colours with a filter.
- An explicit site choice for one dimension does not silently choose another.
  More contrast must not select light mode; less contrast must not select dark
  mode; reduced motion must not change colours; reduced transparency must not
  remove meaningful boundaries.
- A **System** option must remove the site override rather than snapshot the
  current value, so the page keeps responding to later changes.
- Browsers do not always expose user style sheets or custom contrast palettes.
  Where a preference cannot be observed, say so and fall back to the accessible
  default rather than guessing.

### 3.1 Browser preferences are defaults, not locks

The operating-system or browser preference describes the user's **default**. It
does not remove the user's ability to choose a different presentation on a
particular site, and it does not make a site-level control redundant.

- When no site-level choice exists, follow the browser or operating-system
  preference.
- When the site offers a control for a dimension, an explicit choice applies to
  that site and overrides the browser preference **for that dimension only**.
- Offer **System** or **Default** so the user can return to the browser
  preference. System must keep following later changes rather than snapshotting
  the current value.
- Do not remove the control because the browser preference already matches. A
  user may want to try the other presentation, or may need it on this site for
  readability, contrast, glare, context or personal preference.
- Do not treat a browser preference as a permanent statement of need or as a
  diagnosis. A user may use dark at the operating-system level and prefer light
  on one site, or the reverse.
- The override is scoped: it does not affect other sites or other dimensions, and
  it never overrides forced colours, user styles or other browser-enforced
  values.
- Persist only the explicit site choice, not the resolved value, and do not
  collect preference telemetry.

A site-level selector is therefore an override offered **in addition to** the
browser preference, not a replacement for it. The browser preference remains the
default that System returns to.

### 3.2 Optional persistence and first paint

Start with readable CSS defaults that follow the system even without scripts.
If a person explicitly chooses a site theme, apply the recognized saved override
as early as the site's script policy allows, before loading the theme CSS where
practical. An early script can reduce, not guarantee the absence of, a flash.
Use a permitted same-origin script or a CSP-approved inline script; never weaken
the content security policy to add this convenience.

Use a namespaced, versioned record for related choices. Share the same resolver
between initialization and subsequent changes. Accept known values only, not
arbitrary CSS. System removes that dimension's override; do not save the resolved
OS value. Treat unavailable storage, invalid JSON and unknown versions as
unavailable or unrecognized saved preferences, not as application failures.
If saving fails, retain the in-memory choice and tell the person it may be lost
on reload. Reset only the intended choices, never all origin storage.

The [optional settings example](./settings/index.html) uses the existing theme
tokens and a single local record. Unlike the storage-free laboratory, it
demonstrates persistence; it does not transmit choices. Test cold load with a
saved theme opposite to the OS theme, scripts off, malformed records, blocked
reads, failed writes, live OS changes, reset and reload. A computed style check
after load is not proof of a flash-free first paint: inspect a filmstrip on a
representative connection and record the result.


## 4. Supported preferences and progressive enhancements

The machine-readable inventory, including BCD versions, fallbacks and
verification methods, is [browser-preferences.json](./browser-preferences.json).
The summary:

| Media feature | Project status | Implementation |
| :--- | :--- | :--- |
| `prefers-color-scheme: light` / `dark` | Required | Complete token pairs; System/Light/Dark where a site control exists. |
| `prefers-contrast: no-preference` | Required | Accessible default. |
| `prefers-contrast: more` | Required | Enhanced text contrast plus stronger boundaries, focus and underlines. |
| `prefers-contrast: less` | Required | Quieter decoration and surfaces; AA retained. |
| `prefers-contrast: custom` | Required | Stop imposing the author palette; use system colours as the observable fallback. |
| `forced-colors: active` | Required | Browser palette respected; narrowly scoped corrections only. |
| `prefers-reduced-motion: reduce` | Required | Non-essential movement removed or replaced; state changes kept. |
| `inverted-colors: inverted` | Progressive enhancement | Respect the inversion; no global counter-inversion. Targeted review only. |
| `prefers-reduced-transparency: reduce` | Progressive enhancement | Opaque replacements for translucent surfaces and backdrop filters. |
| `prefers-reduced-data` | Deferred | No dependency. Resource-efficient defaults apply to everyone. |

Limited support is not a reason to omit an inexpensive enhancement. It is a
reason to keep the fallback complete and to record which environments were
actually exercised.

`pointer`, `any-pointer`, `hover`, `any-hover`, `color-gamut` and
`dynamic-range` describe environmental capabilities, not necessarily a user
preference. Use them to improve comfort and rendering; do not use them to infer a
disability, gate essential interaction, or remove keyboard access.

Also address browser zoom, default font size, text-spacing overrides and custom
style sheets. These are user-agent mechanisms; the page must reflow and remain
operable without a site-specific control.

### 4.1 Combined typography and decoration checks

Exercise the largest offered text setting together with wider text spacing,
authored capitalization and an alternative reading font. A 175% site setting
is an example, not a substitute for WCAG's separate 200% resize check. Use
relative text sizing, flexible containers, minimum heights and padding.
Check long or translated labels, validation messages, headings, focus and
actions for clipping or overlap; page overflow alone misses clipped text.

Apply the WCAG 1.4.12 values together where applicable: line height 1.5 times
font size, spacing following paragraphs 2 times font size, letter spacing
0.12em and word spacing 0.16em. Test 200% text resize and 320 CSS pixel reflow
separately. Record the baseline, each override and the combined stress case
without confusing it with criterion-level conformance.

Allow removal of decorative transformations with `text-transform: none`;
this restores authored case, not sentence case for text actually typed in
capitals. Offer an optional reading font with a system fallback and a way
to return to the default. Do not infer disability, change meaningful
capitalization, or claim that one typeface helps everybody.

The [optional settings example](./settings/index.html) illustrates these
controls without loading a font from the network. Test low-decoration mode
and forced colours as well as normal light and dark themes. See the
[behavioral reflow and spacing guidance](../BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md)
and [project style standards](../../docs/STYLES.md).


### 4.2 Pause moving and automatically updating content

WCAG 2.2.2 applies to moving, blinking or scrolling information that starts
automatically, lasts more than five seconds and is presented alongside other
content: provide pause, stop or hide unless the movement is essential.
Automatically updating information presented alongside other content requires
pause, stop, hide or update-frequency control unless essential, with no
five-second threshold for this branch. See
[Understanding Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html).

Provide a page-level pause control when relevant and retain any needed
component-specific controls. Do not equate an OS reduced-motion preference
with a user's deliberate pause. Respect reduced motion, keep state changes
visible without animation and never restart a paused component on blur,
hover-out or a new component's insertion. Manual navigation remains
available. If the person resumes, do so deliberately; continue respecting
reduced motion. For a live feed, distinguish paused or stale information,
communicate when updates resume, and preserve an explicit update-frequency
or refresh mechanism when appropriate.

A CSS rule that stops animations cannot stop JavaScript timers or embedded
players by itself. Register relevant components with the page's pause
controller; remove registrations and timers when they leave. Apply the
current pause state before starting newly inserted components. Only hide
the control when no applicable component exists. Preserve focus if a
control disappears. The [settings example](./settings/index.html) contains
an unanimated automatically updating example; it is not a universal pause
implementation for third-party media.


For a site-level settings panel, apply the
[settings panel integration guide](../ACCESSIBILITY_SETTINGS_PANEL_BEST_PRACTICES.md).
A panel must remain usable while its own typography and colour preferences
change. An inline or non-modal control may be preferable when reading the
page and changing its settings at the same time.


## 5. Semantic tokens and visual affordances

The shared reference theme is [theme.css](./theme.css), generated from
[palettes.json](./palettes.json). Tokens describe purpose, not appearance:
surfaces, primary and secondary text, links and visited links, fields, buttons,
control boundaries, focus, selected and current states, error/warning/success,
disabled controls, meaningful graphics, chart series and decorative effects.

Keep visual affordances separate from colour:

| Affordance tokens | Purpose |
| :--- | :--- |
| `--control-border-width`, `--boundary-width` | Boundary strength without changing hue. |
| `--focus-width`, `--focus-offset` | Focus ring size and separation. |
| `--underline-width`, `--underline-offset` | Link distinguishability. |
| `--selected-weight` | Selected-state typography. |
| `--icon-stroke` | Icon and chart stroke weight. |
| `--target-size`, `--reading-measure`, `--radius` | Usability, not decoration. |

Use CSS media queries for ordinary preference adaptation. Use minimal JavaScript
only for explicit user controls, author simulations and inspection features. Do
not add polling or browser-specific workarounds merely to detect unsupported
preferences.

### 5.1 Modern CSS evaluation

| Feature | Decision | Reason |
| :--- | :--- | :--- |
| `color-scheme` | Adopted | Makes native controls and system colours follow the chosen scheme. |
| `currentColor` | Adopted | Keeps suitable SVG and borders tied to the resolved text colour. |
| System colours | Adopted | Native elements, forced colours and the custom-contrast fallback. |
| `color-mix()` | Adopted for decoration | With a solid fallback. It does not target a WCAG ratio. |
| `light-dark()` | Evaluated, not the primary mechanism | The theme must express the contrast × scheme matrix and be testable per resolved state. `light-dark()` resolves only on `color-scheme`. |
| `oklch()` | Evaluated, not used for the enforced palette | OKLCH lightness is not WCAG relative luminance; converting would make the contract harder to audit. |
| Relative colour syntax | Evaluated, not adopted | No current need that justifies the support cost. |
| `contrast-color()` | Evaluated, not adopted | It cannot guarantee an enhanced ratio against arbitrary backgrounds, and black-or-white selection is not validation. |

Do not migrate existing hexadecimal or RGB colours without a demonstrated
benefit. Modern colour functions do not inherently guarantee accessibility.

## 6. System colours and forced colours

System colours are a first-class design option, not merely a forced-colours
workaround. Standardised keywords include `Canvas`/`CanvasText`,
`Field`/`FieldText`, `ButtonFace`/`ButtonText`/`ButtonBorder`,
`Highlight`/`HighlightText`, `Mark`/`MarkText`,
`SelectedItem`/`SelectedItemText`, `AccentColor`/`AccentColorText`, `LinkText`,
`VisitedText`, `ActiveText` and `GrayText`.

- Use complementary pairs, not arbitrary combinations.
- Do not assume system colours resolve to fixed hexadecimal values or guarantee
  AAA contrast.
- Do not use `GrayText` as a generic muted-text token. It describes a disabled
  item, and the disabled exception is not a design target.
- Use native elements so the browser applies appropriate system colours, and
  `currentColor` for suitable SVG.
- Read values on demand. Do not poll, and do not transmit environment details.

In forced-colours mode, keep `forced-color-adjust: auto`. Add narrowly scoped
corrections when browser substitution removes an essential boundary, focus
indicator or meaningful graphic. Do not disable forced colours globally and do
not emulate them with a filter. Test both light and dark forced palettes where
available. Forced colours can represent increased contrast, reduced contrast or
a custom user palette; do not label every forced palette "high contrast".

## 7. Colour vision deficiency and colour-independent design

Keep these four questions separate:

1. **Contrast against an adjacent surface.** Normative under SC 1.4.3 and
   SC 1.4.11.
2. **Perceptual difference between categorical colours.** Supplementary design
   guidance; there is no universal WCAG threshold.
3. **Semantic independence from colour.** Normative under SC 1.4.1 and the
   relevant contrast criteria.
4. **Individual presentation preference.** Expressed by the user, not inferred.

The laboratory uses the Machado, Oliveira and Fernandes (2009) model to simulate
representative protan, deutan and tritan deficiencies. The published matrices
are applied to linear-light sRGB and converted back; the exact assumption is
recorded in [lib/cvd.mjs](./lib/cvd.mjs). Brettel (1997) was reviewed as an
alternative dichromacy model but is not implemented, so no Brettel output is
presented. Greyscale is a colour-removal stress test, not a simulation of
achromatopsia, which can involve photophobia, reduced acuity and other
characteristics that a colour transform cannot reproduce.

CIEDE2000 and OKLab distances are supplementary analysis. They help identify
ambiguous categorical pairs; they do not establish pass/fail rules and must not
be presented as WCAG thresholds.

Default components must communicate meaning without colour. Prefer combinations
of text labels, distinct icons and silhouettes, shape, pattern, texture, line
style, point markers, borders, underlines, typography and position. Apply them to
charts, maps, navigation, validation, selected states and status indicators.
Preserve brand colours where practical, but prioritise meaningful distinctions.
Do not try to solve every colour accessibility problem by choosing a different
palette.

## 8. Enhanced visual distinctions

"Enhanced visual distinctions" is an optional author-provided presentation. It
describes what becomes stronger, not a medical condition. It may strengthen link
underlines, focus indicators, control boundaries, selected-state typography,
checkmarks, status icons, chart patterns and markers, map textures and explicit
state labels.

The default presentation must already communicate meaning independently of
colour. Enhanced mode must not be necessary to correct an inaccessible default.
Keep it independent of contrast and colour scheme, and do not create separate
stylesheets per disability.

The reference implementation uses `data-visual-cues="enhanced"` and
[theme.css](./theme.css) affordance tokens. The values are illustrative and are
validated by rendered tests, not assumed to be accessibility thresholds.

## 9. Laboratory, contracts and observatory

| Resource | Purpose |
| :--- | :--- |
| [Preference laboratory](./lab/index.html) | Follow-my-system and compare-preferences modes, representative accessible components, palette inspector and live system-colour reference. |
| [palettes.json](./palettes.json) | Canonical foreground/background relationships, themes and thresholds. |
| [palette-contracts.json](./palette-contracts.json) | Measured ratios and explicit pass/fail/unresolved outcomes. Generated. |
| [browser-preferences.json](./browser-preferences.json) | Media features, CSS features, system colours and Playwright capabilities. |
| [System Colour Observatory](./observatory/README.md) | Longitudinal system-colour observations and static dashboard. |

The laboratory is a reference implementation, not a conformance claim. The
palette inspector reports ratios for declared token values and states plainly
when a relationship is browser-managed or composited and therefore unresolved.

## 10. Privacy and inference

- Do not infer a disability from a browser setting.
- Do not collect or transmit visitor preference data.
- Do not use preference media features to fingerprint, personalise advertising or
  build a profile.
- Store an explicit site-level preference only when the user makes one, and only
  in the browser. A System choice should store the choice, not the resolved value.
- Some browser-managed values are intentionally restricted for privacy, such as
  visited-link styles and fixed `AccentColor` values. Record them as
  unobservable; do not fabricate them.

## 11. Evidence status vocabulary

Use these terms consistently in guides, tests and reports:

| Status | Meaning |
| :--- | :--- |
| **Implemented** | Present in source and rendered by the build. |
| **Tested (automated)** | Exercised by a deterministic check, with engine and version recorded. |
| **Tested (manual)** | Exercised by a person, with environment recorded. |
| **Emulated** | Reproduced by a tool; not native behaviour and not a substitute for native testing. |
| **Documented** | Described but not implemented. |
| **Proposed** | Recommended for future work. |
| **Unsupported** | Not available in the tested environment. |
| **Inconclusive** | The check ran but did not establish a result. |
| **Unresolved** | A value or relationship could not be observed reliably. |

Automated testing, including axe-core and Playwright, cannot establish WCAG
conformance. Do not convert `incomplete` or `cantTell` into a pass.

## 12. Downstream contracts

This repository owns canonical preference guidance, the reference
implementation and the reusable data contracts. It does not own agent workflows
([accessibility-skills](https://github.com/mgifford/accessibility-skills)),
requirement relationships ([wcag-spine](https://github.com/mgifford/wcag-spine)),
scan execution ([open-scans](https://github.com/mgifford/open-scans)) or
component experiments
([design-system-lab](https://github.com/mgifford/design-system-lab),
[drupal-core-lab](https://github.com/mgifford/drupal-core-lab)).

Reusable contracts:

- `palettes.json` / `palette-contracts.json`: token names, purposes, criteria,
  thresholds and measured outcomes.
- `browser-preferences.json`: support, policy, fallback and verification method.
- Repair catalogue `preferences` blocks: applicability, token relationships,
  limitations and verification.
- `lab/index.html`: a comparative implementation to cite, not to copy blindly.

Do not duplicate the preference laboratory across repositories. Downstream
changes are listed in the [implementation report](../../docs/PREFERENCE_IMPLEMENTATION_REPORT.md).

## 13. Sources

Normative:

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [Understanding SC 1.4.3 Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- [Understanding SC 1.4.6 Contrast (Enhanced)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html)
- [Understanding SC 1.4.11 Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
- [Understanding SC 1.4.1 Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)
- [G174: Providing a control with a sufficient contrast ratio](https://www.w3.org/WAI/WCAG22/Techniques/general/G174)
- [Media Queries Level 5](https://www.w3.org/TR/mediaqueries-5/)
- [CSS Color Module Level 4](https://www.w3.org/TR/css-color-4/)

Browser behaviour and implementation:

- [MDN: `<system-color>`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/system-color)
- [MDN: `prefers-contrast`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-contrast)
- [MDN: Color adjustment](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Color_adjustment)
- [MDN browser-compat-data](https://github.com/mdn/browser-compat-data)
- [caniuse: prefers-reduced-data](https://caniuse.com/?search=prefers-reduced-data)

Colour vision deficiency:

- Machado, G. M., Oliveira, M. M., and Fernandes, L. A. F. (2009).
  "A Physiologically-based Model for Simulation of Color Vision Deficiency."
  *IEEE Transactions on Visualization and Computer Graphics* 15(6), 1291–1298.
  [Author page and published matrices](https://www.inf.ufrgs.br/~oliveira/pubs_files/CVD_Simulation/CVD_Simulation.html)
- Brettel, H., Viénot, F., and Mollon, J. D. (1997). "Computerized simulation of
  color appearance for dichromats." *Journal of the Optical Society of America A*
  14(10), 2647–2655. Reviewed, not implemented here.
- [Coloring for Colorblindness](https://davidmathlogic.com/colorblind/) —
  practitioner comparison tool.

See [TRUSTED_SOURCES.yaml](../TRUSTED_SOURCES.yaml) for the source
registry. Do not reproduce substantial third-party content.
