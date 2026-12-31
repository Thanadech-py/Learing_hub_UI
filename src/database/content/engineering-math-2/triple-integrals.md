---
id: triple-integrals
title: "Triple integrals (Draft)"
subtitle: "How do we weigh a part whose density also changes with depth?"
tag: "Week 9 · Post-Midterm · Draft"
level: Intermediate
estimatedTime: "18 min read + graph & 4 practice problems"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "Hook: How do we weigh a part whose density also changes with depth?"
  - "Study flow: Question → real graph → intuition → conditions → formula → takeaway → worked example → 4 collapsible practice problems."
  - "Course scope: 040283112 Engineering Mathematics II (2/2569), Post-Midterm (Week 9). Separate from Mathematics I."
equations:
  - name: "Rectangular Volume Element"
    latex: 'dV = dz\,dy\,dx'
    summary: "Builds a 3D solid by stacking along z from floor to ceiling, then covering the 2D shadow base."
    conditions:
      - "Set inner z limits from lower surface to upper surface over the base projection"
    variables:
      - symbol: 'dz'
        name: "Vertical column step"
        unit: '\text{length}'
        description: "Integrates vertically from z = 0 up to plane x+y+z = 2."
        connections: "Upper z depends on both x and y."
      - symbol: 'dy\,dx'
        name: "Base shadow area"
        unit: '\text{length}^2'
        description: "Projection of the solid onto the xy-plane."
        connections: "Bounds follow the triangle 0 ≤ y ≤ 2−x, 0 ≤ x ≤ 2."
keyConcepts:
  - title: "Practice 1"
    content: "Find the height at (0.5,1)."
    solution: "The roof is at 2−0.5−1 = 0.5 above the floor."
  - title: "Practice 2"
    content: "Find the mass of this solid for constant density 6."
    solution: "Multiply 6 by 4/3 to get 8 mass units."
  - title: "Practice 3"
    content: "Find the mass of a unit cube [0,1]³ with ρ = 1+z."
    solution: "Integrating 1+z in z gives 3/2. The base has area 1, so mass is 3/2."
  - title: "Practice 4"
    content: "Where is the center of mass in z for that cube?"
    solution: "The first moment is 1/2+1/3 = 5/6. Divide by 3/2 to get 5/9, above the midpoint."
---

> [!NOTE]
> **Draft · 040283112 Engineering Mathematics II** (Post-Midterm (08–15), Week 9). This subject is separate from Mathematics I. Start from the question and graph above, read the reasoning before formulas, and open each practice solution only when ready.

## 1. Opening Question

> How do we weigh a part whose density also changes with depth?

## 2. Intuition & Concepts

1. A small box has volume dx dy dz. Multiplying by density gives its approximate mass. Summing over the solid and refining the boxes gives the triple integral.
2. To integrate z first, look down onto the xy-plane. Mark the footprint of the solid and stand a vertical column at a point inside it.
3. Follow the column from floor to roof. The inner integral gives mass per unit base area. The two remaining integrations cover the footprint.

## 3. Graph Guide

Inspect **Graph 09** in the visual panel above:

- In the first octant, the plane x+y+z = 2 caps a triangular base.

## 4. Principles & Conditions

- A constant integrand of 1 counts volume. For a varying density ρ, the z coordinate of the center of mass is the integral of zρ divided by total mass.
- Check the nesting. For dz dy dx the x limits are numbers, y limits may use x, and z limits may use both. Test a corner where the column should disappear.

## 5. Key Formula

```text
V = ∭ 1 dV     •     M = ∭ ρ dV     •     dV = dz dy dx
```

## 6. Answer to the Opening Question (Takeaway)

> [!TIP]
> If density doubles with depth, equal volumes at two depths may have different masses. Integrate density through each column first, then add the columns across the base.

## 7. Worked Example

**Example:** Find the volume in x,y,z ≥ 0 below x+y+z = 2.

1. At fixed x,y the column runs from z = 0 to 2−x−y. Its height must be nonnegative, hence y ≤ 2−x.
2. Integrate 2−x−y over 0 ≤ y ≤ 2−x. The result is (2−x)²/2, the triangular cross-sectional area.
3. Integrate from x = 0 to 2 to get 2³/6 = 4/3. The pyramid check gives base area 2 times height 2 divided by 3.

## 8. Practice Problems

Try all **4 practice problems** in **Core Concepts & Worked Examples** below. Each card keeps its **Worked solution** collapsed until you click to open it.

## Further Reading

- [OpenStax Calculus 3](https://drive.google.com/file/d/17qksTC2n8jkPwpwabWDa2tKt1iW2XHwX/view)
- [Course Syllabus · 040283112](https://drive.google.com/file/d/1bTzEoDgSD4XxnyyGMinoJlm_y5f2cPsy/view)
