---
id: anonymous-functions
unit: 5
title: Anonymous Functions & Handles
kicker: Unit 5 · User-Defined Functions
summary: The @ syntax for one-line functions that live in the workspace, how they capture the variables they use, how to give them several inputs, store them in a cell array, and hand them to functions such as integral.
minutes: 10
---
## What Is an Anonymous Function?

An anonymous function is a small function you define on a single line, directly in the Command Window or a script, without creating an M-file. It is similar to a function M-file with three differences:

- It is **not stored in a program file**.
- It is stored in the workspace as a variable whose data type is <code>function_handle</code>.
- It contains **a single executable statement** (one expression).

To write $f(x) = x^2$ as an anonymous function:

```matlab
y = @(x) x.^2
```

The pieces are:

| Part | Meaning |
| --- | --- |
| <code>y</code> | The variable that stores the function handle (its name is your choice) |
| <code>@</code> | Creates the handle |
| <code>(x)</code> | The input argument list |
| <code>x.^2</code> | The expression that produces the output |

You call it the way you would use a function in algebra: $f(2) = 2^2 = 4$ becomes <code>y(2)</code>. Because the expression uses the element-wise operator <code>.^</code>, the handle also accepts a vector.

```matlab run caption="Calling a handle on a scalar and on a vector stored in a variable"
y = @(x) x.^2;
fprintf('y(5) = %d\n', y(5));
b = [1 2 3 4];
fprintf('%d ', y(b));
fprintf('\n');
fprintf('class: %s\n', class(y));
```

:::callout kind="sandbox" title="Sandbox Limitation"
In this browser sandbox, calling a handle on a range typed directly inside the parentheses, such as <code>y(1:4)</code>, can fail with a slicing error. Store the range in a variable first (<code>b = 1:4;</code> then <code>y(b)</code>), as the example above does. Real MATLAB accepts both forms.
:::

## Constants Stored in the Handle

An anonymous function can use variables from the workspace, not only its input. MATLAB copies their values into the handle at the moment you create it, so the handle keeps those values even if the variables change or are deleted afterward.

```matlab run caption="The handle keeps the value of a that existed when it was created"
a = 3;
f = @(x) a*x + 5;
fprintf('f(2) = %d\n', f(2));
a = 100;
fprintf('after changing a: f(2) = %d\n', f(2));
```

Both lines print 11, because the handle captured <code>a = 3</code>. To use the new value you must create the handle again.

:::callout kind="mistake" title="Common mistake: defining the handle before the constants"
Define the constants **first**. In <code>f = @(x) m*x + b;</code> followed by <code>m = 2; b = 1;</code>, the handle was built before <code>m</code> and <code>b</code> existed, so it did not capture them, and calling <code>f(2)</code> fails because MATLAB cannot find <code>m</code>. Assign <code>m</code> and <code>b</code> first, then create <code>f</code>.
:::

## Multiple Inputs

List several variables in the input portion, separated by commas. To define $f(x,y) = x^2 + y^2 + xy$ and find $f(2,3)$:

```matlab run caption="An anonymous function with two inputs"
f = @(x,y) x.^2 + y.^2 + x.*y;
fprintf('f(2,3) = %d\n', f(2,3));
```

The result is $4 + 9 + 6 = 19$. An anonymous function has one expression, but that expression can combine as many inputs as you like.

## Passing Handles to Other Functions

Many MATLAB functions accept a function handle as an input. A common example is <code>integral</code>, which needs to know what function to integrate. To find the integral of $f(x) = x^3$ over $[0,1]$:

```matlab run caption="integral takes a handle, then the limits of integration"
q = integral(@(x) x.^3, 0, 1);
fprintf('integral = %.4f\n', q);
```

The exact answer is $\int_0^1 x^3\,dx = \tfrac{1}{4}$, so MATLAB prints 0.2500. A handle can also be used inside another anonymous function, or passed into a user-defined function stored in a program file.

You can create a handle to an existing function by putting <code>@</code> in front of its name, for example <code>@sin</code>. That handle is called just like the function itself.

## Arrays of Anonymous Functions

Several anonymous functions can be stored under one name by placing them in a **cell array**, which uses curly brackets. Separate the functions with semicolons.

```matlab
funs = { @(x) x.^2;
         @(y) y + 10;
         @(x,y) x.^2 + y + 10 };
```

To use one, give the variable name, the cell number in curly brackets, and then the inputs in parentheses. Here the third cell holds a function of two inputs, so evaluating it at 2 and 3 gives 4 + 3 + 10 = 17:

```matlab run caption="Call each handle in the cell array by its cell number"
funs = { @(x) x.^2; @(y) y + 10; @(x,y) x.^2 + y + 10 };
fprintf('f(4) = %d\n', funs{1}(4));
fprintf('g(5) = %d\n', funs{2}(5));
fprintf('z(2,3) = %d\n', funs{3}(2,3));
```

<code>funs{3}(2,3)</code> reads as "take cell 3, then call that function with 2 and 3."

:::callout kind="note" title="Use parentheses around each function in a cell array"
Spaces separate elements inside brackets, so a handle with uneven spacing, such as <code>@(y) y +10</code>, can be split into two pieces. Wrapping the expression in parentheses, as in <code>@(y) (y +10)</code>, avoids that mistake.
:::

## Anonymous Function or Function M-File?

| Situation | Better choice |
| --- | --- |
| One short expression, used in this script only | Anonymous function |
| Needs to be passed quickly to <code>integral</code> or a similar function | Anonymous function |
| More than one statement, or several outputs from a longer calculation | Function M-file |
| Reused across several scripts and documented with help text | Function M-file |

## Check Your Understanding

:::quickcheck
Q: Write the function $f(x) = 3x + 5$ as an anonymous function stored in <code>f</code>.
A: <code>f = @(x) 3*x + 5</code>
:::

:::quickcheck
Q: You run <code>a = 3; f = @(x) a*x + 5; a = 100; f(2)</code>. What is the result and why?
A: 11. The handle captured <code>a = 3</code> when it was created, so later changes to <code>a</code> do not affect it.
:::

:::quickcheck
Q: Given <code>funs = { @(x) x.^2; @(y) y + 10 }</code>, how do you apply the first handle to 3 and then pass that result into the second handle?
A: <code>funs{2}(funs{1}(3))</code>, which evaluates to 19.
:::

## Practice This Topic

:::practice unit=5 topic=anonymous-functions
Practice: Anonymous Functions & Handles
:::
