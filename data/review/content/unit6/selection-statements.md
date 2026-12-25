---
id: selection-statements
unit: 6
title: Logical Conditions & if Statements
kicker: Unit 6 · Selection Statements & Loops
summary: Relational and logical operators, comparisons on arrays, and the if / elseif / else structure that lets a script choose between paths, including why the order of conditions matters.
minutes: 10
---
## Why Programs Need to Choose

Every script you have written so far runs the same statements in the same order. Real analysis rarely works that way. A heart-rate monitor has to react differently to a normal reading and a dangerous one, and a data-cleaning script has to treat a valid measurement differently from a faulty one. **Selection statements** let a program choose between paths: a set of commands runs only if some criterion is true.

A selection structure has two ingredients. First, a **logical condition**, an expression that MATLAB evaluates to true (1) or false (0). Second, a block of statements that runs depending on that result. The condition is usually built from relational operators and logical operators.

## Relational Operators

A relational operator compares two values and returns <code>1</code> (true) or <code>0</code> (false).

| Operator | Meaning | Example (with a = 3, b = 5) | Result |
| --- | --- | --- | --- |
| <code>&lt;</code> | less than | <code>a &lt; b</code> | 1 |
| <code>&gt;</code> | greater than | <code>a &gt; b</code> | 0 |
| <code>&lt;=</code> | less than or equal to | <code>a &lt;= 3</code> | 1 |
| <code>&gt;=</code> | greater than or equal to | <code>b &gt;= 6</code> | 0 |
| <code>==</code> | equal to | <code>a == 3</code> | 1 |
| <code>~=</code> | not equal to | <code>a ~= b</code> | 1 |

:::callout kind="mistake" title="Common mistake"
A single <code>=</code> assigns a value; a double <code>==</code> compares two values. Writing <code>if x = 5</code> is an error, and the condition you meant is <code>if x == 5</code>.
:::

## Logical Operators and Combining Conditions

Logical operators combine or reverse conditions.

| Operator | Name | True when |
| --- | --- | --- |
| <code>~</code> | not | the condition is false |
| <code>&</code> | and | both conditions are true |
| <code>&#124;</code> | or | at least one condition is true |

The lecture example uses <code>a = 3</code>, <code>b = 5</code>, <code>c = 7</code>:

```matlab run caption="Relational and logical operators on scalars"
a = 3; b = 5; c = 7;
disp(a > b)          % 0, false
disp(b < c)          % 1, true
disp(a > b | a < c)  % 1, only one side has to be true
disp(a < b & b > c)  % 0, both sides have to be true
```

Inside an <code>if</code> condition, scripts commonly use <code>&&</code> and <code>||</code> for scalar conditions. They behave like <code>&</code> and <code>|</code> on single values but stop evaluating as soon as the answer is known. The double forms are the usual choice for conditions such as <code>mv(i) >= 20 && mv(i) <= 80</code>.

The precedence of the operators matters. Relational operators are evaluated before <code>&</code> and <code>|</code>, <code>&</code> is evaluated before <code>|</code>, and parentheses override everything. De Morgan's laws show how to negate a combined condition:

:::eq label="De Morgan's laws"
\sim(A \,\&\, B) \equiv (\sim A) \,|\, (\sim B) \qquad \sim(A \,|\, B) \equiv (\sim A) \,\&\, (\sim B)
:::

For example, <code>~(a > 3 & b < 2)</code> is the same condition as <code>a <= 3 | b >= 2</code>.

## Comparing Arrays

When you compare two arrays of the same size, MATLAB compares corresponding elements and returns an array of zeros and ones. Comparing an array with a single number compares every element with that number.

```matlab run caption="Element-by-element comparison"
x = [1 2 3 4 5];
y = [-2 0 2 4 6];
z = [8 8 8 8 8];
fprintf('%d ', x < y); fprintf('\n');
fprintf('%d ', x > y | x > z); fprintf('\n');
fprintf('Count where x < y: %d\n', sum(x < y));
```

Because true is stored as 1, <code>sum</code> of a comparison counts how many elements satisfy it. This is a compact way to count without a loop, and it returns in the later loop chapters as a check on loop results.

## The if Statement

The basic structure is

```matlab
if condition
    statements
end
```

The statements run only when the condition is true. The lecture example adds to a running value when a reading is large:

```matlab
if g > 50
    c = c + 3 - g
    disp(g)
end
```

When the condition is an array, MATLAB treats it as true only if every element is nonzero. The array <code>[1 1 0]</code> is therefore false in an <code>if</code>. Use <code>any</code> or <code>all</code> to state the intent clearly: <code>all(v)</code> is true when every element of <code>v</code> is nonzero, and <code>any(v)</code> is true when at least one is.

## elseif and else

Several choices can be chained together:

```matlab
if condition1
    statements1
elseif condition2
    statements2
else
    statements3
end
```

MATLAB checks the conditions from top to bottom. Only the statements after the **first true condition** run, and everything else is skipped. If no condition is true, the statements after <code>else</code> run. The <code>else</code> branch takes no condition, and it is optional.

```matlab run caption="Only the first true branch runs"
g = 11;
if g < 10
    x = 1;
elseif g < 15
    x = 2;
elseif g < 25
    x = 3;
else
    x = 4;
end
disp(x)
```

Both <code>g < 15</code> and <code>g < 25</code> are true for g = 11, but only the first one runs, so x ends up as 2.

```matlab run caption="A multi-branch decision from the lecture"
age = 17;
if age < 16
    disp('Too young')
elseif age < 18
    disp('Youth license')
elseif age < 70
    disp('Standard license')
else
    disp('Special license')
end
```

## Ordering Conditions and Range Checks

Because only the first true branch runs, the order of the tests is part of the logic. Put the most specific (most restrictive) condition first, or write each test so the ranges do not overlap. Consider a score test written as <code>if score > 60 ... elseif score > 80 ...</code>. A score of 85 satisfies the first condition, so the second is never reached, no matter how high the score is.

Order also matters when you screen for invalid data. If a script classifies a reading as Low whenever it is below a limit, a negative (invalid) reading is counted as Low unless the invalid-data test comes first.

:::callout kind="mistake" title="Chained comparisons do not mean “between”"
<code>10 <= x <= 20</code> is evaluated from left to right: <code>10 <= x</code> becomes 0 or 1, and then that 0 or 1 is compared with 20, which is always true. To test a range, write each comparison separately and join them: <code>x >= 10 & x <= 20</code>.
:::

:::callout kind="note" title="Comparing decimal values"
Decimal fractions such as 0.1 are stored in binary, so <code>0.1 + 0.2 == 0.3</code> returns 0. When comparing computed values, test that the difference is small, for example <code>abs(a - b) < 1e-10</code>, instead of testing for exact equality.
:::

```matlab run caption="Exact equality versus a tolerance test"
disp(0.1 + 0.2 == 0.3)
disp(abs((0.1 + 0.2) - 0.3) < 1e-10)
```

## Check Your Understanding

:::quickcheck
Q: With g = 11, the chain <code>if g < 10 ... elseif g < 15 ... elseif g < 25 ... else ... end</code> sets x = 2. Why not x = 3, since g < 25 is also true?
A: MATLAB runs only the statements after the first true condition. g < 15 is true and comes first, so its statements run and the rest of the structure is skipped.
:::

:::quickcheck
Q: A script should flag readings from 10 to 20 inclusive. Why does <code>if 10 <= x <= 20</code> run for x = 25, and what is the correct condition?
A: The comparison is evaluated left to right: <code>10 <= 25</code> is 1, and <code>1 <= 20</code> is true. The correct condition is <code>x >= 10 & x <= 20</code>.
:::

:::quickcheck
Q: What does <code>if [1 1 0]</code> do?
A: It treats the condition as false, because an array condition is true only if every element is nonzero. The else branch (if any) runs.
:::

## Practice This Topic

:::practice unit=6 topic=selection-statements
Practice: Logical Conditions & if Statements
:::
