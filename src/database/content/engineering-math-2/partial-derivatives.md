---
id: partial-derivatives
title: "Partial derivatives (Draft)"
subtitle: "How can one point on a hill have two different slopes?"
tag: "Week 3 · Midterm · Draft"
level: Beginner
estimatedTime: "18 min read + graph & 4 practice problems"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "Hook: How can one point on a hill have two different slopes?"
  - "Study flow: Question → real graph → intuition → conditions → formula → takeaway → worked example → 4 collapsible practice problems."
  - "Course scope: 040283112 Engineering Mathematics II (2/2569), Midterm (Week 3). Separate from Mathematics I."
equations:
  - name: "Partial Derivative Definition"
    latex: 'f_x(a,b) = \lim_{h \to 0} \frac{f(a+h, b) - f(a, b)}{h}'
    summary: "Slope of the surface slice when one coordinate moves and the other stays frozen."
    conditions:
      - "Hold y = b constant when differentiating with respect to x"
    variables:
      - symbol: 'f_x'
        name: "Partial derivative wrt x"
        unit: '\text{slope}'
        description: "Instantaneous rate of change along the x direction."
        connections: "Slice y = b turns f(x,b) into a 1D curve."
      - symbol: 'h'
        name: "Small step along x"
        unit: '\text{length}'
        description: "Displacement added to a before taking the limit."
        connections: "Approach from both +h and −h."
keyConcepts:
  - title: "Practice 1"
    content: "Find ∂(7y+xy)/∂x."
    solution: "Treat y as constant. The first term gives 0 and the second gives y."
  - title: "Practice 2"
    content: "Find the two slopes of z = x²+2y² at (1,1)."
    solution: "At (1,1), 2x = 2 and 4y = 4. A small y step gives twice the first-order change."
  - title: "Practice 3"
    content: "Compute Tₓᵧ and Tᵧₓ in the example."
    solution: "Differentiate 2xy in y and x²+6y in x. Both give 2x everywhere."
  - title: "Practice 4"
    content: "Recover fₓ for f = x²+y from the definition."
    solution: "The numerator is 2xh+h². Divide by h before taking the limit to get 2x."
---

> [!NOTE]
> **Draft · 040283112 Engineering Mathematics II** (Pre-Midterm (01–07), Week 3). This subject is separate from Mathematics I. Start from the question and graph above, read the reasoning before formulas, and open each practice solution only when ready.

## 1. Opening Question

> How can one point on a hill have two different slopes?

## 2. Intuition & Concepts

1. At (a,b), lock the y control at b. As x moves, the height follows a single curve f(x,b). Its tangent slope at x = a is the partial derivative with respect to x.
2. Lock x instead to measure the other slope. A fixed factor stays as a multiplier. A term containing only the fixed variable differentiates to zero.
3. The sign tells you whether a small positive step raises or lowers the reading. The units are output units per unit of the input you changed.

## 3. Graph Guide

Inspect **Graph 03** in the visual panel above:

- Two slices of z = x²+2y² at (1,1,3). The y slice is steeper at this point.

## 4. Principles & Conditions

- A finite step h gives an average rate. Shrinking h gives the instantaneous slope if the limit exists. Substitute the point after differentiating.
- Differentiate fₓ with respect to y to get fₓᵧ. If the mixed partials are continuous in a neighborhood, Clairaut’s theorem lets you swap the order.

## 5. Key Formula

```text
fₓ(a,b) = lim [f(a+h,b) − f(a,b)] / h     (h → 0)
```

## 6. Answer to the Opening Question (Takeaway)

> [!TIP]
> On z = x²+2y² at (1,1), a step of 0.01 along x adds 0.0201 to z. Along y it adds 0.0402. The same starting height can have different rates because the paths differ.

## 7. Worked Example

**Example:** For T = x²y+3y² in °C and distances in m, find both rates at (2,1).

1. Freeze y. The x² term contributes 2xy and 3y² is constant. Thus Tₓ(2,1) = 4 °C/m.
2. Freeze x. The factor x² multiplies y, so Tᵧ = x²+6y. At (2,1) this is 10 °C/m.
3. A 1 cm step along +y predicts a rise of 10 × 0.01 = 0.10 °C. The actual rise is 0.1003 °C because of curvature.

## 8. Practice Problems

Try all **4 practice problems** in **Core Concepts & Worked Examples** below. Each card keeps its **Worked solution** collapsed until you click to open it.

## Further Reading

- [Week 3](https://drive.google.com/file/d/1hPRfwmEv3c3jAuiDg6_8UCLBNVAdekJE/view)
- [OpenStax Calculus 3](https://drive.google.com/file/d/17qksTC2n8jkPwpwabWDa2tKt1iW2XHwX/view)
- [Course Syllabus · 040283112](https://drive.google.com/file/d/1bTzEoDgSD4XxnyyGMinoJlm_y5f2cPsy/view)
