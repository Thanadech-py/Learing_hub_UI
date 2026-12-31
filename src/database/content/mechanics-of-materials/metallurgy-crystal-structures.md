---
id: metallurgy-crystal-structures
title: "Crystal Structures and Defects (Draft)"
subtitle: "Why does a bent metal clip become harder to bend again in the same region?"
tag: "Week 2 · Draft"
level: Beginner
estimatedTime: "18 min read + diagram & 4 practice problems"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "Hook question: Why does a bent metal clip become harder to bend again in the same region?"
  - "Study flow: Opening question → step-by-step concepts → Diagram 02 → formula & hypothetical worked example → 4 collapsible practice problems."
  - "Draft notice: All numerical examples and practice values are hypothetical exercises for learning only."
equations:
  - name: "Atoms per Cubic Unit Cell"
    latex: 'N = \frac{N_c}{8} + \frac{N_f}{2} + N_i'
    summary: "Counts effective atoms belonging to one cubic unit cell by weighting shared corners, faces, and interior positions."
    conditions:
      - "Ideal cubic crystal lattice without vacancies"
    variables:
      - symbol: 'N'
        name: "Effective atoms/cell"
        unit: '\text{atoms/cell}'
        description: "Total atoms owned by one unit cell."
        connections: "SC = 1, BCC = 2, FCC = 4."
      - symbol: 'N_c'
        name: "Corner atoms"
        unit: '\text{count}'
        description: "Atoms situated on the 8 corners of the cube."
        connections: "Each corner is shared by 8 cells (weight 1/8)."
      - symbol: 'N_f'
        name: "Face atoms"
        unit: '\text{count}'
        description: "Atoms centered on cube faces."
        connections: "Each face atom is shared by 2 cells (weight 1/2)."
      - symbol: 'N_i'
        name: "Interior atoms"
        unit: '\text{count}'
        description: "Atoms fully enclosed inside the cube."
        connections: "Not shared with neighbors (weight 1)."
keyConcepts:
  - title: "Practice 1 (Hypothetical)"
    content: "Count atoms in BCC."
    solution: "Corners contribute 1 and the centre lies entirely inside, giving 2 atoms."
  - title: "Practice 2 (Hypothetical)"
    content: "Carbon fits between iron atoms. What type of defect is this?"
    solution: "An interstitial point defect. A substitutional atom would occupy a host site."
  - title: "Practice 3 (Hypothetical)"
    content: "Does cold working eliminate dislocations?"
    solution: "Their density usually rises. Interactions obstruct slip and increase the stress needed for further deformation."
  - title: "Practice 4 (Hypothetical)"
    content: "In BCC the body diagonal spans four atomic radii r. Find edge a for r = 0.125 nm."
    solution: "The space diagonal is √3 × a. Therefore a = 4(0.125)/√3 ≈ 0.289 nm."
---

> [!NOTE]
> **Draft Content · Hypothetical Examples:** Aligned with syllabus **010243110 Materials and Manufacturing Technology** (Week 2 · Draft). All numerical examples and practice problems below are **hypothetical** learning exercises, not measured test data or official exam questions.

## 1. Opening Question

> Why does a bent metal clip become harder to bend again in the same region?

## 2. Step-by-Step Foundations

1. An atom is a building block of matter. In a crystal the arrangement repeats. A unit cell is one repeatable box. A grain is a region where the boxes have the same orientation. Neighbouring grains meet at a grain boundary.
2. A body-centred cubic cell (BCC) has a centre atom and eight corners. Face-centred cubic (FCC) has six face centres instead of a body centre. Hexagonal close-packed (HCP) has close-packed layers in an ABAB sequence.
3. A missing atom leaves a vacancy. A small atom between sites is interstitial. A dislocation is a line defect. It lets neighbouring rows slip a little at a time, like moving a wrinkle across a carpet.

## 3. Figure Guide

Refer to **Diagram 02** in the visual panel above:

- Count the shared corners once per cell. Coloured dots show the body centre or the six face centres, including hidden faces.

## 4. Deeper Notes & Practical Cautions

- Plastic strain moves and multiplies dislocations. They obstruct each other as cold working continues, increasing flow stress and usually reducing remaining ductility. Heating can enable new grains with fewer dislocations to form.
- Grain boundaries interrupt slip. Smaller grains generally raise yield strength in ordinary polycrystalline metals. Solute atoms distort the lattice and fine particles can obstruct dislocations too. Packing alone cannot predict strength.

## 5. Key Formula

```text
N = corners/8 + faces/2 + interior
```

## 6. Worked Example (Hypothetical)

**Problem (hypothetical):** How many atoms belong to one conventional FCC cell?

1. A corner touches eight cells. Eight corners contribute 8 × 1/8 = 1 atom.
2. A face belongs to two cells. The six face centres contribute 6 × 1/2 = 3 atoms.
3. There is no interior atom. Add the contributions to get 1 + 3 = 4 atoms per cell.

## 7. Practice Problems

Try all **4 practice problems** in the **Core Concepts & Worked Examples** section below. Each card has a collapsible **Worked solution** so you can check your answer at your own pace.

## Reference Textbooks (Text Only)

- Callister & Rethwisch · 10e · 3, 4, 7
