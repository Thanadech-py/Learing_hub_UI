---
id: 2d-rigid-equilibrium
title: "2D Rigid Body Equilibrium"
subtitle: "Replace pin and roller supports with reactions and solve the 3-row matrix equation A x = b."
tag: "Statics · 2D Rigid Body"
level: Intermediate
estimatedTime: "18 min read + Beam matrix lab"
interactiveLab: {"defaultMode":"2d","has3D":false}
overview: ["A planar rigid body has three independent equilibrium equations: ΣFx = 0, ΣFy = 0, and ΣM_A = 0.","Writing unknowns as x = [Ax, Ay, By]ᵀ turns statics into a clean 3 × 3 linear system A x = b whose residual can be checked directly."]
equations: [{"name":"3-Row Planar Equilibrium System","latex":"\\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 1 \\\\ 0 & 0 & L \\end{bmatrix} \\begin{bmatrix} A_x \\\\ A_y \\\\ B_y \\end{bmatrix} = \\begin{bmatrix} -\\sum F_x^{\\text{load}} \\\\ -\\sum F_y^{\\text{load}} \\\\ -\\sum M_A^{\\text{load}} \\end{bmatrix}","summary":"Taking moments about pin A zeroes out the Ax and Ay columns immediately, making the matrix upper triangular.","conditions":["Pin A supplies (Ax, Ay); roller B supplies By","Statically determinate when rank(A) = 3"],"variables":[{"symbol":"A_x, A_y","unit":"\\mathrm{N}","name":"Pin reactions","description":"Prevents horizontal and vertical translation."},{"symbol":"B_y","unit":"\\mathrm{N}","name":"Roller reaction","description":"Acts perpendicular to rolling surface."}]}]
keyConcepts: [{"title":"Practice Problem (Authored Exercise)","content":"An 8 m beam (pin A at x = 0, roller B at x = 8 m) carries 120 N downward at x = 6 m. Find Ax, Ay, and By.","scratchpad":true,"solution":"Ax = 0 N. ΣM_A = 0 ⇒ 8 By = 120(6) = 720 ⇒ By = 90 N. ΣFy = 0 ⇒ Ay = 120 − 90 = 30 N. Notice B takes 3/4 of the load because the load is 3/4 of the way to B."}]
---

## 1. Visual FBD & Axis Choice

Remove the pin at $A(0,0)$ and replace with $(A_x, A_y)$. Remove the roller at $B(L,0)$ and replace with normal force $B_y$. Choose $+x$ along the beam, $+y$ up, and CCW positive.

## 2. Linear Algebra Setup

Write rows for $\Sigma F_x = 0$, $\Sigma F_y = 0$, and $\Sigma M_A = 0$. The matrix $A$ is upper triangular with determinant $L \neq 0$, guaranteeing a unique solution.

## 3. Worked Example (6 m Beam, 90 N at x = 2 m)

1. **Right-hand side:** $b = [0,\; 90,\; 90 \times 2]^T = [0,\; 90,\; 180]^T$.
2. **Row 1:** $A_x = 0\,\mathrm{N}$.
3. **Row 3:** $6 B_y = 180 \implies B_y = 30\,\mathrm{N}$.
4. **Row 2:** $A_y + 30 = 90 \implies A_y = 60\,\mathrm{N}$.
5. **Residual check:** $A x - b = [0, 0, 0]^T$.
