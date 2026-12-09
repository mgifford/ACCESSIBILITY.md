---
title: AI-Assisted Repair Context
description: Compact, deterministic context for coding agents proposing preference-aware and colour-independent accessibility repairs
---

# AI-Assisted Repair Context

This page defines the compact context a coding agent should receive before it
proposes a preference-aware or colour-independent repair. It is a retrieval and
verification contract, not a runtime AI feature and not a new MCP server.

**Rules for the agent:**

1. Run deterministic analysis first. Do not ask a model to guess a ratio, a
   simulation result, a browser observation or a test outcome.
2. Pass only the context needed for the task, in the smallest adequate profile.
3. Prefer existing accessible components and upstream solutions.
4. Verify every proposed change with the deterministic scripts and a rendered
   test. A proposal is not evidence.
5. Do not introduce runtime AI into the laboratory or an ordinary documentation
   page.
6. Do not claim WCAG conformance from this context or from a clean check.

## Context shape

```json
{
  "schemaVersion": "1.0",
  "component": {
    "id": "chart-series",
    "name": "Multi-series line chart",
    "states": ["default", "hover", "focus", "selected"]
  },
  "technology": {
    "platform": "web",
    "implementation": "inline SVG plus an HTML data table",
    "frameworks": []
  },
  "theme": {
    "id": "light",
    "surfaceToken": "--surface-page",
    "requirement": "aa"
  },
  "tokens": {
    "--surface-page": "#ffffff",
    "--text": "#121212",
    "--chart-1": "#0b5f8a",
    "--chart-2": "#8a3b00",
    "--chart-3": "#4b3f9e",
    "--chart-4": "#0f6b4f",
    "--chart-5": "#8a1f5c"
  },
  "measuredPairs": [
    {
      "id": "chart-1-on-page",
      "foreground": "--chart-1",
      "background": "--surface-page",
      "ratio": 6.958,
      "minimum": 3,
      "criterion": "1.4.11",
      "status": "pass"
    }
  ],
  "preferenceConditions": [
    "prefers-color-scheme",
    "prefers-contrast",
    "forced-colors"
  ],
  "nonColourCues": [
    "direct series labels",
    "distinct marker shapes",
    "distinct dash patterns",
    "visible data table"
  ],
  "supplementaryAnalysis": {
    "model": "Machado, Oliveira and Fernandes (2009)",
    "severity": 1,
    "kind": "deutan",
    "reviewThreshold": 10,
    "thresholdIsNotWcag": true,
    "pairs": [
      {
        "pair": "--chart-1/--chart-3",
        "deltaE2000": 5.7607,
        "deltaEOK": 0.0658,
        "luminanceContrast": 1.1549,
        "review": "potentially-ambiguous"
      }
    ]
  },
  "repairReferences": [
    "../repair-catalogue/patterns/color-contrast.md",
    "../repair-catalogue/patterns/focus-indicators.md"
  ],
  "verification": [
    "node examples/preferences/scripts/verify.mjs",
    "npm run test:browser (in examples/preferences)",
    "manual light and dark forced-colours review",
    "human review of the chart labels, markers and data table"
  ],
  "limitations": [
    "A colour-difference metric is not a WCAG threshold.",
    "The simulation does not represent any person's perception.",
    "Automated checks cannot establish conformance."
  ]
}
```

This example is real: the values come from `palette-analysis.json`.
`--chart-1` and `--chart-3` are flagged as potentially ambiguous under the deutan
model (ΔE2000 5.7607, below the project review heuristic of 10). The correct
response is not automatically to choose another palette. The chart already has
direct labels, marker shapes, dash patterns and a data table, so meaning does not
depend on the colour difference. A proposal may strengthen those cues; it must
keep the measured `3:1` non-text contrast and re-run the rendered tests.

## How to assemble it

| Field | Deterministic source |
| :--- | :--- |
| `tokens` | `palettes.json` for the theme |
| `measuredPairs` | `palette-contracts.json` |
| `preferenceConditions` | `browser-preferences.json` and the repair record's `preferences.mediaFeatures` |
| `nonColourCues` | The rendered component; do not infer from colour tokens |
| `supplementaryAnalysis` | `palette-analysis.json`; state the model, severity and that the threshold is not WCAG |
| `repairReferences` | `examples/repair-catalogue/generated/repair-patterns/index.json` and the pattern records |
| `verification` | The scripts and the preference test matrix |

## Retrieval profiles

Use the smallest profile that answers the question:

- `summary`: pattern ids, titles, preference status and the applicable criteria.
- `repair`: the selected repair options and their compatibility, without the
  full evidence narrative.
- `evidence`: measured pairs, limitations, review status and sources.
- `full`: only when the task requires the complete record.

Do not send `palette-contracts.json` (about 96 KB raw) when a filtered list of
pairs is enough. `palette-analysis.json` is supplementary; include only the
pairs relevant to the component.

## What the agent must not do

- Invent a contrast ratio, simulation value, browser observation or test result.
- Treat a `potentially-ambiguous` review flag as a WCAG failure.
- Treat a `pass` in one theme as a pass in every theme.
- Treat a system colour as a fixed value or as guaranteed AA/AAA contrast.
- Replace an established component merely because a palette metric changed.
- Add a dependency, a runtime model, an MCP server or a new testing framework.
- Claim that a source change is verification.

The repository provides no runtime AI. The contracts above are static files that
a downstream agent or tool may read, subject to the same evidence rules.
