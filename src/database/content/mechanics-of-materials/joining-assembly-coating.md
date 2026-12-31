---
id: joining-assembly-coating
title: "Joining Assembly and Coating (Draft)"
subtitle: "How can a removable cover fit before painting but jam after coating?"
tag: "Supplement · Draft"
level: Intermediate
estimatedTime: "18 min read + diagram & 4 practice problems"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "Hook question: How can a removable cover fit before painting but jam after coating?"
  - "Study flow: Opening question → step-by-step concepts → Diagram 16 → formula & hypothetical worked example → 4 collapsible practice problems."
  - "Schedule note: Supplementary topic from the 010243110 syllabus (no assigned week number)."
equations:
  - name: "Coated Pin–Bore Radial Clearance"
    latex: '\text{Clearance} = D_{\text{bore}} - D_{\text{pin}} - 2t_{\text{bore}} - 2t_{\text{pin}}'
    summary: "Accounts for coating thickness applied to both sides of an internal bore and external pin diameter."
    conditions:
      - "Uniform added film thickness; use actual dimensional growth for conversion coatings"
    variables:
      - symbol: 'D_{\text{bore}}, D_{\text{pin}}'
        name: "Uncoated diameters"
        unit: '\text{mm}'
        description: "Nominal diameters before coating."
        connections: "Ensure consistent unit (convert μm to mm)."
      - symbol: 't_{\text{bore}}, t_{\text{pin}}'
        name: "Radial coating thickness"
        unit: '\text{mm}'
        description: "Thickness built up radially on each surface."
        connections: "Multiplied by 2 because coating sits on both sides."
keyConcepts:
  - title: "Practice 1 (Hypothetical)"
    content: "A cover needs frequent removal. Choose a joint."
    solution: "Screws allow disassembly. Check access to the heads and repeated thread use."
  - title: "Practice 2 (Hypothetical)"
    content: "What if only the pin receives the example film?"
    solution: "10.10 − 10.04 = 0.06 mm diametral clearance."
  - title: "Practice 3 (Hypothetical)"
    content: "Why check a welded region outside the melted zone?"
    solution: "The heat cycle may alter the nearby microstructure and hardness even in solid metal."
  - title: "Practice 4 (Hypothetical)"
    content: "Before coating, the smallest bore is 10.08 and largest pin 10.02 mm. Use both films. Find worst clearance."
    solution: "10.08 − 10.02 − 0.08 = −0.02 mm. A negative clearance means possible interference."
---

> [!NOTE]
> **Draft Content · Hypothetical Examples:** Aligned with syllabus **010243110 Materials and Manufacturing Technology** (Supplement · Draft). All numerical examples and practice problems below are **hypothetical** learning exercises, not measured test data or official exam questions.
>
> **Schedule note:** Syllabus **supplementary topic** (no assigned week number).

## 1. Opening Question

> How can a removable cover fit before painting but jam after coating?

## 2. Step-by-Step Foundations

1. A joint transfers loads between parts. Screws permit disassembly. Rivets usually require destructive removal. Adhesives distribute force over an area but depend on surface preparation and may be vulnerable to peeling.
2. Fusion welding melts base material locally. A nearby heat-affected zone can change properties without melting. Solid-state welding joins without bulk melting. Brazing and soldering melt a filler while the base remains solid.
3. Assembly begins with a reference surface, an order of operations and space for tools. Tolerance stack-up describes how small dimensional differences combine. Test the tightest and loosest fits, including coatings.

## 3. Figure Guide

Refer to **Diagram 16** in the visual panel above:

- The section shows a coated pin and bore. A radial layer changes diameter on two sides. The sketch exaggerates thickness.

## 4. Deeper Notes & Practical Cautions

- Paint can block moisture. Zinc can protect exposed steel sacrificially. Anodising grows an oxide layer on aluminium. Choose a finish by environment, wear, adhesion and allowable dimensional change.
- For a uniform added film, subtract twice the inward build t(bore) from the bore and add twice the outward build t(pin) to the pin. For conversion coatings use actual dimensional growth, which may differ from total film thickness.

## 5. Key Formula

```text
Clearance = D(bore) − D(pin) − 2t(bore) − 2t(pin)
```

## 6. Worked Example (Hypothetical)

**Problem (hypothetical):** Bore diameter is 10.10 mm and pin diameter is 10.00 mm. Both receive 20 μm added radially. What clearance remains?

1. 20 μm = 0.020 mm. Each diameter changes by 0.040 mm.
2. Bore becomes 10.06 mm and pin becomes 10.04 mm.
3. Subtract to get 0.02 mm diametral clearance. Check the tolerance extremes before predicting assembly.

## 7. Practice Problems

Try all **4 practice problems** in the **Core Concepts & Worked Examples** section below. Each card has a collapsible **Worked solution** so you can check your answer at your own pace.

## Reference Textbooks (Text Only)

- Kalpakjian & Schmid · 7e SI · 30–32, 34
