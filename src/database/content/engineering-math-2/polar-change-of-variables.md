---
id: polar-change-of-variables
title: "Polar coordinates and changes of variables (Draft)"
subtitle: "Why does the same turn sweep more area farther from the axis?"
tag: "Week 8 · Post-Midterm · Draft"
level: Intermediate
estimatedTime: "18 min read + graph & 4 practice problems"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "Hook: Why does the same turn sweep more area farther from the axis?"
  - "Study flow: Question → real graph → intuition → conditions → formula → takeaway → worked example → 4 collapsible practice problems."
  - "Course scope: 040283112 Engineering Mathematics II (2/2569), Post-Midterm (Week 8). Separate from Mathematics I."
equations:
  - name: "Polar & Jacobian Area Scale"
    latex: 'dA = r\,dr\,d\theta, \qquad dA = \left|\frac{\partial(x,y)}{\partial(u,v)}\right| du\,dv'
    summary: "Accounts for stretching when transforming from curved or skewed parameter rectangles to (x, y) area."
    conditions:
      - "Always take absolute value of the Jacobian determinant and sweep region once"
    variables:
      - symbol: 'r'
        name: "Radius factor"
        unit: '\text{length}'
        description: "Arc length per unit angle grows proportionally with r."
        connections: "Never forget r when converting dx dy to dr dθ."
      - symbol: '\left|\frac{\partial(x,y)}{\partial(u,v)}\right|'
        name: "Jacobian scale"
        unit: '\text{scale}'
        description: "Local area magnification ratio of the coordinate map."
        connections: "Equals 1/2 for u = x+y, v = x−y."
keyConcepts:
  - title: "Practice 1"
    content: "Find the area of a quarter disk of radius 2."
    solution: "The radial integral of r is 2 and the angle span is π/2. The area is π."
  - title: "Practice 2"
    content: "What region has 1 ≤ r ≤ 3 and 0 ≤ θ ≤ 2π?"
    solution: "It is an annulus with area π(9−1) = 8π."
  - title: "Practice 3"
    content: "Using the u,v map above, find the area for 0 ≤ u ≤ 2, 0 ≤ v ≤ 4."
    solution: "The parameter rectangle has area 8. Multiply by 1/2 to obtain 4."
  - title: "Practice 4"
    content: "Convert x²+y² ≤ 2x to polar bounds."
    solution: "For positive r, r ≤ 2 cos θ. Include r = 0 and take −π/2 ≤ θ ≤ π/2 so the upper bound stays nonnegative."
---

> [!NOTE]
> **Draft · 040283112 Engineering Mathematics II** (Post-Midterm (08–15), Week 8). This subject is separate from Mathematics I. Start from the question and graph above, read the reasoning before formulas, and open each practice solution only when ready.

## 1. Opening Question

> Why does the same turn sweep more area farther from the axis?

## 2. Intuition & Concepts

1. The tip of a longer robot arm travels farther for the same angle. At radius r, a small turn through dθ radians traces length r dθ.
2. Multiply this arc by the radial thickness dr. The extra factor r converts a rectangle in parameter space into a physical area on the floor.
3. Choose variables that straighten boundaries. Circles centered at zero become constant r. Lines x+y = c become constant u if u = x+y.

## 3. Graph Guide

Inspect **Graph 08** in the visual panel above:

- Equal radial and angular steps give larger patches at larger radii.

## 4. Principles & Conditions

- Use x = r cos θ and y = r sin θ. Transform the region, the integrand and the area element. Sweep the region once.
- For u = x+y, v = x−y, invert to x = (u+v)/2, y = (u−v)/2. The determinant is −1/4−1/4 = −1/2. Its magnitude gives area scale 1/2.

## 5. Key Formula

```text
dA = r dr dθ      •      dA = |∂(x,y)/∂(u,v)| du dv
```

## 6. Answer to the Opening Question (Takeaway)

> [!TIP]
> At r = 1 and r = 3, a turn of 0.1 radians sweeps arcs of 0.1 and 0.3. For the same small thickness the outer patch has about three times the area.

## 7. Worked Example

**Example:** Integrate x²+y² over the disk x²+y² ≤ 4.

1. The disk has 0 ≤ r ≤ 2 and 0 ≤ θ ≤ 2π. The integrand becomes r².
2. Include the area scale. Integrate r³ from 0 to 2 to get 2⁴/4 = 4.
3. Integrating 4 over one turn yields 8π. Dividing by the area 4π gives mean squared radius 2.

## 8. Practice Problems

Try all **4 practice problems** in **Core Concepts & Worked Examples** below. Each card keeps its **Worked solution** collapsed until you click to open it.

## Further Reading

- [OpenStax Calculus 3](https://drive.google.com/file/d/17qksTC2n8jkPwpwabWDa2tKt1iW2XHwX/view)
- [Course Syllabus · 040283112](https://drive.google.com/file/d/1bTzEoDgSD4XxnyyGMinoJlm_y5f2cPsy/view)
