---
id: 3d-vectors-equilibrium
title: "3D Vectors & Particle Equilibrium"
subtitle: "Build direction vectors with tip minus tail, normalize to unit vectors, project with dot products, and solve U t = −W."
tag: "Statics · 3D Vectors"
level: Beginner
estimatedTime: "15 min read + 3D vector lab"
interactiveLab: {"defaultMode":"2d","has3D":false}
overview: ["In 3D space, draw the coordinate triad (x, y, z) following the right-hand rule and compute cable vectors strictly as tip minus tail: d = B − A.","Stack each cable’s unit vector û_i as a column of the 3 × 3 direction matrix U so particle equilibrium reads compactly as U t = −W."]
equations: [{"name":"Unit Vector, Force Along Line & U t = −W","latex":"\\hat u = \\frac{\\vec B - \\vec A}{\\|\\vec B - \\vec A\\|}, \\quad \\vec F = F\\,\\hat u, \\quad U\\,\\mathbf{t} = -\\vec W","summary":"Normalize direction first so the scalar magnitude F multiplies a dimensionless vector of length 1.","conditions":["Tip minus tail: from anchor A toward B","Right-handed Cartesian axes"],"variables":[{"symbol":"\\hat u","unit":"1","name":"Unit direction vector","description":"Satisfies ||u|| = 1 (dimensionless)."},{"symbol":"U","unit":"1","name":"Direction cosine matrix","description":"Columns are [û₁, û₂, û₃]."}]}]
keyConcepts: [{"title":"Practice Problem (Authored Exercise)","content":"A cable runs from A(1, 0, 0) m to B(3, 6, 3) m with tension 140 N. Find the Cartesian force vector F and its projection onto the y-axis.","scratchpad":true,"solution":"d = B − A = (2, 6, 3) m. ||d|| = √(4 + 36 + 9) = 7 m. û = (2/7, 6/7, 3/7). F = 140 û = (40, 120, 60) N. Projection onto y-axis: F · j = 120 N."}]
---

## 1. Visual Geometry & Axis Choice

Always sketch the anchor points $A$ (tail) and $B$ (tip) in a right-handed $x, y, z$ triad. Place the origin at the particle or ground reference corner so coordinates stay positive and simple.

## 2. Linear Algebra Setup

Compute $\vec d = \vec B - \vec A$, normalize $\hat u = \vec d / \|\vec d\|$, and project onto any axis $\hat e$ via dot product $F_e = \vec F \cdot \hat e$. For 3 concurrent cables supporting load $\vec W$:

$$\begin{bmatrix} \hat u_1 & \hat u_2 & \hat u_3 \end{bmatrix} \begin{bmatrix} T_1 \\ T_2 \\ T_3 \end{bmatrix} = -\vec W$$

## 3. Worked Example (Force Along Direction d)

A force of magnitude $90\,\mathrm{N}$ acts along $\vec d = (2, -1, 2)$.

1. **Norm of direction:** $\|\vec d\| = \sqrt{2^2 + (-1)^2 + 2^2} = \sqrt{9} = 3$.
2. **Unit vector:** $\hat u = (2/3,\,-1/3,\,2/3)$.
3. **Cartesian force:** $\vec F = 90\,\hat u = (60,\,-30,\,60)\,\mathrm{N}$.
4. **Dot projection onto x-axis:** $\vec F \cdot \hat i = 60\,\mathrm{N}$.
