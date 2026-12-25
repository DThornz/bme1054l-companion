---
id: circulation-anatomy
unit: 9
title: Anatomy of the Circulation
kicker: Unit 9 · Case Study: A Model of the Cardiovascular System
summary: The heart's chambers and valves, the systemic and pulmonary circuits, and how the whole system untangles into a single closed loop that the rest of the case study turns into equations.
minutes: 9
---
## Why Start With Anatomy?

Computational software lets us build mathematical models of physiological systems and processes. A good model helps us understand how the body works and what goes wrong in a disease state. In this case study you will build a model of the cardiovascular system in MATLAB, and every equation in it maps onto a piece of anatomy. Before writing any equations you need to know what the pieces are and in what order blood meets them.

The cardiovascular system has three main components:

- **The heart**, which pumps.
- **The systemic circulation**, which delivers oxygen and nutrients to the tissues of the body.
- **The pulmonary circulation**, which carries blood to the lungs and back.

## The Heart: Two Sides, Four Chambers, Four Valves

The heart has a **left** side and a **right** side. Each side has an atrium (a receiving chamber) and a ventricle (a pumping chamber), giving four chambers: the left atrium, left ventricle, right atrium, and right ventricle. Each side also has two valves.

| Side | Atrioventricular valve (atrium to ventricle) | Semilunar valve (ventricle to artery) |
| --- | --- | --- |
| Left | Mitral | Aortic |
| Right | Tricuspid | Pulmonary |

The valves open and close during each heartbeat:

- When the heart **contracts** (**systole**), blood leaves the left and right ventricles through the aortic and pulmonary valves.
- When the heart **relaxes** (**diastole**), the ventricles fill with blood from the atria through the mitral and tricuspid valves.

:::callout kind="mistake" title="Common mix-up"
The mitral and tricuspid valves are the *filling* valves between an atrium and its ventricle. The aortic and pulmonary valves are the *exit* valves of the ventricles. During systole the exit valves are the ones that open; during diastole it is the filling valves.
:::

## Blood Flow Through the Heart

Follow one trip through the heart in order:

1. The **left atrium** receives blood from the lungs. This blood was oxygenated during its passage through the lungs.
2. Blood passes through the **mitral valve** into the **left ventricle**.
3. When the ventricle contracts, the **aortic valve** opens and blood is pumped to the tissues of the body through the systemic circulation.
4. The systemic circulation returns blood to the **right atrium**. By now the blood has released its oxygen.
5. Blood passes through the **tricuspid valve** into the **right ventricle**, and the right heart pumps this deoxygenated blood through the **pulmonary valve** to the lungs.

## The Systemic and Pulmonary Circulations

In the **systemic circulation**, blood from the left ventricle enters the **aorta**, the largest artery in the body. A series of increasingly smaller arteries branches out from it (small arteries, then arterioles), reaching down to the smallest vessels, the **capillaries**. Blood from the capillaries continues into veins of increasing diameter until it reaches the largest vein in the body, the **vena cava**.

The **pulmonary circulation** follows the same pattern on the way to the lungs. Deoxygenated blood from the right ventricle enters the **pulmonary artery**, smaller arteries and arterioles lead to the pulmonary capillaries, and oxygenated blood returns through venules and veins to the left atrium by the **pulmonary veins**.

## One Closed Loop

To simplify, imagine cutting the heart in half and untangling the blood vessels. The result is a closed-loop system in which the two sides of the heart separate the two circulations. Starting at the left atrium, the loop visits these compartments in order:

| Left heart and systemic side | Right heart and pulmonary side |
| --- | --- |
| L-atrium | R-atrium |
| L-ventricle | R-ventricle |
| Aorta | Pulmonary artery |
| Systemic arteries | Pulmonary arterioles |
| Systemic arterioles | Pulmonary capillaries |
| Systemic capillaries | Pulmonary venules |
| Systemic venules | Pulmonary veins |
| Systemic veins | (back to the L-atrium) |
| Vena cava | |

:::diagram caption="The simplified closed loop: the left heart and right heart separate the systemic and pulmonary circulations, and blood returns to where it started."
<svg viewBox="0 0 420 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A closed loop with the left heart on the right, systemic circulation across the top, the right heart on the left, and pulmonary circulation across the bottom, with arrows showing the flow direction">
  <rect x="135" y="20" width="150" height="32" rx="6" fill="none" stroke="currentColor" opacity="0.7"/>
  <rect x="135" y="148" width="150" height="32" rx="6" fill="none" stroke="currentColor" opacity="0.7"/>
  <rect x="20" y="84" width="90" height="32" rx="6" fill="none" stroke="#0b7a6e"/>
  <rect x="310" y="84" width="90" height="32" rx="6" fill="none" stroke="#0b7a6e"/>
  <g font-family="DM Mono, monospace" font-size="11" text-anchor="middle" fill="currentColor">
    <text x="210" y="40">Systemic circulation</text>
    <text x="210" y="168">Pulmonary circulation</text>
    <text x="65" y="104" fill="#0b7a6e">Right heart</text>
    <text x="355" y="104" fill="#0b7a6e">Left heart</text>
  </g>
  <g stroke="currentColor" stroke-width="1.5" fill="none" opacity="0.7">
    <path d="M355,84 L355,36 L288,36"/>
    <path d="M135,36 L65,36 L65,84"/>
    <path d="M65,116 L65,164 L132,164"/>
    <path d="M288,164 L355,164 L355,116"/>
  </g>
  <g fill="currentColor" opacity="0.7">
    <polygon points="288,36 296,32 296,40"/>
    <polygon points="65,84 61,76 69,76"/>
    <polygon points="132,164 124,160 124,168"/>
    <polygon points="355,116 351,124 359,124"/>
  </g>
</svg>
:::

Because the loop is closed and its sections are in series, the same flow passes through every section. The model uses a single flow variable for the whole loop.

## Pipes, Balloons, and Pumps

The lecture's modeling idea is to represent each part of this loop by the simplest physical object that captures what it does:

- **Small vessels** (arterioles, capillaries, venules) offer significant resistance to flow. Pressure drops between the inlet and outlet of each, like water in a plumbing pipe.
- **Large vessels** (aorta and large arteries and veins, vena cava, pulmonary artery and veins) hold more volume as the pressure rises. They are modeled as compliant structures, like inflatable balloons.
- **The heart** is modeled as a pump.

The simplified model keeps four balloon-like compartments: the systemic arteries (sa), the systemic veins (sv), the pulmonary arteries (pa), and the pulmonary veins (pv), joined by the left heart (LH), the right heart (RH), and "all the other vessels" in each circulation. The next chapters give each of these parts an equation.

## Tracing the Loop in MATLAB

A cell array stores the loop's compartment names, and `mod` wraps the index so that the step after the last compartment returns to the first.

```matlab run caption="Step around the closed loop with mod and count compartments with contains"
loop = {'L-atrium','L-ventricle','Aorta','Systemic arteries','Systemic arterioles','Systemic capillaries','Systemic venules','Systemic veins','Vena cava','R-atrium','R-ventricle','Pulmonary artery','Pulmonary arterioles','Pulmonary capillaries','Pulmonary venules','Pulmonary veins'};
n = numel(loop);
start = find(strcmp(loop, 'L-atrium'));
k = 7;
idx = mod(start - 1 + k, n) + 1;
fprintf('After %d steps from the L-atrium: %s\n', k, loop{idx});
fprintf('Pulmonary compartments: %d of %d\n', sum(contains(loop, 'Pulmonary')), n);
k = 16;
idx = mod(start - 1 + k, n) + 1;
fprintf('After %d steps: %s\n', k, loop{idx});
```

:::callout kind="try" title="Try it"
Change <code>k</code> to 10 and then to 20. Which compartment is the blood in? After exactly 16 steps the blood is back where it started, which is what a closed loop means.
:::

## Check Your Understanding

:::quickcheck
Q: Which valves open during systole, and which during diastole?
A: In systole (contraction) the aortic and pulmonary valves open and blood leaves the ventricles. In diastole (relaxation) the mitral and tricuspid valves open and the ventricles fill from the atria.
:::

:::quickcheck
Q: A red blood cell leaves the right ventricle and goes once around the loop back to the right ventricle. How many heart valves does it cross, and which are they?
A: Four: the pulmonary valve (leaving the right ventricle), the mitral valve (left atrium to left ventricle), the aortic valve (leaving the left ventricle), and the tricuspid valve (right atrium to right ventricle).
:::

:::quickcheck
Q: Why are the arterioles, capillaries, and venules modeled as resistances while the aorta and vena cava are modeled as balloons?
A: The small vessels produce a significant pressure drop between inlet and outlet, so they behave like a pipe with resistance. The large vessels' volume increases as their pressure increases, so they behave like compliant balloons.
:::

## Practice This Topic

:::practice unit=9 topic=circulation-anatomy
Practice: Anatomy of the Circulation
:::
