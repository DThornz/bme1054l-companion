---
id: multiple-curves
unit: 4
title: Multiple Curves & Formatting
kicker: Unit 4 · Plotting
summary: Putting several curves on one set of axes with a single plot call or with hold on and hold off, formatting a figure with title, labels, legend, and axis limits, and dividing a figure into panels with subplot.
minutes: 11
---
## Two Ways to Overlay Curves

Lecture 4 gives two methods for drawing more than one curve on the same axes:

1. List several x,y pairs in one `plot` command.
2. Use `hold on` and `hold off` and draw the curves one command at a time.

Both are shown below with the same example: the function y = 3x³ and its first and second derivatives, 9x² and 18x, for x from -10 to 10.

## Method 1: One plot Call

Pass each pair followed, if you like, by its own line specifier:

```matlab
x = -10:1:10;        % range of x values
y   = 3*x.^3;        % the function 3x^3
dy  = 9*x.^2;        % first derivative
dy2 = 18*x;          % second derivative
plot(x, y, '-b', x, dy, '--r', x, dy2, 'g:')
```

Without specifiers, MATLAB assigns a different color to each curve automatically. The pairs can use different x vectors, and more pairs can be added.

:::callout kind="mistake" title="Common mistake"
Repeating a pair by accident. The Lecture 4 example <code>plot(x,y,'r-',x,y,'b:',x,dy2,'g--')</code> draws y twice and never draws <code>dy</code>. When a plot shows fewer curves than you expect, read each pair in the call and check that every vector appears.
:::

## Method 2: hold on and hold off

By default, each new plot command **erases** the previous plot and resets the axes. `hold on` changes that: it holds the current plot and its axis properties so later plot commands add to it. `hold off` returns to the default.

```matlab
plot(x, y, 'r-')
hold on
plot(x, dy, 'b:')
plot(x, dy2, 'g--')
hold off
```

This method is useful when the data for the curves are not all available at the same time, for example when each curve is produced inside a loop or by a separate calculation.

:::callout kind="remember" title="Remember"
Without <code>hold on</code>, a script that plots three curves in three commands shows only the last one. The hold setting also stays on until you turn it off, so a script that is run again can draw new curves on top of old ones. End the script with <code>hold off</code>.
:::

## Formatting a Plot

Once the curves are drawn, these commands make the figure readable:

| Command | What it does |
| --- | --- |
| <code>title('string')</code> | Adds a title at the top of the plot |
| <code>xlabel('string')</code> | Labels the x-axis |
| <code>ylabel('string')</code> | Labels the y-axis |
| <code>axis([xmin xmax ymin ymax])</code> | Sets the limits of the x- and y-axes |
| <code>legend('string1','string2',...)</code> | Shows a sample of each curve's line style, marker, and color next to the text you give |

```matlab
title('Title of the Plot')
xlabel('x range')
ylabel('y values')
axis([-5 5 -1000 1000])
legend('y', 'First derivative', 'Second derivative')
```

The legend entries are matched to the curves **in the order the curves were plotted**. If you plot y, then dy, then dy2, the first string names y, the second names dy, and the third names dy2. Include units in axis labels, such as `ylabel('Concentration (mg/L)')`.

`axis` changes only what is visible. The data in your vectors are unchanged, and points outside the limits are simply off the edge of the figure.

You can also format interactively from the figure window: the Edit menu changes axes, figure, and object properties, and the Insert menu adds an x label, y label, legend, text box, or colorbar. Commands in a script are repeatable, so prefer them for work you hand in.

## Reference Lines and Markers

A straight line needs only two points, so a horizontal reference line, such as a threshold, is a plot call with two equal y-values. A single point is a plot call with scalars and a marker specifier. Both are added to an existing figure with hold on:

```matlab
plot(t, C1, 'b-')                 % curve 1
hold on
plot(t, C2, 'r--')                % curve 2
plot([0 12], [2 2], 'g-.')        % horizontal line at y = 2 from x = 0 to x = 12
plot(6, 5, 'md')                  % one point, magenta diamond
legend('Curve 1', 'Curve 2', 'Threshold', 'Point')
xlabel('Time (h)')
ylabel('Concentration (mg/L)')
hold off
```

Every plot call adds one entry to the legend, in order, so the four names above belong to the four calls in the order they were made. If you want fewer legend entries, plot fewer objects or list the names that match the first curves.

## Multiple Plots in One Figure: subplot

`subplot(m,n,p)` divides the figure into an m-by-n grid and selects position p for the next plot. Positions are numbered along each row, starting at the top left.

:::diagram caption="subplot(2,4,p): positions 1 to 4 fill the first row from left to right, and 5 to 8 fill the second row. subplot(2,4,5) selects the first position of the second row."
<svg viewBox="0 0 400 130" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A grid of 2 rows and 4 columns numbered 1 to 8 along each row, with position 5 highlighted">
  <g font-family="DM Mono, monospace" font-size="14" text-anchor="middle">
    <rect x="20" y="10" width="85" height="50" fill="none" stroke="currentColor" opacity="0.5"/><text x="62" y="40" fill="currentColor">1</text>
    <rect x="110" y="10" width="85" height="50" fill="none" stroke="currentColor" opacity="0.5"/><text x="152" y="40" fill="currentColor">2</text>
    <rect x="200" y="10" width="85" height="50" fill="none" stroke="currentColor" opacity="0.5"/><text x="242" y="40" fill="currentColor">3</text>
    <rect x="290" y="10" width="85" height="50" fill="none" stroke="currentColor" opacity="0.5"/><text x="332" y="40" fill="currentColor">4</text>
    <rect x="20" y="70" width="85" height="50" fill="rgba(11,122,110,.15)" stroke="#0b7a6e" stroke-width="2"/><text x="62" y="100" fill="#0b7a6e">5</text>
    <rect x="110" y="70" width="85" height="50" fill="none" stroke="currentColor" opacity="0.5"/><text x="152" y="100" fill="currentColor">6</text>
    <rect x="200" y="70" width="85" height="50" fill="none" stroke="currentColor" opacity="0.5"/><text x="242" y="100" fill="currentColor">7</text>
    <rect x="290" y="70" width="85" height="50" fill="none" stroke="currentColor" opacity="0.5"/><text x="332" y="100" fill="currentColor">8</text>
  </g>
</svg>
:::

Lecture 4 stacks the function and its two derivatives in three panels by combining subplot and plot:

```matlab
subplot(3,1,1)
plot(x, y)
subplot(3,1,2)
plot(x, dy)
subplot(3,1,3), plot(x, dy2)
```

The commands can share a line when separated by a comma, as in the last pair. Formatting commands such as `title` and `ylabel` apply to the panel that is currently selected.

:::callout kind="sandbox" title="Sandbox Limitation"
The runnable examples on Review pages don't draw figures, so the plotting code in this chapter is shown as read-only. Run it in MATLAB or MATLAB Online, or on the <a href="#/sandbox">MATLAB Sandbox</a> page in a browser with WebGPU support.
:::

## Check Your Understanding

:::quickcheck
Q: A script has three plot commands in a row and no hold on. How many curves appear?
A: One. Each plot command replaces the previous one, so only the last curve remains.
:::

:::quickcheck
Q: Which pair of commands labels the horizontal axis and the vertical axis?
A: xlabel('...') labels the horizontal axis and ylabel('...') labels the vertical axis.
:::

:::quickcheck
Q: In subplot(3,4,7), which row and column is selected?
A: Row 2, column 3. With 4 columns, positions 5 to 8 form row 2, and position 7 is the third of them.
:::

## Practice This Topic

:::practice unit=4 topic=multiple-curves
Practice: Multiple Curves & Formatting
:::
