---
id: equilibrium-fe-c-diagrams
title: "Phase Diagrams and Iron Carbon (Draft)"
subtitle: "If a metal contains 40% of element B, does it contain 40% of phase β?"
tag: "Week 3 · Draft"
level: Intermediate
estimatedTime: "20 min read + diagram & 4 practice problems"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "Hook question: If a metal contains 40% of element B, does it contain 40% of phase β?"
  - "Study flow: Opening question → step-by-step concepts → Diagram 03 → formula & hypothetical worked example → 4 collapsible practice problems."
  - "Draft notice: All numerical examples and practice values are hypothetical exercises for learning only."
equations:
  - name: "Lever Rule (Two-Phase Mass Fraction)"
    latex: 'w_\alpha = \frac{C_\beta - C_0}{C_\beta - C_\alpha}, \qquad w_\beta = 1 - w_\alpha'
    summary: "Determines the mass fraction of each equilibrium phase along a horizontal tie line."
    conditions:
      - "Valid inside a two-phase region at equilibrium temperature T"
    variables:
      - symbol: 'w_\alpha, w_\beta'
        name: "Phase mass fractions"
        unit: '\text{dimensionless}'
        description: "Fraction of total mass in each phase (0 to 1)."
        connections: "Always satisfies w_α + w_β = 1."
      - symbol: 'C_0'
        name: "Overall composition"
        unit: '\text{wt\%}'
        description: "Given bulk composition of the alloy."
        connections: "Must lie between C_α and C_β."
      - symbol: 'C_\alpha, C_\beta'
        name: "Tie-line endpoint compositions"
        unit: '\text{wt\%}'
        description: "Compositions where the tie line intersects the phase boundaries."
        connections: "Read directly at the chosen temperature."
keyConcepts:
  - title: "Practice 1 (Hypothetical)"
    content: "Is pearlite a single phase?"
    solution: "It is a microconstituent containing ferrite and cementite. Both are phases."
  - title: "Practice 2 (Hypothetical)"
    content: "Keep the endpoints but use C₀ = 50. Find wβ."
    solution: "Use the left arm (50 − 20)/60 = 0.50. The midpoint gives equal masses."
  - title: "Practice 3 (Hypothetical)"
    content: "Why is C₀ = 90 invalid for this tie line?"
    solution: "It lies outside 20–80. A negative fraction signals the wrong phase field or temperature."
  - title: "Practice 4 (Hypothetical)"
    content: "Just above 727 °C take Cα = 0.022, Cγ = 0.76 and C₀ = 0.40 wt% C. Estimate pearlite after slow cooling through the reaction."
    solution: "The γ fraction is (0.40 − 0.022)/(0.76 − 0.022) ≈ 0.512. This γ transforms into about 51.2% pearlite by mass."
---

> [!NOTE]
> **Draft Content · Hypothetical Examples:** Aligned with syllabus **010243110 Materials and Manufacturing Technology** (Week 3 · Draft). All numerical examples and practice problems below are **hypothetical** learning exercises, not measured test data or official exam questions.

## 1. Opening Question

> If a metal contains 40% of element B, does it contain 40% of phase β?

## 2. Step-by-Step Foundations

1. Composition tells how much of each element is present. A phase is a region with a distinct structure and properties. Ice and liquid water have the same composition but different phases. A binary diagram describes two components.
2. Find overall composition C₀ along the horizontal axis and temperature vertically. Read the field at their intersection. In a two-phase field draw a horizontal tie line. Its ends give the compositions of the two phases at that temperature.
3. The lever rule uses the opposite arm. If the overall point sits near α, more α is needed. With a weight-percent axis the result is a mass fraction. Both fractions must add to one.

## 3. Figure Guide

Refer to **Diagram 03** in the visual panel above:

- A horizontal slice through a model α + β region. Endpoints are compositions, coloured lengths are lever arms. This is a binary example.

## 4. Deeper Notes & Practical Cautions

- In Fe–Fe₃C, ferrite α is BCC and dissolves little carbon. Austenite γ is FCC and dissolves more. Cementite Fe₃C is hard and brittle. Near 727 °C at 0.76 wt% C, slowly cooled γ forms layers of α and Fe₃C called pearlite.
- This eutectoid reaction starts with a solid. The eutectic near 4.3 wt% C and 1,147 °C starts with liquid. Below the eutectoid composition ferrite can form before pearlite. Above it, cementite can form first in steel. Rapid cooling needs time information too.

## 5. Key Formula

```text
wα = (Cβ − C₀)/(Cβ − Cα)     •     wβ = 1 − wα
```

## 6. Worked Example (Hypothetical)

**Problem (hypothetical):** For an alloy weighing 3 kg, read Cα = 20, C₀ = 40 and Cβ = 80 wt% B. Find the mass of each phase.

1. The full span is 80 − 20 = 60 percentage points. The arm opposite α is 80 − 40 = 40.
2. wα = 40/60 = 2/3 and wβ = 1/3. Multiply by 3 kg to obtain 2 kg of α and 1 kg of β.
3. Check the B mass. 2(0.20) + 1(0.80) = 1.2 kg, exactly 40% of 3 kg.

## 7. Practice Problems

Try all **4 practice problems** in the **Core Concepts & Worked Examples** section below. Each card has a collapsible **Worked solution** so you can check your answer at your own pace.

## Reference Textbooks (Text Only)

- Callister & Rethwisch · 10e · 9; Iowa State · Fe–Fe₃C
