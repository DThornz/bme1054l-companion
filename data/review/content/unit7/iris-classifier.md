---
id: iris-classifier
unit: 7
title: A First Classifier with the Iris Data
kicker: Unit 7 · Case Study: Biosignal Processing & Machine Learning
summary: Train a nearest-neighbor classifier on 150 flowers, first by hand with a loop and then with MATLAB's built-in tools, and learn to read its confusion matrix.
minutes: 11
---
## The Data

In 1935 the botanist Edgar Anderson was measuring iris flowers, and in 1936 the statistician Ronald Fisher used his measurements in a famous paper. The data set has **150 flowers**, 50 from each of three species: *setosa*, *versicolor*, and *virginica*. Each flower has four features, all in centimeters. Here is the first flower of each species:

| Sepal length | Sepal width | Petal length | Petal width | Species |
| --- | --- | --- | --- | --- |
| 5.1 | 3.5 | 1.4 | 0.2 | setosa |
| 7.0 | 3.2 | 4.7 | 1.4 | versicolor |
| 6.3 | 3.3 | 6.0 | 2.5 | virginica |

The goal is to predict the species from the four numbers. That is supervised learning, and more exactly classification. It is a friendly place to start because the data is small, clean, and built into MATLAB.

:::callout kind="sandbox" title="Sandbox Limitation"
The built-in iris data set, <code>fitcknn</code>, and <code>confusionchart</code> aren't available in this browser sandbox. In MATLAB they need the Statistics and Machine Learning Toolbox. Run the blocks that use them in MATLAB or MATLAB Online. The hand-written classifier below runs here.
:::

## Look Before You Train

Always plot the data first. `gscatter` draws a scatter plot with one color per group:

```matlab
load fisheriris                 % creates meas (150x4) and species (150x1)
gscatter(meas(:,3), meas(:,4), species)
xlabel('Petal length (cm)')
ylabel('Petal width (cm)')
```

The averages tell the same story as the plot:

| Species | Mean petal length (cm) | Mean petal width (cm) |
| --- | --- | --- |
| setosa | 1.46 | 0.25 |
| versicolor | 4.26 | 1.33 |
| virginica | 5.55 | 2.03 |

Setosa petals are far smaller, so that species should be easy. Versicolor and virginica sit close together and overlap a little, so expect any mistakes to happen between those two.

## The Idea: Ask the Neighbors

The **k-nearest neighbors** (k-NN) classifier may be the easiest one to understand. To label a new flower:

1. Measure the distance from the new flower to every training flower.
2. Find the `k` closest ones.
3. Let them vote. The most common species wins.

With two features, the distance is the ordinary straight-line distance:

:::eq label="Distance"
d = \sqrt{(x_1 - y_1)^2 + (x_2 - y_2)^2}
:::

## Build It Yourself

You already know everything this needs: a loop, `sort`, and `mode`. This version uses nine flowers and two features, petal length and petal width. The species are stored as the numbers 1, 2, and 3.

```matlab run caption="A 3-nearest-neighbor classifier with one loop"
% Training data: [petal length, petal width] in cm
X = [1.4 0.2; 1.3 0.2; 1.5 0.2;    % setosa
     4.7 1.4; 4.5 1.5; 4.9 1.5;    % versicolor
     6.0 2.5; 5.1 1.9; 5.9 2.1];   % virginica
Y = [1 1 1 2 2 2 3 3 3];

new = [4.6 1.3];                   % the flower to identify
k = 3;

d = zeros(1, size(X,1));
for i = 1:size(X,1)
    d(i) = sqrt((X(i,1) - new(1))^2 + (X(i,2) - new(2))^2);
end

[dsorted, idx] = sort(d);          % closest first; idx = which flower
votes = Y(idx(1:k));
fprintf('Neighbors: %d %d %d\n', votes(1), votes(2), votes(3));
fprintf('Prediction: species %d\n', mode(votes));
```

All three neighbors are versicolor (2), so the prediction is versicolor.

:::callout kind="try" title="Try it"
Change <code>new</code> to <code>[1.6 0.3]</code>, then to <code>[5.0 1.7]</code>. The second flower sits near the border between two species, so look at how its neighbors vote.
:::

## Now With MATLAB's Tools

The built-in version uses all 150 flowers and all four features. The steps are the ones from the last chapter: load, split, train, predict, evaluate. Four commands are new, and each does one job:

| Command | Job |
| --- | --- |
| `cvpartition` | Picks the random training and test flowers |
| `fitcknn` | Trains a k-NN classifier |
| `predict` | Uses the trained model to label new flowers |
| `confusionchart` | Draws a table of right and wrong answers |

```matlab
load fisheriris
X = meas;                                 % 150x4 features
Y = categorical(species);                 % labels, stored so == can compare them

rng(0)                                    % same random split every time
c = cvpartition(Y, 'HoldOut', 0.30);      % keeps the species balanced
Xtrain = X(training(c),:);  Ytrain = Y(training(c));   % 105 flowers
Xtest  = X(test(c),:);      Ytest  = Y(test(c));       %  45 flowers

model = fitcknn(Xtrain, Ytrain, 'NumNeighbors', 5);    % train
pred  = predict(model, Xtest);                         % predict

accuracy = 100*mean(pred == Ytest);
fprintf('Accuracy: %.2f%%\n', accuracy)                % 95.56%
confusionchart(Ytest, pred)
```

`pred == Ytest` is a list of true and false values, and the mean of that list is the fraction that are correct. Here 43 of the 45 test flowers are right.

All four features are lengths in centimeters with similar sizes, so scaling is not essential here. With mixed units, add `'Standardize', true` to the `fitcknn` call.

## Reading a Confusion Matrix

Accuracy is a single number. A **confusion matrix** shows which mistakes were made. Rows are the true species and columns are the predictions:

| True \ Predicted | setosa | versicolor | virginica |
| --- | --- | --- | --- |
| **setosa** | 15 | 0 | 0 |
| **versicolor** | 0 | 14 | 1 |
| **virginica** | 0 | 1 | 14 |

Correct predictions lie on the diagonal: 15 + 14 + 14 = 43. Setosa was never missed. One versicolor was called virginica and one virginica was called versicolor, which is what the plot suggested.

:::callout kind="mistake" title="Common mistake"
High accuracy can hide a useless model. If 5% of patients are sick, a program that always answers "healthy" is 95% accurate and misses every sick patient. In medicine, check the confusion matrix and ask which mistakes matter most.
:::

## Choices That Matter

**Which features?** Training the same 5-neighbor model on only two features gives very different results on the same 45 test flowers:

| Features used | Test accuracy |
| --- | --- |
| Sepal length and width | 75.56% |
| Petal length and width | 97.78% |

Two good features beat two poor ones, and here they even edge out all four. That gap from 95.56% is only one flower, so don't read much into it.

**How many neighbors?** With `k = 1`, this model scores 100% on its own training flowers, because each flower's nearest neighbor is itself. On the test flowers it scores 95.56%. The test score is the honest one, which is why you hold flowers back.

k-NN is one classifier among many. Later courses introduce others, and the steps of loading, splitting, training, predicting, and evaluating stay the same.

## Without Writing Code

MATLAB also has an app that does all of this with buttons. With `load fisheriris` already run:

1. Type `classificationLearner` in the Command Window, or open the **Classification Learner** from the Apps tab.
2. Start a new session from the workspace. Choose `meas` as the data and `species` as the response.
3. Keep the suggested validation option.
4. Pick a KNN model, train it, and look at its accuracy and confusion matrix.

## Back to Biosignals

Swap flowers for patients and very little changes. The features might be average heart rate and beat-to-beat variation from a pulse recording, and the labels "healthy" and "tachycardic". You would still clean the signal, extract features, split the data, train, and read the confusion matrix.

## Check Your Understanding

:::quickcheck
Q: A new flower's five nearest neighbors are versicolor, virginica, versicolor, versicolor, and virginica. What does 5-NN predict?
A: Versicolor, by three votes to two.
:::

:::quickcheck
Q: In the confusion matrix above, how many virginica flowers were in the test set, and how many were missed?
A: Read across the virginica row: 0 + 1 + 14 = 15 flowers, and 1 was missed (it was predicted as versicolor).
:::

:::quickcheck
Q: Why call rng(0) before splitting the data?
A: The split is random. Setting the seed gives the same split, and so the same accuracy, every time the script runs.
:::

## Practice This Topic

:::practice unit=7 topic=iris-classifier
Practice: A First Classifier
:::
