---
id: ndt-and-corrosion
title: "Inspection and Corrosion (Draft)"
subtitle: "Can a smooth-looking shaft hide a crack beneath the surface?"
tag: "Week 6 · Draft"
level: Intermediate
estimatedTime: "18 min read + diagram & 4 practice problems"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "Hook question: Can a smooth-looking shaft hide a crack beneath the surface?"
  - "Study flow: Opening question → step-by-step concepts → Diagram 06 → formula & hypothetical worked example → 4 collapsible practice problems."
  - "Draft notice: All numerical examples and practice values are hypothetical exercises for learning only."
equations:
  - name: "Ultrasonic Pulse–Echo Depth"
    latex: 'd = \frac{v\,t}{2}'
    summary: "Converts measured round-trip echo travel time into one-way flaw depth inside a solid part."
    conditions:
      - "Single straight-beam pulse-echo path with known sound speed v"
    variables:
      - symbol: 'd'
        name: "Flaw depth"
        unit: '\text{mm or m}'
        description: "One-way distance from entry surface to reflector."
        connections: "Divided by 2 because the pulse travels down and back."
      - symbol: 'v'
        name: "Sound velocity"
        unit: '\text{m/s}'
        description: "Wave speed in the inspected material."
        connections: "Depends on material and wave mode."
      - symbol: 't'
        name: "Round-trip time"
        unit: '\text{s or }\mu\text{s}'
        description: "Elapsed time between transmit and echo."
        connections: "Convert 1 μs = 10⁻⁶ s before multiplying."
keyConcepts:
  - title: "Practice 1 (Hypothetical)"
    content: "Pick PT or MT for an open crack in smooth aluminium."
    solution: "PT can enter the opening. Aluminium lacks the ferromagnetic response required by MT."
  - title: "Practice 2 (Hypothetical)"
    content: "At the same speed what does a 10 μs echo imply?"
    solution: "Half the time gives half the depth, 29.5 mm, under the same path assumptions."
  - title: "Practice 3 (Hypothetical)"
    content: "Does a clean PT result exclude a buried pore?"
    solution: "No. Liquid cannot reach a sealed pore. Evaluate RT or UT for that geometry."
  - title: "Practice 4 (Hypothetical)"
    content: "Why is a small active metal fastener on a large noble panel risky when wet?"
    solution: "A small anode coupled to a large cathode can have high anodic current density. Electrical isolation and drainage reduce coupling."
---

> [!NOTE]
> **Draft Content · Hypothetical Examples:** Aligned with syllabus **010243110 Materials and Manufacturing Technology** (Week 6 · Draft). All numerical examples and practice problems below are **hypothetical** learning exercises, not measured test data or official exam questions.

## 1. Opening Question

> Can a smooth-looking shaft hide a crack beneath the surface?

## 2. Step-by-Step Foundations

1. A tensile test pulls a sample until it may break. Nondestructive testing (NDT) seeks indications while leaving the component usable. Start with the material, likely flaw position and accessible surfaces.
2. Visual testing (VT) finds visible features. Liquid penetrant (PT) reveals openings at a nonporous surface. Magnetic particles (MT) indicate surface or near-surface flaws in ferromagnetic materials such as many steels.
3. Ultrasonics (UT) uses echoes. Radiography (RT) forms a projection from transmitted radiation and can reveal voids. Flaw orientation, thickness and access influence detection. An indication requires interpretation against criteria.

## 3. Figure Guide

Refer to **Diagram 06** in the visual panel above:

- The left flaw opens at the surface. The right reflector returns a pulse to the probe. The clock measures both legs.

## 4. Deeper Notes & Practical Cautions

- Corrosion is material deterioration by reaction with the environment. In a wet electrochemical cell metal dissolves at the anode, electrons travel through metal and ions move in the liquid. A cathodic reaction consumes electrons.
- Uniform loss spreads across a surface. Pitting creates deep local cavities. Galvanic attack needs electrical contact between different potentials and a shared electrolyte. Isolation, drainage and intact coatings can interrupt the path.

## 5. Key Formula

```text
d = vt/2     •     1 μs = 0.000001 s
```

## 6. Worked Example (Hypothetical)

**Problem (hypothetical):** A straight pulse returns after 20 μs in a sample with wave speed 5,900 m/s. Find reflector depth after instrument delay correction.

1. Convert time to seconds. 20 μs = 0.000020 s.
2. Total path = 5,900 × 0.000020 = 0.118 m = 118 mm.
3. The echo travelled twice the depth, so d = 118/2 = 59 mm. Verify whether this could be the back wall.

## 7. Practice Problems

Try all **4 practice problems** in the **Core Concepts & Worked Examples** section below. Each card has a collapsible **Worked solution** so you can check your answer at your own pace.

## Reference Textbooks (Text Only)

- Kalpakjian & Schmid · 7e SI · 36.10–11; Askeland · 23
