---
id: linear-systems
unit: 8
title: Solving Linear Systems
kicker: Unit 8 · Introduction to Numerical Methods
summary: Writing a system of linear equations in matrix form A*X = B, then solving it in MATLAB with the inverse, X = inv(A)*B, or with left division, X = A\B, and checking that the answer is trustworthy.
minutes: 9
---
## Why Matrices Solve Equations

Many engineering questions boil down to several unknowns tied together by several equations. A lab technician blending stock solutions, for example, needs volumes of each stock so that the mixture contains exact amounts of several dissolved compounds. Each compound gives one equation, and each stock volume is one unknown.

A system of $n$ linear equations in $n$ unknowns has this general form:

:::eq label="General system"
\begin{aligned}
a_{11}x_1 + a_{12}x_2 + \dots + a_{1n}x_n &= b_1 \\
a_{21}x_1 + a_{22}x_2 + \dots + a_{2n}x_n &= b_2 \\
&\;\;\vdots \\
a_{n1}x_1 + a_{n2}x_2 + \dots + a_{nn}x_n &= b_n
\end{aligned}
:::

The $a_{ij}$ are coefficients and the $b_i$ are constants. Typing equations one at a time does not scale, so MATLAB works with the whole system at once in matrix form.

## Matrix Form: A*X = B

The lecture's example is a system of three equations in the unknowns $x$, $y$, and $z$:

:::eq label="Example"
\begin{aligned}
3x + 2y - z &= 10 \\
-x + 3y + 2z &= 5 \\
x - y - z &= -1
\end{aligned}
:::

Using the definition of matrix multiplication from the module on matrices, this is the same statement as one matrix equation:

:::eq label="A X = B"
\begin{bmatrix} 3 & 2 & -1 \\ -1 & 3 & 2 \\ 1 & -1 & -1 \end{bmatrix}
\begin{bmatrix} x \\ y \\ z \end{bmatrix} =
\begin{bmatrix} 10 \\ 5 \\ -1 \end{bmatrix}
:::

- **A** is the matrix of coefficients, one row per equation and one column per unknown.
- **X** is the column vector of unknowns.
- **B** is the column vector of constants on the right-hand side.

In MATLAB, enter A with semicolons between rows and B with semicolons between entries so that it is a column:

```matlab
A = [3 2 -1; -1 3 2; 1 -1 -1];
B = [10; 5; -1];
```

:::callout kind="mistake" title="Common mistake"
Typing <code>B = [10 5 -1]</code> makes a 1×3 row vector. Both solution methods below need B to be a column vector with one entry per equation, so use semicolons: <code>B = [10; 5; -1]</code>.
:::

## Method 1: The Inverse of A

In matrix algebra, $A X = B$ is solved by left-multiplying both sides by the inverse matrix $A^{-1}$:

:::eq label="Inverse method"
X = A^{-1} B
:::

The inverse is defined by the property that $A^{-1} A = I$, where $I$ is the **identity matrix**. The identity matrix has 1s on its diagonal and 0s everywhere else, so multiplying by it changes nothing:

:::eq label="Identity matrix"
I = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}
:::

MATLAB's <code>inv</code> function returns the inverse of a square matrix, so the solution is one line:

```matlab run caption="Method 1: X = inv(A)*B"
A = [3 2 -1; -1 3 2; 1 -1 -1];
B = [10; 5; -1];
X = inv(A)*B;
fprintf('x = %.4f, y = %.4f, z = %.4f\n', X);
```

The result is $x = -2$, $y = 5$, $z = -6$.

## Method 2: Left Division

The second method uses the **left division** (backslash) operator. MATLAB solves the system by Gaussian elimination, without forming the inverse:

:::eq label="Left division"
X = A \backslash B
:::

```matlab run caption="Method 2: X = A\B"
A = [3 2 -1; -1 3 2; 1 -1 -1];
B = [10; 5; -1];
X = A\B;
fprintf('x = %.4f, y = %.4f, z = %.4f\n', X);
```

Both methods give the same answer for a system with a unique solution. Left division skips the extra work of building the whole inverse, so it is the common choice in practice. The backslash points from the matrix toward the vector that it divides: <code>A\B</code> reads as "A divided into B", not B divided by A.

| Method | MATLAB | Idea |
| --- | --- | --- |
| Inverse | <code>X = inv(A)*B</code> | Multiply B by the inverse of A |
| Left division | <code>X = A\B</code> | Solve by Gaussian elimination |

:::quickcheck
Q: A 4-equation, 4-unknown system is written as A*X = B. What size are A, X, and B?
A: A is 4×4, X is 4×1, and B is 4×1. A column vector for B has one constant per equation.
:::

## Checking the Answer and Singular Systems

Because $A X = B$ is a statement you can test, always check your result. Substitute the solution back and see that $A X - B$ is zero. Computers carry finite precision, so expect tiny leftovers of order $10^{-15}$ rather than exact zeros.

```matlab run caption="A*X - B should be essentially zero"
A = [3 2 -1; -1 3 2; 1 -1 -1];
B = [10; 5; -1];
X = A\B;
fprintf('largest |A*X - B| is below 1e-10: %d\n', max(abs(A*X - B)) < 1e-10);
fprintf('det(A) = %.1f\n', det(A));
```

Not every set of equations has a unique solution. If one equation just repeats information in the others, the matrix is **singular**. Its determinant is zero, it has no inverse, and MATLAB warns that the matrix is singular or nearly singular. For example, <code>[2 1; 4 2]</code> has a determinant of $2\cdot2 - 1\cdot4 = 0$ because its second row is twice the first. A nonzero determinant is the signal that exactly one solution exists.

:::callout kind="remember" title="Remember"
For a square system, a nonzero <code>det(A)</code> means a unique solution. A determinant of zero means the equations are not independent, and neither <code>inv(A)*B</code> nor <code>A\B</code> can return a single trustworthy answer.
:::

:::quickcheck
Q: What does it mean if det(A) is 0 for a system A*X = B?
A: A is singular and has no inverse. The equations are not independent, so the system has no unique solution.
:::

:::quickcheck
Q: Why is inv(A)*B equal to A\B for a well-behaved system?
A: Left-multiplying A*X = B by the inverse gives X = inv(A)*B. Left division solves the same system by Gaussian elimination, so both return the same X (apart from tiny roundoff).
:::

## Practice This Topic

:::practice unit=8 topic=linear-systems
Practice: Solving Linear Systems
:::
