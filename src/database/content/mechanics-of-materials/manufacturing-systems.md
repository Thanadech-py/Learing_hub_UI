---
id: manufacturing-systems
title: "Manufacturing Systems (Draft)"
subtitle: "A robot finishes a part in 20 seconds. Why might the line ship only 90 parts per hour?"
tag: "Week 9 · Draft"
level: Beginner
estimatedTime: "16 min read + diagram & 4 practice problems"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "Hook question: A robot finishes a part in 20 seconds. Why might the line ship only 90 parts per hour?"
  - "Study flow: Opening question → step-by-step concepts → Diagram 08 → formula & hypothetical worked example → 4 collapsible practice problems."
  - "Schedule note: Week 8 is the Midterm Exam (Chapters 01–07 = Weeks 1–7; Chapters 08–15 = Weeks 9–16)."
equations:
  - name: "Ideal Hourly Production Capacity"
    latex: '\text{Capacity} = \frac{3{,}600}{t_{\text{cycle}}}'
    summary: "Converts steady-state cycle time per part into ideal parts produced per hour."
    conditions:
      - "Ignores setup, downtime, and scrap; limited by the bottleneck station"
    variables:
      - symbol: '\text{Capacity}'
        name: "Hourly output rate"
        unit: '\text{parts/h}'
        description: "Maximum ideal pieces finished per hour."
        connections: "Inversely proportional to bottleneck cycle time."
      - symbol: 't_{\text{cycle}}'
        name: "Cycle time"
        unit: '\text{s/part}'
        description: "Seconds between consecutive finished parts."
        connections: "Reducing the slowest station raises line output."
keyConcepts:
  - title: "Practice 1 (Hypothetical)"
    content: "Which station should improve first?"
    solution: "B limits the line. Making A faster alone builds a queue before B."
  - title: "Practice 2 (Hypothetical)"
    content: "What if B drops to 25 s?"
    solution: "C at 30 s becomes the bottleneck. Capacity rises to 120 parts/h."
  - title: "Practice 3 (Hypothetical)"
    content: "Find takt for 420 minutes and 700 parts."
    solution: "420 × 60/700 = 36 s per required part."
  - title: "Practice 4 (Hypothetical)"
    content: "At 90 starts/h and 95% first-pass yield, what is the average first-pass output?"
    solution: "90 × 0.95 = 85.5 good parts/h on average over many hours."
---

> [!NOTE]
> **Draft Content · Hypothetical Examples:** Aligned with syllabus **010243110 Materials and Manufacturing Technology** (Week 9 · Draft). All numerical examples and practice problems below are **hypothetical** learning exercises, not measured test data or official exam questions.
>
> **Schedule note:** **Week 8 is the Midterm Exam.** This chapter begins the second half of the course at **Week 9**.

## 1. Opening Question

> A robot finishes a part in 20 seconds. Why might the line ship only 90 parts per hour?

## 2. Step-by-Step Foundations

1. A system turns material, information and energy into finished parts. A station performs one operation. A route lists the stations in order. A queue forms when parts arrive faster than the next station can finish them.
2. A job shop groups similar machines for varied routes. Batch production makes a group before a changeover. A flow line repeats a fixed sequence. A cell groups different machines around one family of parts.
3. Cycle time is time between completions. Lead time follows one order through work and waiting. Takt time is available production time divided by demand. Compare the line cycle with takt to judge whether the pace is sufficient.

## 3. Figure Guide

Refer to **Diagram 08** in the visual panel above:

- Each station has one machine. The longest bar limits output after the line fills.

## 4. Deeper Notes & Practical Cautions

- The slowest effective station is the bottleneck. In a simple serial line with overlapping work, each station can work on a different part. Adding all times gives the first part’s processing time, not the steady spacing of outputs.
- Count good parts, not starts. First-pass yield is the share accepted without rework. Downtime, scrap and blocked stations reduce actual output. A buffer can absorb brief interruptions but cannot remove a persistent bottleneck.

## 5. Key Formula

```text
Capacity [parts/h] = 3,600 / cycle [s/part]
```

## 6. Worked Example (Hypothetical)

**Problem (hypothetical):** Three stations take 20, 40 and 30 seconds. Can one ideal line meet a steady demand of 100 good parts/h?

1. The first part takes 20 + 40 + 30 = 90 s with no waiting. Station B then sets a 40 s interval.
2. Maximum steady output = 3,600/40 = 90 parts/h. Demand requires one every 3,600/100 = 36 s.
3. B needs at least 4 s less per part in the ideal model. Real losses require additional margin.

## 7. Practice Problems

Try all **4 practice problems** in the **Core Concepts & Worked Examples** section below. Each card has a collapsible **Worked solution** so you can check your answer at your own pace.

## Reference Textbooks (Text Only)

- Kalpakjian & Schmid · 7e SI · 38, 39
