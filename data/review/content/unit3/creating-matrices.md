---
id: creating-matrices
unit: 3
title: Creating Vectors & Matrices
kicker: Unit 3 · Matrix Operations
summary: How to type row vectors, column vectors, and matrices in MATLAB, generate long regularly spaced vectors with the colon operator and linspace, and combine vectors into longer vectors or into matrices.
minutes: 10
---
## What Is a Matrix?

A **matrix** is a collection of numbers arranged in a fixed number of rows and columns. Each number is an **element**, and every element has a location given by its row and column. In the 3×3 matrix below, the element in row 2, column 1 is 20, and we write its location as (2,1).

:::eq label="Example 3×3 matrix"
A = \begin{bmatrix} 4 & 7 & 6 \\ 20 & 10 & 5 \\ 8 & 9 & 6 \end{bmatrix}
:::

A matrix with one row and several columns is a **row vector**. A matrix with one column and several rows is a **column vector**. MATLAB treats both as ordinary matrices: a row vector with four elements is a 1×4 matrix and a column vector with three elements is a 3×1 matrix.

| Name | Shape | Example |
| --- | --- | --- |
| Row vector | 1×n | 10 23 53 7 |
| Column vector | m×1 | 5, 8, 23 stacked in one column |
| Matrix | m×n | the 3×3 matrix A above |

## Typing Vectors and Matrices

Square brackets build matrices. Separate elements within a row with commas or spaces, and separate rows with semicolons.

```matlab run caption="Row vector, column vector, and matrix"
rv = [1,4,5]
cv = [1;4;5]
A = [1,2,3;4,5,6;7,8,9]
```

You can also create a column vector from a row vector with the transpose notation (an apostrophe), which swaps rows and columns.

```matlab run caption="Transpose turns a row into a column"
rv = [1,4,5];
cv = rv'
```

:::callout kind="remember" title="Commas and semicolons"
Inside brackets, a comma (or a space) moves to the next <em>column</em>. A semicolon moves to the next <em>row</em>. Every row of a matrix must have the same number of elements.
:::

## Merging Vectors

Brackets also join existing vectors. Putting row vectors side by side with commas makes a longer row vector, and stacking column vectors with semicolons makes a longer column vector.

```matlab run caption="Merging row vectors"
rv1 = [1,2,3];
rv2 = [4,5,6];
rv3 = [rv1,rv2]
```

[rv1,rv2] gives the same result as typing [1,2,3,4,5,6]. For column vectors, cv1=[1;2;3] and cv2=[4;5;6] give [cv1;cv2] equal to [1;2;3;4;5;6].

The same idea builds a matrix from vectors. If a, b, and c are row vectors of the same length, [a;b;c] stacks them as rows.

```matlab run caption="Building a matrix from row vectors"
a = [1 2 3];
b = [4 5 6];
c = [7 8 9];
A = [a;b;c]
N = [a,b,c]
```

:::callout kind="mistake" title="Common mistake"
[a,b,c] is not the 3×3 matrix. It is the long row vector [1 2 3 4 5 6 7 8 9]. Use semicolons to stack. Joining pieces with mismatched shapes, such as a 3×1 column next to a 1×3 row, produces the error "Dimensions of arrays being concatenated are not consistent."
:::

## The Colon Operator

Typing a vector of 100 elements one by one is slow. When the spacing between neighboring elements is constant, the **colon operator** builds the vector for you.

:::eq label="Colon syntax"
\texttt{rv = e1:step:e2}
:::

This creates a row vector that starts at e1 and increases by step until the next value would pass e2. If you leave out the step, MATLAB uses 1.

```matlab run caption="Colon vectors with different steps"
x = 1:2:5
y = -10:5:4
z = 1:1:10
```

For y, the values are −10, −5, 0; the next would be 5, which is larger than 4, so it is left out. The stop value only appears when the steps land on it. A negative step counts down: 10:-3:0 gives 10, 7, 4, 1.

## linspace

Sometimes you know how many points you want rather than the step. **linspace** takes the two endpoints and the number of elements.

:::eq label="linspace and its spacing"
\texttt{linspace}(e_1, e_2, n) \quad\text{with spacing}\quad \frac{e_2 - e_1}{n - 1}
:::

For example, linspace(0,20,5) returns five regularly spaced elements, with spacing (20−0)/(5−1) = 5, which is the same as 0:5:20.

```matlab run caption="linspace: you choose the number of points"
v = linspace(0,20,5)
w = linspace(0,1,5)
```

| You know | Use | Example |
| --- | --- | --- |
| the step size | colon operator | 0:0.5:10 |
| the number of points | linspace | linspace(0,2,1000) |

:::callout kind="note" title="Which one to use"
To sample a signal at exactly 1000 times between 0 s and 2 s, linspace(0,2,1000) gives exactly 1000 points with both endpoints included. The colon vector 0:0.002:2 would give 1001 points because the spacing is 0.002, not 2/999.
:::

:::quickcheck
Q: What vector does 1:2:5 create, and what does linspace(0,20,5) create?
A: 1:2:5 is [1 3 5]. linspace(0,20,5) is [0 5 10 15 20], five points with spacing 5.
:::

:::quickcheck
Q: A is a 3×3 matrix. A = [a;b;c] uses three row vectors a, b, and c. What would [a,b,c] give instead?
A: A single 1×9 row vector, because commas join the vectors side by side.
:::

:::quickcheck
Q: How can you create a column vector cv from the row vector rv?
A: cv = rv' (transpose), or type the elements separated by semicolons.
:::

## Practice This Topic

:::practice unit=3 topic=creating-matrices
Practice: Creating Vectors & Matrices
:::
