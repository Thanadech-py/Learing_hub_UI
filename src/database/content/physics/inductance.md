---
title: "Inductance & RL"
subtitle: "A coil resists a change in current. Watch the current approach its final value after switching on."
estimatedTime: "W5–8"
tag: "W5–8"
overview: []
interactiveLab: {"defaultMode":"2d","has3D":false}
equations: [{"name":"RL step response","latex":"i(t)=\\frac{V_s}{R}(1-e^{-tR/L})","conditions":["Series RL, constant DC source, zero initial current"],"variables":[{"symbol":"i,V_s","unit":"\\mathrm{A,V}","name":"Current and source","description":"The final current is the source voltage divided by R."},{"symbol":"R","unit":"\\mathrm{\\Omega}","name":"Total resistance","description":"More resistance reduces both final current and time constant."},{"symbol":"L","unit":"\\mathrm{H}","name":"Inductance","description":"Larger L makes the response slower."},{"symbol":"t","unit":"\\mathrm{s}","name":"Elapsed time","description":"Measure from switch closure."}]}]
keyConcepts: [{"title":"Try it yourself","content":"With 12 V, 6 Ω and 0.30 H, find the current after 50 ms.","solution":"τ = 0.30 / 6 = 0.05 s = 50 ms. The final current is 12 / 6 = 2 A. At one τ the current is 0.632 × 2 ≈ 1.26 A."}]
---

## Link flux to current

In a linear coil with equal flux per turn, $N\Phi=LI$. For nonzero current $L=N\Phi/I$. With fixed $L$ the back emf is $\mathcal E_L=-L\,di/dt$. Its sign opposes the change. Stored magnetic energy is $U=Li^2/2$.

## Extension · Three checkpoints

At switch closure, current starts at zero and $di/dt=V_s/L$. At one time constant $\tau=L/R$, the fraction reached is $1-e^{-1}\approx0.632$. Long afterward the current is steady and the ideal inductor voltage is zero.
