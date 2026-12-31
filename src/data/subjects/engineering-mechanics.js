/**
 * Engineering Mechanics (010243111) — subject definition + 11-chapter curriculum.
 * Organized into Statics (01–07) and Dynamics (08–11).
 * Do NOT add numeric prefixes to titles; the Sidebar and SubjectPage auto-number 01–11.
 */
const engineeringMechanics = {
  id: 'engineering-mechanics',
  title: 'Engineering Mechanics',
  description:
    'Course 010243111 in 11 chapters: Statics (01–07) and Dynamics (08–11), combining FBD intuition, Linear Algebra formulations, interactive SVG labs, scratchpads, and collapsible solutions.',
  icon: 'force',
  accent: '#facc15',
  topics: [
    // Part 1 · Statics (01–07)
    {
      id: '2d-particles',
      group: 'statics',
      title: '2D Forces & Particle Equilibrium',
      description: 'SI units, 3-4-5 resolution, norm, atan2, and ΣF = 0 for planar particle equilibrium.',
      level: 'Beginner',
    },
    {
      id: '3d-vectors-equilibrium',
      group: 'statics',
      title: '3D Vectors & Particle Equilibrium',
      description: 'Tip-minus-tail vectors, unit normalization, dot projection, and the column matrix U t = −W.',
      level: 'Beginner',
    },
    {
      id: 'moments-point-axis',
      group: 'statics',
      title: 'Moments About a Point & Axis',
      description: 'Cross product r × F, perpendicular lever arm, and scalar axis projection u · M.',
      level: 'Intermediate',
    },
    {
      id: 'couples-equivalent-systems',
      group: 'statics',
      title: 'Couples & Equivalent Systems',
      description: 'Resultant R = ΣF and equivalent moment M_A = Σ(r × F) + ΣC when shifting forces.',
      level: 'Intermediate',
    },
    {
      id: '2d-rigid-equilibrium',
      group: 'statics',
      title: '2D Rigid Body Equilibrium',
      description: 'Pin and roller supports formulated as a 3-row linear system A x = b with residual checks.',
      level: 'Intermediate',
    },
    {
      id: '3d-rigid-equilibrium',
      group: 'statics',
      title: '3D Rigid Body Equilibrium',
      description: 'Wrench columns [u; r × u], rank checks, and 3-point vertical support plate equilibrium.',
      level: 'Intermediate',
    },
    {
      id: 'trusses-frames-machines',
      group: 'statics',
      title: 'Trusses, Frames & Machines',
      description: 'Disassembling members, opposite pin force pairs, two-force members, and method of joints.',
      level: 'Intermediate',
    },
    // Part 2 · Dynamics (08–11)
    {
      id: 'particle-kinematics',
      group: 'dynamics',
      title: 'Particle Kinematics',
      description: 'Trajectory derivatives dr/dt and dv/dt, projected onto tangential and normal (t, n) axes.',
      level: 'Intermediate',
    },
    {
      id: 'rigid-body-kinematics',
      group: 'dynamics',
      title: 'Planar Rigid Body Kinematics',
      description: 'Relative velocity v_B = v_A + ω J r and acceleration with the +90° rotation matrix J.',
      level: 'Intermediate',
    },
    {
      id: 'particle-kinetics',
      group: 'dynamics',
      title: 'Particle Kinetics',
      description: 'ΣF = m a in path (t, n) and polar (r, θ) bases, highlighting the Coriolis term 2 ṙ θ̇.',
      level: 'Advanced',
    },
    {
      id: 'planar-rigid-kinetics',
      group: 'dynamics',
      title: 'Planar Rigid Body Kinetics',
      description: 'Newton–Euler matrix form diag(m, m, I_G) and rolling without slipping on an incline.',
      level: 'Advanced',
    },
  ],
};

export default engineeringMechanics;
