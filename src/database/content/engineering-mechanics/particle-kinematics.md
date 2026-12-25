---
id: particle-kinematics
title: "Particle Kinematics"
subtitle: "Differentiate trajectories dr/dt and dv/dt, then project acceleration onto the tangential and normal (t, n) basis."
tag: "Dynamics · Particle Kinematics"
level: Intermediate
estimatedTime: "18 min read + Path kinematics lab"
interactiveLab: {"defaultMode":"2d","has3D":false}
overview: ["Now we enter Part 2: Dynamics (chapters 08–11). Kinematics describes motion purely geometrically without asking which forces caused it.","Projecting total acceleration a onto the moving path basis (t̂, n̂) splits speed change (a_t) from turning curvature (a_n = v²/ρ)."]
equations: [{"name":"Trajectory Derivatives & (t, n) Projection","latex":"\\vec v = \\frac{d\\vec r}{dt}, \\quad \\vec a = \\frac{d\\vec v}{dt}, \\quad a_t = \\frac{\\vec v \\cdot \\vec a}{\\|\\vec v\\|}, \\quad a_n = \\sqrt{\\|\\vec a\\|^2 - a_t^2} = \\frac{v^2}{\\rho}","summary":"Dot projection gives signed tangential acceleration; Pythagorean remainder gives normal turning acceleration.","conditions":["Valid along smooth curved paths where ||v|| > 0","Radius of curvature ρ > 0"],"variables":[{"symbol":"a_t","unit":"\\mathrm{m/s^2}","name":"Tangential acceleration","description":"Changes speed magnitude (dv/dt)."},{"symbol":"a_n, \\rho","unit":"\\mathrm{m/s^2, m}","name":"Normal accel & radius","description":"Changes direction of velocity."}]}]
keyConcepts: [{"title":"Practice Problem (Authored Exercise)","content":"For the same trajectory r(t) = (2t, 0.5 t²) m, evaluate ||v||, a_t, a_n, and ρ at t = 0 s.","scratchpad":true,"solution":"At t = 0: v = (2, 0) m/s so ||v|| = 2 m/s, and a = (0, 1) m/s². v · a = 0 ⇒ a_t = 0 m/s², a_n = 1 m/s², ρ = 2² / 1 = 4 m."}]
---

## 1. Visual Path & Moving Basis

Draw the curve $\vec r(t)$ and place the tangent vector $\hat t$ along $\vec v$. The normal unit vector $\hat n$ points strictly inward toward the center of curvature.

## 2. Linear Algebra Setup

Express the projection using the inner product:

$$a_t = \hat t \cdot \vec a = \frac{\vec v \cdot \vec a}{\|\vec v\|}, \qquad a_n = \|\vec a - a_t \hat t\|, \qquad \rho = \frac{\|\vec v\|^2}{a_n}$$

## 3. Worked Example: r(t) = (2t, 0.5 t²) m at t = 2 s

1. **Derivatives:** $\vec v(t) = (2, t)$, $\vec a(t) = (0, 1)$.
2. **At $t = 2\,\mathrm{s}$:** $\vec v = (2, 2)\,\mathrm{m/s}$, $\|\vec v\| = 2\sqrt{2} \approx 2.83\,\mathrm{m/s}$.
3. **Tangential:** $a_t = \frac{(2)(0) + (2)(1)}{2\sqrt{2}} = 0.707\,\mathrm{m/s^2}$.
4. **Normal & curvature:** $a_n = \sqrt{1^2 - 0.5} = 0.707\,\mathrm{m/s^2}$, $\rho = \frac{8}{0.707} \approx 11.31\,\mathrm{m}$.
