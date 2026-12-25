---
id: couples-equivalent-systems
title: "Couples & Equivalent Systems"
subtitle: "Replace distributed forces with a single resultant R at point A plus the exact compensating couple M_A."
tag: "Statics · Equivalent Systems"
level: Intermediate
estimatedTime: "15 min read + Equivalent lab"
interactiveLab: {"defaultMode":"2d","has3D":false}
overview: ["A free couple is a pure rotation vector whose moment is identical about every point in space.","Whenever you slide a force F from its original line of action to a new point A, you must add the induced couple r × F so the body experiences the exact same external effect."]
equations: [{"name":"Equivalent Force–Couple System at A","latex":"\\vec R = \\sum_i \\vec F_i, \\quad \\vec M_A = \\sum_i (\\vec r_i \\times \\vec F_i) + \\sum_j \\vec C_j","summary":"Force sums depend only on direction/magnitude; moments depend on reference point A plus all free couples C.","conditions":["Same sign convention for r × F and C","All vectors in consistent SI units"],"variables":[{"symbol":"\\vec R","unit":"\\mathrm{N}","name":"Resultant force","description":"Applied at chosen reduction point A."},{"symbol":"\\vec C_j","unit":"\\mathrm{N\\cdot m}","name":"Free couple moment","description":"Does not depend on position vector r."}]}]
keyConcepts: [{"title":"Practice Problem (Authored Exercise)","content":"Shift F = (25, −10) N from r = (4, 0) m to origin A, with a free couple C = −15 N·m. Find R and M_A.","scratchpad":true,"solution":"R = (25, −10) N at A. r × F = 4(−10) − 0(25) = −40 N·m. M_A = −40 + (−15) = −55 N·m (CW)."}]
---

## 1. Visual Intuition

Draw the original system on the left (forces at their real positions plus any curved couple arrows). Draw the equivalent system on the right: place $\vec R$ at point $A$ and draw one single curved arrow $\vec M_A$.

## 2. Linear Algebra Setup

Stack force components as column vectors to sum $\vec R = \sum \vec F_i$, and sum the determinant terms $r_{ix} F_{iy} - r_{iy} F_{ix}$ plus every free couple $C_j$.

## 3. Worked Example (Force Shift + Free Couple)

A force $\vec F = (40, 30)\,\mathrm{N}$ acts at $\vec r = (0, 2)\,\mathrm{m}$ together with a free couple $C = +20\,\mathrm{N\cdot m}$ (CCW). Find the equivalent system at $A(0,0)$.

1. **Resultant force:** $\vec R = (40, 30)\,\mathrm{N}$ applied at $A$.
2. **Shift moment:** $\vec r \times \vec F = 0(30) - 2(40) = -80\,\mathrm{N\cdot m}$ (CW).
3. **Total moment at A:** $M_A = -80 + 20 = -60\,\mathrm{N\cdot m}$ (CW).
4. **Physical meaning:** Moving $\vec F$ down to $A$ must *keep* the $-60\,\mathrm{N\cdot m}$ couple!
