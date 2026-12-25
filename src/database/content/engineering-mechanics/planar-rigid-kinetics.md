---
id: planar-rigid-kinetics
title: "Planar Rigid Body Kinetics"
subtitle: "Combine translation and rotation in the Newton–Euler diagonal mass matrix diag(m, m, I_G) and check rolling without slipping."
tag: "Dynamics · Planar Rigid Kinetics"
level: Advanced
estimatedTime: "20 min read + Rolling disk lab"
interactiveLab: {"defaultMode":"2d","has3D":false}
overview: ["A planar rigid body obeys three coupled dynamic equations written cleanly with the diagonal inertia matrix diag(m, m, I_G).","For rolling without slipping on an incline, enforce a_G = α R and always verify static friction |f_s| ≤ μ_s N before trusting the answer."]
equations: [{"name":"Planar Newton–Euler Matrix Form","latex":"\\operatorname{diag}(m, m, I_G) \\begin{bmatrix} a_{Gx} \\\\ a_{Gy} \\\\ \\alpha \\end{bmatrix} = \\begin{bmatrix} \\sum F_x \\\\ \\sum F_y \\\\ \\sum M_G \\end{bmatrix}","summary":"Pair with kinematic constraint a_G = α R for rolling without slipping, then verify |f_s| ≤ μ_s N.","conditions":["I_G taken about the center of mass G","Consistent sign pairing for downhill x and rolling α"],"variables":[{"symbol":"I_G","unit":"\\mathrm{kg\\cdot m^2}","name":"Centroidal mass moment of inertia","description":"Disk: ½mR², Hoop: mR², Sphere: ⅖mR²."},{"symbol":"f_s","unit":"\\mathrm{N}","name":"Static friction","description":"Must satisfy |f_s| ≤ μ_s N for no-slip."}]}]
keyConcepts: [{"title":"Practice Problem (Authored Exercise)","content":"Replace the solid disk with a thin hoop (c = 1.0) on the same 30° incline (m = 2 kg, μ_s = 0.30). Does it roll without slipping?","scratchpad":true,"solution":"a_G = 4.905 / (1 + 1) = 2.45 m/s². Required f_s = 2(1.0)(2.45) = 4.91 N. Max static friction μ_s N = 5.10 N. Since 4.91 ≤ 5.10 N, it barely rolls without slipping! (Min μ_s = ½ tan 30° ≈ 0.289.)"}]
---

## 1. Visual FBD & Axis Choice

Tilt $+x$ down the incline at angle $\theta$, $+y$ perpendicular outward from the slope, and choose rolling rotation $\alpha$ positive in the downhill rolling sense. Draw weight $mg$ straight down, normal $N$ along $+y$, and static friction $f_s$ uphill ($-x$).

## 2. Linear Algebra Setup (Newton–Euler)

$$\begin{bmatrix} m & 0 & 0 \\ 0 & m & 0 \\ 0 & 0 & I_G \end{bmatrix} \begin{bmatrix} a_G \\ 0 \\ \alpha \end{bmatrix} = \begin{bmatrix} mg\sin\theta - f_s \\ N - mg\cos\theta \\ f_s R \end{bmatrix}$$

Substitute $I_G = c\,m R^2$ and no-slip $a_G = \alpha R$:

$$a_G = \frac{g\sin\theta}{1 + c}, \qquad f_s = m c\,a_G = \frac{c}{1 + c}\,mg\sin\theta$$

## 3. Worked Example (Solid Disk, θ = 30°, m = 2 kg, μ_s = 0.30)

With $c = 0.5$ and $g = 9.81\,\mathrm{m/s^2}$:

1. **Acceleration:** $a_G = \frac{9.81 \times 0.5}{1.5} = 3.27\,\mathrm{m/s^2}$.
2. **Required friction:** $f_s = 2(0.5)(3.27) = 3.27\,\mathrm{N}$.
3. **Max static friction:** $N = 2(9.81)\cos 30^\circ = 16.99\,\mathrm{N} \implies \mu_s N = 5.10\,\mathrm{N}$.
4. **No-slip check:** $3.27\,\mathrm{N} \le 5.10\,\mathrm{N}$ ✓ — rolls without slipping!
