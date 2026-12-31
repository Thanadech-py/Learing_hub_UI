---
id: polymer-processing-and-am
title: "Polymer Processing and Additive Manufacturing (Draft)"
subtitle: "Would you mould or print five prototype robot covers? What about 50,000 identical ones?"
tag: "Week 14 · Draft"
level: Intermediate
estimatedTime: "18 min read + diagram & 4 practice problems"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "Hook question: Would you mould or print five prototype robot covers? What about 50,000 identical ones?"
  - "Study flow: Opening question → step-by-step concepts → Diagram 13 → formula & hypothetical worked example → 4 collapsible practice problems."
  - "Draft notice: All numerical examples and practice values are hypothetical exercises for learning only."
equations:
  - name: "Additive Manufacturing Layer Count & Build Time"
    latex: 'N = \left\lceil \frac{H}{h} \right\rceil, \qquad T \approx N\,t_{\text{layer}} + t_{\text{setup}}'
    summary: "Estimates slice count and total printing duration from part height, layer height, and setup overhead."
    conditions:
      - "First-order estimate assuming constant average layer time"
    variables:
      - symbol: 'N'
        name: "Layer count"
        unit: '\text{layers}'
        description: "Total printed slices rounded up with ceil."
        connections: "Halving layer height h doubles N."
      - symbol: 'H, h'
        name: "Part height & layer thickness"
        unit: '\text{mm}'
        description: "Vertical Z height and slice thickness."
        connections: "Use matching units (both mm)."
      - symbol: 'T, t_{\text{layer}}, t_{\text{setup}}'
        name: "Build time components"
        unit: '\text{s or min}'
        description: "Total time, average per-layer time, and warmup/setup time."
        connections: "Exclude cooling/support removal if separate."
keyConcepts:
  - title: "Practice 1 (Hypothetical)"
    content: "Choose a route for a long tube and a hollow bottle."
    solution: "Extrude a continuous tube and blow mould the hollow bottle."
  - title: "Practice 2 (Hypothetical)"
    content: "What if h = 0.10 mm at the same seconds per layer?"
    solution: "240 layers take 60 minutes. Add setup to get 65 minutes."
  - title: "Practice 3 (Hypothetical)"
    content: "A mould gives four good parts every 40 s. Find ideal hourly output."
    solution: "3,600/40 = 90 cycles. Multiply by 4 to get 360 parts."
  - title: "Practice 4 (Hypothetical)"
    content: "How would you compare five prototypes with 50,000 stable parts?"
    solution: "Printing avoids dedicated tooling during revision. For a stable large run, quote moulding and compare total cost, rate, tolerances and strength."
---

> [!NOTE]
> **Draft Content · Hypothetical Examples:** Aligned with syllabus **010243110 Materials and Manufacturing Technology** (Week 14 · Draft). All numerical examples and practice problems below are **hypothetical** learning exercises, not measured test data or official exam questions.

## 1. Opening Question

> Would you mould or print five prototype robot covers? What about 50,000 identical ones?

## 2. Step-by-Step Foundations

1. Injection moulding moves softened polymer into a cavity, packs it to compensate for shrinkage, cools it and ejects the part. A mould can repeat detail quickly. Thick local sections may cool slowly and leave sink marks.
2. Extrusion continuously makes profiles such as tubes. Blow moulding expands a hot hollow preform against a mould to produce bottles. Thermoforming stretches a warm sheet over a tool for trays or shells.
3. Additive manufacturing builds from a digital model sliced into layers. Material extrusion lays down beads. Vat photopolymerisation cures selected resin regions with light. Powder bed fusion joins selected areas of powder.

## 3. Figure Guide

Refer to **Diagram 13** in the visual panel above:

- A mould shapes the cavity in one cycle. A printer builds successive layers. Orientation affects interfaces and support needs.

## 4. Deeper Notes & Practical Cautions

- For printing, consider layer bonding, supports under overhangs, shrinkage and finishing. A load pulling across weak layer interfaces may split a part. Check strength in the intended build direction.
- A smaller layer height gives more layers at fixed build height. Actual time also includes travel and section area. For moulding, compare tooling lead time and the number of good parts per cycle.

## 5. Key Formula

```text
N = ceil(H/h)     •     T ≈ N × t(layer) + t(setup)
```

## 6. Worked Example (Hypothetical)

**Problem (hypothetical):** A model is 24 mm tall. Each 0.20 mm layer takes an assumed 15 s. Setup takes 5 minutes. Estimate time.

1. Divide build height H by layer height h. Round up if needed. 24/0.20 = 120 layers.
2. Layer time = 120 × 15 = 1,800 s = 30 minutes.
3. Add setup once to obtain 35 minutes, before finishing or removing supports.

## 7. Practice Problems

Try all **4 practice problems** in the **Core Concepts & Worked Examples** section below. Each card has a collapsible **Worked solution** so you can check your answer at your own pace.

## Reference Textbooks (Text Only)

- Kalpakjian & Schmid · 7e SI · 19, 20
