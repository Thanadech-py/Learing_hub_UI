---
id: linear-algebra-bridge
title: "Linear Algebra Bridge"
subtitle: "See how every statics equation becomes vectors, dot/cross products, skew-symmetric matrices, and the linear system A x = b."
tag: "Chapter 06 · Computational Mechanics"
level: Intermediate
estimatedTime: "22 min read + interactive solver"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "Solving multi-reaction beams, trusses, and 3D rigid bodies by hand gets tedious fast. Linear Algebra turns every equilibrium problem into a single matrix equation A x = b."
  - "Use the interactive solver above to adjust applied loads and watch the matrix A, unknown reaction vector x, RHS vector b, and residual ||A x − b|| update live."
equations:
  - name: "Linear System Form of Equilibrium"
    latex: 'A\,\mathbf{x} = \mathbf{b}, \qquad \mathbf{r}_{\text{res}} = A\mathbf{x} - \mathbf{b} \approx \mathbf{0}'
    summary: "Every row of A is one equilibrium equation (ΣF_x, ΣF_y, ΣM, etc.); x holds the unknown reactions or cable tensions; b holds the negative of known external loads."
    conditions:
      - "Statically determinate system: A is square and invertible (det A ≠ 0)"
      - "Rows must be linearly independent (no redundant moment equation)"
    variables:
      - symbol: 'A'
        name: "Equilibrium Coefficient Matrix"
        unit: '\text{mixed (1 or m)}'
        description: "Geometry and unit-vector coefficients multiplying each unknown."
        connections: "Rank(A) equals the number of independent equilibrium equations."
      - symbol: '\mathbf{x}'
        name: "Unknown Force / Reaction Vector"
        unit: '\text{kN or kN}\cdot\text{m}'
        description: "Column vector of unknown support reactions, tensions, or member forces."
        connections: "Solved by Gaussian elimination (x = A⁻¹b conceptually)."
      - symbol: '\mathbf{b}'
        name: "Known Load Vector (RHS)"
        unit: '\text{kN or kN}\cdot\text{m}'
        description: "Moved known external forces and moments to the right-hand side."
        connections: "Check solution quality with residual r_res = A x − b."
  - name: "Skew-Symmetric Matrix Form of Cross Product"
    latex: '\mathbf{r} \times \mathbf{F} = [\mathbf{r}]_\times \mathbf{F} = \begin{bmatrix}0 & -r_z & r_y\\ r_z & 0 & -r_x\\ -r_y & r_x & 0\end{bmatrix}\begin{bmatrix}F_x\\ F_y\\ F_z\end{bmatrix}'
    summary: "Converts the geometric cross product into pure matrix-vector multiplication — widely used in robotics (screw theory, Jacobians, rigid-body dynamics)."
    conditions:
      - "Matrix [r]_× is always skew-symmetric: [r]_×ᵀ = −[r]_×"
    variables:
      - symbol: '[\mathbf{r}]_\times'
        name: "Skew-Symmetric Position Matrix"
        unit: '\text{m}'
        description: "3×3 matrix encoding lever arms around each coordinate axis."
        connections: "Notice multiplying a force F by [r]_× directly computes its 3D moment."
      - symbol: '\mathbf{F}'
        name: "Force Column Vector"
        unit: '\text{kN}'
        description: "3×1 Cartesian force vector."
        connections: "Allows stacking forces and moments into a 6×1 wrench vector."
keyConcepts:
  - title: "Mapping Mechanics Concepts to Linear Algebra"
    content: "Coordinates (x, y, z) live in ℝ² or ℝ³; unit vectors normalize directions via scaling; dot products give projections and hinge moments; cross products compute perpendicular torque vectors; equilibrium equations assemble straight into A x = b."
  - title: "Worked Example: 2D Beam Reactions as A x = b (Illustrative)"
    content: "A 6 m simply supported body (pin A at (0,0), roller B at (6,0) m) carries F₂ = (72, +54) kN applied at r = (6, 2) m (M_A = +180 kN·m CCW). Write equilibrium for reactions Ax, Ay, and By."
    exampleLabel: "Assembled 3×3 equilibrium matrix"
    latex: '\begin{bmatrix}1&0&0\\0&1&1\\0&0&6\end{bmatrix}\begin{bmatrix}A_x\\A_y\\B_y\end{bmatrix}=\begin{bmatrix}-72\\-54\\-180\end{bmatrix}\;\Rightarrow\;\mathbf{x}=\begin{bmatrix}-72\\-24\\-30\end{bmatrix}\text{ kN}'
    exampleNote: "Residual check: Ax = (−72, −54, −180) = b exactly. Negative values mean reactions oppose the assumed +x/+y arrows."
---

## 1. Mechanics ↔ Linear Algebra Translation Table

| Engineering Mechanics Concept | Linear Algebra Representation | Code / Computation |
| :--- | :--- | :--- |
| Point coordinate `(x, y, z)` | Column vector in `ℝ²` or `ℝ³` | `p = np.array([x, y, z])` |
| Relative position `r_CA` | Vector subtraction `r_A − r_C` | `r = pA - pC` |
| Unit direction vector `ê` | Scalar scaling `r / ||r||` | `e = r / np.linalg.norm(r)` |
| Force projection / angle | Dot product `A · B` | `np.dot(A, B)` |
| 2D moment `M_z` | `2×2` determinant `r_x F_y − r_y F_x` | `r[0]*F[1] - r[1]*F[0]` |
| 3D moment `r × F` | Skew-symmetric matrix `[r]_× F` | `np.cross(r, F)` |
| Equilibrium system | Linear system `A x = b` | `x = np.linalg.solve(A, b)` |
| Dynamics (`ΣF = ma`) | Non-zero RHS `A x = m a + b_known` | Replace `0` with `m * a` |

---

## 2. Under-Determinate vs Determinate vs Over-Determinate

| Case | Condition on Matrix `A` | Physical Meaning |
| :--- | :--- | :--- |
| **Determinate** | Square & `rank(A) = n` (`det A ≠ 0`) | Unique reactions solvable by statics alone |
| **Under-constrained / Unstable** | `rank(A) < #unknowns` or dependent rows | Body can move/spin (mechanism) |
| **Statically Indeterminate** | More unknowns than equilibrium equations | Need deformation / compatibility equations (Mechanics of Materials!) |
