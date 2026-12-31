---
id: bulk-metal-forming
title: "Bulk Metal Forming (Draft)"
subtitle: "If a bar becomes thinner without producing chips, where does the material go?"
tag: "Week 12 · Draft"
level: Intermediate
estimatedTime: "18 min read + diagram & 4 practice problems"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "Hook question: If a bar becomes thinner without producing chips, where does the material go?"
  - "Study flow: Opening question → step-by-step concepts → Diagram 11 → formula & hypothetical worked example → 4 collapsible practice problems."
  - "Draft notice: All numerical examples and practice values are hypothetical exercises for learning only."
equations:
  - name: "Volume Constancy & Area Reduction"
    latex: 'A_0 L_0 \approx A_1 L_1, \qquad r = \frac{A_0 - A_1}{A_0}'
    summary: "Estimates final length and fractional reduction during plastic bulk forming of dense metals."
    conditions:
      - "Negligible elastic volume change and no porosity/flash loss"
    variables:
      - symbol: 'A_0, A_1'
        name: "Initial & final cross-section"
        unit: '\text{mm}^2'
        description: "Area before and after rolling, extrusion, or drawing."
        connections: "Halving area roughly doubles length."
      - symbol: 'L_0, L_1'
        name: "Initial & final length"
        unit: '\text{mm}'
        description: "Workpiece length."
        connections: "Conserves approximate metal volume."
      - symbol: 'r'
        name: "Area reduction ratio"
        unit: '\text{dimensionless or \%}'
        description: "Fractional decrease in cross-sectional area."
        connections: "Larger r requires higher forming load and strain."
keyConcepts:
  - title: "Practice 1 (Hypothetical)"
    content: "Choose a process for a long aluminium rail with a constant complex profile."
    solution: "Extrusion gives the die profile along the length."
  - title: "Practice 2 (Hypothetical)"
    content: "What if area halves with no loss?"
    solution: "A₀/A₁ = 2, so L₁ = 2L₀."
  - title: "Practice 3 (Hypothetical)"
    content: "Diameter drops from 10 to 8 mm. Find area reduction."
    solution: "1 − (8/10)² = 0.36, or 36%. The circle factor cancels."
  - title: "Practice 4 (Hypothetical)"
    content: "Two passes each reduce the current area by 20%. Find total reduction."
    solution: "Remaining share = 0.8 × 0.8 = 0.64. Total reduction = 36%."
---

> [!NOTE]
> **Draft Content · Hypothetical Examples:** Aligned with syllabus **010243110 Materials and Manufacturing Technology** (Week 12 · Draft). All numerical examples and practice problems below are **hypothetical** learning exercises, not measured test data or official exam questions.

## 1. Opening Question

> If a bar becomes thinner without producing chips, where does the material go?

## 2. Step-by-Step Foundations

1. Forming changes solid metal by permanent deformation. For dense metal with negligible loss and nearly constant density, volume stays almost constant. Reducing the cross-section increases length unless material also spreads sideways.
2. Rolling squeezes stock between rolls. Forging compresses it between tools. Extrusion pushes stock through an opening to make a continuous profile. Drawing pulls a rod or wire through a die.
3. Cold working builds strength by strain hardening but leaves less ductility. In hot working, recovery and recrystallisation can soften the metal during deformation. Hot and cold depend on material response, not a fixed room temperature.

## 3. Figure Guide

Refer to **Diagram 11** in the visual panel above:

- The same shaded volume extends farther as the section shrinks. Compare the two cross-sectional areas before using the length formula.

## 4. Deeper Notes & Practical Cautions

- Friction can grip stock in rolling. In compression it can restrain the ends and create a bulging middle called barreling. Too much reduction in a pass can cause cracking. Track force, surface quality and shape together.
- Reduction uses area for wire and often thickness for sheet rolling. For a round wire, area scales with diameter squared. A 20% reduction in diameter removes more than 20% of the original area.

## 5. Key Formula

```text
A₀L₀ ≈ A₁L₁     •     r = (A₀ − A₁)/A₀
```

## 6. Worked Example (Hypothetical)

**Problem (hypothetical):** A 200 mm rod is drawn from 50 to 40 mm². Find final length and reduction.

1. Initial volume = 50 × 200 = 10,000 mm³.
2. Divide by final area. L₁ = 10,000/40 = 250 mm.
3. Area reduction = (50 − 40)/50 = 20%. Length increased by 50/200 = 25%, since the denominators differ.

## 7. Practice Problems

Try all **4 practice problems** in the **Core Concepts & Worked Examples** section below. Each card has a collapsible **Worked solution** so you can check your answer at your own pace.

## Reference Textbooks (Text Only)

- Kalpakjian & Schmid · 7e SI · 13–15
