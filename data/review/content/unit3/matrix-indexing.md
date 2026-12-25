---
id: matrix-indexing
unit: 3
title: Accessing & Modifying Elements
kicker: Unit 3 · Matrix Operations
summary: How to read and change single elements, whole rows, whole columns, and submatrices of a matrix using (row, column) indexing and the colon.
minutes: 9
---
## Every Element Has a Location

Once a matrix exists, each of its elements can be read or changed through its location. MATLAB always writes the location as **(row, column)**: the row number comes first.

We will use the matrix from the lecture:

:::eq label="Matrix A"
A = \begin{bmatrix} 4 & 7 & 6 \\ 20 & 10 & 5 \\ 8 & 9 & 6 \end{bmatrix}
:::

| Location | Element |
| --- | --- |
| (1,1) | 4 |
| (1,2) | 7 |
| (1,3) | 6 |
| (2,1) | 20 |
| (2,2) | 10 |
| (2,3) | 5 |
| (3,1) | 8 |
| (3,2) | 9 |
| (3,3) | 6 |

```matlab run caption="Reading a single element"
A = [4 7 6; 20 10 5; 8 9 6];
first = A(1,1)
e = A(2,3)
```

:::callout kind="remember" title="Row first"
A(2,3) is row 2, column 3. Swapping the two numbers asks for a different element. MATLAB also starts counting at 1, so A(0,1) is an error.
:::

## Changing an Element

Put the index on the left of the equal sign to replace that element. Every other element stays the same.

```matlab run caption="A(1,1) = 25 replaces one element"
A = [4 7 6; 20 10 5; 8 9 6];
A(1,1) = 25;
disp(A)
```

If you assign to a location outside the current size, MATLAB enlarges the matrix and fills the new locations with zeros. After A(4,4) = 1 on a 3×3 matrix, A is 4×4.

## The Colon Selects Ranges

A range such as 1:3 picks consecutive rows or columns, and a colon by itself means **all** of them. This gives you whole rows, whole columns, and submatrices.

| Expression | Meaning | Result for A |
| --- | --- | --- |
| A(:,1) | all rows, column 1 | [4; 20; 8] |
| A(2,:) | row 2, all columns | [20 10 5] |
| A(1:3,1:3) | rows 1–3, columns 1–3 | the whole matrix |
| A(2:3,1:2) | rows 2–3, columns 1–2 | [20 10; 8 9] |
| A(1:2,:) | rows 1–2, all columns | [4 7 6; 20 10 5] |

```matlab run caption="Columns, rows, and submatrices"
A = [4 7 6; 20 10 5; 8 9 6];
col1 = A(:,1)
row2 = A(2,:)
blk = A(2:3,1:2)
top = A(1:2,:)
```

The shape of the result follows the indices. A(1,:) is 1×3 (a row), A(:,1) is 3×1 (a column), and A(2:3,1:2) is 2×2.

## Changing Rows, Columns, and Blocks

The same index expressions work on the left side of an assignment. Assigning a single number fills the whole selection. Assigning an array requires the same size as the selection.

```matlab run caption="Assigning to a row and to a block"
A = [4 7 6; 20 10 5; 8 9 6];
A(2,:) = 0;
disp(A)
B = [4 7 6; 20 10 5; 8 9 6];
B(1:2,1:2) = 0;
disp(B)
```

:::callout kind="mistake" title="Common mistake"
A(2,:) = [1 2] fails because row 2 of a 3-column matrix needs three values and only two were given. The sizes on both sides of the equal sign must agree, or the right side must be a single number.
:::

:::callout kind="try" title="Try it: swapping rows"
Suppose you write <code>A(1,:) = A(2,:);</code> followed by <code>A(2,:) = A(1,:);</code> to swap rows 1 and 2. The first statement overwrites row 1 before it was copied anywhere, so both rows end up equal to the old row 2. Save row 1 first: <code>temp = A(1,:); A(1,:) = A(2,:); A(2,:) = temp;</code>
:::

## Putting It Together

Imagine a 3×4 matrix D where each row is a patient and each column is a measurement. Row and column indexing answers the usual questions directly.

| Question | Expression |
| --- | --- |
| Patient 2, measurement 3 | D(2,3) |
| All of patient 2 | D(2,:) |
| Measurement 3 for every patient | D(:,3) |
| Patient 2, measurements 2 through 4 | D(2,2:4) |

:::quickcheck
Q: For A = [4 7 6; 20 10 5; 8 9 6], what is A(3,1) and what does A(:,1) return?
A: A(3,1) is 8. A(:,1) is the whole first column, [4; 20; 8].
:::

:::quickcheck
Q: What does A(2:3,1:2) select?
A: Rows 2 and 3 and columns 1 and 2, which is the 2×2 matrix [20 10; 8 9].
:::

:::quickcheck
Q: Write one statement that sets all of row 2 of A to zero.
A: A(2,:) = 0
:::

## Practice This Topic

:::practice unit=3 topic=matrix-indexing
Practice: Accessing & Modifying Elements
:::
