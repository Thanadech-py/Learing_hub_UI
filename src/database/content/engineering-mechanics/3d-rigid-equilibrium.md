---
id: 3d-rigid-equilibrium
title: "3D Rigid Body Equilibrium"
subtitle: "Build wrench columns [u; r × u], check matrix rank for stability, and solve 3-point vertical support plates."
tag: "Statics · 3D Rigid Body"
level: Intermediate
estimatedTime: "20 min read + 3-point plate lab"
interactiveLab: {"defaultMode":"2d","has3D":false}
overview: ["A full 3D rigid body obeys 6 scalar equilibrium equations (ΣF = 0 and ΣM = 0). Each unknown reaction with unit direction û applied at r adds one wrench column [û; r × û]ᵀ.","Checking rank(A) immediately reveals whether the supports are collinear (unstable) or properly constrain the body."]
equations: [{"name":"6-Row Wrench Equilibrium Matrix","latex":"A = \\begin{bmatrix} \\hat u_1 & \\cdots & \\hat u_n \\\\ \\vec r_1 \\times \\hat u_1 & \\cdots & \\vec r_n \\times \\hat u_n \\end{bmatrix}, \\quad A\\,\\mathbf{t} = -\\begin{bmatrix} \\vec F_{\\text{load}} \\\\ \\vec M_{\\text{load}} \\end{bmatrix}","summary":"For pure vertical supports in the xy-plane, only the (Fz, Mx, My) rows are active, reducing to a 3 × 3 system.","conditions":["Supports not collinear for rank 3","Check sign of every support reaction"],"variables":[{"symbol":"\\mathbf{t}","unit":"\\mathrm{N}","name":"Reaction magnitudes","description":"Unknown force at each support."},{"symbol":"\\operatorname{rank}(A)","unit":"1","name":"Matrix rank","description":"Must equal number of active DOFs for stability."}]}]
keyConcepts: [{"title":"Practice Problem (Authored Exercise)","content":"Using the same plate A(0,0), B(4,0), C(0,3), place a 120 N downward load at (2, 0.75) m. Find R_A, R_B, and R_C.","scratchpad":true,"solution":"R_C = 120(0.75)/3 = 30 N. R_B = 120(2)/4 = 60 N. R_A = 120 − 60 − 30 = 30 N. Check: 30 + 60 + 30 = 120 N."}]
---

## 1. Visual FBD & Axis Choice

Place the triangular plate in the $xy$-plane with $+z$ pointing upward. Mark the 3 vertical upward supports at $A(0,0)$, $B(4,0)$, $C(0,3)$ and the downward load $W$ at $(x, y)$.

## 2. Linear Algebra Setup

Compute each column $[1,\; y_i,\; -x_i]^T$ from $(F_z, M_x, M_y)$:

$$\begin{bmatrix} 1 & 1 & 1 \\ 0 & 0 & 3 \\ 0 & -4 & 0 \end{bmatrix} \begin{bmatrix} R_A \\ R_B \\ R_C \end{bmatrix} = \begin{bmatrix} W \\ y_W W \\ -x_W W \end{bmatrix}$$

Since $\det(A) = 12 \neq 0$, $\operatorname{rank}(A) = 3$ — the three non-collinear supports hold the plate uniquely.

## 3. Worked Example (120 N at (1, 1) m)

1. **Row 2 ($\Sigma M_x = 0$):** $3 R_C = 1 \times 120 \implies R_C = 40\,\mathrm{N}$.
2. **Row 3 ($\Sigma M_y = 0$):** $-4 R_B = -1 \times 120 \implies R_B = 30\,\mathrm{N}$.
3. **Row 1 ($\Sigma F_z = 0$):** $R_A = 120 - 30 - 40 = 50\,\mathrm{N}$.
4. **Result:** $(R_A, R_B, R_C) = (50, 30, 40)\,\mathrm{N}$ — all positive!
