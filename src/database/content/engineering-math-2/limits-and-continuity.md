---
id: limits-and-continuity
title: "Limits and continuity (Draft)"
subtitle: "If two routes give the same reading, can a third disagree?"
tag: "Week 2 · Midterm · Draft"
level: Intermediate
estimatedTime: "18 min read + graph & 4 practice problems"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "Hook: If two routes give the same reading, can a third disagree?"
  - "Study flow: Question → real graph → intuition → conditions → formula → takeaway → worked example → 4 collapsible practice problems."
  - "Course scope: 040283112 Engineering Mathematics II (2/2569), Midterm (Week 2). Separate from Mathematics I."
equations:
  - name: "Squeeze Bound for Multivariable Limits"
    latex: '0 \le |f(x,y) - L| \le C r^p \quad (p > 0, C > 0) \implies f \to L'
    summary: "If distance from L shrinks to 0 along every direction around the point, the limit exists and equals L."
    conditions:
      - "Must hold for ALL paths simultaneously (two matching paths never prove existence)"
    variables:
      - symbol: 'r'
        name: "Radial distance from limit point"
        unit: '\text{length}'
        description: "r = √((x−a)² + (y−b)²) → 0."
        connections: "Controls all approach angles at once."
      - symbol: 'C, p'
        name: "Positive bound constants"
        unit: '\text{real} > 0'
        description: "Fixed positive constants independent of path."
        connections: "p > 0 forces C rᵖ → 0 as r → 0."
keyConcepts:
  - title: "Practice 1"
    content: "Evaluate (x²+y)/(x+y) as (x,y) approaches (2,1)."
    solution: "The denominator tends to 3, so substitute to get (4+1)/3 = 5/3."
  - title: "Practice 2"
    content: "Can any choice at the origin repair xy/(x²+y²)?"
    solution: "No. On y = x the ratio is x²/(2x²) = 1/2, while y = 0 gives 0. No common limit exists."
  - title: "Practice 3"
    content: "Bound x³/(x²+y²) near the origin."
    solution: "Factor out x. The absolute value is at most |x|, which tends to zero."
  - title: "Practice 4"
    content: "Try y = mx and y = x² for x²y/(x⁴+y²) at the origin."
    solution: "Each nonzero slope gives mx/(x²+m²) → 0. Both axes give 0. The parabola gives 1/2, so the limit fails."
---

> [!NOTE]
> **Draft · 040283112 Engineering Mathematics II** (Pre-Midterm (01–07), Week 2). This subject is separate from Mathematics I. Start from the question and graph above, read the reasoning before formulas, and open each practice solution only when ready.

## 1. Opening Question

> If two routes give the same reading, can a third disagree?

## 2. Intuition & Concepts

1. A limit describes readings near the target. The sensor at the target may even be missing. In the plane there are infinitely many straight and curved approaches.
2. A single limit L requires every sufficiently close allowed point to give a value close to L. Two conflicting paths disprove it. Matching paths alone cannot prove it.
3. To establish a limit, try a bound that covers all directions. A function is continuous when the point value exists, the limit exists and they agree.

## 3. Graph Guide

Inspect **Graph 02** in the visual panel above:

- For f = xy/(x²+y²), the axes give 0. The diagonal y = x gives 1/2 all the way in.

## 4. Principles & Conditions

- Start with substitution where the expression is continuous. A result of 0/0 leaves the question open. Compare paths if numerator and denominator shrink at similar rates.
- For a proof, measure distance r from the origin. Since |x| ≤ r and |y| ≤ r, a leftover power of r can force the error down to zero.

## 5. Key Formula

```text
0 ≤ |f − L| ≤ C rᵖ    (p > 0, C > 0)    ⇒    f → L
```

## 6. Answer to the Opening Question (Takeaway)

> [!TIP]
> Both axes give zero for xy/(x²+y²), yet the diagonal gives 1/2. A single conflicting path rules out a common limit. For existence, find an estimate that works in every direction.

## 7. Worked Example

**Example:** Set g = x²y/(x²+y²) away from the origin. Which value g(0,0) makes g continuous?

1. Factor out y. The ratio x²/(x²+y²) lies between 0 and 1 because the denominator includes another square.
2. Thus |g| ≤ |y| ≤ √(x²+y²). This bound works even if the path curves or spirals.
3. The distance tends to zero, so the squeeze theorem gives limit 0. Set g(0,0) = 0 to match it.

## 8. Practice Problems

Try all **4 practice problems** in **Core Concepts & Worked Examples** below. Each card keeps its **Worked solution** collapsed until you click to open it.

## Further Reading

- [Week 2](https://drive.google.com/file/d/17xShd1aCtzuwvJQZQD7cb2GvFWIsucVv/view)
- [OpenStax Calculus 3](https://drive.google.com/file/d/17qksTC2n8jkPwpwabWDa2tKt1iW2XHwX/view)
- [Course Syllabus · 040283112](https://drive.google.com/file/d/1bTzEoDgSD4XxnyyGMinoJlm_y5f2cPsy/view)
