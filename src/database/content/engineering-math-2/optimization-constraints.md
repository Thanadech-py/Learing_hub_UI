---
id: optimization-constraints
title: "Optimization under constraints (Draft)"
subtitle: "What if the best motor setting requires more current than we have?"
tag: "Week 6 · Midterm · Draft"
level: Intermediate
estimatedTime: "18 min read + graph & 4 practice problems"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "Hook: What if the best motor setting requires more current than we have?"
  - "Study flow: Question → real graph → intuition → conditions → formula → takeaway → worked example → 4 collapsible practice problems."
  - "Course scope: 040283112 Engineering Mathematics II (2/2569), Midterm (Week 6). Separate from Mathematics I."
equations:
  - name: "Lagrange Multiplier Condition"
    latex: '\nabla f = \lambda \nabla g, \qquad g(x,y) = c, \qquad \nabla g \neq \mathbf{0}'
    summary: "At a smooth constrained optimum, objective and constraint gradients point along the same line."
    conditions:
      - "Check interior critical points, boundary curves, AND corners separately"
    variables:
      - symbol: '\nabla f, \nabla g'
        name: "Objective & constraint gradients"
        unit: '\text{vector}'
        description: "Direction of steepest increase of f and normal to g = c."
        connections: "Parallel gradients mean no feasible direction improves f."
      - symbol: '\lambda'
        name: "Lagrange multiplier"
        unit: '\text{scalar}'
        description: "Proportionality factor relating ∇f to ∇g."
        connections: "May be positive, negative, or zero."
keyConcepts:
  - title: "Practice 1"
    content: "Why can the gradient be nonzero at a boundary minimum?"
    solution: "The direction of decrease can point outside the feasible set."
  - title: "Practice 2"
    content: "Maximize xy for x+y = 6, x,y ≥ 0."
    solution: "x(6−x) = 9−(x−3)² peaks at (3,3), giving 9. Endpoints give zero."
  - title: "Practice 3"
    content: "Find the extremes of x+2y on the unit square [0,1]²."
    solution: "Both coefficients are positive. Minimum 0 at (0,0), maximum 3 at (1,1)."
  - title: "Practice 4"
    content: "Minimize x²+y² on x+y = 2 by multipliers."
    solution: "2x = 2y = λ, so x = y = 1. On the line the objective equals 2(x−1)²+2, confirming minimum 2."
---

> [!NOTE]
> **Draft · 040283112 Engineering Mathematics II** (Pre-Midterm (01–07), Week 6). This subject is separate from Mathematics I. Start from the question and graph above, read the reasoning before formulas, and open each practice solution only when ready.

## 1. Opening Question

> What if the best motor setting requires more current than we have?

## 2. Intuition & Concepts

1. Write the quantity to improve as an objective and draw all feasible inputs. A setting outside the region is unusable however good its score.
2. On a closed bounded region, a continuous objective attains both extremes. List interior critical points, then treat each edge as a smaller problem and include corners.
3. For a smooth equality g = c, the last contour touching a smooth constraint is tangent at a regular optimum. Its normal is parallel to the constraint normal.

## 3. Graph Guide

Inspect **Graph 06** in the visual panel above:

- The nearest point to (3,2) in the triangle lies on x+y = 4.

## 4. Principles & Conditions

- Squared distance has the same minimizer as distance because squaring preserves the order of nonnegative numbers. It removes the square root.
- For the optional multiplier method, solve the gradient equations with the constraint. Check endpoints and singular points separately.

## 5. Key Formula

```text
∇f = λ ∇g     •     g = c     •     ∇g ≠ 0
```

## 6. Answer to the Opening Question (Takeaway)

> [!TIP]
> An allowed choice can sit on the budget boundary. Compare every feasible candidate using the original objective. A lower error on paper means little if the motor cannot run there.

## 7. Worked Example

**Example:** Minimize E = (x−3)²+(y−2)² for x,y ≥ 0 and x+y ≤ 4.

1. The unconstrained point (3,2) needs 5 units. On the sloping edge set y = 4−x with 0 ≤ x ≤ 4.
2. E = (x−3)²+(2−x)² has derivative 4x−10. Its minimum occurs at x = 2.5, y = 1.5, with E = 0.5.
3. On x = 0 the best E is 9. On y = 0 it is 4. The corners give 13, 5 and 13. The sloping edge wins.

## 8. Practice Problems

Try all **4 practice problems** in **Core Concepts & Worked Examples** below. Each card keeps its **Worked solution** collapsed until you click to open it.

## Further Reading

- [OpenStax Calculus 3](https://drive.google.com/file/d/17qksTC2n8jkPwpwabWDa2tKt1iW2XHwX/view)
- [Course Syllabus · 040283112](https://drive.google.com/file/d/1bTzEoDgSD4XxnyyGMinoJlm_y5f2cPsy/view)
