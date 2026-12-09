---
title: Measured palette contracts
---

# Measured palette contracts

This file is generated from [palettes.json](./palettes.json) by `node scripts/verify.mjs`. Do not edit it by hand. The machine-readable result is [palette-contracts.json](./palette-contracts.json).

A passing measurement is evidence about the **declared opaque sRGB token values**. It is not a WCAG conformance claim for the rendered interface, and it does not cover gradients, images, overlays, browser-managed system colours, or user style sheets.

## Summary

| Theme | Requirement | Pairs measured | Pass | Fail | Unresolved | Below project preferred 7:1 |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: |
| Light | aa | 27 | 26 | 0 | 0 | 0 |
| Light, increased contrast | enhanced | 27 | 26 | 0 | 0 | 0 |
| Light, reduced contrast | aa | 27 | 26 | 0 | 0 | 2 |
| Dark | aa | 27 | 26 | 0 | 0 | 0 |
| Dark, increased contrast | enhanced | 27 | 26 | 0 | 0 | 0 |
| Dark, reduced contrast | aa | 27 | 26 | 0 | 0 | 0 |
| User-selected example palette | informational | 27 | 0 | 0 | 0 | 0 |
| Forced colours (browser-managed) | browser-managed | 0 | 0 | 0 | 27 | 0 |
| Forced colours, dark user palette (browser-managed) | browser-managed | 0 | 0 | 0 | 27 | 0 |

## Enforced failures

None. Every resolvable author theme met its enforced threshold.

## Unresolved

None.

## Selected measurements

The table below reports the primary text, boundary, focus, status and chart relationships for each resolvable theme. The complete list is in the JSON file.

| Pair | light | light-more | light-less | dark | dark-more | dark-less | custom-user |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| body-text-on-page | 18.73:1 | 21.00:1 | 12.16:1 | 17.29:1 | 21.00:1 | 13.07:1 | 12.05:1 |
| secondary-text-on-page | 9.03:1 | 16.48:1 | 6.80:1 | 11.53:1 | 17.13:1 | 8.72:1 | 5.63:1 |
| link-on-page | 8.33:1 | 11.93:1 | 7.93:1 | 10.65:1 | 13.52:1 | 10.02:1 | 7.30:1 |
| visited-link-on-page | 9.84:1 | 13.65:1 | 9.51:1 | 10.72:1 | 13.69:1 | 10.40:1 | 6.84:1 |
| field-text-on-field | 18.73:1 | 21.00:1 | 13.26:1 | 17.29:1 | 21.00:1 | 13.07:1 | 12.49:1 |
| button-text-on-button | 11.98:1 | 21.00:1 | 9.16:1 | 17.29:1 | 21.00:1 | 11.75:1 | 12.05:1 |
| control-boundary-on-page | 5.84:1 | 21.00:1 | 4.50:1 | 7.71:1 | 21.00:1 | 6.19:1 | 4.56:1 |
| focus-indicator-on-page | 7.19:1 | 21.00:1 | 8.11:1 | 13.29:1 | 21.00:1 | 10.83:1 | 6.30:1 |
| selected-text-on-selected | 11.83:1 | 15.98:1 | 11.52:1 | 11.88:1 | 16.73:1 | 11.78:1 | 9.69:1 |
| error-text-on-error-surface | 7.88:1 | 9.07:1 | 8.12:1 | 8.51:1 | 12.31:1 | 7.82:1 | 6.32:1 |
| chart-1-on-page | 6.95:1 | 10.19:1 | 7.93:1 | 10.15:1 | 13.43:1 | 9.64:1 | 7.30:1 |
| chart-2-on-page | 7.75:1 | 10.57:1 | 8.04:1 | 10.20:1 | 13.25:1 | 8.32:1 | 7.19:1 |

## Threshold definitions

| Visual information | AA | Enhanced target | Notes |
| :--- | ---: | ---: | :--- |
| Normal text | 4.5:1 | 7:1 | SC 1.4.3; SC 1.4.6 at Level AAA. |
| Large text | 3:1 | 4.5:1 | Large-scale text is at least 18pt, or 14pt bold. |
| Applicable non-text information | 3:1 | No normative AAA ratio | SC 1.4.11. Do not describe 4.5:1 as a AAA requirement. |

## Source palette

`palettes.json` SHA-256: `c0ad4bc33bfe3f3d8ce3894fd151af56346cc1c9c05280bf231ab619d6e6c6c5`

## Limitations

- Measurements use declared token values, not composited pixels under gradients, images or overlays.
- Translucent decorative colours are excluded from enforced text pairs.
- Browser-managed forced-colours palettes are recorded as unresolved and verified on a rendered page.
- Automated checks cannot establish WCAG conformance.
