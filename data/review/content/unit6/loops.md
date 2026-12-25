---
id: loops
unit: 6
title: for and while Loops
kicker: Unit 6 · Selection Statements & Loops
summary: How for and while loops repeat statements, how the loop index and the loop condition control the number of passes, how to accumulate results, and how break and continue change the flow.
minutes: 10
---
## Repetition Structures

A **repetition structure**, or loop, repeats a block of statements. Instead of copying a line fifty times, you write it once and let MATLAB run it fifty times. MATLAB has two loop types:

- A **for loop** runs a set number of times, once for each value of an index.
- A **while loop** runs as long as a condition is true, so the number of passes is not known in advance.

Every loop, whichever type, is built from five basic parts:

1. A parameter used to decide whether to end the loop.
2. Initialization of that parameter.
3. A way to change the parameter each time through the loop. If it never changes, the loop never stops.
4. A comparison, using the parameter, against a criterion that decides when to end.
5. The calculations to do inside the loop.

In a for loop, MATLAB handles parts 1 to 4 for you through the loop header. In a while loop you write them yourself.

## The for Loop

```matlab
for k = start:increment:stop
    statements
end
```

The index <code>k</code> takes each value of the vector <code>start:increment:stop</code> in turn, and the statements run once for each value. If the increment is omitted, it is 1. The index is a normal variable that you can use in calculations.

```matlab run caption="Three passes with k = 1, 2, 3"
x = 1;
for k = 1:1:3
    x = 3*k + x;
    fprintf('k = %d, x = %d\n', k, x);
end
```

Pass 1 gives x = 3*1 + 1 = 4, pass 2 gives x = 3*2 + 4 = 10, and pass 3 gives x = 3*3 + 10 = 19. Each pass builds on the value left by the previous one, which is how a loop accumulates a result.

The number of passes is the number of elements in the loop vector. <code>for k = 10:-2:1</code> runs 5 times (k = 10, 8, 6, 4, 2), and <code>for k = 1:0.5:3</code> runs 5 times (k = 1, 1.5, 2, 2.5, 3). If the loop vector is empty, as in <code>for k = 5:1</code>, the body never runs.

## Accumulating a Result

The most common loop pattern keeps a running value: start from a known value before the loop, then update it each pass. Computing a factorial multiplies in each integer from 1 up to n:

:::eq label="Factorial"
n! = 1 \cdot 2 \cdot 3 \cdots n = \prod_{k=1}^{n} k
:::

```matlab run caption="Factorial with a for loop"
x = 10;          % any positive integer
factor = 1;      % starting value for a running product
for k = 1:x
    factor = factor*k;
end
disp(factor)
```

The starting value matters. A running product starts at 1 (multiplying by 0 would erase everything), and a running sum starts at 0.

When the number of results is known, **preallocate** the output vector with <code>zeros</code> and fill it by index. This is faster than growing the vector one element at a time, and it makes the intent clear.

```matlab
n = 10;
sq = zeros(1, n);
for k = 1:n
    sq(k) = k^2;
end
```

## The while Loop

```matlab
while condition
    statements
end
```

MATLAB tests the condition before every pass. While it is true, the statements run again; when it becomes false, the loop ends and the script continues with the line after <code>end</code>. The lecture example adds 3 to a until a exceeds 100:

```matlab run caption="A while loop that stops when a is at least 100"
a = 0;
while a < 100
    a = a + 3;
end
disp(a)
```

The final value is 102, not 100. At a = 99 the condition 99 < 100 is still true, so the loop runs once more, making a = 102, and then the condition is false. A while loop stops only at a **test**, so the value that ends it can overshoot the threshold.

The same factorial can be written with a while loop, but now you must create and update the counter yourself:

```matlab run caption="Factorial with a while loop"
x = 10;
factor = 1;
k = 1;
while k <= x
    factor = factor*k;
    k = k + 1;      % without this line the loop never ends
end
disp(factor)
```

:::callout kind="mistake" title="Common mistake"
If nothing inside a while loop changes the variable its condition tests, the condition never becomes false and the loop runs forever. Check that every while loop has an update that moves it toward the stopping condition. To interrupt a loop that is stuck, press <kbd>Ctrl</kbd>+<kbd>C</kbd>.
:::

## Choosing Between for and while

Use a **for loop** when you know how many passes you need, for example one pass for each of 100 recorded samples. Use a **while loop** when the stopping point depends on what happens during the loop, such as repeating until a concentration falls below a safe value.

Be careful with floating-point values in a stopping test. A loop such as <code>x = 0; while x ~= 1; x = x + 0.1; end</code> never ends, because adding 0.1 ten times does not give exactly 1. Test an inequality such as <code>x < 1</code>, or count passes with an integer.

## break, continue, and the Loop Index

Two statements change how a loop runs from the inside:

- <code>break</code> leaves the loop immediately. Statements after <code>end</code> run next.
- <code>continue</code> skips the rest of the current pass and moves on to the next one.

```matlab run caption="break ends the loop as soon as n^2 exceeds 50"
n = 0;
while true
    n = n + 1;
    if n^2 > 50
        break
    end
end
disp(n)
```

Here n stops at 8 because 7^2 = 49 does not exceed 50 but 8^2 = 64 does. The next sketch adds only odd values using <code>continue</code>; the total is 1 + 3 + 5 = 9.

```matlab
s = 0;
for k = 1:6
    if mod(k, 2) == 0
        continue        % skip even values
    end
    s = s + k;
end
disp(s)                 % displays 9
```

:::callout kind="sandbox" title="Sandbox Limitation"
In this browser sandbox, <code>continue</code> does not skip the rest of a pass the way it does in desktop MATLAB, and the value of a for-loop index after the loop ends is not reported the same way. Run the example above in desktop MATLAB to see the displayed total of 9.
:::

Two more facts about the loop index are worth knowing. After a for loop ends, the index keeps the last value it took, so after <code>for k = 1:3</code> the variable <code>k</code> is 3. And MATLAB sets the index from the loop vector at the start of every pass, so assigning to it inside the body (<code>k = k*10</code>) changes <code>k</code> for the rest of that pass only; the next pass is unaffected.

## Check Your Understanding

:::quickcheck
Q: How many times does the body of <code>for k = 10:-2:1</code> run?
A: Five times. k takes the values 10, 8, 6, 4, and 2; the next value, 0, would fall below the stop value of 1.
:::

:::quickcheck
Q: The loop <code>a = 0; while a < 100; a = a + 3; end</code> ends with a = 102. Why not 100?
A: The loop only checks the condition at the start of each pass. When a is 99 the condition is still true, so another pass runs and makes a = 102. Since 100 is not a multiple of 3, a never equals 100 exactly.
:::

:::quickcheck
Q: You want to halve a drug concentration each hour until it drops below a safe level. Should you use a for loop or a while loop?
A: A while loop. The number of hours needed is not known in advance; the loop should continue until the condition (concentration still above the safe level) becomes false.
:::

## Practice This Topic

:::practice unit=6 topic=loops
Practice: for and while Loops
:::
