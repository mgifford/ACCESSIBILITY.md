---
title: Measured Accessibility Baseline
description: Sampled enhanced-accessibility measurements for the published site, with re-measurement and regression-review guidance.
layout: prose
---

# Measured Accessibility Baseline

This page records a dated, sampled baseline so a future redesign can be
compared against measured behavior. It supports regression review; it is not a
conformance evaluation or a score.

The site has no repository-wide WCAG AA or AAA evaluation. A clean measurement
here does not establish either.

## Scope and method

| Field | Value |
|---|---|
| Measured | 2026-12-08 |
| Pages sampled | `/`, `/examples/BEYOND_AA_BEST_PRACTICES.html`, `/examples/COLOR_CONTRAST_ACCESSIBILITY_BEST_PRACTICES.html`, `/examples/KEYBOARD_ACCESSIBILITY_BEST_PRACTICES.html`, `/docs/DEFINITION_OF_DONE.html`, `/search.html` |
| Viewports | 320 × 800 and 1280 × 900 CSS pixels |
| Color schemes | Light and dark |
| Browser | Chromium 141 (Playwright 1.56.1) |
| Rule engine | axe-core 4.11.1 |
| Build | Local `bundle exec jekyll build` |

Measurements are samples. Different content, fonts, browser versions, zoom
levels, or operating-system settings can change the result. Re-measure the
affected state rather than comparing against this page from memory.

## Color contrast

Ratios use the WCAG 2.x relative-luminance method. Do not substitute APCA for a
WCAG 2.2 assessment.

| Pair | Theme | Ratio | Relevant threshold |
|---|---|---|---|
| Body text `#121212` on `#ffffff` | Light | 18.73:1 | 1.4.6 AAA normal text |
| Muted text `#4b5563` on `#ffffff` | Light | 7.56:1 | 1.4.6 AAA normal text |
| Muted text `#4b5563` on `#f7f7f8` | Light | 7.06:1 | 1.4.6 AAA normal text |
| Control border `#767676` on `#ffffff` | Light | 4.54:1 | 1.4.11 AA non-text |
| Body text `#f3f4f6` on `#0b0d10` | Dark | 17.68:1 | 1.4.6 AAA normal text |
| Muted text `#c5cad3` on `#0b0d10` | Dark | 11.83:1 | 1.4.6 AAA normal text |
| Muted text `#c5cad3` on `#12161d` | Dark | 11.02:1 | 1.4.6 AAA normal text |
| Control border `#9aa3b2` on `#0b0d10` | Dark | 7.65:1 | 1.4.11 AA non-text |

The muted token at 7.06:1 is close to the 7:1 enhanced threshold. Any change to
`--muted`, `--bg-soft`, or the dark equivalents should be re-measured before
merge.

## Pointer targets

Measured rendered areas at 320 and 1280 CSS pixels:

| Control | Measured area | 2.5.5 expectation |
|---|---|---|
| Skip link | 191 × 44 | At least 44 high |
| Header home link | 142 × 44 | At least 44 high |
| Header search input | 128 × 44 (320), 256 × 44 (1280) | At least 44 high |
| Header search button | 44 × 44 | 44 × 44 |
| Theme buttons (System / Light / Dark) | 95 × 44, 76 × 44, 76 × 44 | 44 × 44 |

Inline links in prose are not included. The 2.5.5 inline-text exception applies,
and forcing them into 44-pixel boxes would harm reading.

## Focus presentation

| Property | Baseline |
|---|---|
| Indicator width | 3 CSS pixels |
| Indicator offset | 3 CSS pixels |
| Indicator color | `currentColor` for author controls |
| Forced colors | 3-pixel `Highlight` outline |
| Body-text indicator contrast | 18.73:1 on white; 17.68:1 on the dark background |
| Focusable scrollable code | Added to the tab order only while it overflows |

The indicator area and pixel-contrast change for 2.4.13 were **not** measured
per component. The values above are token-level evidence, not a 2.4.13 result.

## Reflow and behavior

| Check | Result |
|---|---|
| Page-level reflow at 320 px | No horizontal page overflow on the sampled pages |
| Before the table/header/code wrapping fixes | Beyond AA 377 px; Keyboard 573 px document width |
| Behavioral Reflow check | 4 pages: 4 no-overflow, 0 potential barriers |
| Behavioral Focus Visible check | 40 visible-change, 0 confirmed missing, 0 potential missing, 38 `cantTell`, 0 test errors |

`cantTell` results are unresolved indicators, not passes or failures. See
[Behavioral Accessibility Automation](../examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md).

## Automated rules

| Scan | Result |
|---|---|
| axe baseline tags (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`) | 0 violation nodes |
| axe enhanced rules (`color-contrast-enhanced`, `identical-links-same-purpose`, `meta-refresh-no-exceptions`) | 0 violation nodes; 1 incomplete result |
| Incomplete result | Homepage: two “View on GitHub” links share one destination, reviewed as the same purpose |

The enhanced rules do not fully evaluate the criteria they map to. Incomplete
results are retained for review.

## Regression review

Compare like with like: same page, state, theme, viewport, zoom, and browser.
Record the before and after measurement.

| Change | Treatment |
|---|---|
| Reduced contrast, target size, focus visibility, or motion support | Report with before/after values and affected task |
| Still meets AA but weaker than this baseline | Review as an enhanced-accessibility regression; not automatically blocking |
| Required AA criterion now fails | Fix before release |
| Criterion elevated by local policy | Apply the local gate |

Do not accept a reduction only because AA still passes. Do not block every
aspirational change. See
[Accessibility Finding Tracking, "Regressions from Enhanced Accessibility"](../examples/ACCESSIBILITY_FINDING_TRACKING.md#regressions-from-enhanced-accessibility).

## How to re-measure

1. Build and serve the site under its baseurl.
2. Run the report-only scan:

   ```bash
   cd examples/playwright
   SITE_BASE_URL=http://127.0.0.1:4000/ACCESSIBILITY.md npm run scan:enhanced
   ```

3. Run the behavioral checks:

   ```bash
   PAGE_PATHS="/,/examples/BEYOND_AA_BEST_PRACTICES.html" \
   SITE_BASE_URL=http://127.0.0.1:4000/ACCESSIBILITY.md \
   node lib/run-site-checks.mjs
   ```

4. Measure contrast and target sizes in DevTools or a reviewed Playwright
   script, recording the exact rendered pair and element.
5. Update this page only with measurements you actually took, and state what
   was not tested.

## Related guidance

- [Beyond AA: Accessibility Best Practices](../examples/BEYOND_AA_BEST_PRACTICES.md)
- [Accessibility Finding Tracking](../examples/ACCESSIBILITY_FINDING_TRACKING.md)
- [Manual Accessibility Testing](../examples/MANUAL_ACCESSIBILITY_TESTING_GUIDE.md)
- [Definition of Done](./DEFINITION_OF_DONE.md)
