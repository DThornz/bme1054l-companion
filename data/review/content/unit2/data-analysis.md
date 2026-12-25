---
id: data-analysis
unit: 2
title: Data Analysis Functions
kicker: Unit 2 · Built-In Functions
summary: The statistics, sorting, and size functions MATLAB provides for vectors and matrices, why they work column by column, and how to analyze rows with the transpose operator.
minutes: 12
---
## Statistics on Whole Data Sets

MATLAB stores an entire data set as a single vector or matrix, and a large family of built-in functions analyzes it. That combination makes MATLAB a convenient tool for the statistics of biomedical data.

Consider a patient's fasting blood glucose (mg/dL) measured on ten mornings:

```matlab run caption="Descriptive statistics of ten glucose readings"
data = [92 105 98 110 101 95 98 104 97 103];
total   = sum(data)
average = mean(data)
middle  = median(data)
spread  = std(data)
```

The values are 1003, 100.3, 99.5, and 5.3344. The average describes a typical morning, and the standard deviation shows how much the readings vary from day to day.

## The Core Functions

| Function | What it returns |
| --- | --- |
| `max(x)`, `min(x)` | Largest and smallest value |
| `mean(x)` | Average value |
| `median(x)` | Middle value |
| `mode(x)` | Most frequently occurring value |
| `std(x)` | Standard deviation (about the mean, using n - 1) |
| `var(x)` | Variance, the square of the standard deviation |
| `sum(x)`, `prod(x)` | Sum and product of the elements |
| `cumsum(x)`, `cumprod(x)` | Running (cumulative) sum and product |
| `sort(x)` | Elements in ascending order |
| `sort(x,'descend')` | Elements in descending order |
| `sortrows(x)` | Rows ordered by the first column, keeping each row intact |
| `size(x)` | Number of rows and columns |
| `length(x)` | Largest dimension |
| `numel(x)` | Total number of elements |

For a vector, each function reduces the data to one value, or in the case of `cumsum`, `cumprod`, and `sort`, to a vector of the same length.

```matlab
x = [1, 5, 3];
sum(x)             % 9
prod(x)            % 15
cumsum(x)          % 1  6  9
cumprod(x)         % 1  5  15
sort(x)            % 1  3  5
sort(x, 'descend') % 5  3  1
std(x)             % 2
var(x)             % 4
```

## MATLAB Is Column Dominant

When a data-analysis function receives a **matrix**, MATLAB treats each column as one data set. Whenever there is a choice between columns and rows, MATLAB picks columns first.

```matlab run caption="Applied to a matrix, the functions work down each column"
x = [23, 34, 17; 5, 8, 12; 30, 14, 23];
col_mean   = mean(x)
col_median = median(x)
col_max    = max(x)
```

The results are one value per column: the means are 19.3333, 18.6667, and 17.3333, the medians are 23, 14, and 17, and the maximums are 30, 34, and 23.

:::eq label="Column mean of an m-by-n matrix"
\bar{x}_j = \frac{1}{m}\sum_{i=1}^{m} x_{ij}, \qquad j = 1, 2, \ldots, n
:::

If you need the statistics of each **row**, transpose the matrix with a single quote (`'`) so rows become columns:

```matlab run caption="Transpose first to analyze rows"
x = [23, 34, 17; 5, 8, 12; 30, 14, 23];
row_mean   = mean(x')
row_median = median(x')
row_max    = max(x')
```

The row means are 24.6667, 8.3333, and 22.3333, the row medians are 23, 8, and 23, and the row maximums are 34, 12, and 30. Notice that the result is still a row vector with one entry per original row.

:::callout kind="mistake" title="Common mistake"
Expecting `mean(data)` to give one average per row. For a matrix it returns the average of each column. If each row is a patient and each column is a measurement time, `mean(data)` averages each time point across patients, and `mean(data')` averages each patient across times.
:::

## Finding Extremes and Their Positions

`max` and `min` can return **two outputs**: the value and its position. For a matrix, the position is the row number within each column.

```matlab
x = [23, 34, 17; 5, 8, 12; 30, 14, 23];

min(min(x))        % 5, the smallest value in the entire matrix (or min(x(:)))

[a, b] = min(x);   % a = 5  8  12   (minimum of each column)
                   % b = 2  2  2    (row where each occurs)
[c, d] = min(a);   % c = 5          (overall minimum)
                   % d = 1          (column where it occurs)
```

The first `min` reduces the matrix to one value per column. Applying `min` again to that row vector gives the overall minimum and, as the second output, the column where it is found.

## Sorting

`sort(x)` works on **each column independently**. That is useful for data in one column but breaks rows apart. `sortrows` reorders whole rows, using the first column as the key unless you give another column number.

```matlab
x = [3 1 2; 1 9 3; 4 3 6];

sort(x)            % [1 1 2; 3 3 3; 4 9 6]   each column sorted separately
sortrows(x)        % [1 9 3; 3 1 2; 4 3 6]   rows kept together, ordered by column 1
sortrows(x, 2)     % rows ordered by the second column
```

## Putting the Statistics Together

Combining several statistics in one expression is a typical use of these functions. A good habit is to check the values with a quick combination:

```matlab
data = [92 105 98 110 101 95 98 104 97 103];
z = (max(data) - mean(data)) / std(data)   % about 1.82 standard deviations above the mean
```

:::callout kind="note" title="Standard deviation of small samples"
The `std` function divides by n - 1, the usual choice for a sample. The course textbook adds that standard deviations are not usually calculated for very small samples of data.
:::

:::quickcheck
Q: For `x = [1 5 3; 2 4 6]`, what does `mean(x)` return?
A: `1.5 4.5 4.5`, the mean of each column.
:::

:::quickcheck
Q: Write an expression that returns the minimum of each row of a matrix `x`.
A: `min(x')`. The transpose turns rows into columns, and `min` works down each column.
:::

:::quickcheck
Q: What is the difference between `sort(x)` and `sortrows(x)` for a matrix?
A: `sort(x)` sorts every column separately, so rows get mixed. `sortrows(x)` moves whole rows, keeping each row intact.
:::

## Practice This Topic

:::practice unit=2 topic=data-analysis
Practice: Data Analysis Functions
:::
