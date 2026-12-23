---
title: "Electric field & flux"
subtitle: "At a point between two charges, do the field arrows cancel or reinforce?"
estimatedTime: "W1–4"
tag: "W1–4"
overview: []
interactiveLab: {"defaultMode":"2d","has3D":false}
equations: [{"name":"Superposition","latex":"\\vec E=\\sum_i\\frac{kq_i}{r_i^2}\\hat r_i","conditions":["Point sources in vacuum"],"variables":[{"symbol":"\\vec E","unit":"\\mathrm{N/C}","name":"Electric field","description":"Force per unit positive test charge."},{"symbol":"q_i","unit":"\\mathrm{C}","name":"Source charge","description":"A negative source reverses the radial arrow."},{"symbol":"r_i,\\hat r_i","unit":"\\mathrm{m,1}","name":"Distance and direction","description":"Measure from source to probe. The unit vector has no units."},{"symbol":"k","unit":"\\mathrm{N\\,m^2/C^2}","name":"Coulomb constant","description":"Approximately 8.99 × 10⁹."}]}]
keyConcepts: [{"title":"Try it yourself","content":"A −2 µC probe sits in a field of 300 N/C to the right. Find the force.","solution":"Take right as positive. F = (−2 × 10⁻⁶)(300) = −6 × 10⁻⁴ N, or 0.60 mN to the left."}]
---

## Separate field from force

Draw $\vec E$ as the direction a tiny positive charge would accelerate. Find the net field first, then $\vec F=q_\text{test}\vec E$. A negative probe feels the opposite force without reversing the source field.

## Extension · Gauss’s law

On a closed surface, $\oint\vec E\cdot d\vec A=Q_\text{in}/\varepsilon_0$ with outward area vectors. External charges may contribute to the field but give zero net flux. Factor out the normal component only where symmetry makes it constant.

Match the surface to the source. A sphere uses area $4\pi r^2$, an infinite line uses a cylinder wall $2\pi r\ell$, and an infinite uniform sheet uses the two faces $2A$ of a pillbox.
