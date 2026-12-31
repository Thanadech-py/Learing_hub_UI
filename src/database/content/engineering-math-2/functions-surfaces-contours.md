---
id: functions-surfaces-contours
title: "Functions, surfaces and contours (Draft)"
subtitle: "How can a flat map tell us how steep a hill is?"
tag: "Week 1 · Midterm · Draft"
level: Beginner
estimatedTime: "18 min read + graph & 4 practice problems"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "Hook: How can a flat map tell us how steep a hill is?"
  - "Study flow: Question → real graph → intuition → conditions → formula → takeaway → worked example → 4 collapsible practice problems."
  - "Course scope: 040283112 Engineering Mathematics II (2/2569), Midterm (Week 1). Separate from Mathematics I."
equations:
  - name: "Level Curves of a Paraboloid"
    latex: 'z = x^2 + y^2 = k \implies r = \sqrt{k} \quad (k \ge 0)'
    summary: "Setting z equal to a constant k slices the surface horizontally into contour circles of radius √k."
    conditions:
      - "Requires k ≥ 0 so radius r is real"
    variables:
      - symbol: 'x, y'
        name: "Input coordinates"
        unit: '\text{length}'
        description: "Horizontal position on the domain plane."
        connections: "Distance from origin is r = √(x²+y²)."
      - symbol: 'z, k'
        name: "Height / contour level"
        unit: '\text{length}'
        description: "Surface height held constant along one curve."
        connections: "Equal gaps in k give shrinking gaps in r."
keyConcepts:
  - title: "Practice 1"
    content: "Why is x²+y² = 4 a surface in space?"
    solution: "Every z gives the same circle. Stack these circles to form a cylinder."
  - title: "Practice 2"
    content: "Find the domain of ln(y−x²)."
    solution: "The argument must be positive, so y > x². Exclude the parabola itself."
  - title: "Practice 3"
    content: "Slice z = x²−y² along the two coordinate axes in the base."
    solution: "Set y = 0 for z = x² and x = 0 for z = −y². Opposite curvatures reveal a saddle."
  - title: "Practice 4"
    content: "What is the level set T = 9 of T(x,y,z) = x²+y²+z²?"
    solution: "Each point is distance 3 from the origin. Three inputs give a spherical level surface."
---

> [!NOTE]
> **Draft · 040283112 Engineering Mathematics II** (Pre-Midterm (01–07), Week 1). This subject is separate from Mathematics I. Start from the question and graph above, read the reasoning before formulas, and open each practice solution only when ready.

## 1. Opening Question

> How can a flat map tell us how steep a hill is?

## 2. Intuition & Concepts

1. A sensor at (x,y) reports one height z. The domain is the set of allowed locations. Plotting each location with its reading builds a surface.
2. Hold y fixed and walk along x to see a side profile. Hold height fixed instead and trace all locations with that reading to obtain a contour.
3. For z = x² + y², vertical sections are parabolas. Overhead, equal height steps give rings that crowd together as you move outward.

## 3. Graph Guide

Inspect **Graph 01** in the visual panel above:

- Contours of z = x² + y² at heights 1, 2, 3 and 4. Follow the positive x-axis.

## 4. Principles & Conditions

- To classify a quadric, first center it and normalize the constant. A sum of three positive squares equal to 1 gives an ellipsoid. One negative square gives a one-sheet hyperboloid and two give two sheets.
- Compare x²+y² = z² (cone), x²+y² = 4 (cylinder, free z) and z = x²−y² (saddle). The sphere requires two height branches except on its equator.

## 5. Key Formula

```text
z = x²+y² = k     ⇒     r = √k    (k ≥ 0)
```

## 6. Answer to the Opening Question (Takeaway)

> [!TIP]
> Walk from radius 1 to √2, then from √3 to 2. Both climbs gain one unit of height, but the second takes less horizontal travel. Closer contours for equal height steps mean a steeper slope across them.

## 7. Worked Example

**Example:** For h = √(9−x²−y²), where can the sensor go? What shape is the contour h = 2?

1. The radicand must be nonnegative. Rearrange to x²+y² ≤ 9, a filled disk including its rim.
2. Set √(9−x²−y²) = 2. Both sides are nonnegative, so squaring gives 9−x²−y² = 4.
3. The contour is a circle of radius √5. Test (2,1) to get √(9−4−1) = 2. The whole surface is the upper hemisphere.

## 8. Practice Problems

Try all **4 practice problems** in **Core Concepts & Worked Examples** below. Each card keeps its **Worked solution** collapsed until you click to open it.

## Further Reading

- [Week 1](https://drive.google.com/file/d/1Cco6W9WQRVpRJ0GXkXj-iAlug_kG5fFa/view)
- [OpenStax Calculus 3](https://drive.google.com/file/d/17qksTC2n8jkPwpwabWDa2tKt1iW2XHwX/view)
- [Course Syllabus · 040283112](https://drive.google.com/file/d/1bTzEoDgSD4XxnyyGMinoJlm_y5f2cPsy/view)
