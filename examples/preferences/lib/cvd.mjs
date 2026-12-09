/**
 * Colour vision deficiency (CVD) simulation.
 *
 * Model: Machado, Oliveira and Fernandes (2009), "A Physiologically-based Model
 * for Simulation of Color Vision Deficiency", IEEE TVCG 15(6), 1291-1298.
 * The matrices below reproduce the authors' published Table 1 (severity 0.0 to
 * 1.0 in 0.1 steps, where 1.0 is dichromacy). Source:
 * https://www.inf.ufrgs.br/~oliveira/pubs_files/CVD_Simulation/CVD_Simulation.html
 *
 * Colour-space assumption: the matrices are applied to **linear-light sRGB**,
 * then converted back to gamma-encoded sRGB. This is the assumption used by the
 * published model. It is recorded here because applying the matrices to
 * gamma-encoded values produces different, incorrect colours.
 *
 * Severity between table steps is linearly interpolated, as the authors
 * describe for their pre-computed matrices. That is an approximation; it is not
 * a new model.
 *
 * Limits:
 * - A simulation is an approximation of one model, not a representation of any
 *   person's perception, and not a substitute for testing with people.
 * - The simulation does not reproduce photophobia, reduced acuity, nystagmus or
 *   other characteristics that can accompany a vision condition.
 * - Greyscale here is a colour-removal stress test. It is not an achromatopsia
 *   simulation.
 *
 * Licensing note: the numeric matrices are published supplementary data from
 * the paper. No explicit reuse licence was found on the authors' page at the
 * time of review (2026-12-09); they are used as numerical parameters with
 * attribution, not as reproduced creative text.
 */
import { delinearize, linearize, parseColor, toHex } from './contrast.mjs';

const KINDS = ['protan', 'deutan', 'tritan'];

/* Row-major 3x3 matrices for severity 0.0, 0.1, ... 1.0. */
const MATRICES = {
  protan: [
    [1, 0, 0, 0, 1, 0, 0, 0, 1],
    [0.856167, 0.182038, -0.038205, 0.029342, 0.955115, 0.015544, -0.00288, -0.001563, 1.004443],
    [0.734766, 0.334872, -0.069637, 0.05184, 0.919198, 0.028963, -0.004928, -0.004209, 1.009137],
    [0.630323, 0.465641, -0.095964, 0.069181, 0.890046, 0.040773, -0.006308, -0.007724, 1.014032],
    [0.539009, 0.579343, -0.118352, 0.082546, 0.866121, 0.051332, -0.007136, -0.011959, 1.019095],
    [0.458064, 0.679578, -0.137642, 0.092785, 0.846313, 0.060902, -0.007494, -0.016807, 1.024301],
    [0.38545, 0.769005, -0.154455, 0.100526, 0.829802, 0.069673, -0.007442, -0.02219, 1.029632],
    [0.319627, 0.849633, -0.169261, 0.106241, 0.815969, 0.07779, -0.007025, -0.028051, 1.035076],
    [0.259411, 0.923008, -0.18242, 0.110296, 0.80434, 0.085364, -0.006276, -0.034346, 1.040622],
    [0.203876, 0.990338, -0.194214, 0.112975, 0.794542, 0.092483, -0.005222, -0.041043, 1.046265],
    [0.152286, 1.052583, -0.204868, 0.114503, 0.786281, 0.099216, -0.003882, -0.048116, 1.051998],
  ],
  deutan: [
    [1, 0, 0, 0, 1, 0, 0, 0, 1],
    [0.866435, 0.177704, -0.044139, 0.049567, 0.939063, 0.01137, -0.003453, 0.007233, 0.99622],
    [0.760729, 0.319078, -0.079807, 0.090568, 0.889315, 0.020117, -0.006027, 0.013325, 0.992702],
    [0.675425, 0.43385, -0.109275, 0.125303, 0.847755, 0.026942, -0.00795, 0.018572, 0.989378],
    [0.605511, 0.52856, -0.134071, 0.155318, 0.812366, 0.032316, -0.009376, 0.023176, 0.9862],
    [0.547494, 0.607765, -0.155259, 0.181692, 0.781742, 0.036566, -0.01041, 0.027275, 0.983136],
    [0.498864, 0.674741, -0.173604, 0.205199, 0.754872, 0.039929, -0.011131, 0.030969, 0.980162],
    [0.457771, 0.731899, -0.18967, 0.226409, 0.731012, 0.042579, -0.011595, 0.034333, 0.977261],
    [0.422823, 0.781057, -0.203881, 0.245752, 0.709602, 0.044646, -0.011843, 0.037423, 0.974421],
    [0.392952, 0.82361, -0.216562, 0.263559, 0.69021, 0.046232, -0.01191, 0.040281, 0.97163],
    [0.367322, 0.860646, -0.227968, 0.280085, 0.672501, 0.047413, -0.01182, 0.04294, 0.968881],
  ],
  tritan: [
    [1, 0, 0, 0, 1, 0, 0, 0, 1],
    [0.92667, 0.092514, -0.019184, 0.021191, 0.964503, 0.014306, 0.008437, 0.054813, 0.93675],
    [0.89572, 0.13333, -0.02905, 0.029997, 0.9454, 0.024603, 0.013027, 0.104707, 0.882266],
    [0.905871, 0.127791, -0.033662, 0.026856, 0.941251, 0.031893, 0.01341, 0.148296, 0.838294],
    [0.948035, 0.08949, -0.037526, 0.014364, 0.946792, 0.038844, 0.010853, 0.193991, 0.795156],
    [1.017277, 0.027029, -0.044306, -0.006113, 0.958479, 0.047634, 0.006379, 0.248708, 0.744913],
    [1.104996, -0.046633, -0.058363, -0.032137, 0.971635, 0.060503, 0.001336, 0.317922, 0.680742],
    [1.193214, -0.109812, -0.083402, -0.058496, 0.97941, 0.079086, -0.002346, 0.403492, 0.598854],
    [1.257728, -0.139648, -0.118081, -0.078003, 0.975409, 0.102594, -0.003316, 0.501214, 0.502102],
    [1.278864, -0.125333, -0.153531, -0.084748, 0.957674, 0.127074, -0.000989, 0.601151, 0.399838],
    [1.255528, -0.076749, -0.178779, -0.078411, 0.930809, 0.147602, 0.004733, 0.691367, 0.3039],
  ],
};

export const CVD_MODELS = [
  { id: 'protan', label: 'Protan (protanopia / protanomaly)', defaultSeverity: 1 },
  { id: 'deutan', label: 'Deutan (deuteranopia / deuteranomaly)', defaultSeverity: 1 },
  { id: 'tritan', label: 'Tritan (tritanopia / tritanomaly)', defaultSeverity: 1 },
];

export function assertKind(kind) {
  if (!KINDS.includes(kind)) {
    throw new Error(`Unknown CVD kind "${kind}". Expected one of: ${KINDS.join(', ')}.`);
  }
}

/** Interpolate the published matrices at an arbitrary severity in [0, 1]. */
export function matrixFor(kind, severity = 1) {
  assertKind(kind);
  if (!Number.isFinite(severity) || severity < 0 || severity > 1) {
    throw new Error('severity must be a number between 0 and 1');
  }
  const table = MATRICES[kind];
  const position = severity * 10;
  const lower = Math.floor(position);
  const upper = Math.min(10, Math.ceil(position));
  const t = position - lower;
  if (lower === upper) return table[lower].slice();
  return table[lower].map((value, index) => value + (table[upper][index] - value) * t);
}

/**
 * Simulate a colour.
 * @param {string | {r:number,g:number,b:number}} color
 * @param {'protan'|'deutan'|'tritan'} kind
 * @param {number} severity 0 = normal vision, 1 = dichromacy
 * @returns {{r:number,g:number,b:number,a:number}} gamma-encoded sRGB
 */
export function simulateColor(color, kind, severity = 1) {
  const source = typeof color === 'string' ? parseColor(color) : color;
  const m = matrixFor(kind, severity);

  const r = linearize(source.r);
  const g = linearize(source.g);
  const b = linearize(source.b);

  const lr = Math.min(1, Math.max(0, m[0] * r + m[1] * g + m[2] * b));
  const lg = Math.min(1, Math.max(0, m[3] * r + m[4] * g + m[5] * b));
  const lb = Math.min(1, Math.max(0, m[6] * r + m[7] * g + m[8] * b));

  return { r: delinearize(lr), g: delinearize(lg), b: delinearize(lb), a: source.a };
}

/** Simulate a colour and return it as a hex string. */
export function simulateHex(color, kind, severity = 1) {
  return toHex(simulateColor(color, kind, severity));
}

/**
 * Apply one simulation to a whole theme. Tokens are strings; non-colour values
 * are returned unchanged.
 */
export function simulateTokens(tokens, kind, severity = 1) {
  const result = {};
  for (const [token, value] of Object.entries(tokens)) {
    try {
      result[token] = simulateHex(value, kind, severity);
    } catch {
      result[token] = value;
    }
  }
  return result;
}

export { KINDS };
