---
id: machining-turning-drilling
title: "Machining I Turning and Drilling (Draft)"
subtitle: "When a shaft diameter halves at the same rpm, does the surface still pass the tool at the same speed?"
tag: "Week 15 · Draft"
level: Intermediate
estimatedTime: "20 min read + diagram & 4 practice problems"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "Hook question: When a shaft diameter halves at the same rpm, does the surface still pass the tool at the same speed?"
  - "Study flow: Opening question → step-by-step concepts → Diagram 14 → formula & hypothetical worked example → 4 collapsible practice problems."
  - "Draft notice: All numerical examples and practice values are hypothetical exercises for learning only."
equations:
  - name: "Turning & Drilling Cutting Speed, Feed & Time"
    latex: 'v_c = \frac{\pi D n}{1{,}000}, \qquad v_f = f n, \qquad t = \frac{L}{v_f}'
    summary: "Relates spindle speed n and diameter D to surface cutting speed, axial feed speed, and single-pass cut time."
    conditions:
      - "D in mm, n in rev/min, f in mm/rev, L in mm (include approach/overtravel)"
    variables:
      - symbol: 'v_c'
        name: "Cutting speed"
        unit: '\text{m/min}'
        description: "Relative surface speed between tool and workpiece."
        connections: "Factor 1,000 converts mm to m."
      - symbol: 'v_f'
        name: "Feed velocity"
        unit: '\text{mm/min}'
        description: "Axial travel distance per minute."
        connections: "Product of feed per rev f and spindle speed n."
      - symbol: 't, L'
        name: "Cutting time & travel length"
        unit: '\text{min, mm}'
        description: "Active cut time for one pass over total travel L."
        connections: "Larger diameter lowers n for the same v_c."
keyConcepts:
  - title: "Practice 1 (Hypothetical)"
    content: "At the same rpm halve D. What happens to vc?"
    solution: "The circumference halves, so vc falls to about 50.27 m/min."
  - title: "Practice 2 (Hypothetical)"
    content: "Turn diameter 42 mm to 38 mm in one pass. Find depth."
    solution: "Radial depth = (42 − 38)/2 = 2 mm."
  - title: "Practice 3 (Hypothetical)"
    content: "At 600 rev/min and 0.1 mm/rev, how long does a 30 mm drill travel take?"
    solution: "Rate = 60 mm/min. Time = 30/60 = 0.5 min = 30 s."
  - title: "Practice 4 (Hypothetical)"
    content: "Add 8 mm approach to the example and 12 s handling. Find cycle time."
    solution: "128/160 × 60 = 48 s of travel. Add 12 s to get 60 s."
---

> [!NOTE]
> **Draft Content · Hypothetical Examples:** Aligned with syllabus **010243110 Materials and Manufacturing Technology** (Week 15 · Draft). All numerical examples and practice problems below are **hypothetical** learning exercises, not measured test data or official exam questions.

## 1. Opening Question

> When a shaft diameter halves at the same rpm, does the surface still pass the tool at the same speed?

## 2. Step-by-Step Foundations

1. Machining removes material as chips. In turning the work rotates and the tool advances. In drilling relative rotation and axial feed create a hole. Boring enlarges an existing hole and can improve its alignment.
2. Speed n counts revolutions per minute. The surface travels one circumference πD per turn. Cutting speed vc is the distance that surface passes the edge in one minute. Divide millimetres by 1,000 for metres.
3. Feed f is tool advance per revolution. The feed rate vf is advance per minute. In straight external turning, radial depth of cut is half the change in diameter because diameter spans both sides.

## 3. Figure Guide

Refer to **Diagram 14** in the visual panel above:

- Follow the circular motion for cutting speed and the straight axial arrow for feed. D is the diameter at the cut.

## 4. Deeper Notes & Practical Cautions

- A cutting edge compresses and shears a thin layer into a chip. Heat and friction affect wear. Roughing removes most stock while finishing leaves the final dimension and texture. A worn tool may change both.
- For constant feed rate, cutting time is travel divided by feed rate. Include approach and overtravel if given. Handling, inspection and tool changes belong to the full cycle. All numbers here are arithmetic examples.

## 5. Key Formula

```text
vc = πDn/1,000     •     vf = fn     •     t = L/vf
```

## 6. Worked Example (Hypothetical)

**Problem (hypothetical):** Use D = 40 mm, n = 800 rev/min, f = 0.20 mm/rev and travel L = 120 mm. Find speed and cutting time.

1. Each revolution covers π × 40 mm. Multiply by 800 and divide by 1,000 to get 100.53 m/min.
2. Feed rate = 0.20 × 800 = 160 mm/min. Revolutions cancel.
3. Time = 120/160 = 0.75 min. Multiply by 60 to get 45 s.

## 7. Practice Problems

Try all **4 practice problems** in the **Core Concepts & Worked Examples** section below. Each card has a collapsible **Worked solution** so you can check your answer at your own pace.

## Reference Textbooks (Text Only)

- Kalpakjian & Schmid · 7e SI · 21–23
