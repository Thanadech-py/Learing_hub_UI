---
id: 2d-particles
title: "2D Forces & Particle Equilibrium"
subtitle: "Isolate a particle, resolve forces with 3-4-5 ratios, compute norms and atan2, and solve ΣF = 0."
tag: "Statics · 2D Particle Equilibrium"
level: Beginner
estimatedTime: "15 min read + 2D FBD lab"
interactiveLab: {"defaultMode":"2d","has3D":false}
overview: ["Every statics problem begins by isolating the point of interest (free-body diagram), choosing orthogonal x–y axes, and expressing each force in SI units (N, m).","Examples and practice problems in this chapter are freshly authored study exercises aligned to course 010243111 (not real exam questions)."]
equations: [{"name":"2D Vector Norm, Direction & Equilibrium","latex":"\\|\\vec F\\| = \\sqrt{F_x^2 + F_y^2}, \\quad \\theta = \\operatorname{atan2}(F_y, F_x), \\quad \\sum \\vec F = \\mathbf{0}","summary":"Convert slope ratios (a, b) into unit vectors before summing x and y force rows.","conditions":["SI units (N, m) throughout","Particle at rest or constant velocity"],"variables":[{"symbol":"F_x, F_y","unit":"\\mathrm{N}","name":"Force components","description":"Signed projections along +x and +y axes."},{"symbol":"\\theta","unit":"\\mathrm{rad}","name":"Polar angle","description":"Use atan2(Fy, Fx) to preserve quadrant sign."}]}]
keyConcepts: [{"title":"Practice Problem (Authored Exercise)","content":"Two symmetric cables lie along (−4, 3)/5 and (4, 3)/5 and support a 240 N lamp hanging straight down. Find T₁ and T₂, then verify with ΣFy = 0.","scratchpad":true,"solution":"From ΣFx = 0: −0.8 T₁ + 0.8 T₂ = 0 ⇒ T₁ = T₂ = T. From ΣFy = 0: 0.6 T + 0.6 T = 1.2 T = 240 ⇒ T₁ = T₂ = 200 N. Check: vertical components are 120 N + 120 N = 240 N upward, balancing weight."}]
---

## 1. Visual FBD & Coordinate Axes

Isolate the ring or knot where all cables meet. Draw every pulling tension arrow *away* from the particle and draw weight $W$ straight downward along $-y$. Place the origin at the knot with $+x$ horizontal right and $+y$ vertical up.

## 2. Linear Algebra Setup

For two cables with unit direction vectors $\hat u_1 = (-3/5, 4/5)^T$ and $\hat u_2 = (3/5, 4/5)^T$ holding weight $\vec W = (0, -W)^T$, write the equilibrium equation as a $2 \times 2$ linear system:

$$\begin{bmatrix} u_{1x} & u_{2x} \\ u_{1y} & u_{2y} \end{bmatrix} \begin{bmatrix} T_1 \\ T_2 \end{bmatrix} = \begin{bmatrix} 0 \\ W \end{bmatrix}$$

## 3. Worked Example (Symmetric 3-4-5 Cables)

A ring carries $W = 160\,\mathrm{N}$ downward using two cables along $(-3, 4)/5$ and $(3, 4)/5$.

1. **Substitute unit vectors:** $\begin{bmatrix} -0.6 & 0.6 \\ 0.8 & 0.8 \end{bmatrix} \begin{bmatrix} T_1 \\ T_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 160 \end{bmatrix}$.
2. **Horizontal row:** $-0.6 T_1 + 0.6 T_2 = 0 \implies T_1 = T_2 = T$.
3. **Vertical row:** $0.8 T + 0.8 T = 1.6 T = 160 \implies T_1 = T_2 = 100\,\mathrm{N}$.
4. **Check norm & angle:** $\|\vec T_2\| = \sqrt{60^2 + 80^2} = 100\,\mathrm{N}$ and $\operatorname{atan2}(80, 60) \approx 53.13^\circ$.

> [!TIP]
> **Unit Check:** Always convert kN → N and cm → m before combining vectors. A residual of zero in both rows confirms equilibrium.
