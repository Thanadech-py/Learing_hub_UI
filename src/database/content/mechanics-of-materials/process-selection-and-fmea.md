---
id: process-selection-and-fmea
title: "Process Selection and FMEA (Draft)"
subtitle: "Why is an expensive mould sometimes the cheaper choice?"
tag: "Week 10 · Draft"
level: Intermediate
estimatedTime: "18 min read + diagram & 4 practice problems"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "Hook question: Why is an expensive mould sometimes the cheaper choice?"
  - "Study flow: Opening question → step-by-step concepts → Diagram 09 → formula & hypothetical worked example → 4 collapsible practice problems."
  - "Draft notice: All numerical examples and practice values are hypothetical exercises for learning only."
equations:
  - name: "Total Cost & FMEA Risk Priority Number"
    latex: 'C = F + vQ, \qquad \text{RPN} = S \times O \times D'
    summary: "Compares fixed-plus-variable process costs across batch volume Q, and screens failure risks via S, O, and D ratings."
    conditions:
      - "Linear variable cost; classic RPN should never hide high severity S"
    variables:
      - symbol: 'C, F, v, Q'
        name: "Cost parameters"
        unit: '\text{currency, qty}'
        description: "Total cost C, fixed setup/tooling F, variable unit cost v, quantity Q."
        connections: "High F wins only at large Q."
      - symbol: '\text{RPN}'
        name: "Risk Priority Number"
        unit: '\text{score}'
        description: "Product of severity, occurrence, and detection ratings."
        connections: "Use as a screening aid alongside severity."
      - symbol: 'S, O, D'
        name: "Severity, Occurrence, Detection"
        unit: '\text{rating (1–10)}'
        description: "Conventional FMEA 1–10 ordinal scores."
        connections: "Higher D means harder to detect before reaching user."
keyConcepts:
  - title: "Practice 1 (Hypothetical)"
    content: "At Q = 40, which costs less?"
    solution: "A = 2,500 and B = 4,300 baht. A saves 1,800 baht."
  - title: "Practice 2 (Hypothetical)"
    content: "Compute RPN for S = 8, O = 3 and D = 5."
    solution: "8 × 3 × 5 = 120. These are teaching scores, not probabilities."
  - title: "Practice 3 (Hypothetical)"
    content: "Inspection improves D to 2. Does severity fall?"
    solution: "RPN becomes 48. S stays at 8 if the effect of an escaped defect is unchanged."
  - title: "Practice 4 (Hypothetical)"
    content: "B needs 15 days for tooling. The order is due in 10 days. Does Q = 500 guarantee B wins?"
    solution: "No. Its lead time fails the deadline. Check A’s capacity or an alternative route before comparing feasible costs."
---

> [!NOTE]
> **Draft Content · Hypothetical Examples:** Aligned with syllabus **010243110 Materials and Manufacturing Technology** (Week 10 · Draft). All numerical examples and practice problems below are **hypothetical** learning exercises, not measured test data or official exam questions.

## 1. Opening Question

> Why is an expensive mould sometimes the cheaper choice?

## 2. Step-by-Step Foundations

1. Write the part requirements first. Include material, size, smallest feature, allowable dimensional variation (tolerance), surface quality, quantity and delivery date. Remove any route unable to satisfy a required condition.
2. Fixed cost F is paid once for the order, such as tooling. Variable cost v repeats per part. For Q identical good parts, average cost is F/Q + v under constant rates. Include finishing, rejects and inspection in a realistic estimate.
3. FMEA anticipates how a process might fail. Start from a required function. Describe the failure mode, its effect on the user, a plausible cause and controls. Distinguish preventing a cause from detecting a failed part.

## 3. Figure Guide

Refer to **Diagram 09** in the visual panel above:

- The intercept is the fixed cost. The steeper line spends more on each extra part. Both methods cost the same at the crossing.

## 4. Deeper Notes & Practical Cautions

- For a locating hole, an oversized bore is the mode, a loose sensor is the effect and tool runout is a possible cause. Check the tool holder to prevent it and gauge the bore to detect it. Assign an owner and verify after the change.
- One classroom method multiplies severity S, occurrence O and difficulty of detection D to give RPN. Higher D means harder to detect. Use agreed scales, review severe effects separately and reassess after controls.

## 5. Key Formula

```text
C = F + vQ     •     RPN = S × O × D
```

## 6. Worked Example (Hypothetical)

**Problem (hypothetical):** A costs 500 + 50Q baht. B costs 3,500 + 20Q baht. Both meet the drawing. When do their total costs match?

1. B needs 3,500 − 500 = 3,000 baht more up front.
2. Each B part saves 50 − 20 = 30 baht. Divide 3,000/30 = 100 parts.
3. Check Q = 100. Both cost 5,500 baht. Beyond 100, B costs less if capacity and quality remain adequate.

## 7. Practice Problems

Try all **4 practice problems** in the **Core Concepts & Worked Examples** section below. Each card has a collapsible **Worked solution** so you can check your answer at your own pace.

## Reference Textbooks (Text Only)

- Kalpakjian & Schmid · 7e SI · 40.9–10; ASQ · FMEA
