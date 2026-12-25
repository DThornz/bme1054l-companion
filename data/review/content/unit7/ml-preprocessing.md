---
id: ml-preprocessing
unit: 7
title: Preparing Data for Machine Learning
kicker: Unit 7 · Case Study: Biosignal Processing & Machine Learning
summary: Turning recordings into a table of features, handling missing values, putting features on the same scale, and holding back a test set, all with MATLAB you already know.
minutes: 10
---
## Rows Are Samples, Columns Are Features

Most ML tools in MATLAB expect the same layout: a matrix `X` with one row per sample and one column per feature, and a list `Y` with one label per row.

| Patient | Heart rate (beats/min) | Temperature (°C) | Label |
| --- | --- | --- | --- |
| 1 | 70 | 36.8 | well |
| 2 | 80 | 39.5 | fever |
| 3 | 66 | 36.6 | well |

Here `X` is 3 × 2 and `Y` has 3 entries. Getting your data into this shape, and cleaning it, is called **preprocessing**. It usually takes longer than training the model.

## From a Biosignal to Features

A recording can have thousands of points. Instead of handing all of them to a simple model, you describe each recording with a few useful numbers. This is **feature extraction**, and it is where the first half of this case study connects to ML: amplitude, period, and frequency all make good features.

The next example builds two short muscle-like signals and summarizes each one with two features, its peak-to-peak amplitude and its **root mean square** (RMS), a measure of overall strength:

```matlab run caption="Two recordings become a 2-by-2 feature matrix"
t = 0:0.001:0.999;                 % 1 s at 1000 Hz
relaxed    = 0.1*sin(2*pi*50*t);   % mV
contracted = 0.8*sin(2*pi*80*t);   % mV

X = zeros(2, 2);                   % rows = recordings, columns = features
X(1,1) = max(relaxed) - min(relaxed);
X(1,2) = sqrt(mean(relaxed.^2));
X(2,1) = max(contracted) - min(contracted);
X(2,2) = sqrt(mean(contracted.^2));

fprintf('relaxed:    p2p = %.2f mV, RMS = %.3f mV\n', X(1,1), X(1,2));
fprintf('contracted: p2p = %.2f mV, RMS = %.3f mV\n', X(2,1), X(2,2));
```

Two recordings of 1000 points each are now two rows of two numbers. If the raw signal is noisy, filter or smooth it first, then extract the features.

## Missing Values

Sensors drop out, and MATLAB marks the gap as `NaN` ("not a number"). One `NaN` spoils most calculations, so deal with it early. `isnan` finds the gaps, and `~` keeps everything else:

```matlab run caption="Remove a missing reading before averaging"
hr = [72 75 NaN 78 71];
fprintf('Mean with the gap:    %.1f\n', mean(hr));

good = hr(~isnan(hr));
fprintf('Mean without the gap: %.1f from %d readings\n', mean(good), numel(good));
```

When `X` is a matrix, keep only the complete **rows**, and keep the same entries of `Y` so the labels still line up:

```matlab run caption="Drop a patient with a missing reading"
X = [70 36.8; 80 39.5; NaN 36.6; 84 39.1];   % [heart rate, temperature]
Y = [1 2 1 2];                               % 1 = well, 2 = fever

good = ~isnan(X(:,1));     % true for each row that has a heart rate
X = X(good,:);
Y = Y(good);
fprintf('%d patients and %d labels left\n', size(X,1), numel(Y));
```

You can also delete a row directly by assigning `[]`. For row 3, that is `X(3,:) = [];` followed by `Y(3) = [];`.

Look for impossible values as well, such as a heart rate of 0 or −5.

## Putting Features on the Same Scale

Many models compare samples by distance. That causes trouble when one feature has much larger numbers than another. Suppose a new patient has a heart rate of 74 and a temperature of 39.4 °C. Which earlier patient is the closest match?

```matlab run caption="Scaling changes which patient looks closest"
well  = [70 36.8];      % [heart rate, temperature]
fever = [80 39.5];
new   = [74 39.4];

d_well  = sqrt(sum((new - well).^2));
d_fever = sqrt(sum((new - fever).^2));
fprintf('Raw distances:    well %.2f, fever %.2f\n', d_well, d_fever);

s = [10 1];             % typical spread (standard deviation) of each feature
d_well  = sqrt(sum(((new - well)./s).^2));
d_fever = sqrt(sum(((new - fever)./s).^2));
fprintf('Scaled distances: well %.2f, fever %.2f\n', d_well, d_fever);
```

With raw numbers the new patient looks closest to the healthy one, even at 39.4 °C, because a few beats per minute outweigh nearly three degrees. After dividing by each feature's spread, the match switches to the fever patient.

The usual fix is the **z-score**. Subtract the column mean and divide by the column standard deviation:

:::eq label="z-score"
z = \frac{x - \mu}{\sigma}
:::

Every column then has mean 0 and standard deviation 1. In MATLAB, `mean` and `std` work down columns, so one line scales the whole matrix:

```matlab run caption="z-score every column of X"
X = [70 36.8; 80 39.5; 66 36.6; 84 39.1];
mu    = mean(X);
sigma = std(X);
Z = (X - mu)./sigma;
fprintf('%6.2f %6.2f\n', Z');
```

`Z = normalize(X)` does the same job in one call.

## Hold Back a Test Set

A student who has seen the exam questions can score 100% without understanding the subject. Models are the same, so you test them on samples they have never seen. A common split is **70% for training and 30% for testing**, chosen at random. The function `randperm(n)` helps: it returns the numbers 1 to n in shuffled order, like shuffling a deck of cards.

```matlab run caption="Split 10 samples into 7 for training and 3 for testing"
n = 10;
order = randperm(n);           % the numbers 1 to n, shuffled
n_train = round(0.7*n);

train_rows = order(1:n_train);
test_rows  = order(n_train+1:end);
fprintf('%d training rows, %d test rows\n', numel(train_rows), numel(test_rows));
```

You would then use `X(train_rows,:)` and `Y(train_rows)` to train, and keep the test rows aside. Shuffling matters. If the file lists all healthy patients first, taking the first 70% could leave a whole group out of training.

:::callout kind="mistake" title="Common mistake"
Keep the test rows out of every training step, scaling included. Calculate <code>mu</code> and <code>sigma</code> from the training rows, then use those same values to scale the test rows.
:::

## A Preprocessing Checklist

1. Arrange the data as `X` (samples in rows, features in columns) and `Y` (labels).
2. Remove or fix missing and impossible values.
3. Smooth or filter raw signals, then extract features.
4. Split into training and test sets.
5. Scale using the training set's mean and standard deviation.

## Check Your Understanding

:::quickcheck
Q: You extract 6 features from each of 40 ECG recordings. What size is X, and how many labels are in Y?
A: X is 40 × 6, one row per recording and one column per feature. Y has 40 labels.
:::

:::quickcheck
Q: Row 12 of X contains a NaN, so you delete it. What else must you do?
A: Delete entry 12 of Y. Otherwise every label after that row belongs to the wrong sample.
:::

:::quickcheck
Q: A model scores 100% on the samples it was trained on. Is it ready to use?
A: You cannot tell. It may have memorized those samples. Check it on a test set it has never seen.
:::

## Practice This Topic

:::practice unit=7 topic=ml-preprocessing
Practice: Preparing Data for Machine Learning
:::
