/**
 * Physics — subject definition + topic list.
 *
 * HOW TO EDIT TOPICS
 * - Add, remove, or reorder entries in the `topics` array below.
 * - Each topic needs a unique `id` (lowercase, dashes, used in URLs later),
 *   a `title`, and a short `description`.
 * - `level` is optional: 'Beginner' | 'Intermediate' | 'Advanced'.
 *
 * The Home page card previews the first few topics, and the subject page
 * lists all of them — both update automatically.
 */
const physics = {
  id: 'physics',
  title: 'Physics',
  description:
    'Physics I (Mechanics, Waves, Fluids & Thermodynamics) and Physics II (Electricity, Magnetism & Basic Circuits) organized by course inside.',
  icon: 'atom',
  accent: '#38bdf8',
  topics: [
    {
      id: 'units-and-measurement',
      title: 'Basics Physics Knowledge',
      description: 'SI units, dimensions, significant figures, and measurement error.',
      level: 'Beginner',
      group: 'physics-1',
    },
    {
      id: 'kinematics',
      title: 'Motion',
      description: 'Describe 1D-motion and 2D-Motion with displacement, velocity, and acceleration.',
      level: 'Beginner',
      group: 'physics-1',
    },
    {
      id: 'newtons-laws',
      title: "Newton's Laws",
      description: 'How forces cause motion: inertia, F = ma, and action–reaction.',
      level: 'Beginner',
      group: 'physics-1',
    },
    {
      id: 'work-and-energy',
      title: 'Work & Energy',
      description: 'Kinetic and potential energy, work, power, and conservation.',
      level: 'Intermediate',
      group: 'physics-1',
    },
    {
      id: 'momentum',
      title: 'Momentum',
      description: 'Impulse, collisions, and conservation of linear momentum.',
      level: 'Intermediate',
      group: 'physics-1',
    },
    {
      id: 'circular-motion',
      title: 'Rotational Dynamics & Circular Motion',
      description: 'Angular kinematics, moment of inertia, torque, rolling without slipping, and angular momentum.',
      level: 'Intermediate',
      group: 'physics-1',
    },
    {
      id: 'elasticity',
      title: 'Elasticity & Modulus of Materials',
      description: "Stress, strain, Hooke's law, Young's, shear, and bulk moduli, Poisson's ratio, and thermal stress.",
      level: 'Intermediate',
      group: 'physics-1',
    },
    {
      id: 'oscillations',
      title: 'Oscillations',
      description: 'Simple harmonic motion, pendulums, springs, and resonance.',
      level: 'Intermediate',
      group: 'physics-1',
    },
    {
      id: 'waves',
      title: 'Waves',
      description: 'Wave properties, superposition, interference, and sound.',
      level: 'Advanced',
      group: 'physics-1',
    },
    {
      id: 'fluid-mechanics',
      title: 'Fluid Mechanics',
      description: 'Hydrostatic pressure, Archimedes buoyant force, volumetric continuity, and Bernoulli principle.',
      level: 'Intermediate',
      group: 'physics-1',
    },
    {
      id: 'thermodynamics',
      title: 'Heat Transfer & Thermodynamics',
      description: 'Thermal physics, conduction, convection, radiation, ideal gas laws, and the four laws of thermodynamics.',
      level: 'Beginner to Intermediate',
      group: 'physics-1',
    },
    {
      id: 'charge-force',
      title: 'Charge & Electric Force',
      description: 'Net charge conservation, Coulomb\'s law, inverse-square scaling, and vector force superposition.',
      level: 'Intermediate',
      group: 'physics-2',
    },
    {
      id: 'electric-field',
      title: 'Electric Field & Flux',
      description: 'Superposition of electric fields, test-charge direction, and Gauss\'s law for symmetric sources.',
      level: 'Intermediate',
      group: 'physics-2',
    },
    {
      id: 'potential',
      title: 'Electric Potential & Energy',
      description: 'Scalar potential superposition, dipole midpoints, work done by the field, and potential energy.',
      level: 'Intermediate',
      group: 'physics-2',
    },
    {
      id: 'capacitors',
      title: 'Capacitors & Dielectrics',
      description: 'Capacitance, dielectric insertion with battery connected vs isolated, series/parallel, and energy.',
      level: 'Intermediate',
      group: 'physics-2',
    },
    {
      id: 'magnetic-field',
      title: 'Magnetic Fields',
      description: 'Field of a long straight wire, circular loop, and solenoid with the right-hand rule.',
      level: 'Intermediate',
      group: 'physics-2',
    },
    {
      id: 'lorentz-force',
      title: 'Lorentz Force',
      description: 'Force on moving charges q(E + v × B), circular radius in uniform B, and force on a wire.',
      level: 'Intermediate',
      group: 'physics-2',
    },
    {
      id: 'induction',
      title: 'Faraday & Lenz Induction',
      description: 'Magnetic flux, Faraday\'s law ε = −N dΦ/dt, Lenz\'s opposition rule, and flux–emf graphs.',
      level: 'Intermediate',
      group: 'physics-2',
    },
    {
      id: 'inductance',
      title: 'Inductance & RL Circuits',
      description: 'Self-inductance, stored magnetic energy, and RL step response with time constant τ = L/R.',
      level: 'Intermediate',
      group: 'physics-2',
    },
    {
      id: 'basic-circuits',
      title: 'Basic Circuits & RC',
      description: 'Ohm\'s law, power, KCL/KVL, unloaded voltage dividers, RC charging τ = RC, and ideal diodes.',
      level: 'Intermediate',
      group: 'physics-2',
    },
    {
      id: 'alternating-current',
      title: 'AC & Resonance',
      description: 'Peak vs RMS values, inductive and capacitive reactance, series RLC impedance, power, and resonance.',
      level: 'Intermediate',
      group: 'physics-2',
    },
  ],
};

export default physics;
