---
id: casting
title: "Casting (Draft)"
subtitle: "How can a casting look complete and still contain a hidden cavity?"
tag: "Week 11 · Draft"
level: Intermediate
estimatedTime: "18 min read + diagram & 4 practice problems"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "Hook question: How can a casting look complete and still contain a hidden cavity?"
  - "Study flow: Opening question → step-by-step concepts → Diagram 10 → formula & hypothetical worked example → 4 collapsible practice problems."
  - "Draft notice: All numerical examples and practice values are hypothetical exercises for learning only."
equations:
  - name: "Chvorinov's Rule & Casting Yield"
    latex: 't = K\left(\frac{V}{A}\right)^2, \qquad \text{Yield} = 100 \times \frac{m_{\text{part}}}{m_{\text{poured}}}'
    summary: "Links solidification time to volume-to-surface-area ratio (modulus) and measures how much poured metal becomes usable part."
    conditions:
      - "Exponent n ≈ 2 for simple sand castings under comparable pouring conditions"
    variables:
      - symbol: 't'
        name: "Solidification time"
        unit: '\text{s or min}'
        description: "Total local freezing time."
        connections: "Riser needs larger V/A so it freezes last."
      - symbol: 'V / A'
        name: "Casting modulus"
        unit: '\text{mm or m}'
        description: "Volume divided by cooling surface area."
        connections: "Thicker shapes cool much more slowly."
      - symbol: '\text{Yield}'
        name: "Casting yield"
        unit: '\%'
        description: "Usable part mass divided by total metal poured."
        connections: "Gates, runners, and risers lower yield."
keyConcepts:
  - title: "Practice 1 (Hypothetical)"
    content: "Which feature makes a hollow passage?"
    solution: "The core occupies the intended empty space during casting."
  - title: "Practice 2 (Hypothetical)"
    content: "A 10 kg pour gives a 7 kg part. Find casting yield."
    solution: "7/10 × 100 = 70%. The balance includes gates and risers."
  - title: "Practice 3 (Hypothetical)"
    content: "Double V/A at constant K. How does time change?"
    solution: "The square law gives four times the original freezing time."
  - title: "Practice 4 (Hypothetical)"
    content: "An irregular void repeats inside a heavy boss. What would you investigate first?"
    solution: "Check the last-to-freeze zone and feeding path for shrinkage. Confirm using sectioning or suitable imaging before blaming gas."
---

> [!NOTE]
> **Draft Content · Hypothetical Examples:** Aligned with syllabus **010243110 Materials and Manufacturing Technology** (Week 11 · Draft). All numerical examples and practice problems below are **hypothetical** learning exercises, not measured test data or official exam questions.

## 1. Opening Question

> How can a casting look complete and still contain a hidden cavity?

## 2. Step-by-Step Foundations

1. Casting gives a liquid the shape of a cavity as it freezes. A pattern forms the mould cavity. A core occupies space where an internal passage must remain. A draft angle helps the pattern or part come out.
2. The sprue carries metal down. A runner distributes it and a gate admits it to the cavity. A riser stores extra liquid to feed regions that shrink as they solidify. Its feed path must stay open long enough.
3. Sand moulds suit varied sizes and small runs. Investment casting uses a sacrificial pattern for fine detail. Pressure die casting repeats quickly with costly tooling, often for nonferrous alloys.

## 3. Figure Guide

Refer to **Diagram 10** in the visual panel above:

- Follow the flow from the sprue to the cavity. The riser connects to the thicker region. A core leaves an internal opening.

## 4. Deeper Notes & Practical Cautions

- Thick junctions have more volume per cooling surface and often freeze last. Feeding them reduces shrinkage voids. Trapped gas can leave rounded pores. A misrun leaves missing material where fluidity or filling time was insufficient.
- Chvorinov’s model estimates freezing time t from volume V and cooling area A. The constant K depends on material, mould and units. For similar conditions use exponent 2 as a teaching approximation.

## 5. Key Formula

```text
t = K(V/A)²     •     Yield = 100 × m(part)/m(poured)
```

## 6. Worked Example (Hypothetical)

**Problem (hypothetical):** Under the same conditions one section has V/A = 2 cm and freezes in 4 min. Another has V/A = 3 cm. Estimate its time.

1. Divide the two time equations to cancel K. The ratio of V/A is 3/2.
2. Square the ratio. (3/2)² = 2.25, so the new time is 4 × 2.25 = 9 min.
3. The second region stays liquid longer. A feed path that freezes in 4 min would isolate it too early.

## 7. Practice Problems

Try all **4 practice problems** in the **Core Concepts & Worked Examples** section below. Each card has a collapsible **Worked solution** so you can check your answer at your own pace.

## Reference Textbooks (Text Only)

- Kalpakjian & Schmid · 7e SI · 10–12
