---
id: power-series-taylor
title: "Power series and Taylor approximation (Draft)"
subtitle: "How can a controller estimate sin x using only additions and multiplications?"
tag: "Week 13 · Post-Midterm · Draft"
level: Intermediate
estimatedTime: "18 min read + graph & 4 practice problems"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "Hook: How can a controller estimate sin x using only additions and multiplications?"
  - "Study flow: Question → real graph → intuition → conditions → formula → takeaway → worked example → 4 collapsible practice problems."
  - "Course scope: 040283112 Engineering Mathematics II (2/2569), Post-Midterm (Week 13). Separate from Mathematics I."
equations:
  - name: "Taylor Polynomial Approximation"
    latex: 'P_n(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!} (x - a)^k'
    summary: "Matches the function's value and first n derivatives at center a to build a local polynomial model."
    conditions:
      - "Use angles in radians for trig Taylor series; check interval of convergence"
    variables:
      - symbol: 'a'
        name: "Expansion center"
        unit: '\text{real}'
        description: "Approximation is most accurate near x = a."
        connections: "Maclaurin series sets a = 0."
      - symbol: 'n'
        name: "Polynomial degree"
        unit: '\text{integer} \ge 0'
        description: "Higher degree widens the close-fit region."
        connections: "Always track remaining truncation error."
keyConcepts:
  - title: "Practice 1"
    content: "Find P₂ for exp(x) at zero."
    solution: "All derivatives at zero equal 1. Hence 1+x+x²/2."
  - title: "Practice 2"
    content: "Find the radius of Σ (x−2)ⁿ/3ⁿ for n ≥ 0."
    solution: "Require |x−2| < 3, so R = 3. Both endpoints give terms of magnitude 1 and fail."
  - title: "Practice 3"
    content: "Estimate cos(0.1) to second order about 0."
    solution: "Use 1−x²/2 to get 1−0.005 = 0.995."
  - title: "Practice 4"
    content: "Find the interval for Σ xⁿ/n², n ≥ 1."
    solution: "The radius is 1 by the ratio test. At both endpoints absolute values give a p-series with p = 2. Include both ends, [−1,1]."
---

> [!NOTE]
> **Draft · 040283112 Engineering Mathematics II** (Post-Midterm (08–15), Week 13). This subject is separate from Mathematics I. Start from the question and graph above, read the reasoning before formulas, and open each practice solution only when ready.

## 1. Opening Question

> How can a controller estimate sin x using only additions and multiplications?

## 2. Intuition & Concepts

1. A Taylor polynomial matches a function at a chosen center a. Matching the first derivative aligns the slope. Matching the next derivative adjusts curvature.
2. Differentiating (x−a)ᵏ exactly k times gives k!. Dividing by that factorial makes the coefficient reproduce the required derivative. Centering at zero gives a Maclaurin polynomial.
3. A power series converges absolutely inside its radius and diverges outside. Test both endpoints separately. A Taylor series represents its function where the remainder tends to zero.

## 3. Graph Guide

Inspect **Graph 13** in the visual panel above:

- Compare sin x, x and x−x³/6 near zero. Angles are in radians.

## 4. Principles & Conditions

- For Σ xⁿ/n starting at n = 1, the absolute ratio tends to |x| for x ≠ 0. At 0 every term vanishes. At 1 we get the harmonic series and at −1 an alternating series. The interval is [−1,1).
- If the magnitude of derivative n+1 is bounded by M between a and x, the degree n error is at most M|x−a|ⁿ⁺¹/(n+1)!.

## 5. Key Formula

```text
Pₙ(x) = Σ f⁽ᵏ⁾(a) (x−a)ᵏ / k!     (k = 0,…,n)
```

## 6. Answer to the Opening Question (Takeaway)

> [!TIP]
> For a small angle in radians, compute x² once, multiply by x and subtract one sixth of the result from x. The error bound tells you whether this is accurate enough for the application.

## 7. Worked Example

**Example:** Estimate sin(0.2) with a cubic and bound the error.

1. At zero the successive values of sin and its derivatives are 0, 1, 0, −1, 0. Thus P₃ = P₄ = x−x³/6.
2. Substitute 0.2 to obtain 0.2−0.008/6 ≈ 0.1986667.
3. The fifth derivative is cos x, bounded in magnitude by 1. Before rounding, error ≤ 0.2⁵/120 ≈ 0.00000267.

## 8. Practice Problems

Try all **4 practice problems** in **Core Concepts & Worked Examples** below. Each card keeps its **Worked solution** collapsed until you click to open it.

## Further Reading

- [OpenStax Calculus 2](https://drive.google.com/file/d/1wuUMA22VuIJsbsVckWjdo_ujAuYf0ZkG/view)
- [Course Syllabus · 040283112](https://drive.google.com/file/d/1bTzEoDgSD4XxnyyGMinoJlm_y5f2cPsy/view)
