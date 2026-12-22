---
id: formula-sheet-and-practice
title: "Formula Sheet & Practice"
subtitle: "Complete 2D/3D quick-reference cheat sheet, bilingual glossary, practice checklist, and the top 10 pitfalls to avoid on exams."
tag: "Chapter 07 · Summary & Review"
level: All levels
estimatedTime: "15 min review + interactive check"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "Bookmark this chapter as your one-page review sheet before homework or exams: every core 2D/3D formula, unit check, glossary term, and worked verification step lives here."
  - "Use the MomentAboutPoint2D lab above to double-check sign conventions anytime you feel unsure about CW vs CCW."
equations:
  - name: "2D Rigid-Body Equilibrium"
    latex: '\sum F_x = 0, \qquad \sum F_y = 0, \qquad \sum M_A = \sum(r_x F_y - r_y F_x) = 0'
    summary: "Three scalar equations for any planar rigid body (CCW positive)."
    conditions:
      - "Use one moment pivot that cancels the most unknowns"
    variables:
      - symbol: 'F_x, F_y'
        name: "Planar Force Sums"
        unit: '\text{kN}'
        description: "Sum of signed horizontal and vertical force components."
        connections: "Must both equal zero."
      - symbol: 'M_A'
        name: "Sum of Moments About A"
        unit: '\text{kN}\cdot\text{m}'
        description: "Signed rotational sum about reference point A."
        connections: "Includes applied couple moments directly."
  - name: "3D Rigid-Body Equilibrium"
    latex: '\sum \mathbf{F} = \mathbf{0}, \qquad \sum \mathbf{M}_O = \sum (\mathbf{r} \times \mathbf{F}) = \mathbf{0}'
    summary: "Two vector equations representing six independent scalar equations in space."
    conditions:
      - "Include all 3 force directions and all 3 moment axes"
    variables:
      - symbol: '\mathbf{F}'
        name: "3D Force Vectors"
        unit: '\text{kN}'
        description: "Built from F = F * ê along cables/lines."
        connections: "Produces ΣFx, ΣFy, ΣFz = 0."
      - symbol: '\mathbf{r} \times \mathbf{F}'
        name: "3D Moment Vector"
        unit: '\text{kN}\cdot\text{m}'
        description: "Evaluated with determinant (watch the −j sign)."
        connections: "Produces ΣMx, ΣMy, ΣMz = 0."
keyConcepts:
  - title: "Practice Question 1: Moment Sign Check"
    content: "A horizontal force F = 40 kN pushes right at point P = (3, 5) m relative to pivot A. Does F create a moment about A, and which direction?"
    exampleLabel: "Worked answer"
    latex: 'M_A = r_x F_y - r_y F_x = (3)(0) - (5)(40) = -200\text{ kN}\cdot\text{m (CW)}'
    exampleNote: "Yes! Even though Fy = 0, the vertical offset ry = 5 m causes a 200 kN·m clockwise moment."
  - title: "Practice Question 2: 3D Cable Unit Vector"
    content: "A cable runs from C = (0, 0, 4) m to A = (3, 4, 0) m with tension T = 100 kN. Write T as a Cartesian vector."
    exampleLabel: "Endpoint minus start → normalize → scale"
    latex: '\mathbf{r}_{CA} = (3,4,-4)\text{ m}, \quad \|\mathbf{r}_{CA}\| = \sqrt{41} \approx 6.403\text{ m}, \quad \mathbf{T} \approx (46.85,\,62.47,\,-62.47)\text{ kN}'
    exampleNote: "Check magnitude: √(46.85² + 62.47² + (−62.47)²) ≈ 100 kN."
---

## 1. Top 10 Common Pitfalls

1. **Wrong `r` origin** — `r` must start at the **pivot** and point to the **line of action**, never the reverse.
2. **Wrong subtraction order** — always compute **end minus start** (`r_CA = r_A − r_C`).
3. **Beam length ≠ perpendicular distance** — multiply `F` by `d_⊥`, not slanted member length.
4. **Assuming `F_x` creates zero moment** — any offset `r_y ≠ 0` gives `−r_y F_x`.
5. **Adding opposing moments** — check `CCW (+)` vs `CW (−)` separately before summing (`324 − 144 = 180`, not `468`).
6. **Mixing units** — keep `N` with `m` (`N·m`) or `kN` with `m` (`kN·m`).
7. **Swapping cross-product order** — `r × F = −(F × r)`.
8. **Forgetting to normalize `û`** — `M_u = û · (r × F)` requires `||û|| = 1`.
9. **Forgetting the minus sign on the `j` cofactor** when expanding a `3×3` determinant.
10. **Incomplete FBD or skipped check** — always draw all reactions/couples and verify answers in an unused equation (residual ≈ `0`).

---

## 2. Quick Glossary

| Term | Plain Definition |
| :--- | :--- |
| **FBD (Free-Body Diagram)** | Isolated sketch showing only the body and every external force/moment acting on it |
| **Line of Action** | Infinite straight line passing through a force vector's arrow |
| **Moment Arm (`d_⊥`)** | Shortest perpendicular distance from pivot to the line of action |
| **Couple** | Equal, opposite, parallel forces producing pure rotation with zero net force |
| **Unit Vector (`ê`, `û`)** | Dimensionless direction arrow of length `1` |
| **Varignon's Theorem** | Moment of a force equals the sum of the moments of its components |
| **Residual (`A x − b`)** | Difference left over when plugging solved unknowns back into the equations |
