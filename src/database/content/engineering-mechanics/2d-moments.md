---
id: 2d-moments
title: "2D Moments & Couples"
subtitle: "Measure rotational tendency around a pivot with perpendicular distance, Varignon's theorem, couples, and the F₂ = 90 kN worked example."
tag: "Chapter 03 · Rotation & Torque"
level: Intermediate
estimatedTime: "20 min read + interactive 2D lab"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "A force causes rotation whenever its line of action misses the pivot point — even a horizontal force Fx produces a moment if applied above or below the pivot."
  - "Use the MomentAboutPoint2D lab above to move the force components and see why opposing CW and CCW contributions subtract rather than add."
equations:
  - name: "2D Moment About a Point (Scalar Determinant Form)"
    latex: 'M_{A,z} = r_x F_y - r_y F_x'
    summary: "Computes signed rotational moment about pivot A using position vector r = (r_x, r_y) from pivot A to the force application point."
    conditions:
      - "Standard sign convention: CCW positive (+), CW negative (−)"
      - "r points FROM pivot A TO the line of action (not the reverse)"
    variables:
      - symbol: 'M_{A,z}'
        name: "Moment About Pivot A"
        unit: '\text{N}\cdot\text{m or kN}\cdot\text{m}'
        description: "Signed tendency to rotate counterclockwise (+z out of page)."
        connections: "Equals the z-component of the 3D cross product r × F."
      - symbol: 'r_x, r_y'
        name: "Position Vector Components"
        unit: '\text{m}'
        description: "Signed offset from pivot A to the point of application."
        connections: "Measured from A to the load; flipping sign reverses M."
      - symbol: 'F_x, F_y'
        name: "Force Components"
        unit: '\text{N or kN}'
        description: "Signed x and y components of the force vector."
        connections: "By Varignon's theorem, sum each component's signed moment separately."
  - name: "Perpendicular Lever-Arm Form"
    latex: '|M_A| = F\, d_\perp'
    summary: "Magnitude of the moment equals total force magnitude times the shortest perpendicular distance from pivot A to the line of action."
    conditions:
      - "d_⊥ must be perpendicular to the line of action, not merely beam length"
    variables:
      - symbol: 'F'
        name: "Force Magnitude"
        unit: '\text{kN}'
        description: "Total magnitude of the applied force."
        connections: "Directly proportional to moment."
      - symbol: 'd_\perp'
        name: "Perpendicular Moment Arm"
        unit: '\text{m}'
        description: "Shortest distance between pivot A and the extended line of action."
        connections: "Zero when the line of action passes straight through pivot A."
  - name: "Couple Moment"
    latex: 'M_C = F\, d'
    summary: "Two equal, opposite, parallel forces separated by distance d produce a pure rotation (free vector) independent of the reference point."
    conditions:
      - "Net force of a couple is zero (ΣF = 0)"
    variables:
      - symbol: 'F'
        name: "Magnitude of One Force"
        unit: '\text{kN}'
        description: "Use the magnitude of ONE force, not 2F."
        connections: "Determines pure rotational intensity."
      - symbol: 'd'
        name: "Separation Distance"
        unit: '\text{m}'
        description: "Perpendicular gap between the two parallel lines of action."
        connections: "A couple can be added directly into ΣM = 0 anywhere on the rigid body."
keyConcepts:
  - title: "Horizontal Force Fx Can Still Create a Moment"
    content: "Students often assume Fx creates zero moment. In reality, Fx has zero moment ONLY when ry = 0 (its line of action passes through the pivot). If the force is applied 2 m above A and pushes right, Fx rotates the body clockwise (−ry·Fx)."
  - title: "Worked Example: F₂ = 90 kN at r = (6, 2) m From A (Illustrative)"
    content: "A 90 kN force acts along a 3-4-5 slope triangle (up-right), giving Fx = 72 kN and Fy = 54 kN at offset r = (6, 2) m from pivot A. Check each component's rotation direction carefully."
    exampleLabel: "Varignon sign breakdown (CCW +, CW −)"
    latex: 'M_A = r_x F_y - r_y F_x = (6)(54) - (2)(72) = +324 - 144 = +180\text{ kN}\cdot\text{m (CCW)}'
    exampleNote: "Common trap: adding 324 + 144 = 468 kN·m is WRONG because Fy turns CCW (+) while Fx turns CW (−)."
---

## 1. Worked Example Breakdown: `F₂ = 90 kN` at `r = (6, 2) m`

> [!NOTE]
> **Sign Convention:** Counterclockwise (`CCW`) = **`+`**, Clockwise (`CW`) = **`−`**.

Decompose `F₂ = 90 kN` along the `3-4-5` slope triangle (up and right):
- `F_x = 90 × (4/5) = +72 kN` (rightward)
- `F_y = 90 × (3/5) = +54 kN` (upward)

Now evaluate each component's rotational tendency about pivot `A` separately (**Varignon's Theorem**):

| Component | Offset From Pivot `A` | Rotation Sense | Signed Moment |
| :--- | :--- | :--- | :---: |
| **`F_y = +54 kN`** (up) | `r_x = +6 m` to the right | Counterclockwise (`CCW`) | `+6 × 54 = +324 kN·m` |
| **`F_x = +72 kN`** (right) | `r_y = +2 m` above `A` | Clockwise (`CW`) | `−2 × 72 = −144 kN·m` |
| **Total `M_A`** | Combined effect | **CCW (+)** | **`+180 kN·m`** |

> [!WARNING]
> **Why you subtract instead of add:** Writing `324 + 144 = 468 kN·m` is the #1 moment mistake. Picture holding a door hinged at `A`: pushing **up** at the far right edge spins it CCW, while pushing **right** along the top edge spins it CW. Those two effects fight each other!

---

## 2. Rigid-Body Equilibrium in 2D

Adding rotation gives **3 independent scalar equations**, allowing up to **3 unknown reactions**:

$$\sum F_x = 0, \qquad \sum F_y = 0, \qquad \sum M_A = 0$$

> [!TIP]
> Always place your moment pivot `A` at the pin support (or wherever two unknown lines of action intersect). Both unknown forces pass through `A`, dropping out of `ΣM_A = 0` so you solve the third unknown immediately.
