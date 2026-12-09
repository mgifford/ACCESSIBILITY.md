/**
 * Backward-compatible barrel for the colour modules.
 *
 * Prefer importing contrast.mjs when only WCAG contrast is needed. Importing
 * this barrel loads the supplementary analysis code as well.
 */
export * from './contrast.mjs';
export * from './analysis.mjs';
