---
id: matrix-functions
unit: 3
title: Built-In Matrix Functions
kicker: Unit 3 · Matrix Operations
summary: The built-in functions for inspecting and creating matrices: size, sum, max, min, find, zeros, ones, and eye, plus diag for extracting a diagonal.
minutes: 9
---
## Functions That Work on Whole Matrices

MATLAB includes many functions that inspect a matrix, summarize its columns, or build standard matrices. This chapter covers the ones from the lecture. We use these two matrices:

:::eq label="Example matrices"
A = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{bmatrix}
:::

## size, sum, max, and min

<code>size(A)</code> returns a row vector <code>[rows columns]</code>. The functions <code>sum</code>, <code>max</code>, and <code>min</code> work **down each column** and return a row vector with one result per column.

| Call | Result for A | Result for B |
| --- | --- | --- |
| size | [3 3] | [2 3] |
| sum | [12 15 18] | [5 7 9] |
| max | [7 8 9] | [4 5 6] |
| min | [1 2 3] | [1 2 3] |

```matlab run caption="size, sum, max, and min"
A = [1 2 3; 4 5 6; 7 8 9];
B = [1 2 3; 4 5 6];
sz = size(B)
colsum = sum(A)
colmax = max(A)
colmin = min(A)
```

To get one number for the whole matrix, apply the function twice: <code>sum(sum(A))</code> is 45, and <code>max(max(A))</code> is 9.

:::callout kind="mistake" title="Common mistake"
Expecting sum(A) to return a single total. For a matrix it returns a row of column totals. Nest the call, sum(sum(A)), for the total of every element.
:::

## find

<code>[row,column] = find(A)</code> returns the row and column numbers of every **nonzero** element. It scans column by column, from the first column to the last. It returns locations, not values.

```matlab run caption="Locations of nonzero elements"
M = [1 2 3; 4 5 0; 7 0 9];
[r,c] = find(M);
rr = r'
cc = c'
```

For M the nonzero elements are in locations (1,1), (2,1), (3,1), (1,2), (2,2), (1,3), (3,3), so the row numbers are 1 2 3 1 2 1 3 and the column numbers are 1 1 1 2 2 3 3. The number of nonzero elements is <code>length(r)</code>, which is 7 here.

## zeros, ones, and eye

These three functions create matrices of a given size. The first argument is the number of rows and the second is the number of columns.

| Call | Creates |
| --- | --- |
| <code>zeros(a,b)</code> | a×b matrix of zeros |
| <code>ones(a,b)</code> | a×b matrix of ones |
| <code>eye(a,b)</code> | a×b matrix with ones on the main diagonal and zeros elsewhere |

```matlab run caption="Constant matrices"
Z = zeros(4,2);
disp(Z)
O = ones(2,3)
E = eye(3,4)
```

With a single argument, <code>eye(5)</code> makes the 5×5 identity matrix. Multiplying element by element by the identity keeps only the diagonal of another matrix.

```matlab run caption="Masking with eye(3)"
A = [1 2 3; 4 5 6; 7 8 9];
D = A.*eye(3);
disp(D)
dd = diag(A)
```

<code>diag(A)</code> extracts the main diagonal as a column vector. Multiplying the identity by a scalar scales its diagonal: <code>5*eye(3)</code> has 5 in each diagonal position and zeros elsewhere.

:::callout kind="remember" title="Remember"
zeros(4,2) has 4 rows and 2 columns. Rows come first in size, zeros, ones, eye, and indexing.
:::

:::callout kind="sandbox" title="Sandbox Limitation"
In this browser sandbox, the results of element-by-element operators such as <code>+</code>, <code>.*</code>, and <code>./</code>, and of <code>zeros</code>, print an object description (such as GpuTensor) instead of the values unless you wrap them in <code>disp</code>. The examples above use <code>disp</code> for that reason. In desktop MATLAB the values print normally.
:::

:::quickcheck
Q: For A = [1 2 3; 4 5 6; 7 8 9], what does sum(A) return, and how do you get the total of all elements?
A: sum(A) is [12 15 18], the column sums. sum(sum(A)) is 45.
:::

:::quickcheck
Q: What does [r,c] = find(M) return?
A: The row numbers (r) and column numbers (c) of the nonzero elements of M, listed column by column. It does not return the values.
:::

:::quickcheck
Q: What does eye(3,4) produce?
A: A 3×4 matrix with ones on the main diagonal, [1 0 0 0; 0 1 0 0; 0 0 1 0].
:::

## Practice This Topic

:::practice unit=3 topic=matrix-functions
Practice: Built-In Matrix Functions
:::
