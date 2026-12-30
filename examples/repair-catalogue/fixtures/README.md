---
title: Repair catalogue fixtures
---

# Repair catalogue fixtures

Minimal HTML fixtures for the repair catalogue. They are intentionally small
and independently understandable so that a person can open one file and see the
barrier without reading the whole catalogue.

The machine-readable index is [`manifest.json`](./manifest.json). Each fixture
also starts with an HTML comment stating its intended behaviour, expected
automated and behavioural findings, WCAG relationships, manual assessment
requirements, and known testing limitations.

## Conventions

- Every fixture is a complete HTML document with `lang`, `title`, and a
  viewport declaration that does not disable zoom.
- A fixture states its expected verdict in a comment. The verdict vocabulary is:
  - `failure` — the intended barrier is present;
  - `correction` — the barrier is addressed;
  - `ambiguous` — the case passes at least one automated check but requires
    human judgement.
- Fixtures are test inputs, not production examples. They do not need to be
  visually polished, but they must not introduce unrelated accessibility
  barriers that make the expected result hard to interpret.
- Reuse an existing fixture before creating a duplicate. The Focus Visible and
  Reflow fixtures under [`../../playwright/fixtures/`](https://github.com/mgifford/ACCESSIBILITY.md/tree/main/examples/playwright/fixtures)
  are referenced directly rather than copied.
- Do not assert a universal behaviour from a fixture. Initial dialog focus,
  dismissal, and tab containment are product decisions; the fixture documents
  the behaviour it intends to demonstrate.

## Expectations are not conformance claims

A fixture marked `correction` means that the specified method did not detect the
targeted barrier in that state. It does not mean the page conforms to WCAG, that
the content is useful, or that every assistive technology behaves the same way.

An engine may return `incomplete` or `cantTell` for a fixture, especially for
contrast over gradients, text spacing, focus visibility, and live-region
announcements. Record those outcomes as requiring review rather than converting
them to passes.

## Using the fixtures with an external engine

Serve the `examples/repair-catalogue` directory over HTTP and open a fixture by
path. For example:

```bash
cd examples/repair-catalogue
python3 -m http.server 8080
# http://127.0.0.1:8080/fixtures/dialogs/accessible-name.html
```

A test runner should:

1. Read `manifest.json` to find the fixture and its pattern.
2. Load the fixture in the engine's supported browser.
3. Put the page into the state the fixture documents (for the dialog fixture,
   activate the open button before scanning).
4. Run only the rules the manifest claims, and record `violations`,
   `incomplete`, and the engine version.
5. Record the fixture path, browser, viewport, and date in the result.
6. Treat the expected result as a test oracle for the fixture, not as a WCAG
   result for the product.

The repository's own fixture checks are in
[`tests/fixtures.test.mjs`](../tests/fixtures.test.mjs). They use the same
Playwright and axe-core versions as the existing behavioural examples.

## Fixture coverage

| Pattern | Failure | Correction | Ambiguous |
| --- | --- | --- | --- |
| Buttons | `buttons/missing-name.html` | `buttons/accessible-name.html` | `buttons/ambiguous-name.html` |
| Forms | `forms/missing-label.html` | `forms/accessible-form.html` | `forms/ambiguous-error.html` |
| Dialogs | `dialogs/missing-name.html` | `dialogs/accessible-name.html` | `dialogs/ambiguous-name.html` |
| Navigation | `navigation/missing-landmarks.html` | `navigation/landmarks.html`, `navigation/mobile-disclosure.html` | `navigation/ambiguous-labels.html` |
| Focus indicators | reused `focus-visible/02-outline-none-no-replacement.html` | reused `focus-visible/03-valid-custom-outline.html` | reused `focus-visible/07-barely-perceptible-change.html` |
| Color contrast | `color-contrast/low-contrast.html` | `color-contrast/accessible-contrast.html` | `color-contrast/ambiguous-gradient.html` |
| Status messages | `status-messages/missing-live-region.html` | `status-messages/polite-status.html` | `status-messages/ambiguous-toast.html` |
| Target size | `target-size/tiny-targets.html` | `target-size/adequate-targets.html` | `target-size/ambiguous-inline.html` |
| Responsive layouts | reused `reflow/02-fixed-width-layout.html`, `responsive-layouts/text-spacing.html` | reused `reflow/01-responsive-pass.html` | reused `reflow/09-clipped-no-scrollbar.html` |
| Images and SVG | `images-and-svg/missing-alt.html` | `images-and-svg/accessible-images.html` | `images-and-svg/ambiguous-alt.html` |

## Maintenance

When changing a fixture, update its HTML comment and its `manifest.json` entry
in the same change. Run the full catalogue check:

```bash
cd examples/repair-catalogue
npm run build
npm run validate
npm test
```

If a fixture can no longer represent the documented state, do not quietly change
the expectation. Record why the fixture changed and whether the pattern's
verification guidance needs to change too.
