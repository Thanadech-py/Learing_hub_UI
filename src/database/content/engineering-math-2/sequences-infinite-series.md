---
id: sequences-infinite-series
title: "Sequences and infinite series (Draft)"
subtitle: "A robot moves half the remaining distance at every step. Where does it end up?"
tag: "Week 11 · Post-Midterm · Draft"
level: Beginner
estimatedTime: "18 min read + graph & 4 practice problems"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "Hook: A robot moves half the remaining distance at every step. Where does it end up?"
  - "Study flow: Question → real graph → intuition → conditions → formula → takeaway → worked example → 4 collapsible practice problems."
  - "Course scope: 040283112 Engineering Mathematics II (2/2569), Post-Midterm (Week 11). Separate from Mathematics I."
equations:
  - name: "Partial Sums & Geometric Series Limit"
    latex: 'S_n = a_1 + \cdots + a_n, \qquad S_\infty = \frac{a_1}{1 - r} \quad (|r| < 1)'
    summary: "An infinite series converges only if its sequence of partial sums Sₙ settles to a finite number."
    conditions:
      - "Geometric closed form requires |r| < 1 strictly"
    variables:
      - symbol: 'S_n'
        name: "nth partial sum"
        unit: '\text{sum}'
        description: "Total accumulated value after n terms."
        connections: "Limit of Sₙ defines convergence of the series."
      - symbol: 'a_1, r'
        name: "First term & common ratio"
        unit: '\text{real}'
        description: "Each step multiplies the previous step by r."
        connections: "If |r| ≥ 1, terms do not shrink to 0."
keyConcepts:
  - title: "Practice 1"
    content: "Find the limit of n/(n+1)."
    solution: "Divide by n to get 1/(1+1/n) → 1."
  - title: "Practice 2"
    content: "Sum 3+1+1/3+⋯."
    solution: "The ratio is 1/3. The sum is 3/(1−1/3) = 9/2."
  - title: "Practice 3"
    content: "Does 1−1+1−1+⋯ converge in the usual sense?"
    solution: "The partial sums alternate between 1 and 0, so there is no common limit."
  - title: "Practice 4"
    content: "Sum 1/[n(n+1)] over n ≥ 1."
    solution: "Write 1/n−1/(n+1). Cancellation gives Sₙ = 1−1/(n+1) → 1."
---

> [!NOTE]
> **Draft · 040283112 Engineering Mathematics II** (Post-Midterm (08–15), Week 11). This subject is separate from Mathematics I. Start from the question and graph above, read the reasoning before formulas, and open each practice solution only when ready.

## 1. Opening Question

> A robot moves half the remaining distance at every step. Where does it end up?

## 2. Intuition & Concepts

1. The sequence aₙ records the size of each step. Starting one metre away gives 1/2, 1/4, 1/8 and so on. These step lengths approach zero.
2. The partial sum Sₙ records the distance covered after n steps. Here the totals are 1/2, 3/4 and 7/8. An infinite series converges when these totals have a finite limit.
3. Each remaining gap is half the previous gap. After n moves the gap is (1/2)ⁿ metres. It tends to zero even though no finite step closes it.

## 3. Graph Guide

Inspect **Graph 11** in the visual panel above:

- Step sizes decrease while the accumulated distance rises toward 1 m.

## 4. Principles & Conditions

- In a geometric sequence each term equals the previous one times r. Subtract rSₙ from Sₙ. The middle terms cancel, leaving the first term minus the next omitted term.
- For first term a and r ≠ 1, Sₙ = a(1−rⁿ)/(1−r). Passing to the limit drops rⁿ only when the ratio has magnitude below 1.

## 5. Key Formula

```text
Sₙ = a₁ + ⋯ + aₙ     •     S∞ = a₁/(1−r)    (|r| < 1)
```

## 6. Answer to the Opening Question (Takeaway)

> [!TIP]
> The steps shrink to zero while the distance traveled tends to one metre. The limit of the terms and the limit of their partial sums answer different questions.

## 7. Worked Example

**Example:** How many moves put the robot less than 1 cm from the target?

1. Work in metres. We need 2⁻ⁿ < 0.01, or equivalently 2ⁿ > 100.
2. Since 2⁶ = 64 and 2⁷ = 128, the first successful step is number 7.
3. At step 7 the gap is 1/128 m, about 7.81 mm. The distance covered is 127/128 m.

## 8. Practice Problems

Try all **4 practice problems** in **Core Concepts & Worked Examples** below. Each card keeps its **Worked solution** collapsed until you click to open it.

## Further Reading

- [OpenStax Calculus 2](https://drive.google.com/file/d/1wuUMA22VuIJsbsVckWjdo_ujAuYf0ZkG/view)
- [Course Syllabus · 040283112](https://drive.google.com/file/d/1bTzEoDgSD4XxnyyGMinoJlm_y5f2cPsy/view)
