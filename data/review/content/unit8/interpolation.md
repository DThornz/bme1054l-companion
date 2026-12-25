---
id: interpolation
unit: 8
title: Interpolation
kicker: Unit 8 · Introduction to Numerical Methods
summary: Estimating y at x-values where no measurement was taken, using linear and cubic spline interpolation with interp1, and knowing when an estimate stops being trustworthy.
minutes: 9
---
## Estimating Between Measurements

Suppose you collect a set of x–y data during an experiment, such as drug concentration in blood at a handful of sample times. Nothing was measured at times in between, yet you may need a value there. **Interpolation** uses the data you have to estimate $y$ at an $x$ where you did not take a measurement.

The two most common techniques are **linear interpolation**, which connects neighboring data points with straight lines, and **cubic spline interpolation**, which passes a smooth curve through the points. Both are done with the same MATLAB function, <code>interp1</code>.

## Linear Interpolation

Between two neighboring points $(x_1, y_1)$ and $(x_2, y_2)$, linear interpolation estimates $y$ along the straight line that joins them:

:::eq label="Linear interpolation"
y = y_1 + \frac{y_2 - y_1}{x_2 - x_1}\,(x - x_1)
:::

The lecture's first example uses these data:

| x | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| y | 15 | 10 | 9 | 6 | 2 | 0 |

To estimate $y$ at $x = 2.5$, the point lies halfway between $(2, 9)$ and $(3, 6)$, so the estimate is $(9 + 6)/2 = 7.5$. MATLAB does that in one call:

```matlab run caption="Linear interpolation: interp1(x, y, xnew)"
x = 0:5;
y = [15, 10, 9, 6, 2, 0];
est = interp1(x, y, 2.5);
fprintf('y at x = 2.5 is %.2f\n', est);
```

The syntax is <code>interp1(x, y, xnew)</code>. The input <code>xnew</code> can be a single value or a vector of many points, and <code>interp1</code> returns one estimate for each.

```matlab run caption="xnew as a vector"
x = 0:5;
y = [15, 10, 9, 6, 2, 0];
vals = interp1(x, y, [0.5 4.5]);
fprintf('%.1f  %.1f\n', vals);
```

## Spline Interpolation

Straight segments leave visible corners at every data point. A **cubic spline** fits a smooth cubic curve through the points instead. Request it by adding the string <code>'spline'</code> as a fourth argument:

```matlab run caption="Spline interpolation: interp1(x, y, xnew, 'spline')"
x = 0:5;
y = [15, 10, 9, 6, 2, 0];
lin = interp1(x, y, 3.2);
spl = interp1(x, y, 3.2, 'spline');
fprintf('linear: %.4f   spline: %.4f\n', lin, spl);
```

At $x = 3.2$ the two methods agree closely (5.2000 and 5.1872) because the data are smooth there. Their behavior differs most where the data curve sharply. Both methods pass through every original data point.

:::callout kind="note" title="Method name goes last"
The method string comes after <code>xnew</code>: <code>interp1(x, y, xnew, 'spline')</code>. With no method string, <code>interp1</code> uses linear interpolation.
:::

## Comparing the Two on a Plot

Lecture Example 2 estimates $y$ on a fine grid, <code>xnew = 0.1:0.2:4.9</code>, with both methods and plots them together. The linear result appears as straight segments (red) and the spline result as a smooth curve (blue):

```matlab
x = 0:5;
y = [15 10 9 6 2 0];
xnew = 0.1:0.2:4.9;
ynewlinear = interp1(x, y, xnew);
ynewspline = interp1(x, y, xnew, 'spline');
plot(x, y, '*', xnew, ynewlinear, 'r-', xnew, ynewspline, 'b-')
legend('Data', 'Linear', 'Spline')
```

Each x–y pair in <code>plot</code> is followed by its own style string. The stars mark the measured points, and every estimated curve passes through them.

:::callout kind="try" title="Try it"
Change the grid to <code>xnew = 0:0.05:5</code> and plot again. The red curve still has corners at the data points while the blue one stays smooth.
:::

## Outside the Data: Interpolation Is Not Extrapolation

Interpolation is reliable between the smallest and largest measured $x$. Asking for a value outside that range is **extrapolation**, which is a guess about a region with no data. By default <code>interp1</code> refuses and returns <code>NaN</code>:

```matlab run caption="A query outside the data range returns NaN"
x = 0:5;
y = [15, 10, 9, 6, 2, 0];
v = interp1(x, y, 6);
fprintf('isnan(v) = %d\n', isnan(v));
```

You can request extrapolation, for example <code>interp1(x, y, 6, 'linear', 'extrap')</code>, but treat the answer with suspicion. For these data it returns $-2$, a negative value for a quantity that falls to 0. A spline can behave even less sensibly: <code>interp1(x, y, 6, 'spline')</code> gives about 3.07, a value that rises even though the data are falling.

:::callout kind="mistake" title="Common mistake"
Trusting an estimate because MATLAB returned a number. Outside the measured range, even a smooth-looking spline has no data to anchor it. Gather a measurement there, or report that the value lies outside the range.
:::

Two more rules for <code>interp1</code>. The x-values must be distinct, since a repeated x would assign two different y-values to the same point and produces the error "Sample points must be unique." And <code>x</code> and <code>y</code> must have the same number of elements.

:::quickcheck
Q: You call interp1(x, y, 2.5) and then interp1(x, y, 2.5, 'spline') on the same data. Which one is the default, and which is smoother?
A: The call with no method string is linear interpolation (the default), which connects points with straight segments. The 'spline' call is the smoother curve. Both pass through every data point.
:::

:::quickcheck
Q: x = 0:5 and you ask for interp1(x, y, 8). What do you get, and why?
A: NaN. The value 8 is outside the measured range 0 to 5, and interp1 does not extrapolate unless you request it.
:::

## Practice This Topic

:::practice unit=8 topic=interpolation
Practice: Interpolation
:::
