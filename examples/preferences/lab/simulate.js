/**
 * Optional colour vision deficiency simulation for the preference laboratory.
 *
 * Loaded only when a visitor asks for a simulation. The model and its limits are
 * documented in ../lib/cvd.mjs and ../PREFERENCE_POLICY.md.
 */
import { simulateHex } from '../lib/cvd.mjs';
import { greyscale, toHex } from '../lib/color.mjs';

const HEX = /^#[0-9a-f]{3,8}$/i;

/** Simulate every colour token in a theme, leaving non-colour values alone. */
export function simulateTheme(tokens, kind) {
  const result = {};
  for (const [token, value] of Object.entries(tokens)) {
    if (!HEX.test(value)) {
      result[token] = value;
      continue;
    }
    result[token] = kind === 'greyscale' ? toHex(greyscale(value)) : simulateHex(value, kind, 1);
  }
  return result;
}

export function simulateSwatch(value, kind) {
  if (!HEX.test(value)) return value;
  return kind === 'greyscale' ? toHex(greyscale(value)) : simulateHex(value, kind, 1);
}
