---
title: "Repair pattern records"
description: "The first ten repair patterns in the ACCESSIBILITY.md catalogue."
---

# Repair pattern records

Each page is generated from the canonical YAML record. Start with [Browse the repair catalogue](../browse.md) if you are choosing by component, WCAG criterion, rule, or technology.

- [Buttons](buttons.md) — A button triggers an action. The common barriers are a missing accessible name, a control that only responds to a pointer, an element that looks like a button but has the semantics of something else, and a toggle whose state is never exposed.

- [Forms and validation](forms.md) — A form barrier is usually a missing programmatic relationship: a label that is only visual, a required state that exists only in an asterisk, or an error message that is visible but not associated with the field it describes.

- [Dialogs and modal overlays](dialogs.md) — A dialog is a temporary surface that asks for attention or input. The barrier is rarely "the dialog looks wrong": it is that assistive technology cannot identify the surface, keyboard focus stays behind it, the background remains operable, or focus is lost when the dialog closes.

- [Navigation and landmarks](navigation.md) — Navigation barriers are about orientation and escape: can a keyboard or screen reader user find the navigation, skip repeated content, tell where they are, understand where a link goes, and operate a collapsed menu without a pointer?

- [Focus indicators](focus-indicators.md) — Keyboard users need to see where focus is before they act. The barrier is not the absence of a pretty outline: it is an invisible, low-contrast, obscured, or disappearing indicator that makes the next action a guess.

- [Color contrast](color-contrast.md) — Contrast barriers make text or controls disappear into their background. The durable fix is a verified color token or palette decision, not a one-off darker color applied to a single screen.

- [Status messages and live regions](status-messages.md) — A status message reports a change without taking focus: "Saved", "3 results", "Item removed", or "Payment failed". The barrier is a message that exists visually but never reaches assistive technology, or one that interrupts, repeats, or disappears before it can be understood.

- [Pointer target size](target-size.md) — A target is the area a pointer can activate. When targets are too small or too close together, people with tremor, limited dexterity, magnification, or touch input activate the wrong control — or cannot activate one at all.

- [Responsive layouts, zoom, and reflow](responsive-layouts.md) — A layout barrier appears when the page only works at one width, zoom level, text size, or orientation. Content that clips, overlaps, disappears, or forces two-dimensional scrolling turns a usable task into a guessing game.

- [Images, icons, and SVG](images-and-svg.md) — An image barrier is almost never "the image has no alt attribute". It is an image whose purpose is wrong, a decorative image that is announced, a complex graphic reduced to a filename, or an icon whose meaning exists only in its shape.

