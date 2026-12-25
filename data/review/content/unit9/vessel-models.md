---
id: vessel-models
unit: 9
title: Modeling Vessels: Compliance & Resistance
kicker: Unit 9 · Case Study: A Model of the Cardiovascular System
summary: Large vessels as compliant balloons fitted with V = V0 + C·P, small vessels as flow resistances estimated with Poiseuille's law, and the heart as a pump whose output is set by the pressure filling it.
minutes: 12
---
## Equations for Each Part of the Model

Each component of the model gets an equation that links the variables of interest. The lecture numbers these equations, and the numbers are used in the rest of this case study:

| Component | Relationship | Equation |
| --- | --- | --- |
| Large vessels (sa, sv, pa, pv) | volume versus pressure, V = V0 + C·P | Eq. 1 – 4 |
| Flow through the systemic small vessels | Q = (Psa − Psv) / Rs | Eq. 5 |
| Flow through the pulmonary small vessels | Q = (Ppa − Ppv) / Rp | Eq. 6 |
| Left heart | Q = KL·Ppv | Eq. 7 |
| Right heart | Q = KR·Psv | Eq. 8 |

The remaining equation (Eq. 9) conserves blood volume and is covered in the next chapter.

## Large Vessels: The Compliant Balloon

The volume of a large vessel increases as the pressure inside it increases, much like an inflatable balloon. Over the range of interest the relationship between volume V (in L) and pressure P (in mmHg) is approximately linear:

:::eq label="Eq. 1 – 4 (general form)"
V = V_0 + C\,P
:::

- The **slope** C is the **compliance** of the vessel group, in L/mmHg. A large C means the vessels take on a lot of extra volume for each mmHg of pressure.
- The **intercept** V0 is the **residual volume**: the volume that remains when the pressure is 0.

Experiments measure V at several pressures in each of the four large-vessel groups: systemic arteries (sa), systemic veins (sv), pulmonary arteries (pa), and pulmonary veins (pv). The lecture works with its own measured data. This chapter uses a **practice patient** with different, invented numbers, so you can follow the method here and then apply it to the lecture's data yourself. The practice patient's systemic-artery data are:

| Psa (mmHg) | 60 | 80 | 100 | 120 | 140 | 160 |
| --- | --- | --- | --- | --- | --- | --- |
| Vsa (L) | 1.45 | 1.71 | 1.93 | 2.22 | 2.43 | 2.70 |

The fit uses the same method as the earlier module on curve fitting: `polyfit` with degree 1 returns `[slope intercept]`.

Fit volume against pressure, in that order of roles: pressure is x and volume is y. The slope is the compliance and the intercept is the residual volume. Fit the practice patient's data yourself; you should get Csa ≈ 0.01243 L/mmHg and Vsao ≈ 0.7062 L. With those two numbers the line predicts the volume at any pressure in the range:

```matlab run caption="Use a fitted line to predict volumes"
Csa  = 0.01243;            % compliance, L/mmHg
Vsao = 0.7062;             % residual volume, L
P = [60 110 160];          % mmHg
V = Vsao + Csa*P;
fprintf('%.3f ', V); fprintf('L\n');
```

The practice patient's fitted values for all four groups are:

| Group | V0 (L) | C (L/mmHg) |
| --- | --- | --- |
| Systemic arteries (sa) | 0.7062 | 0.01243 |
| Systemic veins (sv) | 0.2548 | 1.3786 |
| Pulmonary arteries (pa) | 0.0749 | 0.01029 |
| Pulmonary veins (pv) | 0.1188 | 0.04829 |

In this patient the systemic veins are about 110 times more compliant than the systemic arteries, so the veins act as the body's blood reservoir.

:::callout kind="mistake" title="Common mistake"
<code>polyfit</code> lists the highest power first, so for a line <code>p(1)</code> is the slope (compliance) and <code>p(2)</code> is the intercept (residual volume). Swapping them is the most common error when reading the fit.
:::

## Small Vessels: Flow Through a Resistance

In the systemic circulation the inlet pressure is the pressure in the systemic arteries, Psa, and the outlet pressure is the pressure in the systemic veins, Psv. All the small vessels in between are lumped into one resistance Rs:

:::eq label="Eq. 5"
Q = \frac{P_{sa} - P_{sv}}{R_s}
:::

The pulmonary circulation has the same form, with the pulmonary arteries as the inlet and the pulmonary veins as the outlet:

:::eq label="Eq. 6"
Q = \frac{P_{pa} - P_{pv}}{R_p}
:::

In the lecture the pulmonary resistance Rp is a given value; for the practice patient it is Rp = 1.6 mmHg/(L/min). The units of resistance follow from R = ΔP / Q: mmHg per (L/min).

## Estimating the Systemic Resistance Rs

The resistance of a single cylindrical vessel is estimated with **Poiseuille's law**:

:::eq label="Poiseuille's law"
R = \frac{8\,n\,L}{\pi\, r^{4}}
:::

where n is the blood viscosity, L is the vessel length, and r is its radius. Resistance grows with length and viscosity and falls with the **fourth power** of the radius, so halving a radius multiplies the resistance by 16.

For a single arteriole of the practice patient with L = 0.30 cm, r = 0.0020 cm, and n = 0.024 g/cm/s, the result is about 1.15 × 10⁹ g/(cm⁴·s). To convert it to mmHg/(L/min), multiply by about 0.0125, which comes from 1 g/(cm·s²) = 0.1 Pa, 1 mmHg = 133.322 Pa, and 1 L/min = 1000/60 cm³/s:

```matlab run caption="One arteriole, then the whole arteriole bed in parallel"
n = 0.024; L = 0.30; r = 0.0020;          % g/cm/s, cm, cm
Rcgs = 8*n*L/(pi*r^4);                    % g/(cm^4*s)
conv = (0.1/133.322)*(1000/60);           % about 0.0125
Rart = Rcgs*conv;                         % mmHg/(L/min)
fprintf('R (cgs)  = %.3e\n', Rcgs);
fprintf('Rart     = %.3e mmHg/(L/min)\n', Rart);
RA = Rart/2.2e6;                          % 2.2e6 arterioles in parallel
fprintf('RA       = %.2f mmHg/(L/min)\n', RA);
```

### Parallel and series combinations

A single small vessel has a huge resistance, but there are many of them. Identical vessels of one order work **in parallel**, so the resistance of one order is the single-vessel value divided by the number of vessels N:

:::eq label="Same-order vessels in parallel"
R_{\text{order}} = \frac{R_{\text{single}}}{N}
:::

Different orders are connected **in series**, so their resistances add: Rs is the sum of the same-order resistances of every vessel type from the arterial side, through the capillaries, to the venous side. The lecture's vessel table gives the radius, length, viscosity, and count N for each type. For the practice patient we use seven types (Art, Arteriole, TermArt, Cap, TermVen, Venule, Vein). With the radii, lengths, viscosities, and counts stored as vectors, the calculation has three steps:

1. Apply Poiseuille's law to all types at once with element-wise operators, then convert the units.
2. Divide each result by that type's own count N.
3. Add the same-order resistances.

The problem set for this topic gives the seven-type data. The result for the practice patient is Rs ≈ 14.21 mmHg/(L/min).

:::callout kind="remember" title="Remember"
Divide by N for vessels side by side (parallel), add for vessels one after the other (series). With the element-wise operators <code>.*</code>, <code>./</code>, and <code>.^</code>, one line of MATLAB handles every vessel type.
:::

## The Heart as a Pump

The volume of blood each side of the heart pumps per minute is proportional to the pressure of the veins that supply it. The pulmonary veins supply the left heart, and the systemic veins supply the right heart:

:::eq label="Eq. 7 and Eq. 8"
Q = K_L\,P_{pv} \qquad\qquad Q = K_R\,P_{sv}
:::

The pump coefficient is approximated by the product of the heart rate F and the compliance of that side of the heart at the end of diastole. The lecture supplies typical values for F and the two diastolic compliances. For the practice patient, F = 64 beats/min, Cdiastole,L = 0.020 L/mmHg, and Cdiastole,R = 0.045 L/mmHg:

:::eq label="Pump coefficients"
K_L = F\,C_{\text{diastole},L} = 64(0.020) = 1.28 \qquad K_R = F\,C_{\text{diastole},R} = 64(0.045) = 2.88 \quad \text{L/min/mmHg}
:::

Doubling the heart rate doubles both coefficients when the diastolic compliances stay the same.

:::callout kind="mistake" title="Common mistake"
Writing <code>8*n*L/pi*r^4</code> does not compute Poiseuille's law. MATLAB evaluates left to right, so it divides by pi and then multiplies by r^4. The denominator needs parentheses: <code>8*n*L/(pi*r^4)</code>.
:::

## Check Your Understanding

:::quickcheck
Q: In V = V0 + C·P, what do V0 and C represent, and how do you get them from data in MATLAB?
A: V0 is the residual volume at zero pressure (the intercept) and C is the compliance (the slope, in L/mmHg). With <code>p = polyfit(P, V, 1)</code>, C is <code>p(1)</code> and V0 is <code>p(2)</code>.
:::

:::quickcheck
Q: A single vessel type has a single-vessel resistance of 900 mmHg/(L/min) and 300 vessels in parallel. What does it contribute to a series total?
A: 900 / 300 = 3 mmHg/(L/min). Parallel vessels of the same order divide the single-vessel resistance by their number; the contributions of different orders then add.
:::

:::quickcheck
Q: A vessel's radius shrinks to 90% of its original value. By what factor does its resistance change?
A: R is proportional to 1/r⁴, so the factor is (1/0.9)⁴ ≈ 1.52. A 10% narrowing raises the resistance by about 52%.
:::

## Practice This Topic

:::practice unit=9 topic=vessel-models
Practice: Modeling Vessels: Compliance & Resistance
:::
