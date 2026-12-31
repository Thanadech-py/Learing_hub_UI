---
id: mechanical-properties
title: "Mechanical Properties (Draft)"
subtitle: "Why does a thin tie stretch more than a thick one under the same pull?"
tag: "Week 1 · Draft"
level: Beginner
estimatedTime: "25 min read + interactive 2D lab & SVG"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "Hook question: Why does a thin tie stretch more than a thick one under the same pull?"
  - "Study flow: Opening question → step-by-step concepts → interactive stress-strain lab & Diagram 01 → deeper Week 1 reference notes → equations → 4 collapsible practice problems."
  - "Draft notice: All numerical examples and lab curves are hypothetical learning models aligned with syllabus 010243110 Week 1."
equations:
  - name: "Engineering Stress"
    latex: '\sigma = \frac{F}{A_0}'
    summary: "Internal resisting force divided by the original undeformed cross-sectional area."
    conditions:
      - "Uniaxial loading with uniform stress distribution"
    variables:
      - symbol: '\sigma'
        name: "Engineering Stress"
        unit: '\text{Pa (N/m}^2\text{) or MPa}'
        description: "Nominal normal stress computed using initial geometry."
        connections: "Directly proportional to force F; inversely proportional to A₀."
      - symbol: 'F'
        name: "Applied Axial Force"
        unit: '\text{N}'
        description: "External tensile (positive) or compressive (negative) load."
        connections: "Higher force increases stress linearly for fixed A₀."
      - symbol: 'A_0'
        name: "Original Cross-Sectional Area"
        unit: '\text{m}^2\text{ or mm}^2'
        description: "Cross-sectional area measured before any load is applied."
        connections: "Remains constant in engineering stress calculations."
  - name: "Engineering Strain"
    latex: '\varepsilon = \frac{\Delta L}{L_0} = \frac{L_i - L_0}{L_0}'
    summary: "Normalized change in length relative to the original gauge length."
    conditions:
      - "Measured over a uniform gauge section"
    variables:
      - symbol: '\varepsilon'
        name: "Engineering Strain"
        unit: '\text{dimensionless (m/m or %)}'
        description: "Fractional elongation or contraction of the specimen."
        connections: "Multiply by 100 to express as percent strain (%)."
      - symbol: '\Delta L'
        name: "Change in Length"
        unit: '\text{m or mm}'
        description: "Difference between instantaneous length Lᵢ and original length L₀."
        connections: "Positive for tension, negative for compression."
      - symbol: 'L_0'
        name: "Original Gauge Length"
        unit: '\text{m or mm}'
        description: "Reference length measured before applying the load."
        connections: "Fixed reference denominator for engineering strain."
  - name: "Hooke's Law (Linear Elastic Regime)"
    latex: '\sigma = E\,\varepsilon'
    summary: "Linear proportionality between stress and strain during reversible elastic deformation."
    conditions:
      - "Valid only within the linear elastic region (below proportional limit)"
    variables:
      - symbol: 'E'
        name: "Elastic Modulus (Young's Modulus)"
        unit: '\text{GPa (10}^9\text{ Pa)}'
        description: "Slope of the linear elastic stress-strain curve; measures stiffness."
        connections: "Higher E means greater resistance to elastic stretching or compression."
      - symbol: '\sigma'
        name: "Elastic Stress"
        unit: '\text{MPa}'
        description: "Stress level within the elastic region."
        connections: "Returns to zero once the external load is removed."
      - symbol: '\varepsilon'
        name: "Elastic Strain"
        unit: '\text{dimensionless}'
        description: "Recoverable strain proportional to stress."
        connections: "Recovered immediately on unloading (ignoring anelastic delay)."
  - name: "True Stress and True Strain"
    latex: '\sigma_T = \frac{F}{A_i}, \qquad \varepsilon_T = \ln\left(\frac{L_i}{L_0}\right)'
    summary: "Stress and strain defined using the instantaneous cross-sectional area Aᵢ and length Lᵢ."
    conditions:
      - "Essential at large plastic deformations and after necking begins"
    variables:
      - symbol: '\sigma_T'
        name: "True Stress"
        unit: '\text{MPa}'
        description: "Force divided by actual instantaneous area Aᵢ during loading."
        connections: "Continues rising after UTS because Aᵢ shrinks during necking."
      - symbol: 'A_i'
        name: "Instantaneous Area"
        unit: '\text{m}^2\text{ or mm}^2'
        description: "Current minimum cross-sectional area while the load acts."
        connections: "Smaller than A₀ in tension, so σ_T > σ."
      - symbol: '\varepsilon_T'
        name: "True Strain"
        unit: '\text{dimensionless}'
        description: "Logarithmic incremental strain referenced to current length."
        connections: "Additive across sequential deformation stages."
      - symbol: 'L_i'
        name: "Instantaneous Length"
        unit: '\text{m or mm}'
        description: "Current gauge length at the instant of measurement."
        connections: "Ratio Lᵢ/L₀ equals 1 + ε for uniform deformation."
  - name: "Design / Working Stress & Factor of Safety"
    latex: '\sigma_{\text{allow}} = \frac{\sigma_{\text{limit}}}{n}'
    summary: "Reduces a material's limiting strength (such as yield strength or UTS) by a safety factor n to account for uncertainty."
    conditions:
      - "Safety factor n > 1 chosen according to risk, scatter, and codes"
    variables:
      - symbol: '\sigma_{\text{allow}}'
        name: "Allowable (Design) Stress"
        unit: '\text{MPa}'
        description: "Maximum stress permitted in service design."
        connections: "Decreases as the chosen factor of safety n increases."
      - symbol: '\sigma_{\text{limit}}'
        name: "Limiting Material Strength"
        unit: '\text{MPa}'
        description: "Yield strength (ductile) or tensile strength depending on failure criterion."
        connections: "Accounts for material capacity before failure or yielding."
      - symbol: 'n'
        name: "Factor of Safety"
        unit: '\text{dimensionless}'
        description: "Margin covering load uncertainty, property scatter, and defect risk."
        connections: "Larger uncertainty or critical safety demands a higher n."
keyConcepts:
  - title: "Do Not Confuse Strength, Ductility, Toughness, and Hardness"
    content: "Strength measures resistance to yielding or fracture (stress level). Ductility measures how much permanent strain a material tolerates before fracture. Toughness is total energy absorbed up to fracture (area under the entire stress-strain curve). Hardness measures localized resistance to surface indentation or scratching."
  - title: "Engineering vs True Measures During Necking"
    content: "After reaching UTS on an engineering curve, localized necking reduces the cross-sectional area Aᵢ sharply, so engineering stress F/A₀ drops even though the actual true stress F/Aᵢ inside the neck continues to increase until fracture."
  - title: "Worked Example: Axial Stress, Strain, and Elastic Modulus"
    content: "A steel-like rod with A₀ = 100 mm² and L₀ = 200 mm carries F = 20 kN and stretches by ΔL = 0.20 mm inside the linear elastic range."
    exampleLabel: "Step-by-step substitution"
    latex: '\sigma = \frac{20{,}000\,\text{N}}{100\,\text{mm}^2} = 200\,\text{MPa}, \quad \varepsilon = \frac{0.20}{200} = 0.001, \quad E = \frac{200\,\text{MPa}}{0.001} = 200\,\text{GPa}'
    exampleNote: "Check units carefully: 1 N/mm² = 1 MPa."
  - title: "Practice 1 (Hypothetical)"
    content: "A 50 mm mark spacing grows to 50.1 mm. Find strain in percent."
    solution: "(50.1 − 50)/50 = 0.002. Multiply by 100 to get 0.2%."
  - title: "Practice 2 (Hypothetical)"
    content: "Double the area in the example. What happens to extension?"
    solution: "Stress halves to 50 MPa. With E and length unchanged, extension halves to 0.025 mm."
  - title: "Practice 3 (Hypothetical)"
    content: "With yield strength 250 MPa, find the yield factor for the original example. Is it constant across batches?"
    solution: "250/100 = 2.5 for this static model. Yield strength varies with processing and specimens. Use a specified lower bound for comparison."
  - title: "Practice 4 (Hypothetical)"
    content: "At total strain 1% and stress 300 MPa, unload with E = 200 GPa. What remains?"
    solution: "Elastic recovery = 300/200,000 = 0.15%. Permanent strain = 1% − 0.15% = 0.85%."
---

> [!NOTE]
> **Draft Content · Hypothetical Examples:** Aligned with syllabus **010243110 Materials and Manufacturing Technology** (Week 1 · Draft). All numerical examples and practice problems below are **hypothetical** learning exercises, not measured test data or official exam questions.

## 1. Opening Question

> Why does a thin tie stretch more than a thick one under the same pull?

## 2. Step-by-Step Foundations

1. Force is a push or pull in newtons (N). Imagine cutting the tie across. The original area of that cut is A₀. The same pull F spread over less area gives higher engineering stress σ. One N/mm² equals one MPa.
2. Mark a gauge length L₀. Its increase ΔL divided by L₀ is strain ε. Length units cancel. A strain of 0.001 means 0.1%. In the linear elastic range the slope E measures stiffness. Unloading restores the length.
3. Yield marks the onset of appreciable permanent strain. UTS is the highest engineering stress. Local thinning (necking) then concentrates extension until fracture. The area under the full curve is toughness, energy absorbed per original volume.

## 3. Figure Guide

Refer to **Diagram 01** in the visual panel above:

- Read from left to right. Y is yield, U is UTS and F is fracture. The initial strain scale is expanded for clarity.

## 4. Deeper Notes & Practical Cautions

- Stiffness, strength and ductility answer different questions. Compare the initial slope, stress at yield and permanent elongation at fracture respectively. Hardness measures resistance to a local indentation. A hardness test alone cannot establish toughness.
- After yielding, unloading recovers roughly σ/E of strain. The rest remains. Delayed but reversible strain is anelasticity. For uniform stretching true strain is ln(L/L₀) and true stress uses current area F/A. After necking the local area matters.

## 5. Key Formula

```text
σ = F/A₀     •     ε = ΔL/L₀     •     σ = Eε
```

## 6. Worked Example (Hypothetical)

**Problem (hypothetical):** A tie has A₀ = 20 mm², L₀ = 100 mm and E = 200 GPa. A 2 kN pull stays elastic. Find its extension.

1. Convert 2 kN to 2,000 N and 200 GPa to 200,000 MPa so both stresses use the same unit.
2. Divide the pull by the area. σ = 2,000/20 = 100 MPa. Then ε = 100/200,000 = 0.0005.
3. Multiply by the original length. ΔL = 0.0005 × 100 = 0.05 mm. Check by adding it back to obtain 100.05 mm.

## 7. Practice Problems

Try all **4 practice problems** in the **Core Concepts & Worked Examples** section below. Each card has a collapsible **Worked solution** so you can check your answer at your own pace.

## Reference Textbooks (Text Only)

- Callister & Rethwisch · 10e · 6

---

## Extended Week 1 Reference Notes (Preserved)

## 1. Stress and Strain

To compare materials fairly regardless of specimen size, external loads and length changes are normalized:

- **Engineering stress ($\sigma$):** force per unit **original** cross-sectional area $A_0$
- **Engineering strain ($\varepsilon$):** change in length $\Delta L$ divided by **original** gauge length $L_0$

$$\sigma = \frac{F}{A_0}, \qquad \varepsilon = \frac{\Delta L}{L_0}$$

Remember: $\sigma$ describes **intensity of internal force**, while $\varepsilon$ describes **relative shape change** (dimensionless, often written in `%`).

---

## 2. Elastic Deformation & Anelasticity

**Elastic deformation** is temporary: when the load is removed, the specimen returns to its original shape.

In the linear elastic region, **Hooke's law** applies:

$$\sigma = E\,\varepsilon$$

- **$E$ (Elastic modulus / Young's modulus)** is the slope of the linear region. A steeper slope means a stiffer material that resists stretching or compressing.
- **Anelasticity** describes elastic deformation that is time-dependent: when unloaded, the material recovers **gradually** rather than instantaneously.

---

## 3. Stress–Strain Behavior

> [!WARNING]
> **Illustrative Data Only:** The curve plotted in the interactive lab above uses 9 assumed points: $(0,0)$, $(0.1,200)$, $(0.2,400)$, $(0.3,420)$, $(0.4,470)$, $(0.5,540)$, $(0.6,600)$, $(0.7,550)$, $(0.75,500)$ as $(\varepsilon\%, \sigma\text{ MPa})$. These values illustrate curve **shape only** and are **not measured experimental data**.

Key regions along a ductile metal's engineering stress-strain curve:

1. **Linear elastic region:** slope equals $E$; deformation is reversible.
2. **Yielding:** transition from elastic to permanent **plastic deformation**.
3. **Plastic deformation & strain hardening:** atomic planes slip permanently; required stress rises.
4. **Ultimate Tensile Strength (UTS):** peak engineering stress on the curve.
5. **Necking & Fracture:** in ductile metals, deformation localizes into a neck after UTS; engineering stress appears to drop before fracture occurs.

---

## 4. Elastic Properties

Comparing materials within the elastic range relies on reading the initial slope:

- Larger $E$ → smaller elastic strain $\varepsilon$ under the same stress $\sigma$ (stiffer).
- Smaller $E$ → larger elastic strain under the same stress (more compliant).

---

## 5. Tensile Properties

| Property | What It Measures | How to Read It on the Curve |
| :--- | :--- | :--- |
| **Yield Strength** | Resistance to onset of permanent deformation | Transition point where behavior leaves the linear line |
| **Tensile Strength (UTS)** | Maximum engineering stress sustained in tension | Highest peak on the engineering curve |
| **Ductility** | Capacity for permanent deformation before fracture | Elongation (`%EL`) or reduction of area (`%RA`) at fracture |
| **Toughness** | Total energy absorbed per unit volume up to fracture | Total **area under the curve** from $\varepsilon = 0$ to fracture |

> [!TIP]
> A material can be **strong** (high UTS) without being **tough** (low ductility → small area under the curve). Always evaluate **strength, ductility, and toughness** separately.

---

## 6. True Stress and True Strain

Engineering definitions keep $A_0$ and $L_0$ fixed. During significant plastic flow (especially necking), actual dimensions change continuously, so **true** measures use instantaneous geometry:

$$\sigma_T = \frac{F}{A_i}, \qquad \varepsilon_T = \ln\left(\frac{L_i}{L_0}\right)$$

| Measure | Reference Dimension | Behavior After UTS (Necking) |
| :--- | :--- | :--- |
| **Engineering ($\sigma, \varepsilon$)** | Original $A_0, L_0$ | Engineering stress drops before fracture |
| **True ($\sigma_T, \varepsilon_T$)** | Instantaneous $A_i, L_i$ | True stress continues rising as $A_i$ decreases |

---

## 7. Elastic Recovery

If a metal is loaded into the **plastic** region and then unloaded:

- The **elastic part** recovers along a line parallel to the initial elastic slope $E$.
- A **permanent plastic strain** remains even when $\sigma = 0$.

Use the **"Show Elastic Recovery (Unload)"** toggle in the interactive lab above to inspect the difference between total strain and permanent strain.

---

## 8. Compression, Shear, and Torsion

| Loading Mode | Force Direction | Typical Deformation |
| :--- | :--- | :--- |
| **Tension** | Pulling outward along the axis | Elongation and cross-section thinning |
| **Compression** | Pushing inward along the axis | Shortening and bulging (or buckling if slender) |
| **Shear** | Parallel opposing forces across a plane | Angular distortion ($\gamma$) |
| **Torsion** | Twisting moment (torque) around the axis | Rotational twist along the shaft |

---

## 9. Hardness

**Hardness** quantifies a material's resistance to **localized plastic deformation** on its surface (such as indentation or scratching). It is commonly measured by pressing a standardized indenter into the surface and inspecting the indentation.

Hardness is useful for quick quality checks, but remember: **hardness is not the same word as strength or toughness**.

---

## 10. Variability & Design Considerations

Measured mechanical properties always exhibit **scatter** due to variations in composition, microstructure, processing, testing conditions, and surface defects.

To keep structures safe despite uncertainty, engineers apply a **safety (design) factor $n$**:

$$\sigma_{\text{allow}} = \frac{\sigma_{\text{limit}}}{n}$$

Use a higher factor of safety when loads are unpredictable, material scatter is large, or failure carries severe consequences.
