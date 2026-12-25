---
id: function-files
unit: 5
title: Function M-Files
kicker: Unit 5 · User-Defined Functions
summary: How to write your own function in an M-file: the function line, the naming rules, why the file name must match, functions with several inputs and outputs, and how comments become the help text.
minutes: 10
---
## Why Write Your Own Functions?

You already use built-in functions such as <code>sqrt</code>, <code>size</code>, and <code>rem</code>. A function takes input arguments, does a calculation, and returns outputs you can use in the rest of your program. Writing your own function lets you package a calculation you repeat often, so you write it once and call it as many times as you need instead of copying the same lines around.

Like a script, a user-defined function is stored in an **M-file**. Two differences matter right away:

- Each function lives in its own M-file.
- MATLAB can only find the function if the file is in the **current folder** (or on the search path).

## The Function Line

The first line of a function M-file has a fixed structure:

```matlab
function output = my_function(x)
```

It contains four parts, in this order:

| Part | In the example | Role |
| --- | --- | --- |
| The word <code>function</code> | <code>function</code> | Tells MATLAB this file is a function, not a script |
| Output variable(s) | <code>output</code> | The variable whose final value is handed back to the caller |
| Function name | <code>my_function</code> | What you type to call it |
| Input argument(s) | <code>(x)</code> | The values the caller supplies |

The function name and the argument names are your choice, but they must follow the same rules as variable names: start with a letter, use only letters, digits, and underscores, avoid reserved words, and keep it a reasonable length. The command <code>isvarname</code> checks a candidate name for you.

```matlab
isvarname('my_func2')   % 1 (true)
isvarname('2nd_try')    % 0 (starts with a digit)
isvarname('for')        % 0 (reserved word)
```

:::callout kind="remember" title="The file name decides"
Save the file with the **same name as the function** plus <code>.m</code>. A function named <code>polynomial</code> belongs in <code>polynomial.m</code>. MATLAB finds a function by its file name, so if the two disagree, the name you wrote on the function line is not the one that works when you call it.
:::

## A First Example

This function evaluates a 4th-order polynomial. It is saved as <code>polynomial.m</code>:

```matlab
function y = polynomial(x)
%This function calculates the value of a 4th-order
%polynomial

y = 5*x.^4 + 3*x.^3 - 6*x.^2 + 1;
```

Once the file is in the current folder you can call it from the Command Window, from a script, or from another function:

```matlab
y = polynomial(4)      % y = 1377
b = 4;
polynomial(b)          % ans = 1377
c = 2:6;
polynomial(c)          % ans = 81 433 1377 3351 6913
```

The last call works for a vector because the body uses the element-wise operators <code>.^</code>. With a plain <code>^</code> the function would only accept scalars.

The code below defines the same function at the bottom of a script, which is how this browser sandbox can run it. A script file may end with local functions (functions defined after the main code).

```matlab run caption="polynomial evaluated at a scalar and at a vector stored in a variable"
y = polynomial(4);
fprintf('polynomial(4) = %d\n', y);
c = [2 3 4 5 6];
v = polynomial(c);
fprintf('%d ', v);
fprintf('\n');

function y = polynomial(x)
  y = 5*x.^4 + 3*x.^3 - 6*x.^2 + 1;
end
```

:::callout kind="mistake" title="Common mistake: pressing Run on a function file"
You cannot run a function M-file directly with the Run button. The input <code>x</code> has no value until a caller supplies one, so MATLAB reports <code>Not enough input arguments</code>. To test a function, call it from the Command Window or from a script.
:::

## Comments Become Help Text

The comment lines placed immediately after the function line are what MATLAB prints when someone types <code>help</code> followed by the function name. Writing a short description of what the function does and what its inputs must look like makes it usable by other people, and by you in a month.

```matlab
function c = g(a,b)
% This function multiplies (a.^2) and b together
% a and b must be the same size matrices
c = (a.^2) .* b;
```

Typing <code>help g</code> then shows those two comment lines.

## Multiple Inputs and Multiple Outputs

Several inputs are listed inside the parentheses, separated by commas. The function <code>g</code> above takes two:

```matlab
a = 3:7;
b = 5:9;
g(a,b)          % ans = 45 96 175 288 441
```

Several outputs are listed inside square brackets on the function line:

```matlab
function [d, v, a] = motion(t)
% Distance, velocity, and acceleration of a car at time t.
% The initial condition for all three is 0.
a = t.^2;
v = t.^3/3;
d = t.^4/12;
```

The caller collects them in the same order with square brackets on the left:

```matlab run caption="Collecting all three outputs, then only the first"
t = 10;
[d, v, a] = motion(t);
fprintf('d = %.4f, v = %.4f, a = %.4f\n', d, v, a);
d1 = motion(t);
fprintf('only the first output: %.4f\n', d1);

function [d, v, a] = motion(t)
  a = t.^2;
  v = t.^3/3;
  d = t.^4/12;
end
```

Outputs are matched by **position**, not by name. If you call <code>motion(10)</code> without asking for outputs, you get only the first one (<code>d</code>) back in <code>ans</code>. Every output named on the function line must be assigned a value somewhere in the body, or MATLAB reports that an output argument was not assigned.

## Putting It Together

| Step | What to do |
| --- | --- |
| 1 | Write the function line: <code>function [outputs] = name(inputs)</code> |
| 2 | Add comment lines that describe the function |
| 3 | Write the body so every output variable gets a value |
| 4 | Save as <code>name.m</code> in the current folder |
| 5 | Call it from the Command Window or a script and check the result |

:::callout kind="try" title="Try it yourself"
Write a function <code>rectprops</code> that takes a length and a width and returns two outputs, the area and the perimeter. Call it with <code>rectprops(3, 4)</code> and check that it returns 12 and 14, then call it with the vectors <code>[2 3 5]</code> and <code>[1 4 2]</code> (use <code>.*</code> for the area).
:::

## Check Your Understanding

:::quickcheck
Q: A function is written as <code>function out = calculation(a)</code>. Name its output, its input, and the file it must be saved in.
A: The output is <code>out</code>, the input is <code>a</code>, and the file must be <code>calculation.m</code> in the current folder.
:::

:::quickcheck
Q: Why does <code>polynomial(2:6)</code> work for a vector when the function body is written with <code>.^</code>?
A: The dot operators apply the power to each element separately, so the same line of code handles a scalar or a vector. A plain <code>^</code> would try matrix power and fail for a vector.
:::

:::quickcheck
Q: A function with the first line <code>function [d, v, a] = motion(t)</code> is called as <code>motion(10)</code> with no output variables. What comes back?
A: Only the first output, <code>d</code>, returned in <code>ans</code>.
:::

## Practice This Topic

:::practice unit=5 topic=function-files
Practice: Function M-Files
:::
