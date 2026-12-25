---
id: variables-scripts
unit: 1
title: Variables, Calculations & Script Files
kicker: Unit 1 · MATLAB Environment
summary: Using the Command Window as a calculator, storing values in variables, controlling output with the semicolon, the common math functions, and writing, commenting, and running script M-files.
minutes: 10
---
## The Command Window as a Calculator

Type a scalar operation at the command prompt and press Enter. If you do not assign the result to a variable, MATLAB stores it in the default variable `ans`.

```matlab run caption="An unassigned result goes into ans"
3 + 5
```

The common operations and functions from the lecture table are below.

| Operation | MATLAB command |
| --- | --- |
| addition, subtraction | `+`, `-` |
| multiplication, division | <code>*</code>, `/` |
| absolute value of x | `abs(x)` |
| square root of x | `sqrt(x)` |
| e to the x | `exp(x)` |
| natural logarithm (ln x) | `log(x)` |
| base-10 logarithm | `log10(x)` |
| sin, cos, tan | `sin(x)`, `cos(x)`, `tan(x)` |
| arcsin, arccos, arctan | `asin(x)`, `acos(x)`, `atan(x)` |
| n factorial | `gamma(n+1)` |
| e, pi | `exp(1)`, `pi` |

## Storing Values in Variables

Assign a value with <code>name = expression</code>. Later statements can use earlier variables, and a variable can be updated by assigning to it again.

```matlab
x = 3
y = x + 4
z = 2*y + 2*x
z = z + 1
```

An assignment stores a **value**, not a formula. After `y = x + 4`, changing `x` later does not change `y`; you would have to run the `y` line again. Variable names must start with a letter and can contain letters, digits, and underscores, and they are case sensitive.

:::callout kind="mistake" title="Common mistake"
MATLAB has no implied multiplication. Write <code>2*y</code>, not <code>2y</code>, and <code>P*r*t</code>, not <code>P r t</code>.
:::

## The Semicolon

MATLAB prints the result of every assignment unless the statement ends with a semicolon. When you only need the final answer, end the intermediate commands with `;`. The assignment still happens; only the printing is suppressed.

```matlab run caption="x and z print; y is stored silently"
x = 3
y = x + 4;
z = 2*y
```

## Order of Operations

MATLAB follows the usual precedence: parentheses first, then exponents, then multiplication and division (left to right), then addition and subtraction. This matters when you translate a formula. The ideal gas law solved for moles is:

:::eq label="Ideal gas law"
n = \frac{PV}{RT}
:::

The denominator needs parentheses, because <code>P*V/R*T</code> would multiply by T instead of dividing.

```matlab run caption="Parentheses put R*T in the denominator"
V = 1000;  T = 300;  P = 100;  R = 8.314;
n = P*V/(R*T)
wrong = P*V/R*T
```

## Writing a Script M-File

Typing at the prompt is good for simple, low-level work. To run a set of commands repeatedly, possibly with different inputs, put them in a **script M-file**: a file with a `.m` extension that holds the same commands you would type at the prompt. Open the Editor from the File menu or by typing `edit`.

There are three main ways to write MATLAB code:

1. Enter commands in the Command Window (a calculator, for simple work).
2. Write a script M-file (the commands run in order when the file is executed).
3. Write a function M-file (creates a function with inputs and outputs, covered later in the course).

Text after a `%` is a **comment**: it is not executed and is there to explain the code. Define all variables first, then perform the calculations. You can run a saved script by pressing the Run (play) button in the Editor, or by typing the file name at the command prompt and pressing Enter.

```matlab
% Simple interest: I = P*r*t   (r is a decimal rate, t is in years)
P = 1000;      % principal ($)
r = 0.05;      % yearly rate
t = 1.5;       % years
I = P*r*t      % interest paid, 75
```

The lecture's second script solves the ideal gas law for n with V = 1000 m^3, T = 300 K, P = 100 kPa, MW = 29 kg/kmol, and R = 8.314, converts moles to mass with <code>m = n*MW</code>, and then reruns the calculation for V = 1200, 1300, and 1400 to build m1, m2, and m3. The final values are n = 40.0930 kmol and m = 1162.70 kg for V = 1000.

:::callout kind="try" title="Try it"
Store several circle diameters in a vector <code>d</code> and compute <code>A = pi*d.^2/4</code>. The dot in <code>.^</code> squares each element separately, so one line produces every area. Then change one diameter and rerun the script.
:::

## Check Your Understanding

:::quickcheck
Q: What value does z have after x=3, y=x+4, z=2*y+2*x, z=z+1?
A: 21. y = 7, z = 2*7 + 2*3 = 20, and the last line adds 1.
:::

:::quickcheck
Q: What is the difference between log(x) and log10(x)?
A: log(x) is the natural logarithm (ln x), and log10(x) is the base-10 logarithm.
:::

:::quickcheck
Q: How do you run a saved script?
A: Press the play button in the Editor, or type the script's file name at the command prompt and press Enter.
:::

## Practice This Topic

:::practice unit=1 topic=variables-scripts
Practice: Variables, Calculations & Script Files
:::
