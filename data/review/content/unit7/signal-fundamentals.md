---
id: signal-fundamentals
unit: 7
title: Biosignals, Sampling & Aliasing
kicker: Unit 7 · Case Study: Biosignal Processing & Machine Learning
summary: What a biosignal is, how to read amplitude, period, and frequency from a signal, the difference between continuous and discrete signals, and why the sampling rate must obey the Shannon-Nyquist theorem to avoid aliasing.
minutes: 9
---
## What Is a Biosignal?

A **signal** is a function that conveys information about some phenomenon. A **biosignal** is any biological quantity or magnitude that varies with time or space and provides information about a biological system. The lecture's examples:

| Source | Biosignal or measurement |
| --- | --- |
| Heart | ECG (electrocardiogram) |
| Brain activity | fMRI (functional magnetic resonance imaging) |
| Muscle | EMG (electromyogram) |

The same idea reaches into other measurements such as the EEG and CT images. In this unit you work with biosignals as vectors of numbers in MATLAB: you plot them, describe them, and in the next chapter break them into their frequency content.

## Time-Domain Characteristics

When a signal is plotted against time you are looking at it in the **time domain**. Three quantities describe a repeating signal:

- **Amplitude**: the intensity of the biological phenomenon, measured peak to peak.
- **Period (T)**: the time for the signal to repeat over an interval, in seconds.
- **Frequency (f)**: the rate at which the signal repeats, in Hertz (cycles per second).

Period and frequency are reciprocals:

:::eq label="Frequency and period"
f = \frac{1}{T}
:::

A signal that repeats every 0.2 s has a frequency of 1/0.2 = 5 Hz. A 1.2 Hz rhythm repeats every 1/1.2 ≈ 0.833 s.

:::callout kind="mistake" title="Common mistake"
Reading a period of 0.5 s as "0.5 Hz." Always take the reciprocal: 0.5 s corresponds to 1/0.5 = 2 Hz.
:::

## Continuous vs. Discrete Signals

- A **continuous** signal varies seamlessly as a function of time. Example: temperature measured at every point in time.
- A **discrete** signal varies as a function of samples and has a limited set of values. Example: temperature measured every hour.

A computer can only store discrete signals. Turning a continuous signal into a discrete one is called **sampling**, and the **sampling rate** is the frequency at which you measure the continuous signal.

## Sampling Rate and the Shannon-Nyquist Theorem

How fast must you sample? The lecture states the Shannon-Nyquist theorem:

:::eq label="Shannon-Nyquist"
f_{\text{sampling}} \ge 2\, f_{\max}
:::

The sampling frequency must be at least twice the highest frequency in the signal. If the signal contains components at 50 Hz and 120 Hz, then f_max = 120 Hz and you need f_sampling ≥ 240 Hz.

:::callout kind="remember" title="Remember"
The condition depends on the highest frequency present in the signal, not on the lowest or the dominant one.
:::

## Aliasing

**Aliasing** is sampling at less than the Nyquist rate. Improper sampling means missing signal components: in the lecture's ECG figure the aliased signal misses heartbeats that the full signal contains, and in the sine-wave figure the slow aliased wave bears little resemblance to the fast original.

A sampled signal can only represent frequencies up to Fs/2. A component above that limit folds back and shows up at a lower, incorrect frequency. For example, a 40 Hz sine sampled at only 50 Hz appears at |40 − 50| = 10 Hz.

:::diagram caption="Sampling a fast sine too slowly: the dots (samples) trace a much slower wave than the original curve."
<svg viewBox="0 0 400 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A fast sine curve with sparse sample points that line up along a much slower wave">
  <line x1="10" y1="70" x2="390" y2="70" stroke="currentColor" opacity="0.2"/>
  <path d="M10,70 C20,10 30,10 40,70 C50,130 60,130 70,70 C80,10 90,10 100,70 C110,130 120,130 130,70 C140,10 150,10 160,70 C170,130 180,130 190,70 C200,10 210,10 220,70 C230,130 240,130 250,70 C260,10 270,10 280,70 C290,130 300,130 310,70 C320,10 330,10 340,70 C350,130 360,130 370,70 C380,10 385,20 390,40" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.4"/>
  <path d="M10,70 C60,130 110,130 160,70 C210,10 260,10 310,70 C326.7,90 343.3,103.3 360,110" fill="none" stroke="#0b7a6e" stroke-width="1.8"/>
  <g fill="#0b7a6e">
    <circle cx="10" cy="70" r="3.5"/><circle cx="60" cy="110" r="3.5"/><circle cx="110" cy="110" r="3.5"/><circle cx="160" cy="70" r="3.5"/>
    <circle cx="210" cy="30" r="3.5"/><circle cx="260" cy="30" r="3.5"/><circle cx="310" cy="70" r="3.5"/><circle cx="360" cy="110" r="3.5"/>
  </g>
</svg>
:::

## Building a Sampled Signal in MATLAB

Every simulated signal in this unit starts the same way: choose the sampling frequency Fs, compute the sampling period T = 1/Fs, choose the number of samples L, build the sample vector, and convert it to time.

```matlab run caption="Period, sampling period, and the Nyquist requirement"
f0 = 4;              % signal frequency, Hz
T0 = 1/f0;           % period, s
Fs = 100;            % sampling rate, Hz
Ts = 1/Fs;           % sampling period, s
L = 250;
t = (0:L-1)*Ts;
fprintf('Period %.2f s, sampling period %.3f s, duration %.2f s\n', T0, Ts, L*Ts);
fprintf('Nyquist requires Fs >= %d Hz\n', 2*f0);
plot(t, sin(2*pi*f0*t)); xlabel('Time (s)'); ylabel('Amplitude');
```

The recording lasts L/Fs seconds. Multiplying the sample numbers by Fs instead of T is a common slip that stretches the time axis.

```matlab run caption="A 40 Hz sine sampled at 50 Hz appears at 10 Hz"
% Sample a 40 Hz sine at 50 Hz (below the 80 Hz Nyquist rate)
Fs = 50; L = 500;
t = (0:L-1)/Fs;
y = sin(2*pi*40*t);
Y = abs(fft(y));
f = Fs*(0:L-1)/L;
Y = Y(1:L/2);
f = f(1:L/2);
[peak, i] = max(Y);
fprintf('Apparent frequency: %.1f Hz\n', f(i));
```

This block previews the Fourier transform from the next chapter: the peak of the spectrum reports the frequency the sampled data appears to contain.

## Check Your Understanding

:::quickcheck
Q: A signal contains components up to 150 Hz. What is the lowest sampling rate that satisfies the Shannon-Nyquist theorem?
A: f_sampling ≥ 2 × 150 Hz = 300 Hz.
:::

:::quickcheck
Q: You record 1000 samples at Fs = 250 Hz. How long is the recording, and what is the sampling period?
A: Duration = L/Fs = 1000/250 = 4 s. The sampling period is T = 1/Fs = 0.004 s.
:::

:::quickcheck
Q: What goes wrong when a signal is sampled below the Nyquist rate?
A: Aliasing. Signal components are missed or misrepresented; for an ECG this can mean missing heartbeats in the recorded data.
:::

## Practice This Topic

:::practice unit=7 topic=signal-fundamentals
Practice: Biosignals, Sampling & Aliasing
:::
