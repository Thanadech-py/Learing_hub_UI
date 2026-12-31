---
id: cylindrical-spherical
title: "Cylindrical and spherical coordinates (Draft)"
subtitle: "How far is a point from the axis, and how far is it from the origin?"
tag: "Week 10 · Post-Midterm · Draft"
level: Intermediate
estimatedTime: "18 min read + graph & 4 practice problems"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "Hook: How far is a point from the axis, and how far is it from the origin?"
  - "Study flow: Question → real graph → intuition → conditions → formula → takeaway → worked example → 4 collapsible practice problems."
  - "Course scope: 040283112 Engineering Mathematics II (2/2569), Post-Midterm (Week 10). Separate from Mathematics I."
equations:
  - name: "Cylindrical & Spherical Volume Elements"
    latex: 'dV = r\,dz\,dr\,d\theta, \qquad dV = \rho^2 \sin\phi\,d\rho\,d\phi\,d\theta'
    summary: "Matches circular or spherical symmetry to turn curved 3D boundaries into constant limits."
    conditions:
      - "Standard math convention: φ measured from +z axis (0 ≤ φ ≤ π)"
    variables:
      - symbol: '\rho, r, z'
        name: "Spherical radius & cylindrical legs"
        unit: '\text{length}'
        description: "r = ρ sin φ, z = ρ cos φ, ρ² = r² + z²."
        connections: "Right triangle links cylindrical and spherical forms."
      - symbol: '\rho^2 \sin\phi'
        name: "Spherical volume scale"
        unit: '\text{length}^2'
        description: "Accounts for shell radius and latitude shrinkage."
        connections: "Vanishes at poles (φ = 0, π)."
keyConcepts:
  - title: "Practice 1"
    content: "At (3,4,12), find r and ρ."
    solution: "r = √25 = 5 and ρ = √(25+144) = 13."
  - title: "Practice 2"
    content: "Which φ describes the upper cone z = r?"
    solution: "Away from the vertex, cos φ = sin φ, so φ = π/4."
  - title: "Practice 3"
    content: "Find cylinder volume for radius 2 and height 3."
    solution: "Integrate r from 0 to 2 and multiply by 3 and 2π. This gives 12π."
  - title: "Practice 4"
    content: "Find the volume between z = 0 and z = 4−r² where the roof is nonnegative."
    solution: "Use 0 ≤ r ≤ 2. Integrate (4−r²)r to get 8−4 = 4, then multiply by 2π for 8π."
---

> [!NOTE]
> **Draft · 040283112 Engineering Mathematics II** (Post-Midterm (08–15), Week 10). This subject is separate from Mathematics I. Start from the question and graph above, read the reasoning before formulas, and open each practice solution only when ready.

## 1. Opening Question

> How far is a point from the axis, and how far is it from the origin?

## 2. Intuition & Concepts

1. Cylindrical coordinates keep z and use polar coordinates for the footprint. The radius r measures distance to the z-axis, making cylinders simple.
2. Spherical radius ρ measures distance from the origin. Measure φ down from +z and θ around the z-axis from +x. Projecting gives r = ρ sin φ and z = ρ cos φ.
3. A tiny spherical box has edge lengths approximately dρ, ρ dφ and r dθ. Multiply them to explain the factor ρ² sin φ.

## 3. Graph Guide

Inspect **Graph 10** in the visual panel above:

- A vertical section shows ρ as the hypotenuse and r as its horizontal projection.

## 4. Principles & Conditions

- Use cylindrical coordinates for a tube or a roof z = 4−r². Use spherical coordinates when a sphere or a cone from the origin sets the bounds.
- For a full ball the polar angle φ spans 0 to π while θ spans 0 to 2π. Near a pole, a small rotation traces a short arc, which explains the sine factor.

## 5. Key Formula

```text
dV = r dz dr dθ       •       dV = ρ² sin φ dρ dφ dθ
```

## 6. Answer to the Opening Question (Takeaway)

> [!TIP]
> A point on the z-axis has cylindrical radius zero even if it is far from the origin. At (0,0,5) the spherical radius is 5. Always identify what the radius measures.

## 7. Worked Example

**Example:** Find the volume of the upper half of a ball of radius 2 centered at zero.

1. Rays start at ρ = 0 and stop at 2. The upper half needs 0 ≤ φ ≤ π/2 and a full turn in θ.
2. The radial integral of ρ² is 8/3. The integral of sin φ from 0 to π/2 is 1.
3. Multiply by 2π to obtain 16π/3. Doubling this gives 32π/3, the full ball volume.

## 8. Practice Problems

Try all **4 practice problems** in **Core Concepts & Worked Examples** below. Each card keeps its **Worked solution** collapsed until you click to open it.

## Further Reading

- [OpenStax Calculus 3](https://drive.google.com/file/d/17qksTC2n8jkPwpwabWDa2tKt1iW2XHwX/view)
- [Course Syllabus · 040283112](https://drive.google.com/file/d/1bTzEoDgSD4XxnyyGMinoJlm_y5f2cPsy/view)
