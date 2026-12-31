---
id: double-integrals
title: "Double integrals (Draft)"
subtitle: "A thin plate is heavier on the right. Why does area alone fail to tell us its mass?"
tag: "Week 7 · Midterm · Draft"
level: Intermediate
estimatedTime: "18 min read + graph & 4 practice problems"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "Hook: A thin plate is heavier on the right. Why does area alone fail to tell us its mass?"
  - "Study flow: Question → real graph → intuition → conditions → formula → takeaway → worked example → 4 collapsible practice problems."
  - "Course scope: 040283112 Engineering Mathematics II (2/2569), Midterm (Week 7). Separate from Mathematics I."
equations:
  - name: "Iterated Double Integral (Mass)"
    latex: 'M = \iint_R \rho\,dA = \int_0^2 \int_0^{2-x} \rho\,dy\,dx'
    summary: "Sums density × area by integrating along vertical strips first, then sweeping horizontally across x."
    conditions:
      - "Outer integral limits must be constants; inner limits may depend on the outer variable"
    variables:
      - symbol: '\rho'
        name: "Surface density"
        unit: '\text{mass/area}'
        description: "Mass per unit area on region R."
        connections: "If ρ = 1, the integral equals area."
      - symbol: 'dy\,dx'
        name: "Area element"
        unit: '\text{length}^2'
        description: "Vertical strip height integrated before horizontal sweep."
        connections: "Flip order to dx dy when horizontal strips are simpler."
keyConcepts:
  - title: "Practice 1"
    content: "Find the area of the triangle by integration."
    solution: "Integrate 2−x from 0 to 2 to get 4−2 = 2."
  - title: "Practice 2"
    content: "Reverse the order of the example."
    solution: "Use horizontal strips. For 0 ≤ y ≤ 2, integrate 1+x in x from 0 to 2−y, then integrate in y."
  - title: "Practice 3"
    content: "Find the integral of x on [0,2] × [0,3]."
    solution: "Integrating in y gives 3x. Integrating that from 0 to 2 gives 6."
  - title: "Practice 4"
    content: "Find the area between y = x² and y = x for 0 ≤ x ≤ 1."
    solution: "The upper curve is x. Integrating x−x² gives 1/2−1/3 = 1/6."
---

> [!NOTE]
> **Draft · 040283112 Engineering Mathematics II** (Pre-Midterm (01–07), Week 7). This subject is separate from Mathematics I. Start from the question and graph above, read the reasoning before formulas, and open each practice solution only when ready.

## 1. Opening Question

> A thin plate is heavier on the right. Why does area alone fail to tell us its mass?

## 2. Intuition & Concepts

1. Cut the plate into small patches. On one patch, density is nearly constant, so mass is approximately density times patch area.
2. Add the contributions and refine the patches. The double integral is the limiting sum. Integrating 1 counts area, while a nonnegative height gives volume.
3. Read dy dx from the inside. Fix x and sweep vertically from the lower edge to the upper one. Then move the strip across the full x range.

## 3. Graph Guide

Inspect **Graph 07** in the visual panel above:

- A vertical strip runs from y = 0 to y = 2−x. It shrinks as x increases.

## 4. Principles & Conditions

- The outer limits span the projection on the outer axis. Inner limits can depend on that outer variable. A change of boundary may require splitting the region.
- Check units before integrating. A density in kg/m² multiplied by dA in m² gives kg. Divide the mass by the area to obtain mean density.

## 5. Key Formula

```text
M = ∬ ρ dA     •     0 ≤ x ≤ 2,  0 ≤ y ≤ 2−x     •     dA = dy dx
```

## 6. Answer to the Opening Question (Takeaway)

> [!TIP]
> Two equal patches of 0.1 m² at densities 1 and 3 kg/m² have masses 0.1 and 0.3 kg. Area tells us how much surface there is. Density tells us how much each patch contributes.

## 7. Worked Example

**Example:** Find the mass over x,y ≥ 0, x+y ≤ 2 for ρ = 1+x in kg/m² with coordinates in metres.

1. At a fixed x the density stays constant along the vertical strip. Integrating in y gives (1+x)(2−x).
2. Expand to 2+x−x². Its antiderivative is 2x+x²/2−x³/3. Evaluate from 0 to 2 to get 4+2−8/3 = 10/3 kg.
3. The area is 2 m², so average density is 5/3 kg/m². It lies between the minimum 1 and maximum 3.

## 8. Practice Problems

Try all **4 practice problems** in **Core Concepts & Worked Examples** below. Each card keeps its **Worked solution** collapsed until you click to open it.

## Further Reading

- [OpenStax Calculus 3](https://drive.google.com/file/d/17qksTC2n8jkPwpwabWDa2tKt1iW2XHwX/view)
- [Course Syllabus · 040283112](https://drive.google.com/file/d/1bTzEoDgSD4XxnyyGMinoJlm_y5f2cPsy/view)
