---
id: convergence-tests
title: "Choosing a convergence test (Draft)"
subtitle: "If every new term becomes tiny, why can the sum still grow forever?"
tag: "Week 12 · Post-Midterm · Draft"
level: Intermediate
estimatedTime: "18 min read + graph & 4 practice problems"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "Hook: If every new term becomes tiny, why can the sum still grow forever?"
  - "Study flow: Question → real graph → intuition → conditions → formula → takeaway → worked example → 4 collapsible practice problems."
  - "Course scope: 040283112 Engineering Mathematics II (2/2569), Post-Midterm (Week 12). Separate from Mathematics I."
equations:
  - name: "Ratio Test Limit"
    latex: 'L = \lim_{n \to \infty} \left|\frac{a_{n+1}}{a_n}\right|'
    summary: "Compares consecutive term magnitudes: converges absolutely if L < 1, diverges if L > 1."
    conditions:
      - "L = 1 is inconclusive — switch to comparison, p-series, or integral test"
    variables:
      - symbol: 'L'
        name: "Asymptotic term ratio"
        unit: '\text{real} \ge 0'
        description: "Long-run shrinkage factor between terms."
        connections: "Shrinking terms alone (aₙ → 0) do not guarantee convergence."
keyConcepts:
  - title: "Practice 1"
    content: "Does Σ n/(n+1) converge?"
    solution: "The term tends to 1, so the series diverges immediately."
  - title: "Practice 2"
    content: "Test Σ 1/(n²+1) for n ≥ 1."
    solution: "Each term is positive and less than 1/n². The p = 2 comparison proves convergence."
  - title: "Practice 3"
    content: "Test Σ 3ⁿ/n!."
    solution: "The ratio is 3/(n+1) → 0. This is absolute convergence."
  - title: "Practice 4"
    content: "Why does L = 1 need another test?"
    solution: "Both 1/n and 1/n² have limiting ratio 1, yet one series diverges and the other converges."
---

> [!NOTE]
> **Draft · 040283112 Engineering Mathematics II** (Post-Midterm (08–15), Week 12). This subject is separate from Mathematics I. Start from the question and graph above, read the reasoning before formulas, and open each practice solution only when ready.

## 1. Opening Question

> If every new term becomes tiny, why can the sum still grow forever?

## 2. Intuition & Concepts

1. A convergent series requires aₙ → 0 because aₙ = Sₙ−Sₙ₋₁. This is the first check. A zero limit leaves more work.
2. Group the harmonic terms into blocks of denominators 2, then 3–4, then 5–8, and so on. Each block ending at 2ᵏ has 2ᵏ⁻¹ terms of size at least 1/2ᵏ.
3. Each block adds at least 1/2. Infinitely many such blocks force divergence. The p-series Σ 1/nᵖ converges exactly when p > 1.

## 3. Graph Guide

Inspect **Graph 12** in the visual panel above:

- Blocks double in length. The shaded lower rectangles have equal area 1/2.

## 4. Principles & Conditions

- For positive terms compare with a known series. An upper bound by a convergent series proves convergence. A lower bound by a divergent one proves divergence.
- For factorials or exponentials, use the ratio test on absolute values. L < 1 gives absolute convergence, L > 1 gives divergence and L = 1 is inconclusive.

## 5. Key Formula

```text
L = lim |aₙ₊₁ / aₙ|      (n → ∞)
```

## 6. Answer to the Opening Question (Takeaway)

> [!TIP]
> Even a tiny term can matter when enough such terms are grouped together. The harmonic series adds at least half a unit in every complete doubling block.

## 7. Worked Example

**Example:** Classify 1−1/2+1/3−1/4+⋯.

1. The magnitudes 1/n decrease to zero and the signs alternate. The alternating series test gives convergence.
2. Take absolute values. This gives the harmonic series, which diverges by the block argument.
3. Convergence depends on cancellation, so it is conditional. After n terms the absolute error is at most 1/(n+1).

## 8. Practice Problems

Try all **4 practice problems** in **Core Concepts & Worked Examples** below. Each card keeps its **Worked solution** collapsed until you click to open it.

## Further Reading

- [OpenStax Calculus 2](https://drive.google.com/file/d/1wuUMA22VuIJsbsVckWjdo_ujAuYf0ZkG/view)
- [Course Syllabus · 040283112](https://drive.google.com/file/d/1bTzEoDgSD4XxnyyGMinoJlm_y5f2cPsy/view)
