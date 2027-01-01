---
title: Modern CSS Theme Architecture
---

# Modern CSS Theme Architecture

> Build theme systems that are accessible, maintainable, and adaptable by separating design decisions from implementation details.

## Why this matters

Many websites still treat theming as a simple choice between a light and dark colour palette. Modern CSS has evolved beyond this model.

A well-designed theme architecture allows websites to:

* Respect user preferences.
* Support multiple themes without duplicating CSS.
* Improve maintainability through semantic design tokens.
* Make accessibility easier to audit and improve.
* Adapt to future browser capabilities with minimal changes.

This document describes the architectural principles behind modern CSS theming. It complements, rather than replaces, accessibility guidance on colour contrast, dark mode, focus indicators, reduced motion, and other user preferences.

---

# Architecture Overview

A modern theme system separates user preferences from implementation.

```text
User Preferences
        │
        ▼
Browser Capabilities
        │
        ▼
Theme Resolution
        │
        ▼
Semantic Design Tokens
        │
        ▼
Component Tokens
        │
        ▼
Component Implementation
```

Each layer has a distinct responsibility.

---

# Respect User Preferences

Users may express preferences through their operating system, browser, assistive technology, or application settings.

Common preferences include:

* Light mode
* Dark mode
* Forced colours
* Increased contrast
* Reduced motion
* Reduced transparency
* Larger text
* Browser zoom
* Custom stylesheets

A modern theme architecture should respect these preferences whenever possible.

Application-specific preferences should complement, rather than replace, operating system preferences.

---

# Prefer Native Browser Features

Modern browsers increasingly support adaptive theming directly.

Examples include:

* `color-scheme`
* `light-dark()`
* `prefers-color-scheme`
* `prefers-contrast`
* `forced-colors`

Prefer browser-native functionality before introducing JavaScript.

Native browser support generally provides:

* Better performance
* Lower maintenance
* Better interoperability
* Improved accessibility

---

# Design Layers

## Primitive Tokens

Primitive tokens define raw design values.

Examples include:

```css
--blue-500
--gray-100
--gray-900
--spacing-4
--radius-small
```

Primitive tokens should rarely be referenced directly by components.

---

## Semantic Tokens

Semantic tokens describe purpose rather than appearance.

Good examples:

```css
--surface
--surface-raised
--text-primary
--text-secondary
--interactive
--border-default
--focus-ring
```

Avoid names tied to colours.

Poor examples:

```css
--blue-button
--light-gray
--dark-background
```

Semantic names remain meaningful even when themes change.

---

## Component Tokens

Component tokens map semantic tokens onto individual components.

Examples:

```css
--button-background
--button-text
--card-background
--navigation-border
```

Component tokens should usually reference semantic tokens rather than raw colours.

---

# Theme Resolution

Modern CSS increasingly allows themes to be resolved automatically.

Rather than maintaining duplicated stylesheets:

```css
@media (prefers-color-scheme: dark) {
  ...
}
```

consider using:

```css
color: light-dark(#222, #eee);
```

where browser support permits.

This reduces duplication and simplifies maintenance.

---

## Worked example: System, Light and Dark

Offer one native radio group for the three mutually exclusive choices. Use
`System` to remove the override, not to copy the current OS setting. The CSS
default works without JavaScript; only reveal the enhanced selector once its
behaviour is available.

```html
<fieldset id="theme" hidden>
  <legend>Appearance</legend>
  <label><input type="radio" name="theme" value="system" checked> System</label>
  <label><input type="radio" name="theme" value="light"> Light</label>
  <label><input type="radio" name="theme" value="dark"> Dark</label>
</fieldset>
```

The shared [theme stylesheet](preferences/theme.css) provides the light
fallback, scopes its dark system query to the absence of `data-theme`, and
respects forced colours. The [runnable settings example](preferences/settings/index.html)
uses that cascade and the [persistence policy](preferences/PREFERENCE_POLICY.md#32-optional-persistence-and-first-paint).
A named palette is a set of token pairs within a theme, not a fourth value in
the System/Light/Dark control. Evaluate each palette's actual rendered
foreground and background values including links, boundaries, selected states
and focus. Record brand decisions separately from test results.


# Accessibility Tokens

Accessibility involves more than colour.

Modern design systems should expose tokens for:

## Focus

```css
--focus-ring-color
--focus-ring-width
--focus-ring-offset
```

## Borders

```css
--border-width
--border-strong
```

## Motion

```css
--animation-duration
--transition-duration
--motion-scale
```

Use these tokens for non-essential CSS animation and transition duration;
they do not stop JavaScript timers or embedded players. Follow the
[page-level pause guidance](preferences/PREFERENCE_POLICY.md#42-pause-moving-and-automatically-updating-content)
for moving and automatically updating information, preserving visible state
changes and manual interaction when paused.


## Spacing

```css
--target-size
--interactive-spacing
```

## Typography

```css
--reading-width
--line-height-body
```

Treat these as first-class design tokens rather than hard-coded component values.

---

# Theme Components

A complete theme usually affects much more than colours.

Typical themed elements include:

* Page background
* Raised surfaces
* Text
* Links
* Buttons
* Forms
* Navigation
* Tables
* Borders
* Dividers
* Focus indicators
* Shadows
* Icons
* Charts
* Status colours
* Code blocks
* Syntax highlighting

Avoid treating them as independent colour choices.

---

# Avoid Separate Design Systems

A light theme and dark theme should not become separate design systems.

Instead:

```text
Semantic token

↓

Browser resolves value

↓

Component consumes token
```

Only the resolved value changes.

The meaning remains constant.

---

# Auditability

Semantic tokens improve accessibility auditing.

Instead of identifying hundreds of colour values across a website:

```
#005ea5
```

identify the semantic decision:

```
--interactive-primary
```

Fixing one token can improve accessibility across thousands of pages.

Large websites, government platforms, and design systems particularly benefit from this approach.

---

# Progressive Enhancement

Recommended implementation order:

1. Accessible defaults expressed as semantic tokens.
2. User preference media queries and explicit site controls, kept independent.
3. Native features that simplify the result (`color-scheme`, `currentColor`,
   system colours).
4. Modern colour functions behind tested fallbacks.
5. JavaScript only for explicit user controls, author simulations or inspection.

Each layer should enhance, rather than replace, the previous layer. Do not build
a separate stylesheet for each preference or disability.

---

# Browser Support

Modern CSS features continue to evolve.

When using newer functionality:

* Prefer progressive enhancement.
* Avoid requiring JavaScript where CSS is sufficient.
* Provide sensible fallbacks.
* Test across supported browsers.

---

# Preference-Aware Theme Tokens

A theme is preference-aware when the same semantic token names resolve under
every supported condition without changing meaning. The canonical policy and
precedence rules are in [Preference Policy](./preferences/PREFERENCE_POLICY.md).

## Required semantic groups

| Group | Example tokens |
| :--- | :--- |
| Surfaces | `--surface-page`, `--surface`, `--surface-subtle` |
| Text | `--text`, `--text-secondary`, `--text-disabled` |
| Links | `--link`, `--link-visited` |
| Form fields | `--field`, `--field-text`, `--field-border` |
| Buttons | `--button`, `--button-text`, `--button-border` |
| Boundaries | `--boundary`, `--field-border` |
| Focus | `--focus` |
| Selected and current | `--selected`, `--selected-text`, `--current` |
| Feedback | `--error`, `--error-surface`, `--warning`, `--warning-surface`, `--success`, `--success-surface` |
| Disabled | `--disabled-surface`, `--text-disabled` |
| Meaningful graphics | `--graphic` |
| Chart series | `--chart-1` to `--chart-5`, `--chart-grid` |
| Decorative effects | `--decorative` |

## Keep affordances separate from colour

Do not encode a stronger boundary as "a darker border" and then reuse it as a
colour token. Expose the affordance directly:

```css
:root {
  --control-border-width: 1px;
  --boundary-width: 1px;
  --focus-width: 3px;
  --focus-offset: 3px;
  --underline-width: 0.08em;
  --underline-offset: 0.18em;
  --selected-weight: 600;
  --icon-stroke: 2;
  --target-size: 44px;
  --reading-measure: 68ch;
}

:root[data-visual-cues="enhanced"] {
  --control-border-width: 2px;
  --focus-width: 4px;
  --underline-width: 0.14em;
  --selected-weight: 700;
}
```

Affordance tokens let an increased-contrast preference, an enhanced-visual-cues
preference and a forced-colours palette strengthen the same cues without
duplicating component rules. The values above are illustrative; validate the
rendered result.

## The reference implementation

[`preferences/palettes.json`](./preferences/palettes.json) is the canonical
foreground/background contract. [`preferences/theme.css`](./preferences/theme.css)
is generated from it, and `node scripts/verify.mjs` produces
[`preference-contracts`](./preferences/palette-contracts.json) with measured
ratios and explicit pass, fail and unresolved outcomes. Do not copy a second
threshold table into a design-system document.

## Modern CSS evaluation

| Feature | Use it when | Do not assume |
| :--- | :--- | :--- |
| `color-scheme` | You support light and dark; it makes native controls and scrollbars follow the resolved scheme. | It does not create an accessible palette. |
| `light-dark()` | The theme has one light and one dark value per token and no contrast matrix. | It resolves only on `color-scheme`; a contrast × scheme matrix still needs separate blocks, and fallbacks are needed for older browsers. |
| `currentColor` | An SVG stroke, border or icon should follow the resolved text colour. | It is only as accessible as the inherited colour. |
| System colours | Native elements, forced colours and a custom-contrast fallback. | Values are platform-dependent and do not guarantee AAA, or even AA, contrast. |
| `oklch()` | Perceptual palette work and colour mixing. | OKLCH lightness is not WCAG relative luminance. |
| `color-mix()` | Decorative tints with a solid fallback. | It does not target a WCAG ratio. |
| Relative colour syntax | A concrete need justifies the support cost. | It does not validate the result. |
| `contrast-color()` | A non-critical accent where a limited choice is acceptable. | Choosing black or white does not guarantee enhanced contrast against an arbitrary background. |

Modern colour functions do not inherently guarantee accessibility. Measure the
resolved pair, and keep a fallback that is complete without the feature.

# Relationship to Other Accessibility Guidance

This document provides architectural guidance.

For implementation details, see:

* [USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.md](./USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.md) — user preference controls and CSS media queries
* [COLOR_CONTRAST_ACCESSIBILITY_BEST_PRACTICES.md](./COLOR_CONTRAST_ACCESSIBILITY_BEST_PRACTICES.md) — contrast requirements and CSS patterns
* [LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES.md](./LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES.md) — light and dark theme implementation
* [Preference Policy](./preferences/PREFERENCE_POLICY.md) — canonical precedence, contrast and system-colour policy
* [Preference laboratory](./preferences/lab/index.html) — accessible comparison implementation
* [System Colour Observatory](./preferences/observatory/index.html) — longitudinal browser observations
* Focus indicator guidance in the manual testing guide
* Reduced motion guidance in the user personalization guide
* Forced colours guidance in the color contrast guide

Those documents explain how to implement accessible interfaces.

This document explains how to structure a theme system so those recommendations become easier to apply consistently.

---

# Key Principles

Modern CSS theme architecture should:

* Respect user preferences.
* Prefer semantic design tokens over colour-specific names.
* Use browser-native features whenever practical.
* Minimize duplicated theme definitions.
* Treat accessibility as part of the design system rather than a separate concern.
* Improve maintainability through clear abstraction layers.
* Make accessibility easier to audit at scale.

See Also

* [USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.md](./USER_PERSONALIZATION_ACCESSIBILITY_BEST_PRACTICES.md)
* [COLOR_CONTRAST_ACCESSIBILITY_BEST_PRACTICES.md](./COLOR_CONTRAST_ACCESSIBILITY_BEST_PRACTICES.md)
* [LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES.md](./LIGHT_DARK_MODE_ACCESSIBILITY_BEST_PRACTICES.md)
* [Preference Policy](./preferences/PREFERENCE_POLICY.md)
