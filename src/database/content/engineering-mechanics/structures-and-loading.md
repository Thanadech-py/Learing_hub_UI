---
id: structures-and-loading
title: "Structures & Distributed Loading"
subtitle: "Analyze trusses by Method of Joints and Sections, replace distributed loads with equivalent resultants at centroids, and solve beam reactions."
tag: "Chapter 05 · Trusses & Beams"
level: Intermediate
estimatedTime: "20 min read + interactive 2D lab"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "Trusses simplify complex frames into straight two-force members that carry only axial tension (T) or compression (C)."
  - "Distributed loads on beams are replaced by a single equivalent resultant force placed at the centroid of the load diagram before summing moments."
equations:
  - name: "Equivalent Resultant of a Distributed Load"
    latex: 'F_R = \int_0^L w(x)\,dx, \qquad \bar{x} = \frac{\int_0^L x\,w(x)\,dx}{\int_0^L w(x)\,dx}'
    summary: "Total area under the load intensity curve w(x) gives the resultant force; its centroid x̄ gives where that resultant acts."
    conditions:
      - "Only valid for external support reactions (not internal shear/moment diagrams inside the span)"
    variables:
      - symbol: 'w(x)'
        name: "Load Intensity"
        unit: '\text{kN/m}'
        description: "Force per unit length along the beam."
        connections: "Uniform load w₀ gives F_R = w₀ L at x̄ = L/2."
      - symbol: 'F_R'
        name: "Equivalent Resultant Force"
        unit: '\text{kN}'
        description: "Area of the distributed load shape (rectangle, triangle, trapezoid)."
        connections: "Triangular load from 0 to w₀ gives F_R = ½ w₀ L."
      - symbol: '\bar{x}'
        name: "Centroid Location"
        unit: '\text{m}'
        description: "Horizontal position from the left end of the load."
        connections: "Triangle centroid is ⅓ from the tall end (⅔ from the pointed end)."
  - name: "Method of Joints Equilibrium"
    latex: '\sum F_x = 0, \qquad \sum F_y = 0 \quad \text{(at each pin joint)}'
    summary: "Isolate each truss joint as a concurrent particle; start at a joint with at most two unknown member forces."
    conditions:
      - "Pin-connected straight members loaded only at joints"
    variables:
      - symbol: 'F_{AB}'
        name: "Axial Member Force"
        unit: '\text{kN}'
        description: "Tension pulls away from the joint (+); compression pushes into the joint (−)."
        connections: "Always label every solved member as (T) or (C)."
keyConcepts:
  - title: "Method of Joints vs Method of Sections"
    content: "Use Method of Joints when you need the force in every member of a small truss. Use Method of Sections when you only want 1–3 interior members quickly — slice through up to 3 unknowns and use ΣM = 0 strategically."
  - title: "Worked Example: Rectangular + Triangular Beam Load (Illustrative)"
    content: "A 6 m simply supported beam carries a triangular load rising from 0 at A to 12 kN/m at B. Replace it with a single resultant force to solve reactions."
    exampleLabel: "Resultant and reaction check"
    latex: 'F_R = \frac{1}{2}(6)(12) = 36\text{ kN}, \quad \bar{x} = \frac{2}{3}(6) = 4\text{ m from }A, \quad B_y = \frac{36 \times 4}{6} = 24\text{ kN}, \quad A_y = 12\text{ kN}'
    exampleNote: "Check: A_y + B_y = 12 + 24 = 36 kN = F_R. Notice B carries twice as much load because the centroid is closer to B."
---

## 1. Common Distributed Load Shapes

| Load Shape | Resultant Force `F_R` | Centroid Distance `x̄` |
| :--- | :--- | :--- |
| **Uniform (Rectangle)** | `w₀ · L` | `L / 2` from either end |
| **Triangular (0 → `w₀`)** | `½ · w₀ · L` | `L / 3` from tall end (`2L / 3` from zero end) |
| **Trapezoidal (`w₁` → `w₂`)** | Split into rectangle + triangle | Sum moments of both parts: `x̄ = (F₁x₁ + F₂x₂) / (F₁ + F₂)` |

> [!TIP]
> For a **trapezoidal load**, almost nobody memorizes the single centroid formula. Split it into a **rectangle** plus a **triangle** and place two separate point forces on the FBD. Faster and far less error-prone!

---

## 2. Truss Analysis Checklist

1. Solve **external support reactions** on the whole truss first (`ΣF_x, ΣF_y, ΣM = 0`).
2. Draw unknown member forces as **tension** (pulling away from the joint). Then a positive answer means **Tension (T)** and a negative answer means **Compression (C)**.
3. Spot **zero-force members** before grinding equations (e.g., two collinear members + one angled unloaded member → the angled member carries `0`).
4. Cross-check the final joint using its remaining equation: residual should be `0`.
