---
id: fourier-analysis
unit: 7
title: Frequency Domain & the Fourier Transform
kicker: Unit 7 · Case Study: Biosignal Processing & Machine Learning
summary: How a noisy-looking signal is built from sinusoids, the definition of the Fourier transform and its inverse, how to compute and read a spectrum with fft, and how to filter a signal by zeroing frequencies and returning to the time domain with ifft.
minutes: 12
---
## What Makes Up a Signal?

A recorded biosignal often looks noisy, messy, and chaotic. Look closer and it has patterns that repeat. The signal may look a bit like one slow wave, a bit like a faster one, and a bit like a third. That is the central idea of this chapter: **a signal is the sum of several simpler signals**, each a sinusoid with its own frequency.

All signals can be broken down into their representative sinusoidal frequencies, and that breakdown is the **Fourier transformation**. It moves you from the time domain to the **frequency domain**: the input is amplitude versus time, and the output is amplitude versus frequency in Hz. The **inverse Fourier transformation** goes back.

## The Fourier Transform and Its Inverse

For a signal with N samples, the lecture defines the transform as: for each frequency, add up the contribution of every point in time.

:::eq label="Fourier transform (DFT)"
X_k = \sum_{n=0}^{N-1} x_n \, e^{-j 2\pi n k / N}
:::

- N is the number of time samples.
- n is the current time sample, n = 0, 1, 2, … N−1, and x_n is the value of the signal at sample n.
- k is the current frequency being considered, and X_k is the amount of frequency k in the signal.

The inverse adds up, for each time point, the contribution from every frequency:

:::eq label="Inverse transform"
x_n = \frac{1}{N} \sum_{k=0}^{N-1} X_k \, e^{j 2\pi n k / N}
:::

Both equations are sums over N terms. Computing every X_k takes N additions of N products, so the direct calculation does N² multiplications; for N = 1000 that is one million.

## fft and ifft in MATLAB

MATLAB gives you the easy way:

- `fft(x)` computes the Fourier transform of the signal x.
- `ifft(x)` computes the inverse Fourier transform.

The lecture's example builds a signal with oscillations at 50 Hz and 120 Hz, transforms it, and reads off the frequencies.

```matlab run caption="Spectrum of a 50 Hz plus 120 Hz signal"
Fs = 1000; T = 1/Fs; L = 1500;
samples = 0:L-1;
t = samples*T;
S = sin(2*pi*50*t) + sin(2*pi*120*t);
Y = fft(S);
Y = Y(1:L/2);
Y_abs = abs(Y);
f = Fs*samples/L;
f = f(1:L/2);
idx = find(Y_abs > 100);
for m = 1:length(idx)
    fprintf('%.0f Hz, amplitude %.0f\n', f(idx(m)), Y_abs(idx(m)));
end
```

Each line has a purpose:

| Statement | Why |
| --- | --- |
| `Y = fft(S)` | Compute the transform; the values are complex. |
| `Y = Y(1:L/2)` | The transform of a real signal is symmetric, so throw away the second half. |
| `Y_abs = abs(Y)` | Look only at the magnitude of the transform. |
| `f = Fs*samples/L` | Convert sample numbers to frequencies in Hz for plotting. |
| `f = f(1:L/2)` | Same symmetry argument: keep only the first half. |

## Reading the Spectrum

Plot `Y_abs` against `f` and each sinusoid in the signal shows up as a peak at its own frequency. A few facts help you read it:

- **Bin spacing** is Fs/L. With Fs = 1000 Hz and L = 1500 the spacing is 0.667 Hz; with Fs = 2000 Hz and L = 8000 it is 0.25 Hz.
- **Largest frequency** shown is just under Fs/2, the Nyquist frequency.
- **Peak height** for a unit-amplitude sinusoid that lands on a bin is L/2, which is why the example above reports 750 for L = 1500.
- **Random noise** is spread across all frequencies, so it appears as a low jagged floor under the peaks. This is how a messy time-domain signal reveals its components.

:::callout kind="mistake" title="Common mistake"
Truncating Y to L/2 values but plotting against the full-length frequency vector. `plot` needs both vectors the same length, so cut both: <code>Y = Y(1:L/2)</code> and <code>f = f(1:L/2)</code>.
:::

## Filtering in the Frequency Domain

Once you have the transform you can filter. The lecture lists four common types:

| Filter | Lets through |
| --- | --- |
| Low pass | Only frequencies below FC |
| High pass | Only frequencies above FC |
| Bandpass | Only frequencies between FCL and FCH |
| Bandstop | Only frequencies outside FCL and FCH |

The lecture builds an ideal low-pass filter by looping over the frequencies, keeping each value below the cutoff, and zeroing the rest, then calling `ifft` and plotting.

```matlab run caption="Ideal low-pass filter at 80 Hz, then the inverse transform"
Fs = 1000; L = 1500; samples = 0:L-1; t = samples/Fs;
S = sin(2*pi*50*t) + sin(2*pi*120*t);
Y = fft(S);
Y = Y(1:L/2);
f = Fs*samples/L;
f = f(1:L/2);
for ii = 1:length(f)
    if f(ii) < 80
        Y(ii) = Y(ii);
    else
        Y(ii) = 0;
    end
end
Y_filt = ifft(Y, L);
fprintf('Peak of real part: %.4f\n', max(real(Y_filt)));
```

The 120 Hz component is removed and the 50 Hz component remains.

:::callout kind="note" title="Amplitude after a half-spectrum inverse"
Because only the first half of the symmetric spectrum was kept, `ifft(Y, L)` returns a complex vector whose real part has half the amplitude of the original 50 Hz sine: the peak above is 0.5, not 1. Multiply the real part by 2 to restore the amplitude, or keep both halves of the spectrum before calling `ifft`.
:::

## Example: ECG Powerline Interference

An ECG is used to determine heart rhythm, diagnose abnormalities, and assess blood flow, but the signal an ECG device acquires is often contaminated by powerline interference caused by the way outlets deliver electricity. In the USA the line oscillates at 60 Hz; in Europe, China, and India it is largely 50 Hz.

The removal method is the same as before with a different cutoff: zero every frequency above 59 Hz.

```matlab
load NSR_ECG_Data1_Noisy.mat        % noisy ECG and its parameters
Y = fft(sig_corrupt);
Y = Y(1:L/2);
Y_abs = abs(Y);
f = Fs*samples/L;
f = f(1:L/2);
plot(f, Y_abs);

for ii = 1:length(f)
    if f(ii) > 59
        Y(ii) = 0;
    else
        Y(ii) = Y(ii);
    end
end
Y_filt = ifft(Y, L);
plot(t, Y_filt)
```

## Computing the Transform Directly

The lecture contrasts the easy way (`fft`) with the harder way: use `for` loops to apply the definition yourself. Each frequency k needs a sum over all N time samples, so the direct method does N² multiplications, which is why a fast algorithm is used for large signals.

You can check one value from the definition by hand. When k = 0 every exponential equals 1, so the first value of the transform is the sum of the samples:

```matlab
x = [1 2 3 4];
X = fft(x);
X(1)          % 10, the same as sum(x)
```

Bin k is element k+1 of the MATLAB vector, and it represents the frequency Fs*k/L. Results from your own calculation and from `fft` agree to floating-point round-off, so the difference is tiny rather than exactly zero.

## Check Your Understanding

:::quickcheck
Q: Fs = 2000 Hz and L = 8000. What is the spacing between frequency bins?
A: Fs/L = 2000/8000 = 0.25 Hz.
:::

:::quickcheck
Q: Why does `Y = Y(1:L/2)` not throw away useful information?
A: The Fourier transform of a real signal is symmetric, so the second half mirrors the first.
:::

:::quickcheck
Q: Which statement zeroes everything above 59 Hz in a transform Y with frequency vector f?
A: Inside a loop, `if f(ii) > 59` then `Y(ii) = 0`; equivalently `Y(f > 59) = 0`.
:::

## Practice This Topic

:::practice unit=7 topic=fourier-analysis
Practice: Frequency Domain & the Fourier Transform
:::
