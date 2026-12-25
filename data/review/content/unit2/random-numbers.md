---
id: random-numbers
unit: 2
title: Random Numbers
kicker: Unit 2 · Built-In Functions
summary: Generating uniform random numbers with rand and Gaussian random numbers with randn, and scaling each one to a chosen range, mean, and standard deviation.
minutes: 10
---
## Two Kinds of Random Numbers

MATLAB can generate two types of random numbers, and they have very different shapes:

- **Uniform** numbers from `rand`. Every value between 0 and 1 is equally likely.
- **Gaussian** (normal) numbers from `randn`. Values cluster around the mean and become rarer the farther you go from it, following the familiar bell curve.

Random numbers are used to simulate measurement data, noise, and variability before real data is available. A new set of values is produced every time you call the function, so only the *size* and *statistics* of the output are predictable.

## Uniform Numbers with rand

`rand` accepts up to two inputs that set the size of the result.

| Call | Result |
| --- | --- |
| `rand` | One uniform number between 0 and 1 |
| `rand(n)` | An n-by-n matrix of uniform numbers |
| `rand(m,n)` | An m-by-n matrix of uniform numbers |

```matlab run caption="The inputs of rand set the size, not the range"
a = rand(2);
b = rand(3,2);
disp(size(a))
disp(size(b))
```

The first input is always the number of **rows** and the second is the number of **columns**. So `rand(4,1)` is a column vector and `rand(1,4)` is a row vector.

## Scaling rand to a Range

The raw output is always between 0 and 1. To get numbers between two values a and b (with a < b), stretch by the width of the interval and shift by the lower limit:

:::eq label="Uniform on [a, b]"
x = a + (b - a)\,\texttt{rand}
:::

```matlab run caption="Uniform numbers between 5 and 8, and random integers between 10 and 20"
u = 5 + (8 - 5)*rand(2);
disp(size(u))
k = round(10 + (20 - 10)*rand(2,1));
disp(size(k))
```

The first command returns a 2-by-2 matrix of uniform numbers between 5 and 8. The second returns a 2-by-1 column of random **integers** between 10 and 20: `round` converts the decimals into whole numbers.

:::callout kind="mistake" title="Common mistake"
Multiplying by the upper limit instead of the width. `10 + 20*rand` spans 10 to 30, not 10 to 20. The multiplier is $b - a$, not $b$.
:::

:::callout kind="note" title="Rounded values and the end points"
When you round a scaled `rand`, the smallest and largest integers each receive only half an interval. In `round(10+(20-10)*rand)`, the values 10 and 20 are about half as likely as 11 through 19. If equal probability matters, a different approach is needed.
:::

## Gaussian Numbers with randn

`randn` takes the same size inputs as `rand`, but each value is a Gaussian number with a **mean of 0** and a **standard deviation of 1**.

| Call | Result |
| --- | --- |
| `randn(n)` | An n-by-n matrix of Gaussian numbers |
| `randn(m,n)` | An m-by-n matrix of Gaussian numbers |

Gaussian numbers are **not limited to the interval 0 to 1**. They can be negative or greater than 1. For example, `randn(2)` might return -0.4326, 0.1253, -1.6656, and 0.2877.

:::diagram caption="The Gaussian bell curve. About 34.13% of values fall within one standard deviation on each side of the mean, so about 68.26% fall between -1 and 1."
<svg viewBox="0 0 400 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bell curve with standard deviations marked from minus three to plus three">
  <line x1="20" y1="150" x2="380" y2="150" stroke="currentColor" opacity="0.3"/>
  <path d="M20,148 C80,148 110,140 140,110 C165,70 180,30 200,30 C220,30 235,70 260,110 C290,140 320,148 380,148" fill="none" stroke="currentColor" stroke-width="2"/>
  <line x1="140" y1="150" x2="140" y2="108" stroke="currentColor" stroke-dasharray="3,3" opacity="0.5"/>
  <line x1="260" y1="150" x2="260" y2="108" stroke="currentColor" stroke-dasharray="3,3" opacity="0.5"/>
  <line x1="200" y1="150" x2="200" y2="30" stroke="currentColor" stroke-dasharray="3,3" opacity="0.5"/>
  <g font-family="DM Mono, monospace" font-size="11" text-anchor="middle" fill="currentColor">
    <text x="80" y="168" opacity="0.6">-2</text>
    <text x="140" y="168" opacity="0.6">-1</text>
    <text x="200" y="168" opacity="0.6">0</text>
    <text x="260" y="168" opacity="0.6">1</text>
    <text x="320" y="168" opacity="0.6">2</text>
    <text x="200" y="184" opacity="0.5">standard deviations</text>
    <text x="170" y="100" opacity="0.7">34.13%</text>
    <text x="230" y="100" opacity="0.7">34.13%</text>
  </g>
</svg>
:::

## Scaling randn to a Mean and Standard Deviation

To get a Gaussian set with mean $m$ and standard deviation $s$, multiply by the standard deviation and add the mean:

:::eq label="Gaussian with mean m and standard deviation s"
x = m + s\,\texttt{randn}
:::

```matlab run caption="Ten Gaussian numbers with mean 8 and standard deviation 1.5"
g = 8 + 1.5*randn(1,10);
disp(size(g))
```

This is a row vector because the size is `(1,10)`. Use `m + s*randn(n,1)` for a column vector of n values. Because ten values are a small sample, their own mean and standard deviation land near, but not exactly on, 8 and 1.5. Larger samples get closer.

If you set $s = 0$, the random part disappears: `7 + 0*randn(1,4)` is just `7 7 7 7`.

:::callout kind="mistake" title="Common mistake"
Swapping the mean and the standard deviation. `50 + 10*randn(100,1)` has a mean of 50 and a standard deviation of 10. `10 + 50*randn(100,1)` has a mean of 10 and a standard deviation of 50.
:::

## Choosing the Right Generator

| You need | Use |
| --- | --- |
| Values equally likely anywhere in an interval | `a + (b-a)*rand(m,n)` |
| Whole numbers in an interval | `round(a + (b-a)*rand(m,n))` |
| Measurements that cluster around an average | `m + s*randn(m,n)` |

Simulated heart rates around an average are Gaussian. Simulated values that could land anywhere in a narrow range, with no preferred center, are uniform.

:::quickcheck
Q: Write an expression for 8 uniform random numbers between 2 and 5 in a row vector.
A: `2 + (5-2)*rand(1,8)`, or equivalently `2 + 3*rand(1,8)`.
:::

:::quickcheck
Q: What do the values of `randn` have as a mean and a standard deviation?
A: A mean of 0 and a standard deviation of 1, and they are not restricted to the range 0 to 1.
:::

:::quickcheck
Q: What does `72 + 4*randn(200,1)` produce?
A: A column of 200 Gaussian values with a mean of about 72 and a standard deviation of about 4.
:::

## Practice This Topic

:::practice unit=2 topic=random-numbers
Practice: Random Numbers
:::
