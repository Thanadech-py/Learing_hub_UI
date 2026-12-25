---
id: rigid-body-kinematics
title: "Planar Rigid Body Kinematics"
subtitle: "Replace 2D cross products with the +90° rotation matrix J to compute v_B = v_A + ω J r and a_B = a_A + α J r − ω² r."
tag: "Dynamics · Rigid Kinematics"
level: Intermediate
estimatedTime: "18 min read + Rotation matrix J lab"
interactiveLab: {"defaultMode":"2d","has3D":false}
overview: ["In planar motion, ω k × r simply rotates the 2D position vector r = (r_x, r_y) by +90° counterclockwise and scales it by ω.","Writing that rotation as the matrix J = [[0, −1], [1, 0]] eliminates sign mistakes during relative velocity and acceleration calculations."]
equations: [{"name":"Planar Velocity & Acceleration with J","latex":"J = \\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix}, \\quad \\vec v_B = \\vec v_A + \\omega J \\vec r, \\quad \\vec a_B = \\vec a_A + \\alpha J \\vec r - \\omega^2 \\vec r","summary":"Notice J r = (−r_y, r_x) is perpendicular to r, and −ω² r always pulls back toward reference point A.","conditions":["r = r_B − r_A (from A to B)","ω, α positive counterclockwise (CCW)"],"variables":[{"symbol":"J","unit":"1","name":"+90° rotation matrix","description":"Maps (x, y) to (−y, x); satisfies J² = −I."},{"symbol":"-\\omega^2 \\vec r","unit":"\\mathrm{m/s^2}","name":"Centripetal term","description":"Points straight from B back to A."}]}]
keyConcepts: [{"title":"Practice Problem (Authored Exercise)","content":"At θ = 90°, bar AB has r = (0, 2) m, ω = −2 rad/s (CW), and α = 1 rad/s² (CCW) with A fixed. Find v_B and a_B.","scratchpad":true,"solution":"J r = (−2, 0) m. v_B = (−2)(−2, 0) = (4, 0) m/s. a_B = 1(−2, 0) − (−2)²(0, 2) = (−2, −8) m/s²."}]
---

## 1. Visual Bar & Rotation Matrix J

Draw rigid bar $AB$ with $\vec r = \vec r_B - \vec r_A$ pointing from $A$ toward $B$. Rotating $\vec r$ by $+90^\circ$ CCW gives $J\vec r = (-r_y, r_x)$ — tangent to the arc of rotation.

## 2. Linear Algebra Setup

Differentiate $\vec v_B = \vec v_A + \omega J \vec r$ using $d\vec r/dt = \omega J \vec r$ and $J^2 = -I$:

$$\vec a_B = \vec a_A + \alpha J \vec r + \omega^2 J^2 \vec r = \vec a_A + \alpha J \vec r - \omega^2 \vec r$$

## 3. Worked Example (Bar AB at θ = 0°, L = 2 m)

With pin $A$ fixed ($\vec v_A = \vec a_A = 0$), $\vec r = (2, 0)\,\mathrm{m}$, $\omega = 3\,\mathrm{rad/s}$ CCW, $\alpha = 2\,\mathrm{rad/s^2}$ CCW:

1. **Rotate vector:** $J\vec r = (0, 2)\,\mathrm{m}$.
2. **Velocity of B:** $\vec v_B = 3(0, 2) = (0, 6)\,\mathrm{m/s}$ (straight up).
3. **Acceleration of B:** $\vec a_B = 2(0, 2) - 9(2, 0) = (-18, 4)\,\mathrm{m/s^2}$.
