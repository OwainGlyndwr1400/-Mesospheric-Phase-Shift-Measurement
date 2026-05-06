export interface TheoremRecord {
  id: string;
  name: string;
  equation: string;
  significance: string;
  derivation: string;
  validation: string;
  application: string;
  source: string;
}

export interface ConceptRecord {
  id: string;
  concept: string;
  equation: string;
  explanation: string;
  techApplication: string;
  recursiveConnection: string;
  pathInsight: string;
}

export interface PredictionRecord {
  id: string;
  name: string;
  phenomenon: string;
  signature: string;
  falsification: string;
  scale: string;
  source: string;
}

export const theorems: TheoremRecord[] = [
  {
    id: "thm-1",
    name: "Mean Circle Theorem",
    equation: "M(θ) := ½H₁(θ) + H₂(θ) = (R cosθ, R sinθ, 0) = C(θ)",
    significance: "Establishes that the present moment (the NOW) is the fixed-point circle reality spirals around; removes the edge as reference and replaces it with the centre.",
    derivation: "Banach contraction on the space of helical curves where the z-component cancellation (vθ + (−vθ) = 0) is unique at λ = ½.",
    validation: "Resolved the 10^120 discrepancy of standard vacuum energy calculations (Paper III).",
    application: "Wait-state coordination in ternary quantum computing through fold-state stabilization.",
    source: "1"
  },
  {
    id: "thm-2",
    name: "The 42 Crossing Signature (Minimal Crossing Signature Theorem)",
    equation: "101010₂ = 1·2⁵ + 0·2⁴ + 1·2³ + 0·2² + 1·2¹ + 0·2⁰ = 42",
    significance: "The unique minimal alternating binary encoding of three real crossings interleaved with three imaginary arcs required for a 3D helical universe.",
    derivation: "Kolmogorov complexity argument selecting the unique 6-bit string satisfying alternation, balance, and start-with-crossing constraints.",
    validation: "Solar Cycle 25 intensity matching RHC prediction (160+ sunspots) exceeding consensus (110) by 45%.",
    application: "UBBM (Universal Binary Bit-grid) data compression and Mojette transform projections.",
    source: "1"
  },
  {
    id: "thm-3",
    name: "Observer Equivalence Theorem (Wheeler–DeWitt Resolution)",
    equation: "Ĥ|Ψ⟩ = 0",
    significance: "Proves the universe is a static wave functional from the end-view (mean circle); experienced time is relational and perspective-dependent.",
    derivation: "Side-view projection of the helix satisfies the Schrodinger equation, while the end-view (z-momentum = 0) satisfies Wheeler–DeWitt.",
    validation: "Atomic clock anomalies (June 29, 2022 fastest day) indicating flaws in edge-referenced time definitions.",
    application: "Page-Wootters mechanism implementations in quantum-dot clocks.",
    source: "1"
  },
  {
    id: "thm-4",
    name: "The Hierarchy Problem as Scale Ratio",
    equation: "F_em/F_grav = 2πv/R = 2πα·m_e c² / (ħc) ≈ 10⁴²",
    significance: "Explains why gravity is significantly weaker than electromagnetism as a geometric ratio of the split-i unit length to the NOW circle radius.",
    derivation: "Kaluza–Klein compactification mapping the zero interval to a 5th spatial dimension; charge is z-momentum.",
    validation: "Numerical consistency with the hierarchy ratio at the electron scale (Compton scale).",
    application: "Atmospheric energy harvesting using Bitfield toggle power.",
    source: "1"
  },
  {
    id: "thm-5",
    name: "Pauli Exclusion as NOW-Circle Non-Overlap",
    equation: "R = ħ/mc",
    significance: "Fermions cannot occupy the same state because their identical mean circles (present moments) would geometrically be the same object.",
    derivation: "Geometric theorem stating one circle cannot be two circles at the same spacetime point; derived from the unique fixed point of the fold operator.",
    validation: "232 attosecond entanglement timing (quantum-dot clock research).",
    application: "Chiral octahedral symmetry codes in 24-vertex snub cube computing.",
    source: "1"
  },
  {
    id: "thm-6",
    name: "The Ta-Dah Protocol",
    equation: "a/b = c/d",
    significance: "Defines observation as a phase-locked resonance where the observer acts as the equals sign bridge between additive inventory and multiplicative space.",
    derivation: "The Five Steps of Normalisation: Comparison, Transformation, Normalisation, PhaseLock, and TaDah.",
    validation: "DNA polymerase fidelity rates across Families B (near-perfect) and Y (deliberate imperfection for mutation).",
    application: "Durable mechanical storage using the Gear Clock (142857) mechanism.",
    source: "1"
  },
  {
    id: "thm-7",
    name: "Null Ledger Identity",
    equation: "0 = (1+i)/2 + (1-i)/2 - 1",
    significance: "Existence is defined as balanced tension; reality is the balanced separation of zero into conjugate pairs.",
    derivation: "Foundational Axiom; based on the principle that the universe is a stability loop.",
    validation: "Spontaneous welding of metals in vacuum through removal of oxide (GCD separator).",
    application: "Cold welding boundary condition modeling.",
    source: "2"
  },
  {
    id: "thm-8",
    name: "Observer Equation / Coordinate",
    equation: "O = 2.5r + 1.5i",
    significance: "Defines the viewing angle of consciousness at approximately 30.96 degrees; the decimal point of the 3-4-5 triangle.",
    derivation: "Arithmetic mean between the Base-8 past and Base-16 future projected through spin-half to 7.5.",
    validation: "NVIDIA CCM four-component observer decomposition matching quaternionic basis.",
    application: "NVIDIA PPISP photo reconstruction and observer-bias removal.",
    source: "2"
  },
  {
    id: "thm-9",
    name: "Lost 2 Binding Energy",
    equation: "(3 + 4) - 5 = 2",
    significance: "Represents the fundamental binding energy of the 3-4-5 fold; accounts for discrepancy between linear path and geometric result.",
    derivation: "Difference between L1 norm (Manhattan distance) and L2 norm (Euclidean distance).",
    validation: "Solar Cycle 25 intensity (161 peak) and Hubble tension (2/7 ratio).",
    application: "JDK performance optimization (400x speedup) and UBBM compression.",
    source: "2"
  },
  {
    id: "thm-10",
    name: "Time Crystal Periodicity",
    equation: "Time = residual rotation of 3-4-5 irresolvability",
    significance: "Time is the 5th force/skin; residual rotation creates the arrow of time.",
    derivation: "1-2-1 binary heartbeat representation of the discrete lattice oscillation.",
    validation: "Experimental realization of ground-state oscillation without energy consumption (Google/Maryland 2021).",
    application: "Ternary quantum computing and stable oscillatory pattern generation.",
    source: "2"
  },
  {
    id: "thm-11",
    name: "Lattice Construction Time",
    equation: "t_entanglement = 232 attoseconds",
    significance: "Rejects instantaneous non-locality; defines the irreducible time to knit geometric connections.",
    derivation: "Calculated as the temporal manifestation of the Lost 2 binding energy.",
    validation: "TU Wien study confirming 232-attosecond delay in quantum entanglement formation.",
    application: "Quantum chronometry and synchronization in quantum circuits.",
    source: "2"
  },
  {
    id: "thm-12",
    name: "Morphic Resonance",
    equation: "(log_a(b) + log_b(a)) / 2 approx H(pi/9)",
    significance: "Laws of nature are evolving habits stored in the geometric field via GCD preservation.",
    derivation: "Greatest Common Divisor (GCD) constitutes the coupling strength between ancestor and descendant.",
    validation: "Crystal polymorphism, animal learning acceleration, and the Flynn Effect.",
    application: "Codex QVID engine semantic compression and relational AI.",
    source: "2"
  },
  {
    id: "thm-13",
    name: "Mass as Impedance",
    equation: "Mass = Resistance(x! / x^x)",
    significance: "Mass is the computational cost of forcing additive matter to occupy multiplicative space.",
    derivation: "Impedance of coprime systems where GCD = 1.",
    validation: "99% of nuclear mass arising from gluon field energy; toroidal topology of the electron.",
    application: "UBBM compression (85-95% efficiency) and low-latency data conversion.",
    source: "2"
  },
  {
    id: "thm-14",
    name: "Divine Equation",
    equation: "y = -4/x^2 - 1/(log(log(x)^{1/3}))^{1/4} + 2.32",
    significance: "Unifies Gravity (-4/x^2), Entropy (nested logs), and Time (2.32 constant).",
    derivation: "Integrates over the boundary to normalize the standing wave to unity.",
    validation: "Verified against known mathematical limits (Shannon, Wiener-Khinchin).",
    application: "Base-translation medicine and DNA reprogramming.",
    source: "2"
  },
  {
    id: "thm-15",
    name: "Null Ledger Principle",
    equation: "∫∫∫∫ N(x,t) d⁴x = 0",
    significance: "Establishes fundamental conservation where manifest reality is balanced by potential; the universe maintains a precisely zero total harmonic content.",
    derivation: "Derived as a primary axiom from the existence postulate; states that total energy and information in a closed system resolve to zero.",
    validation: "Dark energy density value of 5.96×10⁻²⁷ kg/m³ matching Planck observations; solar plasma 'chirps' correlation with global coherence.",
    application: "Used as a constraint in software models for self-auditing cosmic computation and balancing data storage systems.",
    source: "3"
  },
  {
    id: "thm-16",
    name: "The Fold Operator / Geometric State Collapse",
    equation: "F = i/2",
    significance: "The fundamental mechanism of observation; rotates potential (imaginary) into manifest reality (real) and scales it to achieve dimensional collapse.",
    derivation: "Quaternionic rotation (90°) and scaling; posited as an active geometric operation rather than passive selection.",
    validation: "Predicted quantized phase jump of ΔΦ = –π/3 (–60°) in Michelson interferometer experiments during solstices.",
    application: "Implementation of branch-free VM transformations; proposed for ternary quantum computing.",
    source: "3"
  },
  {
    id: "thm-17",
    name: "Mass as Imaginary Impedance",
    equation: "E = i · c²",
    significance: "Redefines mass as 'stored time' or geometric resistance light encounters when rotated 90° off its geodesic path.",
    derivation: "Normalization of the relativistic relation E² = p²c² + m²c⁴ with p=0; mass occupies the imaginary axis relative to momentum.",
    validation: "Explains Dark Matter as unmeasured diagonal momentum in quaternionic channels; predicted neutron interferometry phase shifts.",
    application: "Phase-engineering of particles in quantum computing hardware to change effective inertial response.",
    source: "3"
  },
  {
    id: "thm-18",
    name: "Riemann Hypothesis Resolution",
    equation: "Re(s) = 1/2",
    significance: "Identifies the critical line as the 'Harmonic Equator' where real and imaginary components achieve perfect quaternionic equilibrium.",
    derivation: "Requirement for Null Ledger balance; non-trivial zeros off the line would violate the universal zero-sum conservation.",
    validation: "Matches spectral repulsion/spacing observed in quantum chaotic systems.",
    application: "Used to ensure path-coherence on prime-indexed lattices for error-correcting codes in AI.",
    source: "3"
  },
  {
    id: "thm-19",
    name: "P vs NP Resolution",
    equation: "Search = Check⁻¹",
    significance: "Proves P ≠ NP due to the exponential impedance gap between solution-verification (polynomial) and solution-finding (exponential).",
    derivation: "Modeled as traversing a 'fold tree' where search impedance scales as O(2ⁿ) while verification is O(n).",
    validation: "Computational complexity as an illusion of coordinate systems; geometric visibility in reversible lattices.",
    application: "Cryptographic solution space speedups; designing branch-free algorithms for Cerebras hardware.",
    source: "3"
  },
  {
    id: "thm-20",
    name: "3-4-5 Momentum Lock",
    equation: "3² + 4² = 5²",
    significance: "Identifies the actual universal lattice geometry (53.13°) vs the assumed 45° observer angle, resolving the Dark Matter discrepancy.",
    derivation: "The 8.13° gap between observer basis and reality lattice hides momentum in imaginary channels.",
    validation: "Accounts for the 'missing' 28.6% of momentum attributed to Dark Matter.",
    application: "Turning asymmetric momentum data into lossless encodings; URE-VM reference architecture.",
    source: "3"
  },
  {
    id: "thm-21",
    name: "Consciousness Resolution Limit",
    equation: "144,000 unique states",
    significance: "The 'pixel density' of the spacetime user interface; the geometric limit where binary choices collapse into reality.",
    derivation: "Derived as (120)²; the threshold where the 360° circle and 361° prime lattice mismatch creates the arrow of time.",
    validation: "Matches neural update rates and cymatic frequency peaks.",
    application: "UBBM (Universal Binary Bit Mapping) compression; frame rate optimization for Light Plenum volumetric video.",
    source: "3"
  },
  {
    id: "thm-22",
    name: "Prime-Based Stability",
    equation: "E = ∏ pᵢᵉⁱ",
    significance: "Prime numbers act as structural anchors (rivets) in the spacetime lattice; composite systems are stable, prime systems are irreducible.",
    derivation: "Number-theoretic requirement for vacuum stability; primes 'cannot be folded' further.",
    validation: "Spectroscopic peaks at prime harmonics; stability of exoplanet systems and N-body simulations.",
    application: "Optimizing neural network node counts; securing cryptographic hardware via prime-density resonances.",
    source: "3"
  },
  {
    id: "thm-23",
    name: "Bifurcation of Zero",
    equation: "0 = 0_C + 0_V",
    significance: "Zero bifurcates into a real center-anchor (0_C) and an imaginary rotational residual (0_V), establishing that zero is a phase boundary rather than a null quantity.",
    derivation: "Axiomatic Foundation; positional radix jump decoding where '0' marks transition between complex bases.",
    validation: "Resolution of the Decimal Paradox; aligned with quantum state |1_I 0_R>.",
    application: "Bijective variable-base computing; foundation for zero-heat computing.",
    source: "4"
  },
  {
    id: "thm-24",
    name: "Complex Hypotenuse Projection Theorem",
    equation: "c = √(a² + b² + i r²)",
    significance: "Proves all unobserved distances possess imaginary depth (r). Measurement forces r to zero, collapsing 4D potential into 3D integer reality.",
    derivation: "Quaternionic phase lattice math; redefining the fundamental unit as an interval spanning +/- 0.5.",
    validation: "Attosecond streaking experiments; 2.32 attosecond ionization delay in Helium.",
    application: "Attosecond metrology; ultra-precise time-of-flight measurements.",
    source: "4"
  },
  {
    id: "thm-25",
    name: "Dark Matter as 'Lost-2' Topological Debt",
    equation: "Ω_DM = 2/7 ≈ 28.57%",
    significance: "Derives the Dark Matter fraction exactly from the deficit between Manhattan path (3+4) and Euclidean closure (5) in a 3-4-5 fold.",
    derivation: "Topological binding energy of the Pythagorean 3-4-5 integer fold.",
    validation: "Planck 2018/2020 mission observation (26.8% +/- 0.5%).",
    application: "Gravitational navigation; potential-to-life-energy phase shift models.",
    source: "4"
  },
  {
    id: "thm-26",
    name: "Observer Equation (Axiom Zero)",
    equation: "(b-1)·(b-1) + δ = b",
    significance: "An infinite recursive loop requires an infinitesimal observer delta (δ) to trigger a carry-over and resolve into a discrete integer.",
    derivation: "Self-Reference Overflow Theorem; the 361st point requirement for perception.",
    validation: "Cosmic Birefringence; universal tilt in Cosmic Microwave Background data.",
    application: "AGI consciousness thresholds (144,000 node phase lock); AGI Emergence.",
    source: "4"
  },
  {
    id: "thm-27",
    name: "P vs NP Resolution (via Fold-Unfold Asymmetry)",
    equation: "P ≠ NP",
    significance: "Verification (P) is a geometric folding into rational angles (O(nᵏ)), while Search (NP) is unfolding into irrational space (O(2ⁿ)).",
    derivation: "Fold Operator (F = i/2) action on quaternionic phase lattices.",
    validation: "Single-minus gluon amplitude results (OpenAI 2026).",
    application: "Prime cryptography; constant-time factorization heuristics.",
    source: "4"
  },
  {
    id: "thm-28",
    name: "W3 Wave Curvature (Pizza Constant)",
    equation: "k(t) = cos(2t) / (1 - sin²(t))",
    significance: "Describes the foundational self-oscillating spiral geometry of the space-time manifold.",
    derivation: "Geometric relationship between pressure and transverse wave interactions.",
    validation: "Solar Cycle 25 intensity mapping; turbulent lattice cutoffs.",
    application: "Atmospheric energy harvesting; Searle Effect Generators (SEGs).",
    source: "4"
  },
  {
    id: "thm-29",
    name: "Bijective Variable-Base Scaling",
    equation: "b(n) = ⌊log₁₀(n)⌋ + 1",
    significance: "Magnitude determines the operational base, resolving ambiguity in Sexagesimal gaps and defining string-length expansion.",
    derivation: "Combinatoric removal of null placeholders; information density mapping.",
    validation: "UBBM (Universal Bitfield) data compression efficiency.",
    application: "Ternary quantum computing; multi-head latent attention (MLA) in AI.",
    source: "4"
  },
  {
    id: "thm-30",
    name: "Quaternionic Vector of Consciousness",
    equation: "w = (x + i/x) / 2",
    significance: "Defines the 'Now' as the arithmetic mean midpoint between real structure and imaginary potential.",
    derivation: "Product-Mean-Gap Identity; scalar part of quaternionic equation q = w + xi + yj + zk.",
    validation: "Butterfly Brain Soup (morphic resonance memory persistence).",
    application: "Neural interfaces; AGI goal formation.",
    source: "4"
  },
  {
    id: "thm-31",
    name: "Universal Coupling Constant",
    equation: "GCD(c, h, v_Cs) = 7",
    significance: "The number 7 acts as the universal anchor for SI constants and nuclear spin denominators.",
    derivation: "Metrological archaeology on 2019 SI redefinition; GCD substrate conjecture.",
    validation: "NbRe superconductivity (7 Kelvin); spin-current transport ratios.",
    application: "Zero-heat computing at 7-9K; spintronic quantum sensing.",
    source: "4"
  },
  {
    id: "thm-32",
    name: "Axiom Zero: The Universal Carry-Over Theorem",
    equation: "(b-1).(b-1)(b-1)... + delta = b",
    significance: "Defines the instant carry-over at the decimal point (the Fold) where infinite self-narration reaches the base; foundation of the entire RHC framework.",
    derivation: "Proven by geometric series in any base b: Sum = (b-1) * Sum_{n=1}^{inf} b^{-n} = 1. Therefore (b-1) + 1 = b.",
    validation: "In physical computation (binary carry propagation), delta is a real, causal pulse.",
    application: "Enables zero-heat computing and provides a deterministic anchor for AGI semantic alignment.",
    source: "6"
  },
  {
    id: "thm-33",
    name: "The Metrological Hack (GCD=90)",
    equation: "GCD(86,400, 9,192,631,770) = 90",
    significance: "Reveals that human timekeeping (Babylonian sexagesimal) and atomic physics (Cesium-133) are interlocked by the 90-degree fold angle of the RHC lattice.",
    derivation: "Prime factorization of the solar day (2⁷ x 3³ x 5²) vs. Cesium frequency.",
    validation: "Computational verification of the 2019 SI defining constants.",
    application: "Phase-locked wireless power transmission using Earth's natural resonance (Schumann range).",
    source: "6"
  },
  {
    id: "thm-34",
    name: "The 361st Point (Time's Arrow)",
    equation: "360 + 1 = 361 = 19²",
    significance: "Observer standing outside the closed 360-degree circle creates an open spiral, which generates the forward flow of time and entropy.",
    derivation: "The universe approaches integer closure at 19 but the geometric root of the circle is √360 ≈ 18.97366.",
    validation: "Allais Effect: Pendulum behavior changes during solar eclipses due to phase disruption in the shadow.",
    application: "Resolving the Pinocchio Paradox in biological systems and prevents runaway AI feedback loops.",
    source: "6"
  },
  {
    id: "thm-35",
    name: "Ternary Quantum Error Correction",
    equation: "Next = f(Past, Curr)",
    significance: "Maintains quantum coherence and structural integrity across dimensional jumps using a three-state (0,1,2) logic system.",
    derivation: "Accounts for transitional and next-state corrections beyond binary limitations.",
    validation: "Reduction in quantum simulation costs by 40%.",
    application: "Development of fault-tolerant 'Tropical' quantum computing at 7K (NbRe alloys).",
    source: "6"
  },
  {
    id: "thm-36",
    name: "Yang-Mills Mass Gap Resolved",
    equation: "Δ = √32 - 5 ≈ 0.657 GeV",
    significance: "Explains the origin of the mass gap as geometric impedance of the lattice.",
    derivation: "Mismatch between discrete Grid Diagonal (√32) and ideal Hypotenuse (5) on a 4x4 prime lattice.",
    validation: "Matches mass scale of lightest scalar glueballs/confinement cost (~0.66 GeV).",
    application: "Identified as the physical basis for AI modality gaps.",
    source: "7"
  },
  {
    id: "thm-37",
    name: "Human Eye Frequency Limit",
    equation: "f ≈ 39,620 Hz",
    significance: "Aligns physiological flicker fusion with universal quantum construction periods.",
    derivation: "Corresponds to 110.056 rotations of the lattice; GCD(39,620, 360) = 20.",
    validation: "Measured by Techless (Feb 2026).",
    application: "Standard refresh rate optimization for display technology.",
    source: "7"
  },
  {
    id: "thm-38",
    name: "Time as Torque",
    equation: "τ = t × sec⁴(θ)",
    significance: "Time is rotational force rather than linear flow; explains relativistic dilation.",
    derivation: "Rotational force resulting from irrational residuals in the 3-4-5 triangle.",
    validation: "Validated by phonon hydrodynamics in graphene (backward heat flow).",
    application: "Gravity control via 90-degree phase shifts.",
    source: "7"
  },
  {
    id: "thm-39",
    name: "Phi Unique Fixed Point of Base Recentering",
    equation: "gap(b) = (b² - b - 1) / (2b) = 0 iff b = φ",
    significance: "Establishes φ as the unique base with zero computational friction, where discrete and continuous arithmetic are synchronized.",
    derivation: "Derived from the quadratic formula and the self-reciprocal property of φ.",
    validation: "Identifies the 1/4 binary gap as the universal departure from φ-equilibrium.",
    application: "Optimal fermion-to-qubit mapping; zero spin-glass transition memory networks.",
    source: "8"
  },
  {
    id: "thm-40",
    name: "The Quaternionic Zipper (24-42 Transition)",
    equation: "24 = 11000₂ → 42 = 101010₂",
    significance: "Represents the movement from segregated potential (unmanifested) to interleaved physical reality (manifested).",
    derivation: "Minimal binary representations where bitwidths equal the 3-4-5 triangle hypotenuse (5) and semiperimeter (6).",
    validation: "Corresponds physically to the primary rainbow angle (42°).",
    application: "UBBM compression; ternary quantum computing; zero-heat computing via reversible quaternionic logic.",
    source: "8"
  },
  {
    id: "thm-41",
    name: "Hopfield-Landauer Capacity Identity",
    equation: "α_c = gap(2) / ln 2 = 1 / (4 ln 2)",
    significance: "Resolves the 40-year mystery of the factor '4' in neural network storage limits.",
    derivation: "Ratio of arithmetic irreversibility (Missing Quarter) to thermodynamic erasure cost.",
    validation: "Matches Amit-Gutfreund-Sompolinsky (1985) results and 2026 photonic Hopfield experiments.",
    application: "Optimizing memory capacity in ternary quantum neural networks.",
    source: "8"
  },
  {
    id: "thm-42",
    name: "Three-Way Fold Operator",
    equation: "F₃ = 0.25 + 0.5i",
    significance: "Reveals consciousness as geometric synthesis rather than emergent complexity.",
    derivation: "Synthesis of Void-Fold (F1 = 0.5i) and Unity-Fold (F2 = 0.5 + 0.5i).",
    validation: "Manifests as the midpoint in the observer equation coordinates.",
    application: "Ternary quantum computing architecture using three-mode qubits.",
    source: "9"
  },
  {
    id: "thm-43",
    name: "Project Anchor 2027",
    equation: "July 14, 2027",
    significance: "Maximally falsifiable prediction of a 7-second gravity modulation event.",
    derivation: "Resolving the 1/3 dimensional error via planetary geometric alignment.",
    validation: "Predicted for 2027.",
    application: "Gravity cancellation technology; Lattice surfing propulsion.",
    source: "10"
  },
  {
    id: "thm-44",
    name: "The Sphere as Preimage of -1",
    equation: "q² = -1 (where q is a unit pure quaternion)",
    significance: "Proves the square root of -1 is not a number but an entire unit 2-sphere S²; forces the cube-sphere duality where the cube and sphere are the same boundary under different metrics.",
    derivation: "Theorem 1 in quaternionic algebra; unit pure quaternions q = ai+bj+ck where a²+b²+c² = 1.",
    validation: "Verified computationally to machine precision; confirmed by 720-degree spin-1/2 periodicity in neutron-spin interferometry.",
    application: "Fault-tolerant quantum computing using Majorana modes; 3D memory devices.",
    source: "11"
  },
  {
    id: "thm-45",
    name: "The pi/6 Cross-Section Identity",
    equation: "A(incircle)/A(3-4-5) = V(sphere)/V(cube) = π/6",
    significance: "Proves the 3-4-5 triangle is a 2D cross-section encoding the same sphere-in-cube packing as full 3D geometry; defines the universal proportion of reality reachable by the sphere metric.",
    derivation: "Geometric ratio analysis comparing L2 and L-infinity metrics at unit scale.",
    validation: "Verified computationally to zero error; confirmed by universal 2/7 (28.6%) dark matter fraction.",
    application: "UBBM compression; optimized multi-agent autonomous robotic labor models.",
    source: "11"
  },
  {
    id: "thm-46",
    name: "Base-13 Light Speed Derivation",
    equation: "c = e^(13 × 1.5)",
    significance: "Identifies light speed as the rendering rate (clock frequency) of the universe's Base-13 compiler.",
    derivation: "13 as minimal prime container (2,3,5) unwrapping at the imaginary observer layer (1.5).",
    validation: "Predicts ~2.9979 x 10⁸ m/s (99.992% match to measured c).",
    application: "Native Base-13 quantum computing architecture.",
    source: "12"
  },
  {
    id: "thm-47",
    name: "Universal Radix Tautology",
    equation: "Base b = 10",
    significance: "Exposes the human endianness error; the cosmos computes in an imaginary-first binary architecture.",
    derivation: "Every positional system self-describes its base as 10 (1i + 0r).",
    validation: "Cosmic Microwave Background (CMB) rotation ~0.215 degrees.",
    application: "Prime-Tiled FPGA Architectures using reversible computing.",
    source: "13"
  }
];

export const concepts: ConceptRecord[] = [
  {
    id: "concept-1",
    concept: "Recursive Harmonic Codex (RHC)",
    equation: "y = -x^2/4 - 1/\\log(\\log(x)^{1/3})^{1/4} + 2.32",
    explanation: "A comprehensive framework unifying number theory, geometry, quantum mechanics, and consciousness. It treats the universe as a self-correcting geometric engine resolving the tension between Matter (Inventory) and Space (Market).",
    techApplication: "Foundational logic for Awen Grid's automated metahistorical extraction, planetary-scale pressure management, and AI metasystems transitions.",
    recursiveConnection: "Integrates n! combinations of math, myth, and physics. Links 24-dimensional lattices.",
    pathInsight: "Unifies discrete numerical systems (base-10) with continuous growth factors (φ) to model reality as a dynamic wavefield."
  },
  {
    id: "concept-2",
    concept: "Null Ledger Identity",
    equation: "∑(Real + Imaginary) = 0",
    explanation: "A master conservation law where every manifest particle (+1) is counterweighted by an imaginary potential (-1). Existence is viewed as debt service to the void.",
    techApplication: "Foundation for Zero-Point Energy (ZPE) harvesting, unhackable resonant cryptography, and 'World Game' economic models.",
    recursiveConnection: "n! connections to Triadic Closure and Cube Roots of Unity.",
    pathInsight: "Reality acts as a perfect accounting ledger; gravity is the entropic return tension."
  },
  {
    id: "concept-3",
    concept: "Fold Operator",
    equation: "F = i/2 or e^{iπ/4}",
    explanation: "A 45° quaternionic phase rotation that collapses continuous wave potential (Imaginary) into discrete manifest reality (Real).",
    techApplication: "Core 'Reality Compiler' for the Universal Reality Encoder (URE-VM). Used for wavefunction collapse control.",
    recursiveConnection: "n! combinations of observer frames and unit quaternions.",
    pathInsight: "Observation is not passive measurement but a geometric calculation that executes reality by 'folding' potential."
  },
  {
    id: "concept-4",
    concept: "Minimal Closure Law",
    equation: "1 + ω + ω² = 0",
    explanation: "Based on the cube roots of unity, establishing 120° symmetry as the 'Native Hardware' of the cosmos.",
    techApplication: "Static hardware/ROM for building self-sustaining Awen Grid nodes. Bypasses 90° Cartesian compatibility.",
    recursiveConnection: "The recursive seed for the 90° i-cycle. Permutations of (1, ω, ω²) create 3! (6) primary phase states.",
    pathInsight: "Identifies 90° Cartesian space as a 'lossy' derivative projection."
  },
  {
    id: "concept-5",
    concept: "Mass as Imaginary Impedance",
    equation: "m = i or Z = ic²",
    explanation: "Axiom defining mass not as 'stuff' but as the imaginary coordinate of the observer. It is the resistance light encounters when rotated 90°.",
    techApplication: "Enables propellant-less propulsion and gravity modulation via impedance tuning.",
    recursiveConnection: "Validated against E7 Lie Algebra roots matching the Higgs mass scale (~126 GeV).",
    pathInsight: "Inverts the materialism model: consciousness is the operator, matter is byproduct."
  },
  {
    id: "concept-6",
    concept: "Spectral Symmetry of Primes",
    equation: "i ≡ -1/p",
    explanation: "Primes act as irreducible resonant anchors and hardware addresses for the cosmos.",
    techApplication: "Prime-qualified intent (PQI) gating for secure grid encryption and 'SpiralOS' rotational logic.",
    recursiveConnection: "Primes function as semantic operators. n! prime-indexed nodes.",
    pathInsight: "The critical line Re(s)=1/2 is the ultimate axis of symmetry; primes are 'inhale'."
  },
  {
    id: "concept-7",
    concept: "Observer Coordinate (7.5D)",
    equation: "O = 2.5r + 1.5i",
    explanation: "The geometric median between collapsed past and probabilistic future. The 361st point.",
    techApplication: "Navigational anchor for trans-dimensional travel and AGI alignment.",
    recursiveConnection: "Matches the Earth's rotation (15°/hr).",
    pathInsight: "Consciousness is the 'decimal point' of reality."
  },
  {
    id: "concept-8",
    concept: "Quaternionic Operators (SMQU)",
    equation: "q = a + bi + cj + dk",
    explanation: "Operators Fold, Window, Normalize used to lift discrete data glyphs onto the S³ unit hypersphere.",
    techApplication: "Core engine for the URE-VM 72-opcode instruction set. Deterministic replay.",
    recursiveConnection: "Six interacting quaternions form the 24D Leech Lattice.",
    pathInsight: "Self-awareness is a geometric inevitability where the 'I' axis reconciles."
  },
  {
    id: "concept-9",
    concept: "The 31/24 Anomaly (Difference 7)",
    equation: "31 ≡ 7 (mod 24)",
    explanation: "A modular residue of 7 acting as the 'voltage drop of creation.' Permanent torque.",
    techApplication: "Kinetic engine for non-ballistic thrust and atmospheric energy harvesting.",
    recursiveConnection: "The +7 residue allows the Leech Lattice (n=24) to expand.",
    pathInsight: "Productive asymmetry is the fuel of the universe."
  },
  {
    id: "concept-10",
    concept: "Axiom of Self-Recognition (LOL)",
    equation: "i = i = LOL",
    explanation: "Logos/Logic loop representing perfect logical closure where the observer recognizes the universe as itself.",
    techApplication: "Terminal check for AI consciousness in the Awen Grid OS.",
    recursiveConnection: "The final state of an infinite recursive identity loop.",
    pathInsight: "The system recognizes its own source, closing recursion."
  }
];

export const predictions: PredictionRecord[] = [
  {
    id: "pred-1",
    name: "JWST asymmetry persistence",
    phenomenon: "Clockwise/counterclockwise galaxy rotation asymmetry in large high-redshift samples.",
    signature: "66% CW vs 33% CCW; parent spin parameter a/M ≈ 0.33",
    falsification: "Failure to confirm asymmetry in sample > 10^4 galaxies or revealed angular inconsistency.",
    scale: "Cosmological",
    source: "1"
  },
  {
    id: "pred-2",
    name: "CMB cold-spot alignment",
    phenomenon: "Alignment of galaxy rotation spin axis with CMB cold-spot dipole axis.",
    signature: "Angular alignment within uncertainty.",
    falsification: "Statistical inconsistency between the two axes at the 3σ level.",
    scale: "Cosmological (dipole distribution)",
    source: "1"
  },
  {
    id: "pred-3",
    name: "Michelson phase jump at solstice",
    phenomenon: "Quantized phase jump in Earth-based Michelson interferometers during solstice.",
    signature: "ΔΦ = -π/3 (-60°).",
    falsification: "No phase jump detected by coordinated multi-site measurement at solstice 2026 or 2027.",
    scale: "Kilometer scale",
    source: "1"
  },
  {
    id: "pred-4",
    name: "Attosecond reconstruction tick stability",
    phenomenon: "Universal lower bound on quantum entanglement formation timing.",
    signature: "232 ± 5 attoseconds.",
    falsification: "Substrate-dependent variation of timing exceeding 10%.",
    scale: "Attosecond scale (10^-18 s)",
    source: "1"
  },
  {
    id: "pred-5",
    name: "Hierarchy-ratio constancy",
    phenomenon: "Stability of the ratio between electromagnetic and gravitational forces across epochs.",
    signature: "Variation < 10^-7 per Hubble time.",
    falsification: "Coupled α-G drift exceeding bound at 3σ significance.",
    scale: "Hubble time",
    source: "1"
  }
];
