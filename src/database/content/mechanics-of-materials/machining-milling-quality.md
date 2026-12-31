---
id: machining-milling-quality
title: "Machining II Milling and Quality (Draft)"
subtitle: "Why do two cutters at the same rpm advance at different rates?"
tag: "Week 16 · Draft"
level: Intermediate
estimatedTime: "20 min read + diagram & 4 practice problems"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "Hook question: Why do two cutters at the same rpm advance at different rates?"
  - "Study flow: Opening question → step-by-step concepts → Diagram 15 → formula & hypothetical worked example → 4 collapsible practice problems."
  - "Draft notice: All numerical examples and practice values are hypothetical exercises for learning only."
equations:
  - name: "Milling Table Feed & Material Removal Rate (MRR)"
    latex: 'v_f = f_z\,z\,n, \qquad \text{MRR} = a_e\,a_p\,v_f'
    summary: "Computes milling table speed from chip load per tooth and estimates volumetric metal removal per minute."
    conditions:
      - "Uniform tooth engagement; a_e and a_p in mm, v_f in mm/min gives mm³/min"
    variables:
      - symbol: 'f_z, z, n'
        name: "Chip load, teeth, spindle RPM"
        unit: '\text{mm/tooth, –, rpm}'
        description: "Multiplied to obtain table feed velocity v_f."
        connections: "Check cutter rigidity before raising f_z."
      - symbol: 'a_e, a_p'
        name: "Radial & axial depths"
        unit: '\text{mm}'
        description: "Width of cut a_e and axial depth a_p."
        connections: "Increase MRR cautiously to prevent chatter."
      - symbol: '\text{MRR}'
        name: "Material removal rate"
        unit: '\text{mm}^3/\text{min}'
        description: "Volume of chips removed per minute."
        connections: "Divide by 1,000 for cm³/min."
keyConcepts:
  - title: "Practice 1 (Hypothetical)"
    content: "How far does the table travel in 30 s?"
    solution: "30 s = 0.5 min. Distance = 200 × 0.5 = 100 mm."
  - title: "Practice 2 (Hypothetical)"
    content: "Replace four teeth with two at the same fz and n. Find vf."
    solution: "0.05 × 2 × 1,000 = 100 mm/min, half the previous feed."
  - title: "Practice 3 (Hypothetical)"
    content: "Is 20.06 mm inside 20.00 ± 0.05 mm, ignoring uncertainty?"
    solution: "Limits are 19.95 and 20.05 mm. The reading exceeds the upper limit by 0.01 mm."
  - title: "Practice 4 (Hypothetical)"
    content: "Sizes rise from 19.98 to 20.01 to 20.04 mm. All meet the above limits. What next?"
    solution: "Verify the gauge and inspect for drift from wear or heat. Three readings suggest a trend but cannot establish the cause."
---

> [!NOTE]
> **Draft Content · Hypothetical Examples:** Aligned with syllabus **010243110 Materials and Manufacturing Technology** (Week 16 · Draft). All numerical examples and practice problems below are **hypothetical** learning exercises, not measured test data or official exam questions.

## 1. Opening Question

> Why do two cutters at the same rpm advance at different rates?

## 2. Step-by-Step Foundations

1. In milling a rotating cutter brings successive teeth into the work. Face milling produces broad faces. End milling can produce slots, pockets and profiles. Each tooth cuts for only part of a rotation.
2. Feed per tooth fz is advance associated with one effective tooth. With z effective teeth the feed per revolution is fz × z. Multiply by n revolutions per minute for table feed. Do not multiply again if given feed per revolution.
3. For a steady rectangular cut, width ae times depth ap gives removed area. Multiply by table feed to get volume removed per minute (MRR). This does not include entry, exit or travel through air.

## 3. Figure Guide

Refer to **Diagram 15** in the visual panel above:

- Count the cutting edges around the circle. The rectangular strip represents travel across the work.

## 4. Deeper Notes & Practical Cautions

- Tool wear can produce a gradual size drift. Vibration can leave repeated marks. A burr is a raised edge after cutting. Separate dimensional accuracy from roughness. A smooth face can still be the wrong size.
- Compare measurements with both tolerance limits. Check measurement uncertainty near a limit. If readings drift in order, check tool condition, thermal expansion and fixturing before changing a setting.

## 5. Key Formula

```text
vf = fz × z × n     •     MRR = ae × ap × vf
```

## 6. Worked Example (Hypothetical)

**Problem (hypothetical):** Use 4 effective teeth, 0.05 mm/tooth, 1,000 rev/min, width 8 mm and depth 2 mm. Estimate MRR.

1. One revolution advances 0.05 × 4 = 0.20 mm.
2. Table feed = 0.20 × 1,000 = 200 mm/min. Cut area = 8 × 2 = 16 mm².
3. MRR = 16 × 200 = 3,200 mm³/min = 3.2 cm³/min. A cubic centimetre contains 1,000 cubic millimetres.

## 7. Practice Problems

Try all **4 practice problems** in the **Core Concepts & Worked Examples** section below. Each card has a collapsible **Worked solution** so you can check your answer at your own pace.

## Reference Textbooks (Text Only)

- Kalpakjian & Schmid · 7e SI · 24, 35; Sandvik · Milling
