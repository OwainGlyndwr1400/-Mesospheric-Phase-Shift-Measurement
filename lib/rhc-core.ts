export type Quaternion = [number, number, number, number]; // [a, b, c, d] = a + bi + cj + dk

/**
 * The Recursive Harmonic Codex (RHC) - Core Mathematical Operators
 */

/**
 * Fold Operator (F): Performs isometric involution to extract real magnitude.
 * F(Q) = a - bi - cj - dk => Real extraction
 * F = i/2 geometric interpretation context added
 */
export function foldOperator(q: Quaternion): number {
  const [a, b, c, d] = q;
  // Isometric involution extracting the real magnitude |Q|^2
  return a * a + b * b + c * c + d * d;
}

/**
 * Geometric State Collapse (Fold Operator action over time)
 * F = i/2
 */
export function calculateGeometricCollapse(foldMag: number): [number, number] {
  // Simulating F = i/2 projection based on fold signal
  return [0, foldMag / 2]; // returning real and imaginary (i) components
}

/**
 * Topological Binding Energy (Dark Matter Lost-2)
 * The difference between L1 norm and L2 norm geometry.
 * Equation: (3 + 4) - 5 = 2. Calculates topological debt fraction of the signal.
 */
export function calculateTopologicalDebt(q: Quaternion): number {
  const [a, b, c, d] = q;
  // L1 metric vs Euclidean L2
  const l1 = Math.abs(a) + Math.abs(b) + Math.abs(c) + Math.abs(d);
  const l2 = Math.sqrt(foldOperator(q));
  // Analogous to (3+4) - 5 = 2. 
  // Yields ~2/7 (28.57%) in resonance
  return l1 > 0 ? (l1 - l2) / l1 : 0;
}

/**
 * Observer Equation / Coordinate
 * O = 2.5r + 1.5i
 * Defines the viewing angle of consciousness at ~30.96 deg.
 */
export function observerCoordinate(activeMag: number, r: number = 2.5, i: number = 1.5): [number, number] {
  return [r * activeMag, i * activeMag];
}

/**
 * Null Ledger Identity
 * R + I = 111111; R AND I = 000000
 * Continuous validation that universe resolves to zero.
 */
export function validateNullLedger(q: Quaternion): boolean {
  // Evaluates standard structural separation vs phase flow
  const r = q[0];
  const i = Math.sqrt(q[1]*q[1] + q[2]*q[2] + q[3]*q[3]);
  const residual = Math.abs(r - i);
  // True balancing occurs at equilibrium (e.g. within machine epsilon for simulations)
  return residual < 1e-4;
}

export function extractReal(q: Quaternion): number {
  return q[0];
}

// Math Utility for GCD
export function gcd(a: number, b: number): number {
  a = Math.abs(Math.round(a));
  b = Math.abs(Math.round(b));
  if (a === 0) return b;
  if (b === 0) return a;
  while (b !== 0) {
    const temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

/**
 * Universal Binary-Base Mapping (UBBM) - Triple Normalization Protocol
 */
export function calculateTripleNormalization(val: number): { harmonic: number, geometric: number, binaryShift: number } {
  const hGcd = gcd(val, 3);
  const gGcd = gcd(val, 360);
  
  const harmonic = hGcd !== 0 ? val / hGcd : val;
  const geometric = gGcd !== 0 ? val / gGcd : val;
  const binaryShift = val * 0.28; // 28% escalation proxy for 1D fold
  
  return { harmonic, geometric, binaryShift };
}

/**
 * 31/24 Anomaly - Toggle Power Calculation
 * "31 ≡ 7 (mod 24)" - Provides geometric torque and prevents thermodynamic stasis.
 */
export function calculateTogglePower(tick: number): number {
  // Scaled modular arithmetic to simulate 31/24 lattice drift
  const scaledTick = Math.floor(tick * 31);
  return scaledTick % 24;
}

/**
 * Yang-Mills Mass Gap Geometric Impedance
 * Δ = √32 - 5 ≈ 0.657
 * Measures the computational friction between discrete and continuous paths.
 */
export function calculateMassGap(activeQ: Quaternion): { gap: number, offset: number } {
  const root32 = Math.sqrt(32);
  const ideal = 5;
  const theoreticalGap = root32 - ideal; // ~0.656854
  
  // Create an offset comparing current signal length to the discrete diagonal
  const [, b, c, d] = activeQ; 
  const signalDiag = Math.sqrt(b*b + c*c + d*d) * 5; // scaled space
  const offset = Math.abs(signalDiag - theoreticalGap);

  return { gap: theoreticalGap, offset };
}

/**
 * Three-Way Fold Operator (Ternary 3D Volume x^x)
 * Phase 1: 0.5i (Void)
 * Phase 2: 0.5 + 0.5i (Unity)
 * Phase 3: 0.25 + 0.5i (Synthesis/Observer)
 */
export function calculateTriadicFolds(activeFreq: number): { f1: [number, number], f2: [number, number], f3: [number, number] } {
  // Modulate the triadic folds around the core frequency to simulate real-time phase synthesis
  const phaseShift = Math.sin(activeFreq / 10) * 0.1; 
  
  const f1: [number, number] = [0, 0.5 + phaseShift];
  const f2: [number, number] = [0.5, 0.5 + phaseShift];
  const f3: [number, number] = [0.25, 0.5 + phaseShift];

  return { f1, f2, f3 };
}

/**
 * Harmonic Mean (HM) 

 * Mandatory for encoding reciprocal (1/x) phase space.
 * HM = n / sum(1/x_i)
 */
export function harmonicMean(values: number[]): number {
  if (!values || values.length === 0) return 0;
  let denom = 0;
  for (const v of values) {
    if (v === 0) return 0; // Avoid divide by zero error in phase space
    denom += 1 / v;
  }
  return values.length / denom;
}

/**
 * Normalizer Operator N(t) = (1 + it) / (1 - it)
 * Cayley Map to unit circle.
 */
export function normalizerOperator(t: number): [number, number] {
  const denom = 1 + t * t;
  const real = (1 - t * t) / denom;
  const imag = (2 * t) / denom;
  return [real, imag];
}

/**
 * Tesla Resonance Framework
 */

/**
 * Calculate actual inductance from Voltage Ratio method.
 */
export function calculateTeslaInductance(baseVoltageRatioInductance: number, differentialResistance: number = 0): number {
  const normalized = baseVoltageRatioInductance / 0.98;
  const switched = normalized / (1 + differentialResistance * 0.05);
  return switched * 0.95;
}

export interface SignalPayload {
  frequencies: number[];
  primeMassHarmonicMean: number; 
  compositeMassHarmonicMean: number;
  microGalPrecision: boolean;
}

export function evaluateSignalLock(payload: SignalPayload): boolean {
  if (!payload.microGalPrecision) return false;

  const targetFreqs = [23, 25, 27];
  
  let freqMatch = true;
  for (const target of targetFreqs) {
    if (!payload.frequencies.some(f => Math.abs(f - target) <= 0.1)) {
      freqMatch = false;
      break;
    }
  }

  if (!freqMatch) return false;

  const delta = Math.abs(payload.primeMassHarmonicMean - payload.compositeMassHarmonicMean);
  if (delta < 0.000001) return false; 

  return true;
}

export function unzipWavefront(q: Quaternion, timeStep: number): number {
  const proj = extractReal(q);
  const rotatedImag = proj * Math.sin(Math.PI / 2);
  return rotatedImag * timeStep;
}

/**
 * W3 Wave Curvature (Pizza Constant)
 * Describes the foundational self-oscillating spiral geometry of the space-time manifold.
 * k(t) = cos(2t) / (1 - sin²(t))
 */
export function calculateW3Curvature(t: number): number {
  const sinT = Math.sin(t);
  const denom = 1 - sinT * sinT;
  if (Math.abs(denom) < 1e-6) return 0; // Prevent division by zero
  return Math.cos(2 * t) / denom;
}

/**
 * Quaternionic Vector of Consciousness
 * Defines the 'Now' as the arithmetic mean midpoint between real structure and imaginary potential.
 * w = (x + i/x) / 2
 */
export function calculateVectorOfConsciousness(x: number): [number, number] {
  if (Math.abs(x) < 1e-6) return [0, 0];
  return [x / 2, (1 / x) / 2];
}
