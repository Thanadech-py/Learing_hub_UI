/**
 * Engineering Mechanics — subject definition + topic list.
 * See physics.js for how to edit topics (same format in every subject file).
 */
const engineeringMechanics = {
  id: 'engineering-mechanics',
  title: 'Engineering Mechanics',
  description:
    'Statics, free-body diagrams, 2D/3D vectors, moments, structures, and the linear algebra bridge.',
  icon: 'force',
  accent: '#facc15',
  topics: [
    {
      id: 'foundations-and-fbd',
      title: 'Foundations & FBD',
      description: 'Force models, SI units, free-body diagrams, and the step-by-step equilibrium workflow.',
      level: 'Beginner',
    },
    {
      id: '2d-forces',
      title: '2D Forces & Equilibrium',
      description: 'Resolving forces with angles or 3-4-5 ratios, resultants, support reactions, and particle equilibrium.',
      level: 'Beginner',
    },
    {
      id: '2d-moments',
      title: '2D Moments & Couples',
      description: 'Moment about a point, perpendicular lever arms, Varignon theorem, couples, and CW/CCW sign rules.',
      level: 'Intermediate',
    },
    {
      id: '3d-vector-tools',
      title: '3D Vector Tools',
      description: 'Position vectors, unit vectors, direction cosines, dot/cross products, and moment about an axis.',
      level: 'Intermediate',
    },
    {
      id: 'structures-and-loading',
      title: 'Structures & Distributed Loading',
      description: 'Truss method of joints/sections, beams, support reactions, distributed loads, and centroids.',
      level: 'Intermediate',
    },
    {
      id: 'linear-algebra-bridge',
      title: 'Linear Algebra Bridge',
      description: 'Writing equilibrium as Ax = b, skew-symmetric cross-product matrices, elimination, and residuals.',
      level: 'Intermediate',
    },
    {
      id: 'formula-sheet-and-practice',
      title: 'Formula Sheet & Practice',
      description: 'Summary of 2D/3D formulas, glossary, worked problems, and common calculation pitfalls.',
      level: 'All levels',
    },
  ],
};

export default engineeringMechanics;
