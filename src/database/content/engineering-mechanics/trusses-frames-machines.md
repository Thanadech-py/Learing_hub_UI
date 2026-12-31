---
id: trusses-frames-machines
title: "Trusses, Frames & Machines"
subtitle: "Disassemble structures cleanly, obey opposite pin force pairs, spot two-force members, and apply Method of Joints."
tag: "Statics · Structures"
level: Intermediate
estimatedTime: "18 min read + Truss joint lab"
interactiveLab: {"defaultMode":"2d","has3D":false}
overview: ["A truss contains only two-force members connected by pins with loads at joints — so each bar carries purely axial tension (T) or compression (C).","Frames and machines include multi-force members: when disassembling a pin, draw equal-and-opposite force pairs (Px, Py) on the two meeting parts."]
equations: [{"name":"Method of Joints & Action–Reaction Pair","latex":"\\sum \\vec F_{\\text{joint}} = \\mathbf{0}, \\quad \\vec P_{\\text{on 2}} = -\\vec P_{\\text{on 1}}","summary":"Start at a joint with at most 2 unknown bar forces; positive tension pulls away from the joint.","conditions":["Pin frictionless, loads only at joints for trusses","Two-force member line of action connects its two pins"],"variables":[{"symbol":"T / C","unit":"\\mathrm{N}","name":"Axial member force","description":"Tension pulls out of joint; compression pushes in."},{"symbol":"\\vec P","unit":"\\mathrm{N}","name":"Internal pin force","description":"Must reverse sign across adjoining bodies."}]}]
keyConcepts: [{"title":"Practice Problem (Authored Exercise)","content":"Double the apex load on the same 3-4-5 truss to P = 240 N. Find member forces AB, BC, AC and state Tension or Compression.","scratchpad":true,"solution":"Because the system is linear, every force doubles: AB = BC = 200 N (Compression), AC = 160 N (Tension). Check reactions: R_A = R_B = 120 N upward."}]
---

## 1. Visual Rules for Disassembly

- **Two-force member:** no intermediate loads or couples → force acts straight along the line joining its two pins.
- **Pin joint pair:** if member 1 receives $(+B_x, +B_y)$, member 2 **must** receive $(-B_x, -B_y)$.
- **Method of Joints:** isolate one pin as a 2D particle and solve the $2 \times 2$ system $\Sigma F_x = 0, \Sigma F_y = 0$.

## 2. Linear Algebra Setup

At the apex joint of a symmetric triangle truss (base half-width $4\,\mathrm{m}$, height $3\,\mathrm{m}$, hypotenuse $5\,\mathrm{m}$):

$$\begin{bmatrix} -4/5 & 4/5 \\ -3/5 & -3/5 \end{bmatrix} \begin{bmatrix} F_{AB} \\ F_{BC} \end{bmatrix} = \begin{bmatrix} 0 \\ P \end{bmatrix}$$

## 3. Worked Example (Symmetric 3-4-5 Truss, P = 120 N)

1. **Row 1:** $F_{AB} = F_{BC}$.
2. **Row 2 (assuming tension pulling down-outward):** $-1.2 F_{AB} = 120 \implies F_{AB} = F_{BC} = -100\,\mathrm{N}$ (**Compression**!).
3. **Move to support joint A:** push $100\,\mathrm{N}$ into A, so horizontal tie $F_{AC} = 100(4/5) = +80\,\mathrm{N}$ (**Tension**).
