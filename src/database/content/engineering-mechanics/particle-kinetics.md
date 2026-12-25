---
id: particle-kinetics
title: "Particle Kinetics"
subtitle: "Apply ΣF = m a across path (t, n) and polar (r, θ) bases, keeping a sharp eye on the Coriolis term 2 ṙ θ̇."
tag: "Dynamics · Particle Kinetics"
level: Advanced
estimatedTime: "20 min read + Polar Coriolis lab"
interactiveLab: {"defaultMode":"2d","has3D":false}
overview: ["Choose the coordinate basis that matches the constraint: (t, n) for tracks and curves, or polar (r, θ) for rotating arms and collars.","The most common mistake in polar kinetics is dropping the transverse Coriolis term 2 ṙ θ̇ when a collar slides along a spinning arm."]
equations: [{"name":"Newton’s Second Law in Polar Coordinates","latex":"\\sum F_r = m(\\ddot r - r\\dot\\theta^2), \\quad \\sum F_\\theta = m(r\\ddot\\theta + 2\\dot r\\dot\\theta)","summary":"The 2 ṙ θ̇ term arises both from the turning radial velocity and the changing arm length r.","conditions":["Positive r outward; positive θ CCW","Consistent SI units (kg, m, s, rad)"],"variables":[{"symbol":"-r\\dot\\theta^2","unit":"\\mathrm{m/s^2}","name":"Centripetal term","description":"Pulls inward along −e_r."},{"symbol":"2\\dot r\\dot\\theta","unit":"\\mathrm{m/s^2}","name":"Coriolis acceleration","description":"Nonzero whenever both ṙ and θ̇ are nonzero."}]}]
keyConcepts: [{"title":"Practice Problem (Authored Exercise)","content":"A 1.5 kg slider moves inward along a rotating slot at ṙ = −2 m/s (r̈ = 0) while θ̇ = 4 rad/s (θ̈ = 0) at r = 0.5 m. Find F_r and F_θ.","scratchpad":true,"solution":"a_r = 0 − 0.5(4²) = −8 m/s² ⇒ F_r = 1.5(−8) = −12 N. a_θ = 0 + 2(−2)(4) = −16 m/s² ⇒ F_θ = 1.5(−16) = −24 N."}]
---

## 1. Visual Basis Rotation Matrix

Draw the particle at $(r, \theta)$ with radial unit vector $\hat e_r$ outward and transverse $\hat e_\theta$ rotated $+90^\circ$ CCW. Map forces from Cartesian $(x, y)$ into polar $(r, \theta)$ using the orthogonal rotation matrix $R^T(\theta)$:

$$\begin{bmatrix} F_r \\ F_\theta \end{bmatrix} = \begin{bmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{bmatrix} \begin{bmatrix} F_x \\ F_y \end{bmatrix}$$

## 2. Worked Example (Collar Sliding on Spinning Arm)

A $2\,\mathrm{kg}$ collar slides outward along a horizontal arm at constant $\dot r = 2\,\mathrm{m/s}$ ($\ddot r = 0$) while the arm spins at constant $\dot\theta = 3\,\mathrm{rad/s}$ ($\ddot\theta = 0$). At $r = 1\,\mathrm{m}$:

1. **Radial acceleration:** $a_r = 0 - 1(3)^2 = -9\,\mathrm{m/s^2} \implies F_r = 2(-9) = -18\,\mathrm{N}$.
2. **Transverse acceleration (Coriolis!):** $a_\theta = 1(0) + 2(2)(3) = +12\,\mathrm{m/s^2} \implies F_\theta = 2(12) = +24\,\mathrm{N}$.

> [!WARNING]
> **Watch out for $2\dot r\dot\theta$:** Even when $\ddot r = 0$ and $\ddot\theta = 0$, the arm must still push sideways with $24\,\mathrm{N}$!
