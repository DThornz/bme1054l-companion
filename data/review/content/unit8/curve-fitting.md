---
id: curve-fitting
unit: 8
title: Curve Fitting & Regression
kicker: Unit 8 · Introduction to Numerical Methods
summary: Using a function to describe a data set. Least-squares lines and polynomials with polyfit and polyval, and judging how good a fit is with residuals and the sum of squared errors.
minutes: 12
---
## Describing Data With a Function

A function can relate to a data set in two ways. It may go through every data point (that is **interpolation**, covered in the previous topic), or it may follow the overall trend without hitting each point. The second case is **regression**, or curve fitting: the function is chosen to come as close as possible to the data, using a measure of the total deviation.

Linear and polynomial regression are the workhorses. The simplest model is a straight line:

:::eq label="Line"
y = a_1 x + a_0
:::

Some points lie right on a fitted line and others are off by varying amounts. To compare how good different curves are, we look at the difference between each actual y-value and the value the model calculates. That difference is the **residual**.

## Residuals and Least Squares

:::eq label="Residual"
r_i = y_i - \hat{y}_i
:::

Here $y_i$ is the measured value and $\hat{y}_i$ is the value from the fitted function at the same $x_i$. Adding the raw residuals is a poor measure because positive and negative values cancel. The **least-squares** approach squares each residual first, then adds them:

:::eq label="Sum of squared errors"
SSE = \sum_{i=1}^{N} \left( y_i - \hat{y}_i \right)^2
:::

The best-fit curve of a given form is the one with the smallest SSE. The 2-norm of the residual vector, <code>norm(r)</code>, is the square root of the same quantity, so a smaller norm means a smaller SSE.

## Polynomial Regression

A polynomial of degree $n$ has the general form:

:::eq label="Polynomial"
p_n(x) = a_n x^n + a_{n-1} x^{n-1} + \dots + a_2 x^2 + a_1 x + a_0
:::

A first-degree polynomial is a line. Two points determine one line, and in general $n+1$ data points determine one polynomial of degree $n$ that passes through all of them. With more than $n+1$ points, a degree-$n$ polynomial generally cannot hit every point, so we look for the one that minimizes the sum of squared errors. That is **polynomial regression**.

## polyfit and polyval

Two MATLAB functions do the work:

- <code>a = polyfit(x, y, n)</code> returns the coefficient vector <code>a</code> of the degree-$n$ polynomial that best fits the data, listed from the highest power down: <code>[a_n ... a_1 a_0]</code>.
- <code>ypol = polyval(a, xvals)</code> evaluates that polynomial at the points in <code>xvals</code>.

The lecture's example fits a 2nd-order polynomial to x = 0:5, y = [15 10 9 6 2 0] and estimates the sum of squared errors:

```matlab run caption="Quadratic fit and its sum of squared errors"
x = 0:5;
y = [15 10 9 6 2 0];
a = polyfit(x, y, 2);
fprintf('y = %.4f x^2 + %.4f x + %.4f\n', a);
ypol = polyval(a, x);
res = y - ypol;
fprintf('SSE = %.4f, norm = %.4f\n', sum(res.^2), norm(res));
```

The fit is $y = 0.0536x^2 - 3.1821x + 14.4643$. The SSE is the sum of the squared differences between <code>y</code> and the polynomial's values at each x.

:::callout kind="mistake" title="Common mistake"
Plotting <code>polyval(a, x)</code> only at the data x-values draws the fit as a ragged line connecting a few points. For a smooth curve, evaluate on a fine grid such as <code>xs = linspace(min(x), max(x), 200)</code> and plot <code>polyval(a, xs)</code>.
:::

```matlab
xs = linspace(0, 5, 200);
plot(x, y, 'ro', xs, polyval(a, xs), 'b-')
xlabel('x'); ylabel('y')
```

## Interpolating Versus Regressing

Take five points, x = [1 2 4 5 7] and y = [11 13 15 25 40]. A 4th-order polynomial has five coefficients, so it passes through every point and its residuals are essentially zero. A polynomial of order 3 or lower cannot, so it regresses the data. You cannot choose an order of 5 or higher with only five points.

```matlab run caption="Order 4 interpolates five points; order 2 regresses them"
x = [1 2 4 5 7];
y = [11 13 15 25 40];
p4 = polyfit(x, y, 4);
p2 = polyfit(x, y, 2);
fprintf('order 4 max |residual| below 1e-6: %d\n', max(abs(y - polyval(p4, x))) < 1e-6);
fprintf('quadratic: y = %.4f x^2 + %.4f x + %.4f\n', p2);
fprintf('quadratic SSE = %.4f\n', sum((y - polyval(p2, x)).^2));
```

The lecture presents the quadratic as $y = 0.94x^2 - 2.8x + 13$ and tabulates the error at each point. Adding the squared errors gives about 13.3 when the rounded coefficients are used. The unrounded coefficients that <code>polyfit</code> returns give the true minimum, 11.56. Every other quadratic, including the rounded one, has a larger SSE.

| x | y | quadratic | error | error² |
| --- | --- | --- | --- | --- |
| 1 | 11 | 11.14 | 0.14 | 0.019 |
| 2 | 13 | 11.16 | -1.84 | 3.38 |
| 4 | 15 | 16.84 | 1.84 | 3.38 |
| 5 | 25 | 22.50 | -2.50 | 6.25 |
| 7 | 40 | 39.46 | -0.54 | 0.29 |

:::callout kind="remember" title="Remember"
A higher order always fits at least as well, and with $n+1$ points the degree-$n$ polynomial reaches zero error. A smaller error is not the same as a better model. Extra coefficients also fit measurement noise and can swing wildly between points, so choose the lowest order that describes the trend.
:::

## The Basic Fitting Tool and Judging a Fit

The lecture's second method is the Figure window: plot the data, open **Tools → Basic Fitting**, choose the polynomial order, and tick "show equations". The tool offers the same fits as <code>polyfit</code>, and it can plot the residuals as a bar plot and display their norm.

:::callout kind="sandbox" title="Sandbox Limitation"
The Basic Fitting tool is part of MATLAB's Figure window and isn't available in this browser sandbox. Use <code>polyfit</code> and <code>polyval</code> to get the same polynomials, and compute residuals with <code>y - polyval(a, x)</code>.
:::

To judge a fit, look at the residuals as well as the curve. Plot them with <code>bar(x, y - polyval(a, x))</code> and compute <code>norm</code> of the residual vector. Residuals scattered around zero with no pattern suggest a reasonable model. A visible pattern suggests the model shape is wrong.

:::quickcheck
Q: Why does least squares square the residuals before adding them?
A: Raw residuals can be positive or negative, and they cancel when summed. Squaring makes each term positive so that every deviation counts toward the total error.
:::

:::quickcheck
Q: A straight line fits 12 nearly linear points with small, scattered residuals, and an 11th-degree polynomial passes through every point. Is the polynomial the better model?
A: Not necessarily. A degree-11 polynomial through 12 points always has zero error, so it also fits the noise and can swing between points. Small, patternless residuals from the line suggest it captures the trend.
:::

:::quickcheck
Q: What is the difference between interpolating and regressing a data set with a polynomial?
A: An interpolating polynomial (degree n for n+1 points) passes through every point. A regression polynomial has fewer coefficients than points and instead minimizes the sum of squared errors, so it follows the trend without hitting each point.
:::

## Practice This Topic

:::practice unit=8 topic=curve-fitting
Practice: Curve Fitting & Regression
:::
