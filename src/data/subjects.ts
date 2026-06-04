export interface Topic {
  name: string;
  done?: boolean;
}

export interface Unit {
  id: string;
  title: string;
  topics: string[];
  videoPlaylist?: string;
  videoIds?: string[];
}

export interface Formula {
  name: string;
  formula: string;
  description: string;
  unit: string;
}

export interface PYQ {
  year: string;
  question: string;
  marks: number;
  unit: string;
  type: 'mid' | 'end';
  frequency: number;
}

export interface Subject {
  id: string;
  name: string;
  shortName: string;
  code: string;
  color: string;
  bgGradient: string;
  icon: string;
  description: string;
  units: Unit[];
  formulas: Formula[];
  pyqs: PYQ[];
  notes: { title: string; content: string; unit: string }[];
  midSemImportant: string[];
  endSemImportant: string[];
  frequentlyRepeated: string[];
  studyTips: string[];
}

export const subjects: Subject[] = [
  {
    id: 'mathematics',
    name: 'Engineering Mathematics-II',
    shortName: 'Math-II',
    code: 'BT-201',
    color: '#3b82f6',
    bgGradient: 'from-blue-600 to-cyan-500',
    icon: '∑',
    description: 'Advanced calculus, differential equations, vector calculus and transforms.',
    units: [
      {
        id: 'unit1',
        title: 'Unit I: Differential Equations of First Order',
        topics: [
          'Exact Differential Equations',
          'Integrating Factor',
          'Linear Differential Equations',
          'Bernoulli\'s Equation',
          'Applications: Newton\'s Law of Cooling',
          'Applications: RL/RC Circuits',
        ],
        videoIds: ['eeg7TlWpXhs', 'ByJ5ZEKB6fs', 'p_di4Zn4wz4'],
      },
      {
        id: 'unit2',
        title: 'Unit II: Higher Order Differential Equations',
        topics: [
          'Linear DE with Constant Coefficients',
          'Complementary Function (CF)',
          'Particular Integral (PI)',
          'Method of Variation of Parameters',
          'Cauchy-Euler Equation',
          'Simultaneous Linear DE',
        ],
        videoIds: ['l8HNRnm-Xkw', 'rwMC4M4BICE'],
      },
      {
        id: 'unit3',
        title: 'Unit III: Laplace Transforms',
        topics: [
          'Definition and Existence',
          'Laplace of Standard Functions',
          'First & Second Shifting Theorems',
          'Inverse Laplace Transform',
          'Convolution Theorem',
          'Solving DE using Laplace',
        ],
        videoIds: ['KqokoYr_h1A', 'sZ2qulI6GEk'],
      },
      {
        id: 'unit4',
        title: 'Unit IV: Fourier Series',
        topics: [
          'Fourier Series - Full Range',
          'Dirichlet\'s Conditions',
          'Even and Odd Functions',
          'Half Range Sine/Cosine Series',
          'Parseval\'s Formula',
          'Complex Form of Fourier Series',
        ],
        videoIds: ['r6sGWTCMz2k', 'spUNpyF58BY'],
      },
      {
        id: 'unit5',
        title: 'Unit V: Vector Calculus',
        topics: [
          'Gradient, Divergence, Curl',
          'Vector Identities',
          'Line Integral',
          'Surface Integral',
          'Volume Integral',
          'Green\'s, Stokes\', Gauss Divergence Theorems',
        ],
        videoIds: ['rB83DpBJQsE', 'C4ePSfpPMN4'],
      },
    ],
    formulas: [
      { name: 'Exact DE Condition', formula: '∂M/∂y = ∂N/∂x', description: 'Condition for Mdx + Ndy = 0 to be exact', unit: 'Unit I' },
      { name: 'Linear DE Solution', formula: 'ye^(∫Pdx) = ∫Qe^(∫Pdx)dx + C', description: 'Solution of dy/dx + Py = Q', unit: 'Unit I' },
      { name: 'Laplace Transform', formula: 'L{f(t)} = ∫₀^∞ e^(-st)f(t)dt', description: 'Definition of Laplace Transform', unit: 'Unit III' },
      { name: 'L{tⁿ}', formula: 'L{tⁿ} = n!/s^(n+1)', description: 'Laplace of power function', unit: 'Unit III' },
      { name: 'L{e^(at)}', formula: 'L{e^(at)} = 1/(s-a)', description: 'Laplace of exponential', unit: 'Unit III' },
      { name: 'L{sin(at)}', formula: 'L{sin(at)} = a/(s²+a²)', description: 'Laplace of sine', unit: 'Unit III' },
      { name: 'Fourier Coefficient aₙ', formula: 'aₙ = (1/π)∫₋π^π f(x)cos(nx)dx', description: 'Cosine coefficient', unit: 'Unit IV' },
      { name: 'Gradient', formula: '∇f = (∂f/∂x)i + (∂f/∂y)j + (∂f/∂z)k', description: 'Gradient of scalar field', unit: 'Unit V' },
      { name: 'Divergence', formula: '∇·F = ∂P/∂x + ∂Q/∂y + ∂R/∂z', description: 'Divergence of vector field', unit: 'Unit V' },
      { name: 'Curl', formula: '∇×F = |i j k; ∂/∂x ∂/∂y ∂/∂z; P Q R|', description: 'Curl of vector field', unit: 'Unit V' },
    ],
    pyqs: [
      { year: '2024', question: 'Solve: (2xy + y² - y) dx + (x² + 2xy - x) dy = 0', marks: 7, unit: 'Unit I', type: 'mid', frequency: 4 },
      { year: '2023', question: 'Find the Laplace transform of t²e^(3t)sin(2t)', marks: 7, unit: 'Unit III', type: 'end', frequency: 5 },
      { year: '2023', question: 'Solve d²y/dx² - 4dy/dx + 4y = e^(2x)x² using PI method', marks: 10, unit: 'Unit II', type: 'end', frequency: 3 },
      { year: '2022', question: 'Find Fourier series of f(x) = x² in (-π, π)', marks: 10, unit: 'Unit IV', type: 'end', frequency: 6 },
      { year: '2022', question: 'Verify Stokes theorem for F = (y-z+2)i + (yz+4)j - xzk', marks: 10, unit: 'Unit V', type: 'end', frequency: 4 },
      { year: '2024', question: 'Solve Bernoulli\'s equation: dy/dx + y/x = y²ln(x)', marks: 5, unit: 'Unit I', type: 'mid', frequency: 3 },
      { year: '2021', question: 'Find inverse Laplace transform of (s+3)/((s+1)(s+2))', marks: 7, unit: 'Unit III', type: 'end', frequency: 5 },
      { year: '2023', question: 'Find half-range Fourier sine series of f(x) = x in (0, π)', marks: 7, unit: 'Unit IV', type: 'mid', frequency: 4 },
    ],
    notes: [
      { title: 'Exact DE Quick Guide', content: 'An equation Mdx + Ndy = 0 is exact if ∂M/∂y = ∂N/∂x. Solution: F(x,y) = C where ∂F/∂x = M and ∂F/∂y = N.\n\nSteps:\n1. Check exactness condition\n2. Integrate M w.r.t. x (treating y constant)\n3. Differentiate result w.r.t. y and compare with N\n4. Find missing terms', unit: 'Unit I' },
      { title: 'Laplace Transform Table', content: 'Key pairs to memorize:\n• L{1} = 1/s\n• L{t} = 1/s²\n• L{tⁿ} = n!/s^(n+1)\n• L{e^(at)} = 1/(s-a)\n• L{sin(at)} = a/(s²+a²)\n• L{cos(at)} = s/(s²+a²)\n• L{sinh(at)} = a/(s²-a²)\n• L{cosh(at)} = s/(s²-a²)', unit: 'Unit III' },
      { title: 'Vector Calculus Summary', content: 'Green\'s Theorem: ∮(Mdx+Ndy) = ∬(∂N/∂x - ∂M/∂y)dA\n\nStokes\' Theorem: ∮F·dr = ∬(∇×F)·dS\n\nGauss Divergence: ∯F·dS = ∭(∇·F)dV\n\nRemember: Green (2D), Stokes (surface to line), Gauss (volume to surface)', unit: 'Unit V' },
    ],
    midSemImportant: [
      'Exact differential equations and integrating factors',
      'Bernoulli\'s equation solution method',
      'Linear DE first order (complete solution)',
      'Applications: Newton\'s cooling law numerical',
      'CF and PI for 2nd order constant coefficient DE',
      'Laplace transform of basic functions',
      'First shifting theorem with examples',
      'Half-range Fourier series (sine and cosine)',
    ],
    endSemImportant: [
      'Inverse Laplace transform using partial fractions',
      'Solving IVP using Laplace transforms',
      'Convolution theorem statement and applications',
      'Full Fourier series with Parseval\'s formula',
      'Gradient, divergence, curl calculations',
      'Line integral over closed curves',
      'Green\'s theorem verification',
      'Stokes\' theorem problems',
      'Gauss divergence theorem',
      'Cauchy-Euler equation',
    ],
    frequentlyRepeated: [
      'Solve exact DE (appears every year)',
      'Laplace of t²e^(at)sin(bt) - appears 5/5 years',
      'Fourier series of x² in (-π,π)',
      'Stokes theorem verification',
      'Variation of parameters method',
    ],
    studyTips: [
      'Practice exact DE daily - very high weightage',
      'Memorize all 10 Laplace pairs before exam',
      'Draw diagrams for vector calculus theorems',
      'Solve previous 5 years PYQs thoroughly',
    ],
  },
  {
    id: 'physics',
    name: 'Engineering Physics',
    shortName: 'Engg. Physics',
    code: 'BT-203',
    color: '#10b981',
    bgGradient: 'from-emerald-600 to-teal-500',
    icon: 'φ',
    description: 'Quantum mechanics, optics, electromagnetism and modern physics.',
    units: [
      {
        id: 'unit1',
        title: 'Unit I: Quantum Mechanics',
        topics: [
          'Wave-Particle Duality',
          'de Broglie Hypothesis',
          'Heisenberg Uncertainty Principle',
          'Schrödinger Wave Equation (Time-dependent)',
          'Schrödinger Wave Equation (Time-independent)',
          'Particle in a Box (Infinite Square Well)',
          'Quantum Tunneling',
          'Operators and Expectation Values',
        ],
        videoIds: ['p7bzE1E5PMY', 'MBnnXbOM5S4'],
      },
      {
        id: 'unit2',
        title: 'Unit II: Wave Optics',
        topics: [
          'Interference - Young\'s Double Slit',
          'Newton\'s Rings',
          'Coherence and Visibility',
          'Diffraction - Fraunhofer',
          'Diffraction Grating',
          'Polarization',
          'Brewster\'s Law',
          'Malus\'s Law',
        ],
        videoIds: ['Iuv6hY6zsd0', 'Y_9vd4HWlVA'],
      },
      {
        id: 'unit3',
        title: 'Unit III: Laser and Fiber Optics',
        topics: [
          'Spontaneous and Stimulated Emission',
          'Population Inversion',
          'Ruby Laser',
          'He-Ne Laser',
          'Semiconductor Laser',
          'Optical Fiber - Total Internal Reflection',
          'Acceptance Angle and NA',
          'Types of Optical Fibers',
          'Fiber Optic Communication',
        ],
        videoIds: ['WgzynezPiyc', 'kpgal7H4WMs'],
      },
      {
        id: 'unit4',
        title: 'Unit IV: Electromagnetic Theory',
        topics: [
          'Maxwell\'s Equations',
          'Displacement Current',
          'Electromagnetic Wave Propagation',
          'Skin Effect and Skin Depth',
          'Poynting Vector and Energy Flow',
          'Boundary Conditions',
        ],
        videoIds: ['FSEJ4YLXtt8', 'kYHd9IJ8_oA'],
      },
      {
        id: 'unit5',
        title: 'Unit V: Superconductivity and Nanomaterials',
        topics: [
          'Meissner Effect',
          'Type I and Type II Superconductors',
          'BCS Theory (Qualitative)',
          'Applications of Superconductors',
          'Nanomaterials - Properties and Classification',
          'Carbon Nanotubes',
          'Quantum Dots',
          'Applications of Nanomaterials',
        ],
        videoIds: ['PsklM3CRKkI', 'PlFh3ANjITQ'],
      },
    ],
    formulas: [
      { name: 'de Broglie Wavelength', formula: 'λ = h/mv = h/p', description: 'Wavelength of matter waves', unit: 'Unit I' },
      { name: 'Heisenberg Uncertainty', formula: 'Δx·Δpₓ ≥ ℏ/2', description: 'Position-momentum uncertainty', unit: 'Unit I' },
      { name: 'Schrödinger Time-Independent', formula: '-ℏ²/2m · d²ψ/dx² + Vψ = Eψ', description: 'Time-independent wave equation', unit: 'Unit I' },
      { name: 'Energy in Box', formula: 'Eₙ = n²π²ℏ²/2mL²', description: 'Energy levels of particle in box', unit: 'Unit I' },
      { name: 'Newton\'s Ring Diameter', formula: 'Dₙ² = 4nλR', description: 'Diameter of nth bright ring', unit: 'Unit II' },
      { name: 'Grating Equation', formula: 'd·sin(θ) = nλ', description: 'Diffraction grating condition', unit: 'Unit II' },
      { name: 'Numerical Aperture', formula: 'NA = n·sin(θₐ) = √(n₁²-n₂²)', description: 'Fiber optic NA', unit: 'Unit III' },
      { name: 'Brewster\'s Angle', formula: 'tan(θB) = n₂/n₁', description: 'Angle for complete polarization', unit: 'Unit II' },
      { name: 'Poynting Vector', formula: 'S = E×H (W/m²)', description: 'Electromagnetic energy flux', unit: 'Unit IV' },
      { name: 'Skin Depth', formula: 'δ = √(2/ωμσ)', description: 'Depth of EM penetration in conductor', unit: 'Unit IV' },
    ],
    pyqs: [
      { year: '2024', question: 'Derive time-independent Schrödinger equation and solve for particle in a box', marks: 10, unit: 'Unit I', type: 'end', frequency: 5 },
      { year: '2023', question: 'Explain Newton\'s rings and derive expression for diameter of nth ring', marks: 10, unit: 'Unit II', type: 'end', frequency: 5 },
      { year: '2024', question: 'State and explain Heisenberg\'s uncertainty principle with example', marks: 7, unit: 'Unit I', type: 'mid', frequency: 4 },
      { year: '2023', question: 'Distinguish between spontaneous and stimulated emission. Explain working of He-Ne laser', marks: 10, unit: 'Unit III', type: 'end', frequency: 4 },
      { year: '2022', question: 'Explain Meissner effect and types of superconductors', marks: 7, unit: 'Unit V', type: 'end', frequency: 3 },
      { year: '2024', question: 'Write Maxwell\'s equations in differential form and explain displacement current', marks: 10, unit: 'Unit IV', type: 'end', frequency: 5 },
      { year: '2023', question: 'Calculate acceptance angle and numerical aperture of an optical fiber', marks: 7, unit: 'Unit III', type: 'mid', frequency: 3 },
      { year: '2022', question: 'Explain de Broglie hypothesis and calculate wavelength of electron at 100eV', marks: 7, unit: 'Unit I', type: 'mid', frequency: 4 },
    ],
    notes: [
      { title: 'Quantum Mechanics Key Concepts', content: 'Wave-Particle Duality: Every particle exhibits both wave and particle nature.\n\nde Broglie: λ = h/p — electrons have wavelength!\n\nUncertainty Principle: Cannot simultaneously know exact position AND momentum.\n\nWave Function ψ: |ψ|² gives probability density. Must be normalized: ∫|ψ|²dV = 1\n\nParticle in Box: Quantized energy Eₙ = n²h²/8mL²', unit: 'Unit I' },
      { title: 'Laser Key Points', content: 'Prerequisites for Laser:\n1. Active medium\n2. Energy pumping mechanism\n3. Optical resonator (mirrors)\n\nPopulation Inversion: More atoms in excited state than ground state.\n\nRuby Laser: 3-level system, pulsed output, λ=694.3nm\nHe-Ne Laser: 4-level system, continuous wave, λ=632.8nm\n\nQ = Laser light is Monochromatic, Coherent, Collimated, Intense', unit: 'Unit III' },
    ],
    midSemImportant: [
      'de Broglie hypothesis with numerical',
      'Heisenberg uncertainty principle with derivation',
      'Comparison: spontaneous vs stimulated emission',
      'Newton\'s rings diameter formula derivation',
      'Brewster\'s law and polarization by reflection',
      'Acceptance angle and NA numericals',
    ],
    endSemImportant: [
      'Particle in a box - complete solution with energy levels',
      'Time-independent Schrödinger equation derivation',
      'He-Ne and Ruby Laser working',
      'Maxwell\'s equations explanation',
      'Displacement current concept',
      'Meissner effect and superconductor types',
      'Newton\'s rings experiment',
      'Poynting vector and its significance',
      'Nanomaterials properties and applications',
      'Optical fiber communication system',
    ],
    frequentlyRepeated: [
      'Schrödinger equation + particle in box (every year)',
      'Newton\'s rings derivation (5/5 years)',
      'Maxwell\'s equations (5/5 years)',
      'He-Ne Laser working (4/5 years)',
      'Heisenberg uncertainty numericals',
    ],
    studyTips: [
      'Draw energy level diagrams for lasers',
      'Practice numerical problems daily',
      'Connect Maxwell equations to real-world applications',
      'Use mnemonics for superconductor types',
    ],
  },
  {
    id: 'bme',
    name: 'Basic Mechanical Engineering',
    shortName: 'BME',
    code: 'BT-205',
    color: '#f59e0b',
    bgGradient: 'from-amber-600 to-orange-500',
    icon: '⚙',
    description: 'Thermodynamics, machines, manufacturing and engineering materials.',
    units: [
      {
        id: 'unit1',
        title: 'Unit I: Thermodynamics',
        topics: [
          'Thermodynamic System and Surroundings',
          'Laws of Thermodynamics (0th, 1st, 2nd, 3rd)',
          'Ideal Gas Laws',
          'Thermodynamic Processes (Isothermal, Adiabatic, etc.)',
          'Carnot Cycle and Efficiency',
          'Rankine Cycle',
          'Otto Cycle',
          'Diesel Cycle',
        ],
        videoIds: ['0mADxNsxAXc', 'ypZSQxHxgRY'],
      },
      {
        id: 'unit2',
        title: 'Unit II: Engineering Materials',
        topics: [
          'Classification of Engineering Materials',
          'Crystal Structure (BCC, FCC, HCP)',
          'Iron-Carbon Phase Diagram',
          'Heat Treatment Processes',
          'Mechanical Properties (Hardness, Toughness, etc.)',
          'Non-ferrous Metals and Alloys',
          'Composites and Smart Materials',
        ],
        videoIds: ['XmKjqD-KfBo', 'hfPePbCnBLo'],
      },
      {
        id: 'unit3',
        title: 'Unit III: Manufacturing Processes',
        topics: [
          'Casting Process',
          'Welding - Types and Applications',
          'Forging and Rolling',
          'Lathe Machine - Parts and Operations',
          'Drilling and Milling',
          'Grinding and Finishing',
          'CNC Machining Basics',
        ],
        videoIds: ['u1CL27GYQBU', '5YbzTSKYLN8'],
      },
      {
        id: 'unit4',
        title: 'Unit IV: Power Transmission',
        topics: [
          'Belt Drive - Flat and V-belt',
          'Gear Drives - Types',
          'Chain Drive',
          'Clutches and Brakes',
          'Bearing - Types and Applications',
          'Velocity Ratio and Mechanical Advantage',
        ],
        videoIds: ['gR1wFMNJBfA', '9bEGy0rIFnM'],
      },
      {
        id: 'unit5',
        title: 'Unit V: Fluid Mechanics & Hydraulic Machines',
        topics: [
          'Properties of Fluids',
          'Bernoulli\'s Theorem',
          'Continuity Equation',
          'Venturimeter and Orifice Meter',
          'Centrifugal Pump',
          'Hydraulic Turbines',
          'Hydraulic Power Transmission',
        ],
        videoIds: ['6qEHQP_KvCE', 'PDs02iQ0hPk'],
      },
    ],
    formulas: [
      { name: 'Carnot Efficiency', formula: 'η = 1 - T₂/T₁ = (T₁-T₂)/T₁', description: 'Maximum efficiency of heat engine', unit: 'Unit I' },
      { name: 'First Law of Thermodynamics', formula: 'Q = ΔU + W', description: 'Energy conservation for thermodynamic system', unit: 'Unit I' },
      { name: 'Otto Cycle Efficiency', formula: 'η = 1 - 1/rᵞ⁻¹', description: 'Efficiency of Otto cycle, r = compression ratio', unit: 'Unit I' },
      { name: 'Diesel Cycle Efficiency', formula: 'η = 1 - (1/rᵞ⁻¹)·(ρᵞ-1)/(γ(ρ-1))', description: 'Efficiency of Diesel cycle', unit: 'Unit I' },
      { name: 'Bernoulli\'s Equation', formula: 'P/ρg + v²/2g + z = constant', description: 'Energy conservation in fluid flow', unit: 'Unit V' },
      { name: 'Continuity Equation', formula: 'A₁v₁ = A₂v₂', description: 'Mass conservation in fluid flow', unit: 'Unit V' },
      { name: 'Velocity Ratio (Belt)', formula: 'VR = N₁/N₂ = d₂/d₁', description: 'Speed ratio for belt drive', unit: 'Unit IV' },
    ],
    pyqs: [
      { year: '2024', question: 'Derive an expression for efficiency of Carnot cycle and compare with Otto cycle', marks: 10, unit: 'Unit I', type: 'end', frequency: 5 },
      { year: '2023', question: 'Explain Iron-Carbon phase diagram with all important phases', marks: 10, unit: 'Unit II', type: 'end', frequency: 4 },
      { year: '2024', question: 'Compare different heat treatment processes with their applications', marks: 7, unit: 'Unit II', type: 'mid', frequency: 3 },
      { year: '2023', question: 'Explain working of centrifugal pump with neat sketch', marks: 7, unit: 'Unit V', type: 'end', frequency: 4 },
      { year: '2022', question: 'Describe various types of welding processes with advantages and limitations', marks: 10, unit: 'Unit III', type: 'end', frequency: 4 },
      { year: '2024', question: 'State and prove Bernoulli\'s theorem. List its applications', marks: 10, unit: 'Unit V', type: 'end', frequency: 5 },
      { year: '2023', question: 'Explain different types of gear drives and their applications', marks: 7, unit: 'Unit IV', type: 'mid', frequency: 3 },
    ],
    notes: [
      { title: 'Thermodynamic Cycles Summary', content: 'Carnot Cycle (Ideal): η = 1 - T₂/T₁\n- 2 isothermal + 2 adiabatic processes\n- Maximum possible efficiency\n\nOtto Cycle (Petrol Engine): η = 1 - 1/rᵞ⁻¹\n- 2 adiabatic + 2 isochoric processes\n- r = compression ratio (8-10 for petrol)\n\nDiesel Cycle (Diesel Engine):\n- 1 adiabatic compression + 1 isobaric + 1 adiabatic expansion + 1 isochoric\n- r = 14-22, higher than Otto', unit: 'Unit I' },
    ],
    midSemImportant: [
      'Carnot cycle derivation and efficiency',
      'Laws of thermodynamics with examples',
      'Crystal structures BCC, FCC, HCP with examples',
      'Iron-Carbon phase diagram phases',
      'Comparison of heat treatment processes',
      'Types of welding with applications',
    ],
    endSemImportant: [
      'Otto and Diesel cycle with P-V diagrams',
      'Complete iron-carbon phase diagram',
      'Casting defects and remedies',
      'Bernoulli\'s theorem derivation and applications',
      'Centrifugal pump working and characteristics',
      'Types of hydraulic turbines',
      'Belt drive velocity ratio and slip',
      'Gear train calculations',
      'Manufacturing process comparison',
    ],
    frequentlyRepeated: [
      'Carnot efficiency derivation (every year)',
      'Bernoulli\'s theorem (5/5 years)',
      'Iron-carbon phase diagram (4/5 years)',
      'Centrifugal pump working',
      'Welding types comparison',
    ],
    studyTips: [
      'Draw P-V diagrams for all thermodynamic cycles',
      'Practice efficiency calculations numerically',
      'Make comparison tables for manufacturing processes',
      'Memorize Crystal structure examples (Fe-BCC, Al-FCC, Mg-HCP)',
    ],
  },
  {
    id: 'bce',
    name: 'Basic Civil Engineering',
    shortName: 'BCE',
    code: 'BT-207',
    color: '#ef4444',
    bgGradient: 'from-red-600 to-rose-500',
    icon: '🏗',
    description: 'Structural engineering, building materials, surveying and construction.',
    units: [
      {
        id: 'unit1',
        title: 'Unit I: Building Materials',
        topics: [
          'Types and Properties of Cement',
          'Concrete - Mix Design and Properties',
          'Steel - Types and Applications',
          'Bricks and Blocks',
          'Stone and Timber',
          'Plastics and Glass in Construction',
          'Admixtures in Concrete',
        ],
        videoIds: ['EcPXCW5wXBQ', 'MGZKI0h-YC8'],
      },
      {
        id: 'unit2',
        title: 'Unit II: Building Construction',
        topics: [
          'Foundation Types - Shallow and Deep',
          'Masonry - Brick and Stone',
          'Bonds in Brickwork (English, Flemish)',
          'Roofing Systems',
          'Flooring Types',
          'Plastering and Pointing',
          'Damp Proofing',
          'Expansion Joints',
        ],
        videoIds: ['EOIV_7hHJLc', 'Y3nHqBxS-7A'],
      },
      {
        id: 'unit3',
        title: 'Unit III: Structural Analysis Basics',
        topics: [
          'Types of Loads',
          'Beams - Types and Reactions',
          'Shear Force and Bending Moment Diagrams',
          'Simply Supported and Cantilever Beams',
          'Column Design Basics',
          'Truss Analysis',
          'RCC Concepts',
        ],
        videoIds: ['f08Y39UiC-o', 'R5aqR9HGq7E'],
      },
      {
        id: 'unit4',
        title: 'Unit IV: Surveying',
        topics: [
          'Chain Surveying',
          'Compass Surveying',
          'Levelling - Types and Methods',
          'Theodolite Surveying',
          'Total Station',
          'GPS and Remote Sensing',
          'Errors and Corrections',
        ],
        videoIds: ['bTKELsmKqrU', 'AXTuAXdFGvE'],
      },
      {
        id: 'unit5',
        title: 'Unit V: Transportation Engineering',
        topics: [
          'Highway Planning and Design',
          'Road Cross Section Elements',
          'Geometric Design of Roads',
          'Pavement Design - Flexible and Rigid',
          'Traffic Engineering Basics',
          'Railway Engineering',
          'Airport Planning Basics',
        ],
        videoIds: ['7QY5JBM5KFM', 'qCX04f3Iixo'],
      },
    ],
    formulas: [
      { name: 'Water-Cement Ratio', formula: 'W/C = Water (kg)/Cement (kg)', description: 'Key parameter for concrete strength', unit: 'Unit I' },
      { name: 'Concrete Mix Ratio', formula: 'M20: 1:1.5:3 (C:FA:CA)', description: 'M20 grade concrete mix design', unit: 'Unit I' },
      { name: 'Bending Moment (UDL)', formula: 'Mmax = wL²/8 (SS beam)', description: 'Max BM for simply supported beam with UDL', unit: 'Unit III' },
      { name: 'Bending Moment (Cantilever)', formula: 'Mmax = wL²/2', description: 'Max BM for cantilever with UDL', unit: 'Unit III' },
      { name: 'Shear Force (UDL)', formula: 'SF = wL/2 at supports', description: 'Shear force for SS beam with UDL', unit: 'Unit III' },
      { name: 'Gradient of Road', formula: 'G = Rise/Horizontal Distance × 100%', description: 'Road gradient or slope', unit: 'Unit V' },
    ],
    pyqs: [
      { year: '2024', question: 'What are different types of foundations? Explain with neat sketches', marks: 10, unit: 'Unit II', type: 'end', frequency: 5 },
      { year: '2023', question: 'Draw SFD and BMD for simply supported beam with UDL', marks: 10, unit: 'Unit III', type: 'end', frequency: 5 },
      { year: '2024', question: 'Explain different types of bonds in brick masonry with sketches', marks: 7, unit: 'Unit II', type: 'mid', frequency: 4 },
      { year: '2023', question: 'Discuss properties of good cement and tests for cement quality', marks: 7, unit: 'Unit I', type: 'mid', frequency: 4 },
      { year: '2022', question: 'Explain chain surveying with its limitations and uses', marks: 7, unit: 'Unit IV', type: 'end', frequency: 3 },
      { year: '2024', question: 'Describe geometric design elements of a highway', marks: 10, unit: 'Unit V', type: 'end', frequency: 4 },
      { year: '2023', question: 'Compare flexible and rigid pavements in detail', marks: 7, unit: 'Unit V', type: 'end', frequency: 4 },
    ],
    notes: [
      { title: 'Cement and Concrete Quick Notes', content: 'Types of Cement:\n• OPC (Ordinary Portland) - General use\n• PPC (Portland Pozzolana) - Resistant to sulfates\n• RHC (Rapid Hardening) - Fast setting\n• White Cement - Decorative\n\nConcrete Grades:\nM10 (1:3:6), M15 (1:2:4), M20 (1:1.5:3), M25 (1:1:2)\nM = Characteristic compressive strength at 28 days\n\nW/C ratio: Lower → Higher strength, Less workability', unit: 'Unit I' },
      { title: 'SFD and BMD Rules', content: 'Sign Convention:\n(+) Upward forces on left / Downward on right = +SF\n(+) Sagging moment = +BM\n\nSF Rules:\n• At point load: sudden change equal to load\n• Under UDL: linear variation\n\nBM Rules:\n• Where SF=0: max BM\n• At free end of cantilever: BM=0\n• At fixed end of cantilever: max BM\n\nSS Beam with UDL: Mmax = wL²/8 at center', unit: 'Unit III' },
    ],
    midSemImportant: [
      'Types of cement and their applications',
      'Concrete grades and mix proportions',
      'Types of bonds in brick masonry (English, Flemish)',
      'Types of foundations with sketches',
      'Chain surveying - procedure and errors',
      'Properties of good building materials',
    ],
    endSemImportant: [
      'SFD and BMD for all standard cases',
      'Foundation design - shallow vs deep',
      'Concrete mix design',
      'Highway geometric design elements',
      'Pavement design comparison',
      'Levelling methods in surveying',
      'Damp proofing methods',
      'RCC structural concepts',
      'Traffic engineering fundamentals',
    ],
    frequentlyRepeated: [
      'Foundation types with sketches (every year)',
      'SFD and BMD for SS beam with UDL (5/5 years)',
      'Brick bonds explanation (4/5 years)',
      'Cement types and properties',
      'Flexible vs rigid pavement comparison',
    ],
    studyTips: [
      'Practice SFD/BMD problems daily - very high weightage',
      'Draw sketches for all foundation types',
      'Make a table comparing flexible vs rigid pavement',
      'Focus on units 2 and 3 for maximum marks',
    ],
  },
];

export const getSubjectById = (id: string) => subjects.find(s => s.id === id);

export const levelSystem = [
  { name: 'Beginner', minProgress: 0, maxProgress: 20, color: '#6b7280', badge: '🌱' },
  { name: 'Intermediate', minProgress: 21, maxProgress: 40, color: '#3b82f6', badge: '📚' },
  { name: 'Mid-Sem Ready', minProgress: 41, maxProgress: 60, color: '#f59e0b', badge: '🎯' },
  { name: 'End-Sem Ready', minProgress: 61, maxProgress: 80, color: '#8b5cf6', badge: '🚀' },
  { name: 'Exam Master', minProgress: 81, maxProgress: 100, color: '#10b981', badge: '👑' },
];

export const getLevel = (progress: number) => {
  return levelSystem.find(l => progress >= l.minProgress && progress <= l.maxProgress) || levelSystem[0];
};
