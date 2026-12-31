---
id: vectors-dot-cross
title: "Vectors, dot products and cross products (Draft)"
subtitle: "A force pulls a sliding tool at an angle. Which part actually moves it along the rail?"
tag: "Week 14 · Post-Midterm · Draft"
level: Beginner
estimatedTime: "18 min read + graph & 4 practice problems"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "Hook: A force pulls a sliding tool at an angle. Which part actually moves it along the rail?"
  - "Study flow: Question → real graph → intuition → conditions → formula → takeaway → worked example → 4 collapsible practice problems."
  - "Course scope: 040283112 Engineering Mathematics II (2/2569), Post-Midterm (Week 14). Separate from Mathematics I."
equations:
  - name: "Dot & Cross Product Magnitudes"
    latex: '\mathbf{a}\cdot\mathbf{b} = \|\mathbf{a}\|\|\mathbf{b}\|\cos\theta, \qquad \|\mathbf{a}\times\mathbf{b}\| = \|\mathbf{a}\|\|\mathbf{b}\|\sin\theta'
    summary: "Dot measures parallel alignment (scalar); cross gives perpendicular magnitude and direction (vector)."
    conditions:
      - "Cross product exists in 3D space and follows the right-hand rule"
    variables:
      - symbol: '\mathbf{a}\cdot\mathbf{b}'
        name: "Dot product"
        unit: '\text{scalar}'
        description: "Equals 0 when vectors are perpendicular."
        connections: "Projection onto unit vector u is a · u."
      - symbol: '\|\mathbf{a}\times\mathbf{b}\|'
        name: "Cross product magnitude"
        unit: '\text{area / torque}'
        description: "Equals parallelogram area spanned by a and b."
        connections: "Vanishes when vectors are parallel."
keyConcepts:
  - title: "Practice 1"
    content: "Normalize (0,3,4)."
    solution: "Its magnitude is 5. Divide to obtain (0,3/5,4/5)."
  - title: "Practice 2"
    content: "Find the angle between (1,1,0) and (1,−1,0)."
    solution: "Their dot product is 1−1 = 0. Both are nonzero, so the angle is 90°."
  - title: "Practice 3"
    content: "Compute (0,1,0)×(1,0,0)."
    solution: "Reversing the usual x then y order yields (0,0,−1)."
  - title: "Practice 4"
    content: "Find the triangle area spanned by (2,0,0) and (1,3,0)."
    solution: "The cross product is (0,0,6). Halve its length to obtain 3 square units."
---

> [!NOTE]
> **Draft · 040283112 Engineering Mathematics II** (Post-Midterm (08–15), Week 14). This subject is separate from Mathematics I. Start from the question and graph above, read the reasoning before formulas, and open each practice solution only when ready.

## 1. Opening Question

> A force pulls a sliding tool at an angle. Which part actually moves it along the rail?

## 2. Intuition & Concepts

1. Subtract start coordinates from end coordinates to form a displacement. Its length is the square root of the sum of squared components. Divide a nonzero vector by its length for a unit direction.
2. Dotting force with a unit direction returns the signed force along that direction. Dotting with displacement instead gives work for a constant force.
3. The cross product is a vector perpendicular to both inputs when they are nonparallel. Its magnitude equals the parallelogram area. Use the right hand for orientation.

## 3. Graph Guide

Inspect **Graph 14** in the visual panel above:

- The force (3,4) N splits into 3 N along a horizontal rail and 4 N normal to it.

## 4. Principles & Conditions

- Multiply corresponding components and add for a dot product. For nonzero vectors divide by both lengths to recover cos θ. A zero dot product means a right angle in this case.
- For a×b use (a₂b₃−a₃b₂, a₃b₁−a₁b₃, a₁b₂−a₂b₁). Reversing order reverses direction. Torque uses position from the pivot crossed with force.

## 5. Key Formula

```text
a·b = ‖a‖ ‖b‖ cos θ       •       ‖a×b‖ = ‖a‖ ‖b‖ sin θ
```

## 6. Answer to the Opening Question (Takeaway)

> [!TIP]
> A component along the rail does work over the displacement. A component perpendicular to the initial arm contributes torque. The geometry of the question selects the product.

## 7. Worked Example

**Example:** Let F = (3,4,0) N, displacement d = (2,0,0) m and initial arm r = (0.5,0,0) m. Find work and initial torque.

1. The force magnitude is √(9+16) = 5 N. The rail direction is (1,0,0), so only 3 N pulls along it.
2. Work is F·d = 3×2+4×0 = 6 J. The perpendicular component contributes zero work.
3. The initial torque is r×F = (0,0,0.5×4) = (0,0,2) N·m. Here the perpendicular component alone produces torque.

## 8. Practice Problems

Try all **4 practice problems** in **Core Concepts & Worked Examples** below. Each card keeps its **Worked solution** collapsed until you click to open it.

## Further Reading

- [OpenStax Calculus 3](https://drive.google.com/file/d/17qksTC2n8jkPwpwabWDa2tKt1iW2XHwX/view)
- [Course Syllabus · 040283112](https://drive.google.com/file/d/1bTzEoDgSD4XxnyyGMinoJlm_y5f2cPsy/view)
