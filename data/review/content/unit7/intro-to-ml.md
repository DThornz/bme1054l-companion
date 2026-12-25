---
id: intro-to-ml
unit: 7
title: What Is Machine Learning?
kicker: Unit 7 · Case Study: Biosignal Processing & Machine Learning
summary: How a program can learn a rule from examples, a short history from the first artificial neuron to today, and the three main types of machine learning.
minutes: 9
---
## Writing Rules vs. Learning Rules

Every program you have written so far follows rules that you chose. To flag a fast heart rate you might write `if hr > 100`. You picked the number 100.

This chapter is an introduction, and you don't need any math beyond averages. In **machine learning** (ML), you give the computer examples instead, and it works out the rule. Here is about the smallest case possible. Eight heart rates were recorded, four at rest and four during exercise. The program uses them to find its own cutoff, halfway between the two averages:

```matlab run caption="Learn a cutoff from examples, then use it on a new reading"
rest   = [62 70 66 74];        % beats/min, known to be at rest
active = [118 126 110 134];    % beats/min, known to be exercising

cutoff = (mean(rest) + mean(active))/2;
fprintf('Learned cutoff: %.1f beats/min\n', cutoff);

new_hr = 101;
if new_hr > cutoff
    disp('Prediction: exercising')
else
    disp('Prediction: at rest')
end
```

Nobody typed 95 into this program. It came from the data, and different data would give a different cutoff. Larger ML models learn thousands or billions of numbers instead of one, but the idea is the same.

:::callout kind="try" title="Try it"
Change one of the exercise readings to 180 and run it again. How far does the cutoff move? A model is only as good as the examples it learns from.
:::

## Where ML Fits

You will hear several terms used as if they mean the same thing. Each one sits inside the one before it.

:::diagram caption="Deep learning is one kind of machine learning, and machine learning is one kind of artificial intelligence."
<svg viewBox="0 0 420 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three nested boxes: artificial intelligence contains machine learning, which contains deep learning">
  <rect x="10" y="10" width="400" height="170" rx="12" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.6"/>
  <rect x="90" y="48" width="305" height="120" rx="12" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.8"/>
  <rect x="190" y="86" width="190" height="70" rx="12" fill="#0b7a6e" fill-opacity="0.15" stroke="#0b7a6e" stroke-width="1.5"/>
  <g font-family="DM Mono, monospace" font-size="13" fill="currentColor">
    <text x="24" y="34">Artificial intelligence</text>
    <text x="104" y="72">Machine learning</text>
    <text x="204" y="126">Deep learning</text>
  </g>
</svg>
:::

- **Artificial intelligence (AI)** is any method that lets a computer do a task we associate with intelligence, including rules written by hand.
- **Machine learning** is the part of AI where the rules are learned from data.
- **Deep learning** is the part of ML that uses neural networks with many layers. ChatGPT and AlphaFold belong here.

## A Short History

The ideas are older than most people expect. Progress came in bursts, with a long quiet stretch in the middle.

| Year | What happened |
| --- | --- |
| 1936 | Ronald Fisher uses 150 iris flowers, measured by botanist Edgar Anderson, to show how several measurements can be combined to tell species apart. |
| 1943 | Warren McCulloch and Walter Pitts describe a brain cell as a simple mathematical switch. It could not learn. |
| 1956 | A summer workshop at Dartmouth College gives the field the name "artificial intelligence". |
| 1958 | Frank Rosenblatt's **perceptron**, an artificial neuron, corrects itself after each mistake. |
| 1959 | Arthur Samuel popularizes the term "machine learning" with a checkers program that improves by playing. |
| 1969 | Marvin Minsky and Seymour Papert show that a single perceptron can only separate groups with a straight line. Interest and funding drop, a period called an **AI winter**. |
| 1986 | David Rumelhart, Geoffrey Hinton, and Ronald Williams popularize a practical way to train networks made of several layers of artificial neurons. |
| 2012 | AlexNet, a deep network trained on graphics cards, wins a major image-recognition contest by a wide margin. |
| 2022 | ChatGPT brings large language models to the public. |
| 2024 | Nobel Prizes in Physics and Chemistry both recognize work tied to neural networks and AI, including protein structure prediction. |

Two things changed between 1986 and 2012: much larger labeled datasets, and computers fast enough to use them. You will meet the 1936 flowers again at the end of this case study.

## Three Types of Machine Learning

ML methods are grouped by the kind of feedback the computer gets while it learns.

| Type | What it learns from | Biomedical example |
| --- | --- | --- |
| **Supervised** | Examples with the correct answer attached | Learn from heart recordings labeled "healthy" or "tachycardic", then label a new recording |
| **Unsupervised** | Examples with no answers | Group patients by similar symptoms without any diagnosis given |
| **Reinforcement** | Rewards for good actions | Tune a prosthetic leg controller by rewarding a steady, efficient walk |

Supervised learning splits again by the kind of answer you want:

- **Classification** predicts a category, such as healthy or tachycardic.
- **Regression** predicts a number, such as blood pressure. Fitting a line with `polyfit` is a simple form of regression.

:::callout kind="remember" title="Remember"
Ask one question first: does each example come with the correct answer? If yes, the problem is supervised. If there are no answers and you are looking for groups, it is unsupervised.
:::

## The Vocabulary

| Word | Meaning | Iris example |
| --- | --- | --- |
| Sample | One example, stored as one row | One flower |
| Feature | A measured input, stored as one column | Petal length |
| Label | The correct answer for a sample | setosa |
| Training set | The samples the model learns from | 105 flowers |
| Test set | Samples held back to check the model | 45 flowers |
| Model | The learned rule that turns features into a prediction | A classifier |

## Check Your Understanding

:::quickcheck
Q: A program receives 200 skin images, each marked "benign" or "malignant" by a specialist, and learns to mark new images. Which type of learning is this?
A: Supervised learning, because every training image comes with its correct label. It is also classification, because the answer is a category.
:::

:::quickcheck
Q: Is `if temp > 38, disp('fever'), end` machine learning?
A: No. A person chose the number 38. It would be machine learning if the program worked out the cutoff from examples of people with and without fever.
:::

:::quickcheck
Q: What made 2012 possible when many of the ideas were already decades old?
A: Much larger labeled datasets, and computers fast enough to learn from them.
:::

## Practice This Topic

:::practice unit=7 topic=intro-to-ml
Practice: What Is Machine Learning?
:::
