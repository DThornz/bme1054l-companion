---
id: variable-scope
unit: 5
title: Local & Global Variables
kicker: Unit 5 · User-Defined Functions
summary: Why the variables inside a function disappear when it finishes, how a function gets data in and out through its arguments, and what the global keyword changes (and costs).
minutes: 9
---
## Local Variables

Variables created inside a function M-file are **local variables**. They exist only while the function is running, and only the function can see them. When the function finishes, they are gone. This is the default; nothing special is required to get it.

Consider the function from the previous chapter:

```matlab
function c = g(a,b)
% This function multiplies (a.^2) and b together
% a and b must be the same size matrices
c = (a.^2) .* b;
```

The names <code>a</code>, <code>b</code>, and <code>c</code> are local to <code>g</code>. After you call <code>g</code> from the Command Window, the only new entry in the Workspace is <code>ans</code> (or whatever variable you assigned the result to). If you then type <code>c</code> at the prompt, MATLAB reports that it does not recognize the variable, because the <code>c</code> inside <code>g</code> was never in the workspace you are typing in.

:::callout kind="remember" title="Remember"
A function has its own private workspace. Data enters through the **input arguments** and leaves through the **output variables**. Nothing else crosses the boundary unless you declare it global.
:::

## Same Name, Different Variable

Because each function has its own workspace, a variable in your script and a variable inside the function can share a name without affecting each other. Changing one does not change the other.

```matlab run caption="Changing x inside the function leaves the script's x alone"
x = 7;
y = addone(x);
fprintf('x = %d, y = %d\n', x, y);
fprintf('inner_val exists in this workspace: %d\n', exist('inner_val'));

function out = addone(x)
  inner_val = 99;
  x = x + 1;
  out = x;
end
```

Inside <code>addone</code>, the input <code>x</code> starts as a copy of the value 7 and is then changed to 8. The caller's <code>x</code> is still 7. The helper variable <code>inner_val</code> never appears in the caller's workspace, so <code>exist</code> returns 0.

This independence is useful: two different functions can both use a scratch variable called <code>temp</code>, or <code>i</code>, or <code>result</code>, and they will not interfere with each other.

## Global Variables

Sometimes you want a value to be shared between your script and a function without passing it as an input. The <code>global</code> command makes a variable global, which means it can be defined in the calling script and read or changed inside the function.

You must declare the variable with <code>global</code> in **both places**: the script (or Command Window) and the function.

```matlab
function c = g(a)
% This function multiplies (a.^2) and b together
% a must be an array; b is a global variable
global b
c = (a.^2) .* b;
```

```matlab
global b          % declare it in the script, too
b = 5:9;
a = 3:7;
g(a)              % ans = 45 96 175 288 441
```

Here <code>b</code> is not passed as an input. It arrives through the global declaration. The next example shows that a global really is shared: changing it in the script changes what the function sees on its next call.

```matlab run caption="One global value, read inside the function on every call"
global G
G = 5;
fprintf('%d\n', usesG(2));
G = 10;
fprintf('%d\n', usesG(2));

function c = usesG(a)
  global G
  c = a * G;
end
```

The first call prints 10 (2 times 5) and the second prints 20 (2 times 10), even though the call <code>usesG(2)</code> is identical both times.

:::callout kind="mistake" title="Common mistake: declaring global in only one place"
If the function says <code>global b</code> but the script just sets <code>b = 4</code> without declaring it global, the two are different variables. Inside the function, the global <code>b</code> is empty, so a calculation such as <code>(a.^2) .* b</code> returns an empty result (or an error for a vector <code>a</code>) instead of using your 4. Declare it with <code>global</code> in every place that needs to share it.
:::

A global can also be **changed** by the function, and the change is visible to the caller afterward. That makes globals a way for a function to leave a side effect behind.

## Inputs Versus Globals

Globals work, but they have a cost. A function that quietly depends on a global is harder to reuse, because anyone calling it has to know to set up that global first. It is also harder to debug, because any code anywhere can change the shared value.

| | Pass as input argument | Use a global |
| --- | --- | --- |
| Call looks like | <code>g(a, b)</code> | <code>g(a)</code> (hidden dependency on <code>b</code>) |
| Reusable in other programs | Yes, everything it needs is in the call | Only if the caller declares the same global |
| Easy to test | Yes, supply any inputs | Must set the global first |
| Safe from accidental changes | Yes | No, any code can change it |

As a rule, pass values as inputs and return results as outputs. Reserve <code>global</code> for the rare value that really is shared by many functions.

:::callout kind="note" title="Where function variables are visible"
A script's variables live in the base workspace you see in the Workspace window. A function's variables live in a separate workspace that is created when the function is called and discarded when it returns. Declaring a variable global places it in a shared area that both can reach.
:::

## Check Your Understanding

:::quickcheck
Q: You call <code>y = g(a,b)</code> from the Command Window, then type <code>c</code>, where <code>c</code> is a variable assigned inside <code>g</code>. What happens, and why?
A: MATLAB reports an error because it does not recognize <code>c</code>. The variable <code>c</code> was local to <code>g</code> and was discarded when the function finished.
:::

:::quickcheck
Q: A script sets <code>x = 7</code> and calls <code>y = addone(x)</code>, where <code>addone</code> increases its own copy of <code>x</code> by 1. What are <code>x</code> and <code>y</code> afterward?
A: <code>x</code> is still 7 and <code>y</code> is 8. The function changed its local copy only.
:::

:::quickcheck
Q: A function declares <code>global b</code>, and the script defines <code>b = 4</code> without <code>global</code>. Does the function see 4?
A: No. The two are different variables, so the function's global <code>b</code> is empty. The declaration is needed in both places.
:::

## Practice This Topic

:::practice unit=5 topic=variable-scope
Practice: Local & Global Variables
:::
