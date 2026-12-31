---
id: heat-treatment-nonferrous
title: "Heat Treatment and Nonferrous Alloys (Draft)"
subtitle: "Can two gears of identical chemistry have different hardness?"
tag: "Week 5 · Draft"
level: Intermediate
estimatedTime: "20 min read + diagram & 4 practice problems"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "Hook question: Can two gears of identical chemistry have different hardness?"
  - "Study flow: Opening question → step-by-step concepts → Diagram 05 → formula & hypothetical worked example → 4 collapsible practice problems."
  - "Draft notice: All numerical examples and practice values are hypothetical exercises for learning only."
equations:
  - name: "Mass–Density Relation"
    latex: 'm = \rho V'
    summary: "Estimates component mass when comparing steel with lighter nonferrous alloys such as Al or Ti."
    conditions:
      - "Uniform density across the solid volume"
    variables:
      - symbol: 'm'
        name: "Mass"
        unit: '\text{g or kg}'
        description: "Part mass."
        connections: "Directly proportional to density for fixed volume."
      - symbol: '\rho'
        name: "Density"
        unit: '\text{g/cm}^3'
        description: "Mass per unit volume."
        connections: "Lower ρ cuts moving-part inertia in robotics."
      - symbol: 'V'
        name: "Volume"
        unit: '\text{cm}^3'
        description: "Solid part volume."
        connections: "Fixed when comparing equal-geometry parts."
keyConcepts:
  - title: "Practice 1 (Hypothetical)"
    content: "What follows quenching to reduce brittleness in hardened steel?"
    solution: "Tempering allows structural changes that improve toughness. Confirm the resulting hardness."
  - title: "Practice 2 (Hypothetical)"
    content: "Choose a conductor and a hot turbine material family."
    solution: "High-conductivity copper for the first and a nickel superalloy for hot strength in the second."
  - title: "Practice 3 (Hypothetical)"
    content: "If aluminium needs 150 cm³, how much mass is saved?"
    solution: "150 × 2.7 = 405 g. Relative to 780 g the saving is 375 g, about 48.1%."
  - title: "Practice 4 (Hypothetical)"
    content: "Why can the centre of a thick quenched shaft remain softer?"
    solution: "Heat must travel to the surface. Slower core cooling can allow diffusion before martensite forms. Check hardenability and section size."
---

> [!NOTE]
> **Draft Content · Hypothetical Examples:** Aligned with syllabus **010243110 Materials and Manufacturing Technology** (Week 5 · Draft). All numerical examples and practice problems below are **hypothetical** learning exercises, not measured test data or official exam questions.

## 1. Opening Question

> Can two gears of identical chemistry have different hardness?

## 2. Step-by-Step Foundations

1. Heat treatment changes the internal arrangement through heating, holding and cooling. In suitable steels heating forms austenite. Slow cooling gives carbon time to diffuse, meaning atoms move between sites.
2. Full annealing usually cools slowly in the furnace to soften steel. Normalising cools in air and often gives finer pearlite. Sufficiently rapid quenching can form hard martensite by a change in crystal shape without long-range diffusion.
3. As-quenched steel can be brittle. Tempering reheats below the lower critical temperature to improve toughness, usually sacrificing some hardness. Thick parts cool more slowly at their core.

## 3. Figure Guide

Refer to **Diagram 05** in the visual panel above:

- Compare how steeply temperature falls. These conceptual paths are for reasoning about time, not furnace settings.

## 4. Deeper Notes & Practical Cautions

- Aluminium alloys offer low density for moving arms. Copper alloys suit conductors and heat paths. Titanium alloys combine high strength per mass with corrosion resistance. Nickel superalloys retain strength at high temperature.
- Some aluminium alloys strengthen by ageing. Fine precipitates obstruct slip after a solution treatment and quench. This mechanism differs from martensite formation in steel. Always compare the grade and treatment condition together.

## 5. Key Formula

```text
m = ρV     •     ρ [g/cm³] × V [cm³] = m [g]
```

## 6. Worked Example (Hypothetical)

**Problem (hypothetical):** A robot link occupies 100 cm³. Compare steel and aluminium using illustrative densities 7.8 and 2.7 g/cm³.

1. Mass is density ρ times volume V. Steel gives 7.8 × 100 = 780 g.
2. Aluminium gives 270 g. The saving is 510 g, or 510/780 × 100 ≈ 65.4%.
3. Geometry was fixed. Check deflection, strength and joint loads before treating the parts as interchangeable.

## 7. Practice Problems

Try all **4 practice problems** in the **Core Concepts & Worked Examples** section below. Each card has a collapsible **Worked solution** so you can check your answer at your own pace.

## Reference Textbooks (Text Only)

- Askeland et al. · 13, 14
