---
id: foundations-and-fbd
title: "Foundations & Free-Body Diagrams"
subtitle: "From physical structure to mathematical model: force properties, SI units, supports, free-body diagrams, and the 8-step problem-solving workflow."
tag: "Chapter 01 · Statics Basics"
level: Beginner
estimatedTime: "15 min read + interactive 2D lab"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "Engineering Mechanics turns real physical structures and machines into solvable equations by isolating the body of interest and replacing contacts with forces and moments."
  - "Follow a fixed 8-step sequence on every problem so you never guess signs, forget reactions, or mix units."
equations:
  - name: "Newton's Second Law & Static Equilibrium"
    latex: '\sum \mathbf{F} = m\mathbf{a} \;\xrightarrow{\;\mathbf{a}=\mathbf{0}\;}\; \sum \mathbf{F} = \mathbf{0}'
    summary: "A body in static equilibrium has zero acceleration, so all external forces sum to zero in every coordinate direction."
    conditions:
      - "Inertial reference frame"
      - "All external forces acting on the isolated body are included"
    variables:
      - symbol: '\sum \mathbf{F}'
        name: "Resultant External Force"
        unit: '\text{N or kN}'
        description: "Vector sum of every applied load, weight, and support reaction on the FBD."
        connections: "Must vanish in every independent axis for equilibrium."
      - symbol: 'm'
        name: "Mass"
        unit: '\text{kg}'
        description: "Scalar measure of translational inertia."
        connections: "Weight force is W = m g downward (g = 9.81 m/s²)."
      - symbol: '\mathbf{a}'
        name: "Linear Acceleration"
        unit: '\text{m/s}^2'
        description: "Rate of change of velocity; zero in statics."
        connections: "Switching to dynamics replaces 0 with m a."
  - name: "Rigid-Body Weight"
    latex: 'W = m g'
    summary: "Gravitational force acting vertically downward through the body's center of gravity."
    conditions:
      - "Near Earth's surface using standard gravity g ≈ 9.81 m/s²"
    variables:
      - symbol: 'W'
        name: "Weight"
        unit: '\text{N}'
        description: "Downward gravitational force vector."
        connections: "Convert to kN by dividing by 1,000 when mixing with kN loads."
      - symbol: 'm'
        name: "Mass"
        unit: '\text{kg}'
        description: "Mass of the object."
        connections: "Directly proportional to weight."
      - symbol: 'g'
        name: "Gravitational Acceleration"
        unit: '\text{m/s}^2'
        description: "Standard magnitude 9.81 m/s²."
        connections: "Always points vertically downward (−j in standard XY coordinates)."
keyConcepts:
  - title: "Particle vs Rigid Body"
    content: "Model an object as a particle when all forces pass through a single point (size and rotation do not matter; only ΣF = 0). Model it as a rigid body when lines of action are offset and rotation must be balanced with ΣM = 0."
  - title: "Support Reactions Must Match Constrained Motion"
    content: "Every translation or rotation prevented by a support produces an unknown reaction: a roller prevents 1 translation, a pin prevents 2 translations (Rx, Ry), and a fixed support prevents 2 translations plus rotation (Rx, Ry, M)."
  - title: "Worked Example: Checking Unit Consistency"
    content: "A beam carries a 450 kg motor at 1200 mm from pivot A. Convert to consistent SI units (kN and m) before multiplying to compute the moment."
    exampleLabel: "Consistent unit conversion"
    latex: 'W = 450 \times 9.81 = 4414.5\text{ N} = 4.415\text{ kN}, \qquad d = 1.2\text{ m}, \qquad M = 4.415 \times 1.2 = 5.30\text{ kN}\cdot\text{m}'
    exampleNote: "Never multiply N by mm and label the result kN·m."
---

## 1. The 8-Step Engineering Mechanics Workflow

Use this exact checklist for both 2D and 3D problems:

1. **Read what is asked** — identify unknown reactions, cable tensions, resultant force, or moment.
2. **Choose the body & reference point** — isolate one particle or rigid body; pick a pivot that eliminates the most unknowns.
3. **Draw the Free-Body Diagram (FBD)** — remove supports and replace them with unknown force/moment arrows; fix positive coordinate axes and sign convention (`CCW +`, `CW −`).
4. **Represent forces & positions as vectors** — resolve forces into components or write `r` from the pivot to the point of application.
5. **Compute resultant force & moments** — sum components and evaluate `M = r × F` (or `r_x F_y − r_y F_x` in 2D).
6. **Write equilibrium (or motion) equations** — use `ΣF = 0`, `ΣM = 0` for statics, or `ΣF = ma` for dynamics.
7. **Solve the unknown system** — eliminate variables directly or write the linear system `A x = b`.
8. **Verify signs, units, and reasonableness** — substitute answers back into an unused equation (residual check) and confirm physical direction.

> [!NOTE]
> **Sign Convention:** A negative answer for an assumed unknown reaction does **not** mean an error. It simply means the real force acts opposite to the arrow you drew on the FBD.

---

## 2. Standard 2D Supports & Unknowns

| Support Type | Prevented Motion | Unknown Reactions on FBD | Count |
| :--- | :--- | :--- | :---: |
| **Cable / Link** | Pull along cable line | Tension `T` (along line of action) | 1 |
| **Roller / Smooth Surface** | Normal translation | Normal force `N` (perpendicular to surface) | 1 |
| **Pinned / Hinge Joint** | X and Y translations | `A_x, A_y` (free to rotate) | 2 |
| **Fixed / Cantilever Wall** | X, Y translations and rotation | `A_x, A_y, M_A` | 3 |

---

## 3. Consistent Unit Pairs

| System | Force | Length | Moment |
| :--- | :--- | :--- | :--- |
| **SI Base** | `N` | `m` | `N·m` |
| **Structural SI** | `kN` | `m` | `kN·m` |
| **Mechanical / CAD** | `N` | `mm` | `N·mm` (`÷ 1000` → `N·m`) |

> [!TIP]
> Decide your unit pair **before** step 4 and convert every given number onto the FBD immediately. Most exam sign/scale mistakes happen from mixing `N` with `kN` or `mm` with `m`.
