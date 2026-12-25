---
id: math-functions
unit: 2
title: Math Functions & Function Syntax
kicker: Unit 2 · Built-In Functions
summary: How a built-in function call is built from a name, inputs, and outputs, and how MATLAB's logarithm, exponential, rounding, discrete-math, and trigonometric functions behave on scalars and arrays.
minutes: 12
---
## Why Use Built-In Functions?

One of MATLAB's most useful features is its large library of **built-in functions**. They let you perform complicated calculations (logarithms, trigonometry, statistics) with a single short command. Two properties make them especially convenient:

- The syntax is similar to other programming languages, so it feels familiar.
- Both scalars and matrices are accepted as arguments. If you pass a matrix, the function is applied to every element.

## Anatomy of a Function Call

A built-in function call has three components: a **name**, an **input** (also called an **argument**) inside parentheses, and an **output**.

```matlab run caption="One input, one output: sqrt works on scalars and on every element of an array"
x = 16;
a = sqrt(x)
y = [9, 36, 16];
b = sqrt(y)
```

Here the name is `sqrt`, the argument is `x` (or `y`), and the output is stored in `a` (or `b`). A scalar input gives a scalar result, and a vector input gives a vector of the same size.

Some functions need **several inputs**. For example, `rem` needs a dividend and a divisor:

```matlab
rem(25, 4)     % remainder of 25 divided by 4  ->  ans = 1
```

Other functions return **several outputs**. `size` returns the number of rows and columns. With one output variable, both numbers are stored in a single array. With two output variables in square brackets, each number goes into its own variable:

```matlab run caption="size with one and with two output variables"
a = [4, 2, 7; 1, 5, 6];
b = size(a)
[rows, cols] = size(a)
```

:::callout kind="remember" title="Remember"
The number of outputs is decided by how you call the function. `b = size(a)` asks for one output (an array), while `[rows, cols] = size(a)` asks for two separate outputs. The brackets go on the left of the equals sign.
:::

## Logarithms, Exponentials, and Roots

The table lists the common math functions from the lecture. All of them accept scalars or arrays.

| Function | What it does | Example |
| --- | --- | --- |
| `abs(x)` | Absolute value | `abs(-3)` returns 3 |
| `sqrt(x)` | Square root | `sqrt(85)` returns 9.2195 |
| `nthroot(x,n)` | Real nth root | `nthroot(-2,3)` returns -1.2599 |
| `sign(x)` | -1, 0, or +1 for negative, zero, or positive | `sign(-8)` returns -1 |
| `rem(x,y)` | Remainder of x/y | `rem(25,4)` returns 1 |
| `exp(x)` | e raised to the power x | `exp(10)` returns 2.2026e+04 |
| `log(x)` | Natural logarithm, ln(x) | `log(10)` returns 2.3026 |
| `log10(x)` | Base-10 logarithm | `log10(10)` returns 1 |
| `log2(x)` | Base-2 logarithm | `log2(8)` returns 3 |

Three points to watch:

1. In MATLAB, `log` is the **natural** logarithm, as in most programming languages. The mathematical formula $|\ln x|$ is written `abs(log(x))`.
2. There is no built-in function for a logarithm in any other base. Use the change-of-base rule. For example, $\log_4 33$ is `log(33)/log(4)`, which is 2.5222.
3. `exp(x)` raises e to a power. It is different from scientific notation: `5e3` means $5 \times 10^3 = 5000$.

:::eq label="Change of base"
\log_b(x) = \frac{\ln(x)}{\ln(b)}
:::

```matlab
x = -4:2:4;      % -4  -2  0  2  4
log(x)           % complex values for negatives, -Inf for 0
exp(x)           % 0.0183  0.1353  1.0000  7.3891  54.5982
rem(x, 3)        % -1  -2  0  2  1
```

`log` of a negative number does not cause an error: MATLAB returns a complex result. `log(0)` is `-Inf`. `rem` keeps the sign of the dividend, which is why `rem(-4, 3)` is -1.

:::callout kind="mistake" title="Common mistake"
Writing `ln(x)` or `log4(33)`. Neither exists in MATLAB. Use `log` for the natural logarithm and the change-of-base rule for other bases.
:::

## Rounding Functions

Four functions turn a decimal number into an integer. They differ in the direction they round.

| Function | Rule | `x = 8.6` | `x = -8.6` |
| --- | --- | --- | --- |
| `round(x)` | Nearest integer | 9 | -9 |
| `fix(x)` | Toward zero (truncate) | 8 | -8 |
| `floor(x)` | Toward negative infinity | 8 | -9 |
| `ceil(x)` | Toward positive infinity | 9 | -8 |

```matlab run caption="The four rounding rules on the same vector"
x = [-4.2, -3.51, 2.1, 5.6];
disp(round(x))
disp(fix(x))
disp(floor(x))
disp(ceil(x))
```

For positive numbers, `fix` and `floor` agree. For negative numbers, `fix` and `ceil` agree. Choose by what the quantity means: if a partial syringe or rack still needs a whole one, round **up** with `ceil`.

## Discrete Mathematics Functions

These functions expect **integer** inputs, except `rats`, which accepts a decimal number.

| Function | What it does | Example |
| --- | --- | --- |
| `factor(x)` | Prime factors of x | `factor(12)` returns 2 2 3 |
| `gcd(x,y)` | Greatest common divisor | `gcd(10,15)` returns 5 |
| `lcm(x,y)` | Least common multiple | `lcm(2,5)` returns 10 |
| `factorial(x)` | x! | `factorial(6)` returns 720 |
| `nchoosek(n,k)` | Ways to choose k items from n | `nchoosek(10,3)` returns 120 |
| `primes(x)` | All primes up to x | `primes(10)` returns 2 3 5 7 |
| `isprime(x)` | 1 if prime, 0 if not | `isprime(7)` returns 1 |
| `rats(x)` | Write x as a fraction | `rats(1.5)` returns 3/2 |

For 134 and 12, `gcd(134,12)` is 2, `lcm(134,12)` is 804, and `isprime(134)` is 0. There are 32 prime numbers below 134, which you can count with `numel(primes(134))`.

:::callout kind="sandbox" title="Sandbox Limitation"
`gcd`, `factor`, `nthroot`, `rats`, and `asind` are not supported in this browser sandbox, so examples using them are read-only. Run them in MATLAB itself.
:::

## Trigonometric Functions

MATLAB includes standard and hyperbolic trigonometric functions. Most of them expect angles in **radians**. Three versions use **degrees**: `sind`, `cosd`, and `tand`, together with their inverses `asind`, `acosd`, and `atand`.

| Function | Meaning | Example |
| --- | --- | --- |
| `sin(x)`, `cos(x)`, `tan(x)` | x in radians | `cos(pi)` returns -1 |
| `asin(x)` | Inverse sine, result in radians | `asin(-1)` returns -1.5708 |
| `sinh(x)`, `asinh(x)` | Hyperbolic sine and its inverse | `sinh(pi)` returns 11.5487 |
| `sind(x)` | Sine, x in degrees | `sind(90)` returns 1 |
| `asind(x)` | Inverse sine, result in degrees | `asind(1)` returns 90 |

```matlab
theta = 30*pi/180;     % convert 30 degrees to radians
sin(theta)             % 0.5000
sind(30)               % 0.5000  (no conversion needed)
asin(0.5)              % 0.5236  (radians, not degrees)
```

A ramp makes the practical difference clear. The height gained by a ramp of length L inclined at an angle θ is the length times the sine of the angle:

:::eq label="Height of a ramp"
h = L \sin\theta \quad\Rightarrow\quad \theta = \sin^{-1}\!\left(\frac{h}{L}\right)
:::

```matlab
h = 3*sind(20)             % 3 m ramp at 20 degrees: 1.0261 m
theta = asind(1.2/6)       % 6 m ramp that rises 1.2 m: 11.5370 degrees
```

:::callout kind="mistake" title="Common mistake"
Passing degrees to `sin`. The command `sin(20)` treats 20 as radians and returns 0.9129, which would make the 3 m ramp appear to rise about 2.74 m. Use `sind(20)`, or convert first with `20*pi/180`.
:::

:::quickcheck
Q: What does `[r, c] = size([4 2 7; 1 5 6])` store in `c`?
A: 3, the number of columns. The first output is the row count (2) and the second is the column count (3).
:::

:::quickcheck
Q: What is the difference between `fix(-8.6)` and `floor(-8.6)`?
A: `fix(-8.6)` truncates toward zero and gives -8. `floor(-8.6)` rounds toward negative infinity and gives -9.
:::

:::quickcheck
Q: Write MATLAB code for the base-4 logarithm of 33.
A: `log(33)/log(4)`. MATLAB has only log, log10, and log2, so other bases need the change-of-base rule.
:::

## Practice This Topic

:::practice unit=2 topic=math-functions
Practice: Math Functions & Function Syntax
:::
