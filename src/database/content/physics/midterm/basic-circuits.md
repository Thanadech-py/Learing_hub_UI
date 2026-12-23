---
title: "Basic circuits & RC"
subtitle: "Trace a current path and mark voltage drops. Then watch the capacitor voltage rise as charging current falls."
estimatedTime: "W5–8"
tag: "W5–8"
overview: []
interactiveLab: {"defaultMode":"2d","has3D":false}
equations: [{"name":"Ohm’s law","latex":"V=IR","conditions":["Ohmic resistor at constant temperature"],"variables":[{"symbol":"V","unit":"\\mathrm{V}","name":"Voltage drop","description":"Measured from the terminal where current enters to where it leaves."},{"symbol":"I","unit":"\\mathrm{A}","name":"Current","description":"A negative result reverses the assumed arrow."},{"symbol":"R","unit":"\\mathrm{\\Omega}","name":"Resistance","description":"At fixed voltage, doubling R halves I."}]}]
keyConcepts: [{"title":"Try it yourself","content":"An unloaded 9 V divider has 1 kΩ above 2 kΩ. What voltage appears across the lower resistor?","solution":"The common current is 9 V / 3 kΩ = 3 mA. The lower resistor drops 3 mA × 2 kΩ = 6 V. The remaining 3 V completes the 9 V loop."}]
---

## Balance charge and energy

1. **KCL** At a node with no charge accumulation, current in equals current out. **KVL** Around a loop with no changing external magnetic flux, signed voltage changes sum to zero.
2. **Power** With current entering the positive terminal, absorbed power is $P=VI$. For an unloaded series divider, the output across $R_2$ is $V_s R_2/(R_1+R_2)$. A load in parallel changes this resistance.

## Extension · Charging and switching

A discharged capacitor connected through $R$ to DC charges as $V_C=V_s(1-e^{-t/(RC)})$ with $\tau=RC$. The current $(V_s-V_C)/R$ tends to zero. An **ideal diode** conducting forward has zero drop. Reverse bias opens the path. Check that the assumed state agrees with current direction and polarity.

**Further reading** · OpenStax University Physics, Vol. 2, chapters 5–15, and Vol. 3, chapter 9 for semiconductors.
