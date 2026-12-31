---
id: chain-rule-implicit
title: "Chain rule and implicit differentiation (Draft)"
subtitle: "If both wheels move a sensor across a heat map, what sets its rate of warming?"
tag: "Week 4 · Midterm · Draft"
level: Intermediate
estimatedTime: "18 min read + graph & 4 practice problems"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "Hook: If both wheels move a sensor across a heat map, what sets its rate of warming?"
  - "Study flow: Question → real graph → intuition → conditions → formula → takeaway → worked example → 4 collapsible practice problems."
  - "Course scope: 040283112 Engineering Mathematics II (2/2569), Midterm (Week 4). Separate from Mathematics I."
equations:
  - name: "Two-Path Multivariable Chain Rule"
    latex: '\frac{dT}{dt} = T_x \frac{dx}{dt} + T_y \frac{dy}{dt}'
    summary: "Sums the signed rate of change contributed by each moving coordinate path arriving at T."
    conditions:
      - "T must be differentiable at (x(t), y(t))"
    variables:
      - symbol: 'T_x, T_y'
        name: "Spatial gradients"
        unit: '^\circ\text{C/m}'
        description: "Sensitivity of T to x and y."
        connections: "Weighted by actual velocity components."
      - symbol: '\frac{dx}{dt}, \frac{dy}{dt}'
        name: "Path velocity components"
        unit: '\text{m/s}'
        description: "Signed speeds of the sensor along x and y."
        connections: "Combined products yield °C/s."
keyConcepts:
  - title: "Practice 1"
    content: "What if y stays fixed?"
    solution: "Then dy/dt = 0. Only Tₓ dx/dt contributes."
  - title: "Practice 2"
    content: "For z = xy, x = st and y = s+t, find ∂z/∂s."
    solution: "At fixed t the result is yt+x = (s+t)t+st = 2st+t²."
  - title: "Practice 3"
    content: "Find zₓ at (1,2,2) on the sphere of radius 3 centered at zero."
    solution: "From 2x+2zzₓ = 0 obtain −x/z = −1/2."
  - title: "Practice 4"
    content: "If T = x²+3y+t, how does the example change?"
    solution: "The direct time dependence adds 1. The total is 1+4−3 = 2 °C/s."
---

> [!NOTE]
> **Draft · 040283112 Engineering Mathematics II** (Pre-Midterm (01–07), Week 4). This subject is separate from Mathematics I. Start from the question and graph above, read the reasoning before formulas, and open each practice solution only when ready.

## 1. Opening Question

> If both wheels move a sensor across a heat map, what sets its rate of warming?

## 2. Intuition & Concepts

1. Separate the map from the motion. Tₓ tells us how many degrees per metre the field changes. The speed component x′ tells us metres per second.
2. Multiply along each path from time to temperature. Add the two signed rates since the coordinates change simultaneously.
3. For x(s,t), y(s,t), follow only branches from s when finding ∂T/∂s. Hold t fixed along the way.

## 3. Graph Guide

Inspect **Graph 04** in the visual panel above:

- Both paths arrive at T. Each contributes a signed rate in °C/s.

## 4. Principles & Conditions

- For a smooth constraint F(x,y,z) = 0 with z depending on x,y, changing x at fixed y keeps the total change of F at zero.
- This gives Fₓ + F_z zₓ = 0, so zₓ = −Fₓ/F_z if F_z ≠ 0. For x²+y²+z² = 9 this becomes −x/z where z ≠ 0.

## 5. Key Formula

```text
dT/dt = Tₓ dx/dt + Tᵧ dy/dt
```

## 6. Answer to the Opening Question (Takeaway)

> [!TIP]
> If Tₓ = 2 and Tᵧ = 3, moving at (3,−2) gives 2×3 + 3×(−2) = 0. The robot is moving even though its temperature reading is momentarily steady.

## 7. Worked Example

**Example:** Take T = x²+3y, x = t² and y = 2−t. Find the rate at t = 1.

1. At t = 1 the sensor is at (1,1). The spatial rates are Tₓ = 2x = 2 and Tᵧ = 3.
2. The velocity is (2t,−1) = (2,−1). The two contributions are 2×2 = 4 and 3×(−1) = −3.
3. The net rate is +1 °C/s. Check by substituting first. T = t⁴+6−3t gives 4t³−3 = 1 at t = 1.

## 8. Practice Problems

Try all **4 practice problems** in **Core Concepts & Worked Examples** below. Each card keeps its **Worked solution** collapsed until you click to open it.

## Further Reading

- [OpenStax Calculus 3](https://drive.google.com/file/d/17qksTC2n8jkPwpwabWDa2tKt1iW2XHwX/view)
- [Course Syllabus · 040283112](https://drive.google.com/file/d/1bTzEoDgSD4XxnyyGMinoJlm_y5f2cPsy/view)
