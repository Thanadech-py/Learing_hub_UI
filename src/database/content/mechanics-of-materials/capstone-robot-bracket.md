---
id: capstone-robot-bracket
title: "Capstone Robot Bracket (Draft)"
subtitle: "How would you justify a material and process to someone who has to build 300 identical brackets?"
tag: "Review · Case Study · Draft"
level: Intermediate
estimatedTime: "22 min read + diagram & 4 practice problems"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "Hook question: How would you justify a material and process to someone who has to build 300 identical brackets?"
  - "Study flow: Opening question → step-by-step concepts → Diagram 17 → formula & hypothetical worked example → 4 collapsible practice problems."
  - "Schedule note: Capstone review case study (no assigned week number)."
equations:
  - name: "Total Cost per Good Delivered Part"
    latex: '\text{Cost/good part} = \frac{F + v \times N_{\text{starts}}}{N_{\text{good}}}'
    summary: "Spreads fixed tooling/setup and variable cost across all started parts divided by usable good output."
    conditions:
      - "Includes scrap loss; compare equal performance and inspection specs"
    variables:
      - symbol: 'F'
        name: "Fixed setup / tooling cost"
        unit: '\text{currency}'
        description: "One-time batch cost."
        connections: "Amortized over usable parts."
      - symbol: 'v, N_{	ext{starts}}'
        name: "Variable cost & started qty"
        unit: '\text{currency/part, qty}'
        description: "Cost incurred on every started part including scrap."
        connections: "Must multiply by started parts, not just good parts."
      - symbol: 'N_{	ext{good}}'
        name: "Good delivered parts"
        unit: '\text{parts}'
        description: "Parts passing final inspection."
        connections: "Scrap shrinks denominator and raises unit cost."
keyConcepts:
  - title: "Practice 1 (Hypothetical)"
    content: "What is the break-even quantity?"
    solution: "(6,000 − 900)/(65 − 40) = 204 parts. Both cost 14,160 baht."
  - title: "Practice 2 (Hypothetical)"
    content: "Find the takt for 300 parts in 240 minutes."
    solution: "240 × 60/300 = 48 s per good part. A exceeds this by 2 s."
  - title: "Practice 3 (Hypothetical)"
    content: "If A yields 96% good parts, estimate starts and cost for 300 good units."
    solution: "Round 300/0.96 = 312.5 up to 313. Estimated cost = 6,000 + 40 × 313 = 18,520 baht. Yield fluctuates."
  - title: "Practice 4 (Hypothetical)"
    content: "B takes 42 s per part with zero scrap and no extra setup time. Which route fits the original 240 minutes?"
    solution: "B takes 300 × 42/60 = 210 min. A needs 250 min even without scrap. Choose B if the time limit is fixed and both meet quality."
---

> [!NOTE]
> **Draft Content · Hypothetical Examples:** Aligned with syllabus **010243110 Materials and Manufacturing Technology** (Review · Case Study · Draft). All numerical examples and practice problems below are **hypothetical** learning exercises, not measured test data or official exam questions.
>
> **Schedule note:** **Capstone review case study** tying material selection, manufacturing, NDT, and cost together (no assigned week number).

## 1. Opening Question

> How would you justify a material and process to someone who has to build 300 identical brackets?

## 2. Step-by-Step Foundations

1. Start with the function. A bracket must hold a sensor at a repeatable position. Write measurable limits for hole size, movement, mass and delivery. Decide how to inspect them before ranking materials.
2. Compare a bent aluminium sheet with a machined aluminium block. The sheet may use less stock but springback affects alignment. A machined pocket allows local features but costs cutting time. Verify actual stiffness for each geometry.
3. Build a route from incoming stock to cutting, forming, deburring, finishing, inspection and assembly. Identify where the reference face is created and whether later operations can disturb it.

## 3. Figure Guide

Refer to **Diagram 17** in the visual panel above:

- Each gate needs evidence. Return to the earliest affected decision when a requirement fails.

## 4. Deeper Notes & Practical Cautions

- Example FMEA row. The flange angle opens too far, shifting the sensor. Varying springback is a possible cause. Record material lots and verify the first bend. A fixture can detect angle errors before assembly.
- Compare only routes that meet all hard requirements. Present a reason, calculation, uncertainty and test that could change your choice. The numerical data below are fictional quotations for practice.

## 5. Key Formula

```text
Cost/good part = (F + v × starts) / good parts
```

## 6. Worked Example (Hypothetical)

**Problem (hypothetical):** For 300 good parts, sheet route A costs 6,000 + 40Q baht and machining B costs 900 + 65Q. Assume zero scrap and both pass the drawing.

1. A costs 6,000 + 40 × 300 = 18,000 baht or 60 per part.
2. B costs 900 + 65 × 300 = 20,400 baht or 68 per part. A saves 2,400 baht.
3. At 50 s per cycle and 240 available minutes, A can make only 288 parts. Check additional capacity or B’s delivery before choosing.

## 7. Practice Problems

Try all **4 practice problems** in the **Core Concepts & Worked Examples** section below. Each card has a collapsible **Worked solution** so you can check your answer at your own pace.

## Reference Textbooks (Text Only)

- Kalpakjian & Schmid · 7e SI · 36, 40
