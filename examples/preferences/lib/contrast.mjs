/**
 * Deterministic WCAG 2.x contrast calculations.
 *
 * This module is the normative measurement path. It contains no perceptual
 * colour-difference metrics, so the preference laboratory can load only the
 * contrast it needs. Supplementary analysis lives in analysis.mjs.
 *
 * Limits:
 * - Only opaque sRGB colours can be composited confidently here. Translucent
 *   values are composited over an explicit backdrop; if no backdrop is known the
 *   caller must treat the result as unresolved.
 */

const HEX = /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
const RGB = /^rgba?\(\s*([0-9.]+%?)\s*[, ]\s*([0-9.]+%?)\s*[, ]\s*([0-9.]+%?)(?:\s*[,/]\s*([0-9.]+%?))?\s*\)$/i;

/**
 * Parse a CSS colour that can be resolved without a browser.
 * Supported: #rgb, #rgba, #rrggbb, #rrggbbaa, rgb()/rgba() with numbers or
 * percentages. Named colours and system colours are intentionally unsupported:
 * they depend on the user agent and must be read from a rendered page.
 *
 * @returns {{r:number,g:number,b:number,a:number}} channels in 0-255, alpha 0-1
 */
export function parseColor(value) {
  if (typeof value !== 'string') {
    throw new TypeError(`Colour must be a string, received ${typeof value}`);
  }
  const input = value.trim();
  if (HEX.test(input)) {
    let hex = input.slice(1);
    if (hex.length === 3 || hex.length === 4) {
      hex = hex.split('').map((c) => c + c).join('');
    }
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    const a = hex.length === 8 ? parseInt(hex.slice(6, 8), 16) / 255 : 1;
    return { r, g, b, a };
  }
  const match = input.match(RGB);
  if (match) {
    const channel = (raw) => {
      const n = Number.parseFloat(raw);
      const scaled = raw.endsWith('%') ? (n / 100) * 255 : n;
      return Math.min(255, Math.max(0, scaled));
    };
    const alpha = match[4] === undefined
      ? 1
      : match[4].endsWith('%')
        ? Number.parseFloat(match[4]) / 100
        : Number.parseFloat(match[4]);
    return {
      r: channel(match[1]),
      g: channel(match[2]),
      b: channel(match[3]),
      a: Math.min(1, Math.max(0, alpha)),
    };
  }
  throw new Error(
    `Unsupported colour "${value}". Use #hex or rgb()/rgba() for deterministic checks; ` +
      'read system or named colours from a rendered page instead.',
  );
}

export function toHex({ r, g, b }) {
  const part = (n) => Math.round(Math.min(255, Math.max(0, n))).toString(16).padStart(2, '0');
  return `#${part(r)}${part(g)}${part(b)}`;
}

/** IEC 61966-2-1 sRGB transfer function, as used by WCAG 2.2. */
export function linearize(channel8) {
  const c = channel8 / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

export function delinearize(linear) {
  const c = linear <= 0.0031308 ? linear * 12.92 : 1.055 * linear ** (1 / 2.4) - 0.055;
  return c * 255;
}

/** WCAG 2.2 relative luminance. */
export function relativeLuminance(color) {
  const { r, g, b } = typeof color === 'string' ? parseColor(color) : color;
  return 0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b);
}

/**
 * WCAG contrast ratio, full precision.
 * Compare the returned number directly to a threshold; do not round it first.
 */
export function contrastRatio(foreground, background) {
  const a = relativeLuminance(foreground);
  const b = relativeLuminance(background);
  const lighter = Math.max(a, b);
  const darker = Math.min(a, b);
  return (lighter + 0.05) / (darker + 0.05);
}

/** Report a ratio to two decimals, rounding down so a failure is never disguised. */
export function displayRatio(ratio) {
  return `${(Math.floor(ratio * 100) / 100).toFixed(2)}:1`;
}

/**
 * Source-over compositing of a (possibly translucent) foreground over an opaque
 * backdrop. Returns an opaque sRGB colour.
 */
export function composite(foreground, backdrop) {
  const fg = typeof foreground === 'string' ? parseColor(foreground) : foreground;
  const bg = typeof backdrop === 'string' ? parseColor(backdrop) : backdrop;
  if (bg.a !== 1) {
    throw new Error('The backdrop for composite() must be opaque.');
  }
  if (fg.a === 1) return { r: fg.r, g: fg.g, b: fg.b, a: 1 };
  return {
    r: fg.r * fg.a + bg.r * (1 - fg.a),
    g: fg.g * fg.a + bg.g * (1 - fg.a),
    b: fg.b * fg.a + bg.b * (1 - fg.a),
    a: 1,
  };
}

/** Blend two opaque colours at a given weight (0 = base, 1 = overlay). */
export function mix(base, overlay, weight) {
  const a = typeof base === 'string' ? parseColor(base) : base;
  const b = typeof overlay === 'string' ? parseColor(overlay) : overlay;
  const t = Math.min(1, Math.max(0, weight));
  return {
    r: a.r + (b.r - a.r) * t,
    g: a.g + (b.g - a.g) * t,
    b: a.b + (b.b - a.b) * t,
    a: 1,
  };
}

/**
 * Check one foreground/background pair against a threshold, without rounding up.
 * Returns an explicit unresolved state for translucent or unobservable inputs.
 */
export function checkPair({ foreground, background, minimum, role }) {
  if (foreground == null || background == null) {
    return {
      role,
      status: 'unresolved',
      reason: 'A rendered colour could not be observed in this environment.',
    };
  }
  const fg = parseColor(foreground);
  const bg = parseColor(background);
  let resolvedForeground = fg;
  if (fg.a < 1) {
    if (bg.a < 1) {
      return {
        role,
        status: 'unresolved',
        reason: 'Both sides of the pair are translucent; an opaque rendered backdrop is required.',
      };
    }
    resolvedForeground = composite(fg, bg);
  }
  if (bg.a < 1) {
    return {
      role,
      status: 'unresolved',
      reason: 'The background is translucent; the composited backdrop is unknown.',
    };
  }
  const ratio = contrastRatio(resolvedForeground, bg);
  return {
    role,
    foreground: toHex(resolvedForeground),
    background: toHex(bg),
    ratio,
    displayRatio: displayRatio(ratio),
    minimum,
    threshold: `${minimum}:1`,
    status: ratio >= minimum ? 'pass' : 'fail',
  };
}
