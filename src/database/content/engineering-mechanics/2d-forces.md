---
id: 2d-forces
title: "2D Forces & Equilibrium"
subtitle: "Resolve inclined forces using angles or 3-4-5 slope triangles, combine vector resultants, and solve 2D particle equilibrium."
tag: "Chapter 02 · Planar Forces"
level: Beginner
estimatedTime: "18 min read + interactive 2D lab"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "Every planar force vector breaks cleanly into orthogonal x and y components so addition reduces to ordinary arithmetic."
  - "Use the interactive lab above to compare angle-based (cos/sin) decomposition with exact slope-triangle (3-4-5) ratios."
equations:
  - name: "Rectangular Components (Angle Form)"
    latex: 'F_x = F\cos\theta, \qquad F_y = F\sin\theta'
    summary: "Projects force magnitude F onto the x and y axes using angle θ measured counterclockwise from +x."
    conditions:
      - "θ measured from the positive x-axis (swap sin/cos if θ is measured from y)"
    variables:
      - symbol: 'F'
        name: "Force Magnitude"
        unit: '\text{N or kN}'
        description: "Positive length of the force vector."
        connections: "Equals √(F_x² + F_y²)."
      - symbol: '\theta'
        name: "Reference Angle"
        unit: '\text{deg or rad}'
        description: "Angle between the force arrow and the reference axis."
        connections: "Determine signs from quadrant if using an acute angle 0°–90°."
      - symbol: 'F_x, F_y'
        name: "Scalar Components"
        unit: '\text{N or kN}'
        description: "Signed projections along +x and +y."
        connections: "Form the Cartesian vector F = (F_x, F_y)."
  - name: "Slope Triangle Ratio Form"
    latex: 'F_x = \pm F\left(\frac{a}{c}\right), \qquad F_y = \pm F\left(\frac{b}{c}\right), \qquad c = \sqrt{a^2+b^2}'
    summary: "Exact component calculation using integer run (a), rise (b), and hypotenuse (c) without rounding angles."
    conditions:
      - "Apply + or − manually according to arrow direction"
    variables:
      - symbol: 'a'
        name: "Horizontal Run"
        unit: '\text{ratio}'
        description: "Horizontal leg of the direction triangle."
        connections: "Pairs with F_x."
      - symbol: 'b'
        name: "Vertical Rise"
        unit: '\text{ratio}'
        description: "Vertical leg of the direction triangle."
        connections: "Pairs with F_y."
      - symbol: 'c'
        name: "Hypotenuse"
        unit: '\text{ratio}'
        description: "For a 3-4-5 triangle, c = √(4² + 3²) = 5."
        connections: "Denominator normalizing the direction ratio into a unit vector."
  - name: "2D Resultant Force"
    latex: 'R_x = \sum F_x, \quad R_y = \sum F_y, \quad R = \sqrt{R_x^2 + R_y^2}, \quad \phi = \operatorname{atan2}(R_y, R_x)'
    summary: "Combines multiple concurrent or planar forces into a single equivalent magnitude and direction."
    conditions:
      - "Check the quadrant of (R_x, R_y) before reporting the angle"
    variables:
      - symbol: 'R_x, R_y'
        name: "Summed Components"
        unit: '\text{N or kN}'
        description: "Algebraic sums along x and y."
        connections: "Particle equilibrium sets R_x = 0 and R_y = 0."
      - symbol: 'R'
        name: "Resultant Magnitude"
        unit: '\text{N or kN}'
        description: "Single equivalent force magnitude."
        connections: "Always non-negative."
      - symbol: '\phi'
        name: "Direction Angle"
        unit: '\text{deg}'
        description: "Angle of R from the +x axis."
        connections: "Use atan2 so signs in Quadrants II, III, and IV stay exact."
keyConcepts:
  - title: "Why 3-4-5 Triangles Beat Rounding sin/cos"
    content: "Using a/c = 4/5 = 0.8 and b/c = 3/5 = 0.6 keeps arithmetic exact with zero trig-table rounding error. Just remember: horizontal run goes with Fx, vertical rise goes with Fy."
  - title: "Worked Example: Resolving F₂ = 90 kN (3-4-5 Up-Right)"
    content: "A 90 kN force points up and to the right along a 4-horizontal : 3-vertical : 5-hypotenuse slope triangle."
    exampleLabel: "Exact slope-ratio decomposition"
    latex: 'F_x = 90 \times \frac{4}{5} = +72\text{ kN}, \qquad F_y = 90 \times \frac{3}{5} = +54\text{ kN}, \qquad \sqrt{72^2+54^2}=90\text{ kN}'
    exampleNote: "Both components are positive because the arrow points right (+x) and up (+y)."
---

## 1. Two Ways to Resolve a 2D Force

| Method | Best When | Formula | Common Mistake |
| :--- | :--- | :--- | :--- |
| **Angle (cos / sin)** | Angle `θ` is given from an axis | `F_x = F cos θ`, `F_y = F sin θ` | Using `cos` on x when `θ` is measured from the y-axis |
| **Slope Triangle (a-b-c)** | Small ratio triangle (3-4-5, 5-12-13) is drawn | `F_x = ±F(a/c)`, `F_y = ±F(b/c)` | Swapping `a` and `b` or forgetting the quadrant minus sign |

> [!TIP]
> Quick sanity check: if the force arrow looks **flatter** (closer to horizontal), then `|F_x| > |F_y|`. If it looks **steeper**, then `|F_y| > |F_x|`.

---

## 2. Planar Particle Equilibrium

When all lines of action pass through one point, there is no rotation to balance. Two independent scalar equations determine up to **two unknowns**:

$$\sum F_x = 0, \qquad \sum F_y = 0$$

- Always substitute known forces with their signs into both sums.
- Solve the simpler equation first (often one equation has only 1 unknown).
- Check the solution by recomputing `R_x` and `R_y` and verifying both equal zero.
