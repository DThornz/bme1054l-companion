---
id: matrix-arithmetic
unit: 3
title: Matrix & Element-wise Arithmetic
kicker: Unit 3 · Matrix Operations
summary: How addition, subtraction, and scalar multiplication work on matrices, and how element-by-element operators (.*, ./, .\, .^) differ from true matrix multiplication and matrix division.
minutes: 11
---
## Two Kinds of Arithmetic

Arithmetic on matrices comes in two flavors. **Element-by-element** operations combine the elements at matching locations. **Matrix** operations follow the rules of linear algebra, and the answer for one location can depend on a whole row and a whole column. MATLAB tells them apart with a dot: <code>.*</code> is element by element, while <code>*</code> is matrix multiplication.

Throughout this chapter we use the two matrices from the lecture:

:::eq label="The example matrices"
A = \begin{bmatrix} 2 & 3 \\ -4 & 4 \end{bmatrix}, \qquad B = \begin{bmatrix} 4 & 3 \\ 5 & 2 \end{bmatrix}
:::

## Addition, Subtraction, and Scalars

Addition and subtraction work on matching elements, so use two matrices of the same size. Multiplying a matrix by a single number (a scalar) multiplies every element.

```matlab run caption="A + B, A - B, and 3*A"
A = [2 3; -4 4];
B = [4 3; 5 2];
disp(A + B)
disp(A - B)
disp(3*A)
```

A scalar can also be added to or subtracted from every element: [3,4]-5 gives [-2 -1].

## Element-by-Element Operators

The dotted operators pair up elements at the same location. Use two matrices of the same size, or a matrix and a scalar. (MATLAB can also stretch a single row or column to match a matrix, but the lecture examples all use matching sizes.)

| Symbol | Operation | Example |
| --- | --- | --- |
| <code>+</code> | Array addition | [4,3]+[4,8] = [8,11] |
| <code>-</code> | Array subtraction | [2,5]-[3,7] = [-1,-2] |
| <code>.*</code> | Array multiplication | [1,2].*[3,4] = [3,8] |
| <code>./</code> | Array right division | [1,3]./[2,8] = [1/2, 3/8] |
| <code>.\</code> | Array left division | [1,3].\[2,8] = [2/1, 8/3] |
| <code>.^</code> | Array exponentiation | [2,3].^2 = [4,9] |

```matlab run caption="Element-by-element multiplication and division"
A = [2 3; -4 4];
B = [4 3; 5 2];
P = A.*B;
disp(P)
Q = A./B;
disp(Q)
disp([2,3].^2)
```

For the product, 2·4 = 8, 3·3 = 9, (−4)·5 = −20, and 4·2 = 8. Right division <code>A./B</code> divides each element of A by the matching element of B. Left division <code>A.\B</code> divides each element of B by the matching element of A, which is the same as <code>B./A</code>.

:::callout kind="mistake" title="Common mistake"
Forgetting the dot. With x = [1 2 3] and y = [4 5 6], the expression x*y is an error because a 1×3 matrix cannot be matrix-multiplied by another 1×3. To multiply matching elements, write x.*y.
:::

## Matrix Multiplication

With <code>*</code>, MATLAB computes the matrix product. Element (i,j) of the result is row i of the first matrix multiplied element by element with column j of the second, then summed.

:::eq label="A times B"
AB = \begin{bmatrix} (2)(4)+(3)(5) & (2)(3)+(3)(2) \\ (-4)(4)+(4)(5) & (-4)(3)+(4)(2) \end{bmatrix} = \begin{bmatrix} 23 & 12 \\ 4 & -4 \end{bmatrix}
:::

```matlab run caption="Matrix product of A and B"
A = [2 3; -4 4];
B = [4 3; 5 2];
M = A*B
N = B*A
```

Two points matter here. First, the **inner dimensions must match**: an m×n matrix times an n×p matrix gives an m×p matrix, so a 2×3 times a 3×4 is 2×4, while 2×3 times 2×3 is an error. Second, order matters: B*A is not the same as A*B.

## Matrix Division

MATLAB has two matrix division operators that use the inverse of one of the matrices.

| Operator | Meaning | Equivalent |
| --- | --- | --- |
| <code>A/B</code> | right division | <code>A*inv(B)</code> |
| <code>A\B</code> | left division | <code>inv(A)*B</code> |

```matlab run caption="Left division and the inverse"
A = [2 3; -4 4];
B = [4 3; 5 2];
X = A\B
```

Right division, <code>A/B</code>, gives [1.5714 -0.8571; 4 -4], and left division gives [0.05 0.3; 1.3 0.8]. These are completely different from the element-by-element <code>A./B</code> and <code>A.\B</code>.

:::callout kind="note" title="Why a backslash?"
<code>A\B</code> is the matrix X that solves A·X = B. It is the operation behind solving systems of equations, which later courses use heavily.
:::

## Choosing the Right Operator

A quick rule: ask whether each output element depends only on the two elements at the same location. If yes, use the dotted operator. If each output depends on a row and a column, use matrix multiplication.

| Situation | Operator |
| --- | --- |
| Flow rate vector times pressure-drop vector, each pair multiplied | <code>.*</code> |
| Column of weights times row of dose rates, all combinations | <code>*</code> |
| Doses divided by matching volumes | <code>./</code> |
| Square every element | <code>.^</code> |

:::quickcheck
Q: What is the element-by-element product of A = [2 3; -4 4] and B = [4 3; 5 2]?
A: A.*B = [8 9; -20 8].
:::

:::quickcheck
Q: Why does [1 2 3]*[4 5 6] produce an error?
A: Matrix multiplication needs the inner dimensions to match; 1×3 times 1×3 does not. Use .* for an element-by-element product.
:::

:::quickcheck
Q: What size is the product of a 2×3 matrix and a 3×4 matrix?
A: 2×4. The inner dimensions (3) cancel and the outer dimensions remain.
:::

## Practice This Topic

:::practice unit=3 topic=matrix-arithmetic
Practice: Matrix & Element-wise Arithmetic
:::
