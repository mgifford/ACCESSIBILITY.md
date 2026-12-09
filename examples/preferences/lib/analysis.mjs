/**
 * Supplementary perceptual analysis for colour-independent design.
 *
 * These metrics are design guidance. They are not WCAG thresholds, are not used
 * to claim conformance, and must not replace SC 1.4.1, SC 1.4.3 or SC 1.4.11.
 */

import { parseColor, linearize, delinearize, toHex } from './contrast.mjs';

/** Linear sRGB to OKLab (Björn Ottosson, 2020). */
export function oklab(color) {
  const c = typeof color === 'string' ? parseColor(color) : color;
  const r = linearize(c.r);
  const g = linearize(c.g);
  const b = linearize(c.b);

  const l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b;
  const m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b;
  const s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b;

  const l_ = Math.cbrt(l);
  const m_ = Math.cbrt(m);
  const s_ = Math.cbrt(s);

  return {
    L: 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_,
    a: 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_,
    b: 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_,
  };
}

/** Euclidean distance in OKLab (a.k.a. ΔEOK). Supplementary only. */
export function deltaEOK(colorA, colorB) {
  const x = oklab(colorA);
  const y = oklab(colorB);
  return Math.hypot(x.L - y.L, x.a - y.a, x.b - y.b);
}

/** sRGB (D65) to CIE Lab. */
export function lab(color) {
  const c = typeof color === 'string' ? parseColor(color) : color;
  const r = linearize(c.r);
  const g = linearize(c.g);
  const b = linearize(c.b);

  const x = (0.4124564 * r + 0.3575761 * g + 0.1804375 * b) / 0.95047;
  const y = (0.2126729 * r + 0.7151522 * g + 0.072175 * b) / 1.0;
  const z = (0.0193339 * r + 0.119192 * g + 0.9503041 * b) / 1.08883;

  const f = (t) => (t > 216 / 24389 ? Math.cbrt(t) : (24389 / 27 * t + 16) / 116);
  const fx = f(x);
  const fy = f(y);
  const fz = f(z);

  return { L: 116 * fy - 16, a: 500 * (fx - fy), b: 200 * (fy - fz) };
}

function degrees(radians) {
  return (radians * 180) / Math.PI;
}

function radians(degreesValue) {
  return (degreesValue * Math.PI) / 180;
}

/**
 * CIEDE2000 colour difference, kL = kC = kH = 1.
 * Supplementary design guidance only: it is not a WCAG criterion and this
 * project does not define a pass/fail threshold for it.
 */
export function deltaE2000(colorA, colorB) {
  const lab1 = typeof colorA === 'string' ? lab(colorA) : colorA;
  const lab2 = typeof colorB === 'string' ? lab(colorB) : colorB;

  const L1 = lab1.L;
  const a1 = lab1.a;
  const b1 = lab1.b;
  const L2 = lab2.L;
  const a2 = lab2.a;
  const b2 = lab2.b;

  const C1 = Math.hypot(a1, b1);
  const C2 = Math.hypot(a2, b2);
  const Cbar = (C1 + C2) / 2;
  const G = 0.5 * (1 - Math.sqrt(Cbar ** 7 / (Cbar ** 7 + 25 ** 7)));

  const a1p = (1 + G) * a1;
  const a2p = (1 + G) * a2;
  const C1p = Math.hypot(a1p, b1);
  const C2p = Math.hypot(a2p, b2);

  const hp = (ap, bp) => {
    if (ap === 0 && bp === 0) return 0;
    const angle = degrees(Math.atan2(bp, ap));
    return angle >= 0 ? angle : angle + 360;
  };
  const h1p = hp(a1p, b1);
  const h2p = hp(a2p, b2);

  const dLp = L2 - L1;
  const dCp = C2p - C1p;

  let dhp;
  if (C1p * C2p === 0) {
    dhp = 0;
  } else if (Math.abs(h2p - h1p) <= 180) {
    dhp = h2p - h1p;
  } else if (h2p - h1p > 180) {
    dhp = h2p - h1p - 360;
  } else {
    dhp = h2p - h1p + 360;
  }
  const dHp = 2 * Math.sqrt(C1p * C2p) * Math.sin(radians(dhp / 2));

  const Lbarp = (L1 + L2) / 2;
  const Cbarp = (C1p + C2p) / 2;

  let hbarp;
  if (C1p * C2p === 0) {
    hbarp = h1p + h2p;
  } else if (Math.abs(h1p - h2p) <= 180) {
    hbarp = (h1p + h2p) / 2;
  } else if (h1p + h2p < 360) {
    hbarp = (h1p + h2p + 360) / 2;
  } else {
    hbarp = (h1p + h2p - 360) / 2;
  }

  const T =
    1 -
    0.17 * Math.cos(radians(hbarp - 30)) +
    0.24 * Math.cos(radians(2 * hbarp)) +
    0.32 * Math.cos(radians(3 * hbarp + 6)) -
    0.2 * Math.cos(radians(4 * hbarp - 63));

  const dTheta = 30 * Math.exp(-(((hbarp - 275) / 25) ** 2));
  const RC = 2 * Math.sqrt(Cbarp ** 7 / (Cbarp ** 7 + 25 ** 7));
  const SL = 1 + (0.015 * (Lbarp - 50) ** 2) / Math.sqrt(20 + (Lbarp - 50) ** 2);
  const SC = 1 + 0.045 * Cbarp;
  const SH = 1 + 0.015 * Cbarp * T;
  const RT = -Math.sin(radians(2 * dTheta)) * RC;

  return Math.sqrt(
    (dLp / SL) ** 2 +
      (dCp / SC) ** 2 +
      (dHp / SH) ** 2 +
      RT * (dCp / SC) * (dHp / SH),
  );
}

/**
 * Greyscale rendering using Rec. 709 luma on linear light.
 *
 * This is a colour-removal stress test. It is NOT a simulation of
 * achromatopsia, which can also involve photophobia, nystagmus, reduced visual
 * acuity and other characteristics that a colour transform cannot reproduce.
 */
export function greyscale(color) {
  const c = typeof color === 'string' ? parseColor(color) : color;
  const y = 0.2126 * linearize(c.r) + 0.7152 * linearize(c.g) + 0.0722 * linearize(c.b);
  const value = delinearize(y);
  return { r: value, g: value, b: value, a: c.a };
}
