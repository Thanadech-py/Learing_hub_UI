---
id: local-extrema-saddle
title: "Local extrema and saddle points (Draft)"
subtitle: "A level sensor reads zero slope in both directions. Have we reached the bottom?"
tag: "Week 5 · Midterm · Draft"
level: Intermediate
estimatedTime: "18 min read + graph & 4 practice problems"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "Hook: A level sensor reads zero slope in both directions. Have we reached the bottom?"
  - "Study flow: Question → real graph → intuition → conditions → formula → takeaway → worked example → 4 collapsible practice problems."
  - "Course scope: 040283112 Engineering Mathematics II (2/2569), Midterm (Week 5). Separate from Mathematics I."
equations:
  - name: "Second-Derivative Discriminant"
    latex: 'D = f_{xx} f_{yy} - (f_{xy})^2'
    summary: "Classifies a critical point (fₓ = fᵧ = 0) into local min, local max, saddle, or inconclusive."
    conditions:
      - "Evaluate at critical points where gradient equals (0,0) with continuous second partials"
    variables:
      - symbol: 'D'
        name: "Discriminant"
        unit: '\text{real}'
        description: "D > 0: extremum; D < 0: saddle; D = 0: inconclusive."
        connections: "Mixed term −(fₓᵧ)² can flip sign to negative."
      - symbol: 'f_{xx}, f_{yy}'
        name: "Pure curvatures"
        unit: '\text{curvature}'
        description: "Check sign of fₓₓ when D > 0 (min if +, max if −)."
        connections: "Opposite signs force a saddle point."
keyConcepts:
  - title: "Practice 1"
    content: "Classify the origin for −x²−y²."
    solution: "D = 4 and fₓₓ = −2. It is a local maximum."
  - title: "Practice 2"
    content: "What is D for xy at the origin?"
    solution: "D = 0×0−1² = −1. Signs differ along y = x and y = −x, giving a saddle."
  - title: "Practice 3"
    content: "Decide the case x⁴+y⁴ at zero."
    solution: "D = 0 but the sum is nonnegative and vanishes only there. This is a strict minimum."
  - title: "Practice 4"
    content: "Is testing the axes enough for x²+4xy+y² at zero?"
    solution: "Both axes give positive values away from zero but y = −x gives −2x². The origin is a saddle."
---

> [!NOTE]
> **Draft · 040283112 Engineering Mathematics II** (Pre-Midterm (01–07), Week 5). This subject is separate from Mathematics I. Start from the question and graph above, read the reasoning before formulas, and open each practice solution only when ready.

## 1. Opening Question

> A level sensor reads zero slope in both directions. Have we reached the bottom?

## 2. Intuition & Concepts

1. At a smooth interior peak or valley, neither axis can have a nonzero slope. Otherwise one small step could raise the height and the opposite step could lower it.
2. Solving fₓ = fᵧ = 0 gives stationary candidates. A saddle is also flat at its center but bends up in one direction and down in another.
3. Second derivatives measure how slopes change. The mixed term matters because the steepest bending directions can be tilted away from the axes.

## 3. Graph Guide

Inspect **Graph 05** in the visual panel above:

- At the origin, z = x²−y² bends upward on y = 0 and downward on x = 0.

## 4. Principles & Conditions

- For continuous second partials near a stationary point, D > 0 means matching curvature signs. Use fₓₓ > 0 for a local minimum and fₓₓ < 0 for a local maximum.
- D < 0 signals a saddle. If D = 0, examine the original function. Separately check boundaries and points where derivatives fail.

## 5. Key Formula

```text
D = fₓₓ fᵧᵧ − (fₓᵧ)²
```

## 6. Answer to the Opening Question (Takeaway)

> [!TIP]
> At the center of z = x²−y² both slopes vanish. A step of 0.1 in x raises the height by 0.01, but the same step in y lowers it by 0.01. A stationary point still needs classification.

## 7. Worked Example

**Example:** Classify the stationary point of f = x²+xy+y²−6x.

1. The two slopes vanish when 2x+y = 6 and x+2y = 0. Substitute x = −2y to get −3y = 6.
2. At (4,−2), fₓₓ = 2, fᵧᵧ = 2 and fₓᵧ = 1. Hence D = 4−1 = 3 > 0.
3. Since fₓₓ is positive, this is a local minimum. Its value is 16−8+4−24 = −12.

## 8. Practice Problems

Try all **4 practice problems** in **Core Concepts & Worked Examples** below. Each card keeps its **Worked solution** collapsed until you click to open it.

## Further Reading

- [OpenStax Calculus 3](https://drive.google.com/file/d/17qksTC2n8jkPwpwabWDa2tKt1iW2XHwX/view)
- [Course Syllabus · 040283112](https://drive.google.com/file/d/1bTzEoDgSD4XxnyyGMinoJlm_y5f2cPsy/view)
