---
title: "AC & resonance"
subtitle: "Compare peak and RMS values. Then vary frequency to see when current leads or lags voltage."
estimatedTime: "W5–8"
tag: "W5–8"
overview: []
interactiveLab: {"defaultMode":"2d","has3D":false}
equations: [{"name":"Average power","latex":"P=V_\\mathrm{rms} I_\\mathrm{rms}\\cos\\varphi","conditions":["Steady sinusoidal voltage and current"],"variables":[{"symbol":"P","unit":"\\mathrm{W}","name":"Real power","description":"Energy transferred per second on average."},{"symbol":"V_\\mathrm{rms}","unit":"\\mathrm{V}","name":"RMS voltage","description":"Divide the sine peak by √2."},{"symbol":"I_\\mathrm{rms}","unit":"\\mathrm{A}","name":"RMS current","description":"Gives the same resistive heating as equal DC current."},{"symbol":"\\varphi","unit":"\\mathrm{rad}","name":"Phase difference","description":"Voltage phase minus current phase. Positive means current lags."}]}]
keyConcepts: [{"title":"Try it yourself","content":"A 12 V RMS source feeds a series RLC at resonance with R = 6 Ω. Find current and power.","solution":"At resonance the impedance magnitude is 6 Ω and cos φ = 1. I = 12 / 6 = 2 A RMS, so P = 12 × 2 × 1 = 24 W."}]
---

## Read a sine wave

For $v(t)=V_p\sin(\omega t)$, one cycle takes $T=1/f$ and $\omega=2\pi f$ in rad/s. The average voltage is zero over a cycle. Heating depends on the square, so $V_\mathrm{rms}=V_p/\sqrt2$ and likewise for sinusoidal current.

## Extension · Series RLC

For ideal components, $X_L=\omega L$ rises with frequency while $X_C=1/(\omega C)$ falls. Both use ohms. Compute $|Z|=\sqrt{R^2+(X_L-X_C)^2}$ and $I_\mathrm{rms}=V_\mathrm{rms}/|Z|$.

At $f_0=1/(2\pi\sqrt{LC})$ the reactances cancel. At fixed RMS voltage current is largest and in phase. Below resonance current leads, above it current lags.
