---
id: 3d-vector-tools
title: "3D Vector Tools"
subtitle: "Position vectors (end minus start), unit vectors, direction cosines, dot products, cross-product moments, and moment about an arbitrary axis."
tag: "Chapter 04 · Spatial Mechanics"
level: Intermediate
estimatedTime: "22 min read + interactive 3D lab"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "In 3D, visual guessing of lever arms breaks down quickly. Standard vector operations (subtraction, normalization, dot, and cross product) replace geometry guesswork with reliable algebra."
  - "Use the interactive tabs above to step through position vectors, unit vectors, dot projections, cross-product determinants, and moment about an axis."
equations:
  - name: "Position Vector, Magnitude & Unit Vector"
    latex: '\mathbf{r}_{CA} = \mathbf{r}_A - \mathbf{r}_C, \qquad \hat{\mathbf{e}}_{CA} = \frac{\mathbf{r}_{CA}}{\|\mathbf{r}_{CA}\|}, \qquad \mathbf{F} = F\,\hat{\mathbf{e}}_{CA}'
    summary: "Builds a force vector directed from start point C toward end point A using the endpoint-minus-start rule."
    conditions:
      - "Always compute (Destination − Start) to preserve arrow direction"
      - "Verify unit vector length equals 1: √(e_x² + e_y² + e_z²) = 1"
    variables:
      - symbol: '\mathbf{r}_{CA}'
        name: "Relative Position Vector"
        unit: '\text{m}'
        description: "Displacement arrow starting at C and ending at A."
        connections: "Reversing subtraction order flips the entire force sign."
      - symbol: '\hat{\mathbf{e}}_{CA}'
        name: "Unit Direction Vector"
        unit: '\text{dimensionless}'
        description: "Normalized direction components (cos α, cos β, cos γ)."
        connections: "Scales cleanly by force magnitude F to produce 3D force components."
      - symbol: 'F'
        name: "Force Magnitude"
        unit: '\text{N or kN}'
        description: "Scalar magnitude along the cable or member line."
        connections: "Produces F = (F_x, F_y, F_z)."
  - name: "Dot Product (Angle & Scalar Projection)"
    latex: '\mathbf{A}\cdot\mathbf{B} = A_x B_x + A_y B_y + A_z B_z = \|\mathbf{A}\|\|\mathbf{B}\|\cos\theta'
    summary: "Returns a scalar measuring how strongly one vector aligns with another; yields projections and angles."
    conditions:
      - "For projection onto axis u, ensure u is normalized (||u|| = 1)"
    variables:
      - symbol: '\mathbf{A}\cdot\mathbf{B}'
        name: "Dot Product"
        unit: '\text{product of units}'
        description: "Scalar alignment measure (zero when perpendicular)."
        connections: "Projection magnitude of F along unit axis u is F · u."
      - symbol: '\theta'
        name: "Angle Between Vectors"
        unit: '\text{deg or rad}'
        description: "Smallest angle in [0°, 180°] between the two arrows."
        connections: "Obtained by arccos((A·B) / (||A|| ||B||))."
  - name: "3D Moment About a Point (Cross Product)"
    latex: '\mathbf{M}_O = \mathbf{r} \times \mathbf{F} = \begin{vmatrix}\mathbf{i} & \mathbf{j} & \mathbf{k}\\ r_x & r_y & r_z\\ F_x & F_y & F_z\end{vmatrix}'
    summary: "Produces the 3D moment vector perpendicular to both position arm r and force F according to the right-hand rule."
    conditions:
      - "r must originate at pivot O and end anywhere on the line of action of F"
      - "Order matters: r × F = −(F × r)"
    variables:
      - symbol: '\mathbf{M}_O'
        name: "Moment Vector"
        unit: '\text{kN}\cdot\text{m}'
        description: "Components (M_x, M_y, M_z) represent rotation around x, y, and z axes."
        connections: "In 2D (r_z = F_z = 0), only M_z = r_x F_y − r_y F_x survives."
      - symbol: '\mathbf{r}'
        name: "Position Arm"
        unit: '\text{m}'
        description: "Vector from pivot O to force application point."
        connections: "Always placed in the second row of the determinant."
      - symbol: '\mathbf{F}'
        name: "Force Vector"
        unit: '\text{kN}'
        description: "3D Cartesian force vector."
        connections: "Always placed in the third row of the determinant."
  - name: "Moment About an Arbitrary Axis (Scalar Triple Product)"
    latex: 'M_u = \hat{\mathbf{u}} \cdot (\mathbf{r} \times \mathbf{F}) = \begin{vmatrix}u_x & u_y & u_z\\ r_x & r_y & r_z\\ F_x & F_y & F_z\end{vmatrix}'
    summary: "Projects the 3D moment vector onto a specific hinge or shaft axis unit vector u."
    conditions:
      - "u must be a unit vector along the positive axis direction"
    variables:
      - symbol: 'M_u'
        name: "Scalar Moment About Axis u"
        unit: '\text{kN}\cdot\text{m}'
        description: "Signed torque turning a shaft or hinge aligned with u."
        connections: "Vector form is M_u_vec = M_u * u."
      - symbol: '\hat{\mathbf{u}}'
        name: "Axis Unit Vector"
        unit: '\text{dimensionless}'
        description: "Normalized direction vector of the rotation axis."
        connections: "Forgetting to normalize u multiplies the answer by ||u||."
keyConcepts:
  - title: "Endpoint Minus Start Always"
    content: "For a cable pulling from point C toward anchor A, write r_CA = r_A − r_C (destination minus start). Check the sign of each coordinate against the visual arrow before normalizing."
  - title: "Checking the 2D Case Inside 3D"
    content: "Set r = (6, 2, 0) m and F = (72, 54, 0) kN in the 3D cross product determinant: Mx = 0, My = 0, and Mz = 6(54) − 2(72) = +180 kN·m. The 2D scalar rule is simply the k-component of r × F."
    exampleLabel: "3D determinant reducing to 2D"
    latex: '\mathbf{r}\times\mathbf{F} = \begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\6&2&0\\72&54&0\end{vmatrix} = (0,\,0,\,180)\text{ kN}\cdot\text{m}'
    exampleNote: "Positive k-component points out of the xy-plane toward the viewer (CCW)."
---

## 1. 2D vs 3D Statics at a Glance

| Tool | 2D Planar Mechanics | 3D Spatial Mechanics |
| :--- | :--- | :--- |
| **Position vector** | `(r_x, r_y)` | `(r_x, r_y, r_z) = r_end − r_start` |
| **Force direction** | Angle `θ` or `3-4-5` ratio | Unit vector `ê = r / ||r||` or direction cosines |
| **Moment about point** | Scalar `M_z = r_x F_y − r_y F_x` | Vector `M = r × F` (3 components) |
| **Moment about axis** | Always about `z` axis | Scalar triple product `M_u = û · (r × F)` |
| **Equilibrium equations** | **3 scalar** (`ΣF_x, ΣF_y, ΣM_z`) | **6 scalar** (`ΣF_x, ΣF_y, ΣF_z, ΣM_x, ΣM_y, ΣM_z`) |

---

## 2. Common Determinant Mistake

Remember the **alternating sign on the middle (`j`) cofactor**:

$$\mathbf{r}\times\mathbf{F} = (r_y F_z - r_z F_y)\mathbf{i} \;\mathbf{-}\; (r_x F_z - r_z F_x)\mathbf{j} + (r_x F_y - r_y F_x)\mathbf{k}$$

> [!WARNING]
> Forgetting the minus sign in front of the `j` term silently flips the sign of `M_y`. Always double-check with the right-hand rule!
