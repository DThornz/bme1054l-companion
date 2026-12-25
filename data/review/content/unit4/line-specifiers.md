---
id: line-specifiers
unit: 4
title: Line Specifiers & Log Plots
kicker: Unit 4 · Plotting
summary: How a short string sets a curve's line style, marker, and color, and when to replace plot with semilogx, semilogy, or loglog.
minutes: 9
---
## Line Specifiers

By default, plot draws a solid line with no markers. Add a third argument, a string, to change the appearance:

```matlab
plot(x, y, 'Linespec')
```

A line specifier can set three things:

1. **Line style**: solid, dashed, dotted, or dash-dot.
2. **Marker symbol**: a circle, star, diamond, and so on, drawn at each data point.
3. **Color**: blue, red, green, and so on.

The characters of the string can appear in any order, and you can leave out any of the three. If you omit a setting, MATLAB uses its default (solid line, no marker, and a default color).

```matlab
plot(x, y, 'g:*')    % green, dotted line, * markers
plot(x, y, 'or--')   % red, dashed line, o markers
plot(x, y, '-x')     % solid line, x markers, default color
```

## The Allowed Specifiers

| Line style | Meaning | Marker | Meaning | Color | Meaning |
| --- | --- | --- | --- | --- | --- |
| <code>-</code> | Solid (default) | <code>o</code> | Circle | <code>b</code> | Blue (default) |
| <code>--</code> | Dashed | <code>+</code> | Plus sign | <code>m</code> | Magenta |
| <code>:</code> | Dotted | <code>*</code> | Asterisk | <code>c</code> | Cyan |
| <code>-.</code> | Dash-dot | <code>.</code> | Point | <code>r</code> | Red |
|  |  | <code>x</code> | Cross | <code>g</code> | Green |
|  |  | <code>s</code> | Square | <code>w</code> | White |
|  |  | <code>d</code> | Diamond | <code>k</code> | Black |
|  |  | <code>^</code> | Upward triangle | <code>y</code> | Yellow |
|  |  | <code>v</code> | Downward triangle |  |  |
|  |  | <code>&gt;</code> | Right triangle |  |  |
|  |  | <code>&lt;</code> | Left triangle |  |  |
|  |  | <code>p</code> | Pentagram |  |  |
|  |  | <code>h</code> | Hexagram |  |  |

:::callout kind="mistake" title="Common mistake"
Use only one element from each category. A string such as <code>'rg'</code> names two colors, and MATLAB returns an error. The same goes for two line styles or two markers.
:::

Two behaviors are worth remembering. A specifier that names a marker but no line style draws **only the markers**, with no connecting line: `plot(x, y, '*')` shows a scatter of asterisks. To connect them, add a line style: `plot(x, y, '-*')`. And because the order does not matter, `'r--o'`, `'or--'`, and `'--ro'` all mean the same thing.

## Logarithmic Plots

Some data span several orders of magnitude, or follow a curve that becomes a straight line after taking logarithms. For those, replace plot with one of the logarithmic versions:

| Command | Axes |
| --- | --- |
| <code>plot(x,y)</code> | Linear x, linear y |
| <code>semilogx(x,y)</code> | **Logarithmic x**, linear y |
| <code>semilogy(x,y)</code> | Linear x, **logarithmic y** |
| <code>loglog(x,y)</code> | Logarithmic x, logarithmic y |

The letter after "semilog" names the axis that is logarithmic. All of them accept the same arguments as plot, including line specifiers. Lecture 4's example plots y = 3x³ for x between 1 and 10 with a logarithmic y-axis:

```matlab
x = 1:0.5:10;       % range of x values (19 points)
y = 3*x.^3;         % the function 3x^3
semilogy(x, y, 'r-o')
```

## Which Axes Make the Data Straight?

A straight line on a plot is the easiest shape to read, so choose the axes that straighten your relationship.

:::eq label="Exponential"
y = a\,e^{bx} \quad\Rightarrow\quad \ln y = \ln a + bx
:::

An exponential is a straight line when the y-axis is logarithmic and the x-axis is linear, so use `semilogy`.

:::eq label="Power law"
y = a\,x^{b} \quad\Rightarrow\quad \log y = \log a + b\,\log x
:::

A power law, such as y = 3x³, is a straight line when both axes are logarithmic, so use `loglog`. The slope of that line equals the exponent b.

| Relationship | Best plot command |
| --- | --- |
| y = m·x + c | <code>plot</code> |
| y = a·e^(bx), such as decay or growth | <code>semilogy</code> |
| y = a·x^b | <code>loglog</code> |
| y = a + b·log10(x) | <code>semilogx</code> |

:::callout kind="note" title="Log axes need positive data"
A logarithm is not defined for zero or negative numbers, so a logarithmic axis cannot display them. If your data contain zeros or negatives (for example <code>x = 0:10</code> on a loglog plot), those points are not drawn. Start the range at a small positive number, or use <code>plot</code>.
:::

:::callout kind="sandbox" title="Sandbox Limitation"
The runnable examples on Review pages don't draw figures, so the plotting code in this chapter is shown as read-only. Run it in MATLAB or MATLAB Online, or on the <a href="#/sandbox">MATLAB Sandbox</a> page in a browser with WebGPU support.
:::

## Check Your Understanding

:::quickcheck
Q: What does plot(x, y, 'k-.s') draw?
A: A black (k) dash-dot (-.) line with square (s) markers.
:::

:::quickcheck
Q: Which command plots data that decay exponentially with time as a straight line?
A: semilogy(t, y). Taking the logarithm of y gives a straight line against t.
:::

:::quickcheck
Q: Why does plot(x, y, 'rg') give an error?
A: It specifies two colors. Only one element from each of the color, line style, and marker categories is allowed.
:::

## Practice This Topic

:::practice unit=4 topic=line-specifiers
Practice: Line Specifiers & Log Plots
:::
