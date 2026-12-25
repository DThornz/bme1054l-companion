---
id: solving-the-model
unit: 9
title: Solving the Cardiovascular Model
kicker: Unit 9 · Case Study: A Model of the Cardiovascular System
summary: Nine equations in nine unknowns, rewritten in standard form, arranged into A·X = B, and solved with the backslash operator to obtain every pressure, volume, and the cardiac flow, plus how to check and reuse the solution.
minutes: 11
---
## Nine Unknowns, Nine Equations

The model has **9 unknown variables**:

- 4 pressures: Psa, Psv, Ppa, Ppv
- 4 volumes: Vsa, Vsv, Vpa, Vpv
- 1 flow rate: Q

The previous chapter produced **8 equations**: four volume–pressure lines (Eq. 1 – 4), the two flow equations through the small vessels (Eq. 5 and 6), and the two heart-pump equations (Eq. 7 and 8). One more is needed. The last equation states that blood volume is conserved, which is true unless the subject is bleeding:

:::eq label="Eq. 9"
V_{total} = V_{sa} + V_{sv} + V_{pa} + V_{pv}
:::

All the equations together:

:::eq label="The model"
\begin{aligned}
V_{sa} &= V_{sa0} + C_{sa}P_{sa} & V_{sv} &= V_{sv0} + C_{sv}P_{sv} \\
V_{pa} &= V_{pa0} + C_{pa}P_{pa} & V_{pv} &= V_{pv0} + C_{pv}P_{pv} \\
Q &= \frac{P_{sa}-P_{sv}}{R_s} & Q &= \frac{P_{pa}-P_{pv}}{R_p} \\
Q &= K_L P_{pv} & Q &= K_R P_{sv} \\
V_{total} &= V_{sa}+V_{sv}+V_{pa}+V_{pv}
\end{aligned}
:::

The values you need before you can solve are the four residual volumes and four compliances from the fits, Rs and Rp, KL and KR, and Vtotal. You collect these for the lecture's model yourself. This chapter works one complete example with a **practice patient** whose numbers are invented and differ from the lecture's.

## Standard Form: Unknowns on the Left

To use the methods of the earlier module on linear systems, rewrite every equation with the unknowns on the left side and the known constants on the right:

:::eq label="Standard form"
\begin{aligned}
V_{sa} - C_{sa}P_{sa} &= V_{sa0} \\
V_{sv} - C_{sv}P_{sv} &= V_{sv0} \\
V_{pa} - C_{pa}P_{pa} &= V_{pa0} \\
V_{pv} - C_{pv}P_{pv} &= V_{pv0} \\
R_s Q - P_{sa} + P_{sv} &= 0 \\
R_p Q - P_{pa} + P_{pv} &= 0 \\
Q - K_L P_{pv} &= 0 \\
Q - K_R P_{sv} &= 0 \\
V_{sa}+V_{sv}+V_{pa}+V_{pv} &= V_{total}
\end{aligned}
:::

The flow equations were multiplied through by the resistance, for example Q = (Psa − Psv)/Rs becomes Rs·Q − Psa + Psv = 0.

## Matrix Form A·X = B

Choose an order for the unknowns and keep it. The lecture uses

:::eq label="Unknown vector"
X = \begin{bmatrix} V_{sa} & V_{sv} & V_{pa} & V_{pv} & Q & P_{sa} & P_{sv} & P_{pa} & P_{pv} \end{bmatrix}^{T}
:::

Each equation becomes one row of A. The coefficient of each unknown goes in that unknown's column, and a variable that does not appear in the equation gets a 0. The right-hand sides form the column vector B:

| Row | Equation | Nonzero entries (column = variable) |
| --- | --- | --- |
| 1 | Vsa − Csa·Psa = Vsao | 1 in Vsa, −Csa in Psa |
| 2 | Vsv − Csv·Psv = Vsvo | 1 in Vsv, −Csv in Psv |
| 3 | Vpa − Cpa·Ppa = Vpao | 1 in Vpa, −Cpa in Ppa |
| 4 | Vpv − Cpv·Ppv = Vpvo | 1 in Vpv, −Cpv in Ppv |
| 5 | Rs·Q − Psa + Psv = 0 | Rs in Q, −1 in Psa, +1 in Psv |

Rows 6 to 9 come from the remaining four equations in exactly the same way. Work them out on paper before you build the matrix: put each coefficient under its variable, and a 0 everywhere else.

:::callout kind="remember" title="Remember"
Nine equations in nine unknowns give a square 9 × 9 matrix A, and B and X are both 9 × 1 column vectors. Build B with semicolons between entries, not spaces; <code>A\B</code> needs B to have the same number of rows as A.
:::

## Solving in MATLAB

With A and B built, the solution of A·X = B comes from the backslash operator, <code>X = A\B</code>. Any ordering of the unknowns works as long as the columns of A and the entries of X use the same order, and you can also reduce the system. Every volume equals V0 + C·P, so substituting these into the volume balance leaves **five equations in the five unknowns** Psa, Psv, Ppa, Ppv, and Q:

:::eq label="Reduced system"
\begin{aligned}
P_{sa} - P_{sv} - R_s Q &= 0 \\
P_{pa} - P_{pv} - R_p Q &= 0 \\
Q - K_L P_{pv} &= 0 \\
Q - K_R P_{sv} &= 0 \\
C_{sa}P_{sa} + C_{sv}P_{sv} + C_{pa}P_{pa} + C_{pv}P_{pv} &= V_{total} - (V_{sa0}+V_{sv0}+V_{pa0}+V_{pv0})
\end{aligned}
:::

The volumes are then recovered from the fitted lines. The problem set for this topic asks you to build this system for the practice patient.

The method is easiest to see on a smaller piece. Suppose the flow is known to be Q = 5 L/min, with Rs = 14.21 mmHg/(L/min) and KR = 2.88 L/min/mmHg. Two equations then fix the two systemic pressures: Psa − Psv = Rs·Q and KR·Psv = Q.

```matlab run caption="A two-unknown piece of the model"
Q = 5;  Rs = 14.21;  KR = 2.88;
A = [1 -1;       % Psa - Psv = Rs*Q
     0 KR];      % KR*Psv = Q
B = [Rs*Q; Q];
X = A\B;
fprintf('Psa = %.2f mmHg, Psv = %.2f mmHg\n', X(1), X(2));
fprintf('residual = %.1e\n', norm(A*X - B));
```

The full model works the same way with more rows. Solving it for the practice patient gives Q ≈ 5.60 L/min, Psa ≈ 81.6 mmHg, Psv ≈ 1.95 mmHg, Ppa ≈ 13.3 mmHg, and Ppv ≈ 4.38 mmHg, which you can use to check your own script. These numbers differ from the lecture's, so the lecture's model still needs your own fits, resistance, and pump coefficients.

The solution gives the pressures, volumes, and flow for the practice patient's entire system. Most of the blood volume sits in the systemic veins, which are far more compliant than the arteries, and the four volumes add up to Vtotal.

:::callout kind="try" title="Try it"
Change <code>Rs</code> to 21.3 in the example above and rerun. Psa rises while Psv stays the same, because only the first equation contains Rs. Changing a parameter and solving again is the whole procedure for a what-if question.
:::

## Checking and Using the Solution

A computed answer is only trustworthy if it passes simple checks:

- **Volumes add up.** The four volumes must sum to Vtotal.
- **Every flow equation agrees.** (Psa − Psv)/Rs, (Ppa − Ppv)/Rp, KL·Ppv, and KR·Psv must all equal Q.
- **The residual is tiny.** <code>norm(A*X - B)</code> should be near zero (of order 1e-13 or smaller).

Because the model is linear, you can reuse the solver. To simulate a change, edit only the entries that contain the parameter you changed:

| Scenario | What changes | Where (full 9 × 9 system, column order Vsa … Ppv) |
| --- | --- | --- |
| Hemorrhage | Vtotal | the right-hand side of the conservation equation |
| Higher systemic resistance | Rs | the entry A(5,5) |
| Higher pulmonary resistance | Rp | the coefficient of Q in the pulmonary flow equation |
| Faster heart rate | KL and KR | the coefficients of Ppv and Psv in the two pump equations |

In the reduced system above, a hemorrhage changes the last entry of B to (Vtotal − blood lost) − ΣV0, and the other parameters change the entries of A that contain them. In every case you edit the entries and solve again, then compare Q and the pressures with the baseline.

:::callout kind="mistake" title="Common mistake"
If <code>B</code> is entered as a row vector (spaces instead of semicolons), <code>A\B</code> fails with a dimension error. If a coefficient lands in the wrong column, MATLAB still returns an answer, so rely on the checks above to catch placement errors.
:::

## Check Your Understanding

:::quickcheck
Q: The physiology gives eight equations but there are nine unknowns. What supplies the ninth equation?
A: Conservation of blood volume: Vsa + Vsv + Vpa + Vpv = Vtotal. It holds unless the subject is bleeding.
:::

:::quickcheck
Q: Which row of A represents Vsv − Csv·Psv = Vsvo, using the order [Vsa Vsv Vpa Vpv Q Psa Psv Ppa Ppv]?
A: <code>[0 1 0 0 0 0 -Csv 0 0]</code>, with Vsvo in the matching entry of B. Vsv is column 2 and Psv is column 7.
:::

:::quickcheck
Q: How would you simulate a hemorrhage that removes 0.5 L of blood in the full 9 × 9 system?
A: Change only the right-hand side of the conservation equation, in B, from Vtotal to Vtotal − 0.5 and solve again with <code>X = A\B</code>.
:::

## Practice This Topic

:::practice unit=9 topic=solving-the-model
Practice: Solving the Cardiovascular Model
:::
