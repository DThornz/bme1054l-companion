---
id: basic-plots
unit: 4
title: The plot Command
kicker: Unit 4 · Plotting
summary: How plot turns two vectors into a curve, why the vectors must be the same length, and how to plot a function by choosing a range of x and using element-wise operators.
minutes: 9
---
## What a Plot Contains

A figure is built from a few standard parts. Lecture 4 lists them: the **x- and y-axis labels**, the **title**, the **tick marks**, a **legend** when there is more than one curve, and **data symbols** (markers) drawn at the data points. In MATLAB each of these can be added with a command, and most of them are optional. The one thing every plot needs is data.

## The Basic plot Command

The simplest case is two one-dimensional vectors:

```matlab
plot(x, y)
```

MATLAB pairs the elements of the two vectors by position. The k-th element of `x` and the k-th element of `y` become the point (x(k), y(k)), and the curve is drawn as straight line segments joining those points in order.

For example, take the data set

| X | 1 | 4 | 6 | 10 | 20 |
| --- | --- | --- | --- | --- | --- |
| Y | 10 | 15 | 25 | 8 | 16 |

The points are (1, 10), (4, 15), (6, 25), (10, 8), and (20, 16). To plot them, store the coordinates in two vectors and call plot:

```matlab
X = [1, 4, 6, 10, 20];
Y = [10, 15, 25, 8, 16];
plot(X, Y)
```

The first argument is always the horizontal axis and the second is the vertical axis. `plot(Y, X)` draws the same points with the axes interchanged.

## The Equal-Length Rule

:::callout kind="remember" title="Remember"
Both vectors passed to plot must have the same number of elements. Each x needs a y to pair with.
:::

If the lengths differ, MATLAB cannot form every point and reports an error instead of a figure:

```matlab
A = 1:3;
B = [4, 5];
plot(A, B)   % error: A has 3 elements, B has 2
```

Counting elements matters most when a vector comes from a range. The range `0:0.1:2*pi` runs from 0 in steps of 0.1 and stops at the last value that does not pass 2π, which is 6.2. That is 62 steps and **63** points. A y-vector computed from it has 63 elements too.

```matlab run caption="Counting the points in a range"
x = 0:0.1:2*pi;
y = sin(x);
fprintf('x has %d points, y has %d points\n', numel(x), numel(y));
```

## Plotting a Function

To plot a function y = f(x), first pick a range of x values and a step size. The step size sets how many equally spaced points you get. Then compute y from x and call plot.

For the line y = 3x + 2 over the range -10 to 10 in steps of 1 (21 points):

```matlab
x = -10:1:10;
y = 3*x + 2;
plot(x, y)
```

The multiplication `3*x` scales every element of the vector, so y has 21 elements as well.

## Element-Wise Operators

Nonlinear functions need a bit more care. For y = 3x² + 2, this fails:

```matlab
x = -10:1:10;
y = 3*x^2 + 2;   % error
```

`x^2` means "multiply the matrix x by itself", which is not defined for a 1-by-21 row vector. You want to square each element separately, and the operator for that is `.^`:

```matlab
y = 3*x.^2 + 2;   % each element of x is squared
plot(x, y)
```

The same rule applies to multiplication and division of two vectors: use `.*` and `./`. Multiplying or dividing by a scalar needs no dot.

```matlab run caption="Element-wise operators produce one value per element of x"
x = -2:2;
y = 3*x.^2 + 2;
fprintf('%d ', y);
fprintf('\n');
```

:::callout kind="mistake" title="Common mistake"
Writing <code>x^2</code> instead of <code>x.^2</code> for a vector <code>x</code>. The error comes from the line that computes y, not from plot. Whenever a function of a vector involves a power, a product of two vectors, or a quotient of two vectors, check that the operator has a dot.
:::

## Choosing a Step Size

Because plot joins points with straight segments, a curve is only as smooth as the spacing of its points. Plotting y = 3x² + 2 with a step of 1 gives 21 points and a visibly angular curve. A step of 0.1 gives 201 points and looks smooth, with no change to the code except the range:

```matlab
x = -10:0.1:10;
y = 3*x.^2 + 2;
plot(x, y)
```

If a smooth function looks jagged, the usual cause is too few points. A finer step is almost always the fix.

:::callout kind="sandbox" title="Sandbox Limitation"
The runnable examples on Review pages don't draw figures, so the plotting code in this chapter is shown as read-only. Run it in MATLAB or MATLAB Online, or on the <a href="#/sandbox">MATLAB Sandbox</a> page in a browser with WebGPU support. The counting and element-wise examples above run here.
:::

## Check Your Understanding

:::quickcheck
Q: What goes wrong with plot(1:3, [4 5])?
A: The vectors have 3 and 2 elements. plot needs equal lengths, so MATLAB returns an error instead of a figure.
:::

:::quickcheck
Q: Why does y = 3*x^2 + 2 fail for x = -10:1:10, and how is it fixed?
A: x^2 is a matrix power, which is not defined for a row vector. Use the element-wise operator: y = 3*x.^2 + 2.
:::

:::quickcheck
Q: In plot(time, conc), which quantity is on the vertical axis?
A: conc. The first argument is the horizontal axis and the second argument is the vertical axis.
:::

## Practice This Topic

:::practice unit=4 topic=basic-plots
Practice: The plot Command
:::
