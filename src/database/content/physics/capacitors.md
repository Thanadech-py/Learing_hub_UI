---
title: "Capacitors & dielectrics"
subtitle: "Before inserting a dielectric, check if the battery can supply more charge."
estimatedTime: "W1–4"
tag: "W1–4"
overview: []
interactiveLab: {"defaultMode":"2d","has3D":false}
equations: [{"name":"Parallel plates","latex":"C=\\frac{Q}{V}=\\frac{\\kappa\\varepsilon_0 A}{d}","conditions":["Full dielectric, negligible fringing"],"variables":[{"symbol":"C","unit":"\\mathrm{F}","name":"Capacitance","description":"Charge stored per volt."},{"symbol":"Q,V","unit":"\\mathrm{C,V}","name":"Charge and voltage","description":"Use the magnitude on one plate and the voltage across both."},{"symbol":"\\kappa,\\varepsilon_0","unit":"\\mathrm{1,F/m}","name":"Material and vacuum","description":"Relative permittivity multiplies ε₀ ≈ 8.85 × 10⁻¹² F/m."},{"symbol":"A,d","unit":"\\mathrm{m^2,m}","name":"Overlap and gap","description":"More area raises C. A wider gap lowers it."}]}]
keyConcepts: [{"title":"Try it yourself","content":"A 2 µF capacitor at 6 V is disconnected. A dielectric doubles C. Find V and U.","solution":"Q = 12 µC stays fixed. V = 12 µC / 4 µF = 3 V. U = ½(4 µF)(3 V)² = 18 µJ, half the original 36 µJ."}]
---

## What stays fixed?

Polarization of the material reduces the field for the same free charge. With plate dimensions fixed, increasing $\kappa$ multiplies the vacuum capacitance $C_0$ by that factor.
- **Battery connected** — $V$ stays fixed. Charge flows in and stored energy $U=CV^2/2$ rises.
- **Isolated plates** — $Q$ stays fixed. Voltage falls and $U=Q^2/(2C)$ decreases.

## Combine capacitors

Parallel capacitors share voltage, so $C_\text{eq}=\sum C_i$. In a series chain with initially neutral intermediate nodes the charge magnitudes match, so $1/C_\text{eq}=\sum 1/C_i$.
