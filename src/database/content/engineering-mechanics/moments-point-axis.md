---
id: moments-point-axis
title: "Moments About a Point & Axis"
subtitle: "Compute rotational tendency with r × F, keep lever-arm signs consistent, and project onto any axis with u · M."
tag: "Statics · Moments"
level: Intermediate
estimatedTime: "18 min read + Moment 2D lab"
interactiveLab: {"defaultMode":"2d","has3D":false}
overview: ["A force tends to rotate a body whenever its line of action misses the pivot point — even a horizontal force Fx produces a moment if applied above or below pivot A.","Use r = (from pivot A to any point on the line of action) in r × F; reversing the order to F × r flips the sign."]
equations: [{"name":"Moment About a Point & Axis Projection","latex":"\\vec M_A = \\vec r \\times \\vec F, \\quad M_{\\text{axis}} = \\hat u \\cdot (\\vec r \\times \\vec F)","summary":"In 2D, the z-component simplifies to r_x F_y − r_y F_x with CCW positive (+).","conditions":["r starts at pivot A and ends on F line of action","û is a unit vector along the target axis"],"variables":[{"symbol":"\\vec M_A","unit":"\\mathrm{N\\cdot m}","name":"Moment vector about A","description":"Right-hand rule gives rotation axis direction."},{"symbol":"M_{\\text{axis}}","unit":"\\mathrm{N\\cdot m}","name":"Scalar moment about axis","description":"Scalar triple product û · (r × F)."}]}]
keyConcepts: [{"title":"Practice Problem (Authored Exercise)","content":"A force F = (10, −4, 5) N acts at r = (0, 2, 1) m relative to pivot O. Compute M_O = r × F and the moment about the x-axis.","scratchpad":true,"solution":"M_x = 2(5) − 1(−4) = 14 N·m. M_y = −(0(5) − 1(10)) = 10 N·m. M_z = 0(−4) − 2(10) = −20 N·m. So M_O = (14, 10, −20) N·m and moment about x-axis is î · M_O = +14 N·m."}]
---

## 1. Visual FBD & Sign Convention

Place the pivot $A$ at the origin $(0,0)$. Draw vector $\vec r = (r_x, r_y)$ from $A$ to the point where $\vec F = (F_x, F_y)$ acts. Standard right-hand rule: **counterclockwise (CCW) = +**, **clockwise (CW) = −**.

## 2. Linear Algebra Setup

Write the 2D moment as a $2 \times 2$ determinant, or in 3D as the determinant/skew-symmetric product $[r]_\times F$. To find the moment around an arbitrary axis with unit vector $\hat u$, compute the scalar triple product $\hat u \cdot (\vec r \times \vec F)$.

## 3. Worked Example (F₂ at r = (6, 2) m)

With $\vec r = (6, 2)\,\mathrm{m}$ and $\vec F = (72, 54)\,\mathrm{kN}$:

1. **Contribution of $F_y$:** $r_x F_y = 6 \times 54 = +324\,\mathrm{kN\cdot m}$ (CCW).
2. **Contribution of $F_x$:** $-r_y F_x = -2 \times 72 = -144\,\mathrm{kN\cdot m}$ (CW).
3. **Total moment:** $M_{A,z} = 324 - 144 = +180\,\mathrm{kN\cdot m}$ (CCW).
4. **Axis projection along $+z$:** $\hat k \cdot \vec M_A = +180\,\mathrm{kN\cdot m}$.
