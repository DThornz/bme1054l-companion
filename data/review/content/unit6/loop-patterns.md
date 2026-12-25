---
id: loop-patterns
unit: 6
title: Loops with Conditions: Counting & Filtering
kicker: Unit 6 · Selection Statements & Loops
summary: Combining a for loop with if / elseif / else to visit every element of a vector or data set, then count, classify, accumulate, and replace elements, including how to screen out invalid readings.
minutes: 11
---
## Loops Plus Decisions

A loop alone repeats the same statements for every element. A decision alone chooses one path for one value. Putting an <code>if</code> structure **inside** a loop lets you inspect each element of a data set and act on it: count it, classify it, add it to a total, or replace it. Most data-processing scripts in this course follow this shape:

```matlab
for i = 1:length(x)
    if condition on x(i)
        do something with x(i)
    end
end
```

The index <code>i</code> runs from 1 to the number of elements, and <code>x(i)</code> is the element for the current pass. The condition therefore looks at one value at a time, not the whole vector.

## Pattern 1: Counting by Category

Count how many elements of <code>x = [-4 0 5 -3 0 3 7 -1 6]</code> are negative, zero, or positive. Each element belongs to exactly one category, so an <code>if / elseif / else</code> chain is a natural fit:

```matlab run caption="Count negative, zero, and positive elements"
x = [-4 0 5 -3 0 3 7 -1 6];
negcounter = 0;
zerocounter = 0;
poscounter = 0;
for i = 1:length(x)
    if x(i) < 0
        negcounter = negcounter + 1;
    elseif x(i) == 0
        zerocounter = zerocounter + 1;
    else
        poscounter = poscounter + 1;
    end
end
fprintf('negative %d, zero %d, positive %d\n', negcounter, zerocounter, poscounter);
```

Three details make this work:

- The counters are set to 0 **before** the loop. If you initialize them inside the loop, every pass resets them and only the last element is counted.
- <code>count = count + 1</code> reads the current value, adds 1, and stores it back.
- The three counts add up to <code>length(x)</code>, which is a quick check that every element was counted once.

:::callout kind="mistake" title="Common mistake"
Putting <code>count = 0</code> inside the loop. The script runs without an error, but it reports the wrong answer: the counter is reset on every pass, so it ends at 0 or 1 regardless of the data.
:::

## Pattern 2: Replacing Elements That Fail a Test

The remainder function <code>rem(a, b)</code> returns what is left after dividing a by b. A number is divisible by 3 when <code>rem(a, 3)</code> is 0. This loop keeps the values divisible by 3 and replaces every other value with 0:

```matlab run caption="Zero out elements that are not divisible by 3"
y = [7 9 12 5 15 8];
for i = 1:length(y)
    yremainder = rem(y(i), 3);
    if yremainder ~= 0
        y(i) = 0;
    end
end
fprintf('%d ', y); fprintf('\n');
```

The result is <code>0 9 12 0 15 0</code>. The loop **modifies** the vector through <code>y(i) = 0</code>, and the vector keeps its original length. The lecture version of this example builds y with random numbers: <code>y = round(50*rand(1,100))</code> makes 100 random integers from 0 to 50.

## Pattern 3: Conditional Accumulation

Instead of counting, add up only the elements that pass a test. This loop totals the positive elements of x:

```matlab
x = [-4 0 5 -3 0 3 7 -1 6];
total = 0;
for i = 1:length(x)
    if x(i) > 0
        total = total + x(i);
    end
end
disp(total)      % 5 + 3 + 7 + 6 = 21
```

The same structure computes a mean of a subset: keep both a running sum and a count, then divide after the loop.

## Pattern 4: Testing a Range

Suppose a sensor reports a voltage in millivolts, and only readings in the normal range, from 20 to 80 inclusive, should enter the average. The boundary values are part of the specification: a reading of exactly 20 or exactly 80 counts as normal, so the tests use <code>&gt;=</code> and <code>&lt;=</code>.

```matlab run caption="Average only the readings from 20 to 80 inclusive"
mv = [12 20 55 80 91 34];
total = 0;
n = 0;
for i = 1:length(mv)
    if mv(i) >= 20 && mv(i) <= 80
        total = total + mv(i);
        n = n + 1;
    end
end
fprintf('%d normal readings, mean %.2f mV\n', n, total/n);
```

Notice that the range test needs **both** bounds, joined by <code>&&</code>. Writing <code>20 <= mv(i) <= 80</code> would be true for every value. The loop limit <code>length(mv)</code> is the number of readings. For a matrix, <code>length</code> returns the larger dimension, so a matrix with 80 rows and 3 columns has length 80.

## Pattern 5: Stopping at the First Match

Sometimes you need to know **where** something first happens. Store the index when the test is true, then use <code>break</code> to leave the loop:

```matlab run caption="Position of the first reading above 500"
v = [12 -4 755 700 30];
first_pos = 0;
for i = 1:length(v)
    if v(i) > 500
        first_pos = i;
        break
    end
end
fprintf('First reading above 500 is at position %d\n', first_pos);
```

Without <code>break</code>, the loop would keep going and <code>first_pos</code> would be overwritten by every later match, so it would end at 4, the **last** match. Starting <code>first_pos</code> at 0 also tells you when nothing was found, because 0 is never a valid position.

## Pattern 6: Growing an Output Vector

When you do not know in advance how many results a loop will produce, use a separate counter as the index of the output vector. This loop halves a concentration and stores each value until it drops below 20:

```matlab
c = 100;
count = 1;
while c >= 20
    levels(count) = c;
    c = c/2;
    count = count + 1;
end
disp(levels)      % 100 50 25
```

The output index <code>count</code> starts at **1**, because MATLAB indices start at 1 (an index of 0 is an error). It increases by one each time a value is stored, so the vector has no gaps.

:::callout kind="sandbox" title="Sandbox Limitation"
Assigning to an element of a vector that does not exist yet, as in <code>levels(count) = c</code>, is not supported in this browser sandbox. Run this example in desktop MATLAB, or create the vector with <code>zeros</code> first.
:::

:::callout kind="remember" title="Order of tests matters"
In a single if / elseif chain, only the first true branch runs. Suppose -1 marks a missing sample and the first test is <code>x(i) < 10</code> (quiet). Every -1 satisfies that test, so missing samples are counted as quiet and the test for -1 is never reached. Put the more specific test, here <code>x(i) == -1</code>, at the top of the chain.
:::

## Loop Versus Vectorized Code

Many of these patterns can also be written without a loop, using logical indexing and built-in functions. For example, <code>sum(x > 0)</code> counts positive elements and <code>find(v > 500)</code> returns the positions of the readings above a limit. In this module, write the loop version: it is how you learn to control the flow of a program, and it generalizes to tests that are hard to write as one expression. Use the vectorized form as a check on your loop's answer.

```matlab run caption="A loop count checked against a vectorized count"
x = [5 -1 12 -1 3 40 -1 8];
quiet = 0; loud = 0; missing = 0;
for i = 1:length(x)
    if x(i) == -1
        missing = missing + 1;
    elseif x(i) < 10
        quiet = quiet + 1;
    else
        loud = loud + 1;
    end
end
fprintf('Quiet %d, Loud %d, Missing %d\n', quiet, loud, missing);
fprintf('Check: %d missing by vectorized count\n', sum(x == -1));
```

## Check Your Understanding

:::quickcheck
Q: A loop that counts elements greater than 10 reports 1 when the correct answer is 3. The counter is set with <code>count = 0</code> as the first line inside the for loop. What is wrong?
A: The counter is reset to 0 on every pass, so only the count from the last pass survives. Move <code>count = 0</code> above the for line.
:::

:::quickcheck
Q: Why does a test for the range 20 to 80 use <code>mv(i) >= 20 && mv(i) <= 80</code> rather than <code>20 <= mv(i) <= 80</code>?
A: A chained comparison is evaluated left to right: <code>20 <= mv(i)</code> gives 0 or 1, and that 0 or 1 is then compared with 80, which is always true. Each bound has to be tested separately and joined with <code>&&</code>.
:::

:::quickcheck
Q: Why should the test for the missing-sample code -1 come first in an if / elseif chain that also tests x(i) < 10?
A: Only the first true branch runs. A -1 is also less than 10, so if the quiet test came first, missing samples would be counted as quiet and never reach the missing-sample test.
:::

## Practice This Topic

:::practice unit=6 topic=loop-patterns
Practice: Loops with Conditions: Counting & Filtering
:::
