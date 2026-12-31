---
id: sheet-metal-forming
title: "Sheet Metal Forming (Draft)"
subtitle: "Why does a bracket open slightly after the bending tool releases it?"
tag: "Week 13 · Draft"
level: Intermediate
estimatedTime: "18 min read + diagram & 4 practice problems"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "Hook question: Why does a bracket open slightly after the bending tool releases it?"
  - "Study flow: Opening question → step-by-step concepts → Diagram 12 → formula & hypothetical worked example → 4 collapsible practice problems."
  - "Draft notice: All numerical examples and practice values are hypothetical exercises for learning only."
equations:
  - name: "Sheet Metal Bend Allowance (BA)"
    latex: '\text{BA} = \theta_{\text{rad}}\,(R + K\,t)'
    summary: "Computes the flat arc length along the shifted neutral axis inside a sheet-metal bend."
    conditions:
      - "Angle θ must be converted to radians before multiplying"
    variables:
      - symbol: '\text{BA}'
        name: "Bend allowance"
        unit: '\text{mm}'
        description: "Flat material consumed by the curved bend zone."
        connections: "Add to straight leg lengths to estimate flat pattern."
      - symbol: '\theta_{\text{rad}}'
        name: "Bend angle in radians"
        unit: '\text{rad}'
        description: "Included bend angle (e.g., 90° = π/2 rad)."
        connections: "Degree errors distort flat length badly."
      - symbol: 'R, K, t'
        name: "Inside radius, K-factor, thickness"
        unit: '\text{mm, –, mm}'
        description: "Inside bend radius R, neutral-axis shift factor K, sheet thickness t."
        connections: "K locates the neutral axis at K·t from the inside surface."
keyConcepts:
  - title: "Practice 1 (Hypothetical)"
    content: "You keep the punched disc. Name the operation."
    solution: "Blanking. The disc itself is the useful blank."
  - title: "Practice 2 (Hypothetical)"
    content: "What if the bend sweeps only 45°?"
    solution: "With the same neutral radius the arc halves to about 2.98 mm."
  - title: "Practice 3 (Hypothetical)"
    content: "A cup flange wrinkles. What should be examined?"
    solution: "Check blank-holder restraint and uneven material flow. Excessive correction could lead to tearing."
  - title: "Practice 4 (Hypothetical)"
    content: "A trial bend gives BA = 6.28 mm with the original angle, R and t. Estimate K."
    solution: "K = (6.28/1.5708 − 3)/2 ≈ 0.50. This estimate applies to the tested conditions."
---

> [!NOTE]
> **Draft Content · Hypothetical Examples:** Aligned with syllabus **010243110 Materials and Manufacturing Technology** (Week 13 · Draft). All numerical examples and practice problems below are **hypothetical** learning exercises, not measured test data or official exam questions.

## 1. Opening Question

> Why does a bracket open slightly after the bending tool releases it?

## 2. Step-by-Step Foundations

1. Sheet has a small thickness t compared with its width. Shearing separates it along an edge. In blanking the cut-out piece is the product. In piercing the sheet with the new hole is the product.
2. Bending stretches the outside and compresses the inside. Between them lies a neutral layer whose length barely changes. When the tool releases, elastic strain recovers. This springback usually opens the included angle.
3. Deep drawing pulls sheet into a cup. A blank holder controls inward flow. Too little restraint encourages wrinkles. Excessive restraint can thin the wall and cause tearing.

## 3. Figure Guide

Refer to **Diagram 12** in the visual panel above:

- The dashed arc follows the neutral layer. Measure straight lengths only up to the tangent points.

## 4. Deeper Notes & Practical Cautions

- Bend allowance BA is the developed length along the curved neutral layer. R is the inner radius. The empirical K-factor places the neutral layer Kt from the inside. Determine K for the material and tooling.
- Convert the angle swept by the bend from degrees to radians by multiplying by π/180. Add the arc to straight tangent lengths. Outside flange dimensions require a separate geometric conversion.

## 5. Key Formula

```text
BA = θ(rad) × (R + Kt)
```

## 6. Worked Example (Hypothetical)

**Problem (hypothetical):** A 90° bend has R = 3 mm, t = 2 mm and assumed K = 0.4. Straight tangents are 30 and 40 mm. Find flat length.

1. Neutral radius = 3 + 0.4 × 2 = 3.8 mm.
2. Angle = π/2 rad. Arc = 1.5708 × 3.8 ≈ 5.97 mm.
3. Flat length = 30 + 5.97 + 40 = 75.97 mm. Verify with a trial bend because K is assumed.

## 7. Practice Problems

Try all **4 practice problems** in the **Core Concepts & Worked Examples** section below. Each card has a collapsible **Worked solution** so you can check your answer at your own pace.

## Reference Textbooks (Text Only)

- Kalpakjian & Schmid · 7e SI · 16
