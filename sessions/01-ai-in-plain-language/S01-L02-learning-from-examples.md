# S01-L02 — Learning from examples

## Overview

"The model was trained on our data." You will hear this sentence in every talk about AI. In this lesson you do the training yourself, with eight laptops and a pencil. After that, the words training data, label, model and prediction describe something that you have already done.

## Learning objectives

- **AI101-S01-O2** Explain training data, a model and a prediction

## 1. Eight laptops

Al Noor Health is a fictional hospital group. Its IT team looks after many laptops, and batteries are a nuisance: they fail in the middle of a ward round. The team would like to change a battery shortly before it fails. Years before would be a waste.

For eight laptops, the team looked up two facts from last autumn, and what happened in the three months after that.

| Laptop | Age in months | Hours on one charge | Did the battery fail within three months? |
|---|---|---|---|
| 1 | 10 | 7.5 | no |
| 2 | 14 | 6.8 | no |
| 3 | 38 | 2.1 | yes |
| 4 | 29 | 5.9 | no |
| 5 | 41 | 2.6 | yes |
| 6 | 22 | 2.9 | yes |
| 7 | 44 | 5.2 | no |
| 8 | 17 | 6.1 | no |

Now three laptops come in for a check. Nobody knows yet what will happen to them.

| Laptop | Age in months | Hours on one charge | Will it fail? |
|---|---|---|---|
| A | 40 | 6.3 | ? |
| B | 12 | 2.4 | ? |
| C | 30 | 4.1 | ? |

**Before you read on:** use only the first table. Write down a rule that fits all eight laptops, and then use it on A, B and C. Take three minutes.

Many people begin with the age, because everybody knows that old batteries fail. Test it. Laptop 7 is the oldest, and its battery is fine. Laptop 6 is quite young, and its battery failed. Age alone does not fit the eight examples.

The hours do. All three batteries that failed had less than 3 hours. All five that survived had more than 5. So a rule could be: "fewer than 4 hours on one charge: it will fail."

With this rule, laptop A is fine, although it is old. Laptop B will fail, although it is nearly new. And C? With a border at 4 hours, C is just fine. But why 4? You could also have written 3.5 or 5, and all of these fit the eight examples equally well. With a border at 5, laptop C fails. Between 2.9 and 5.2 hours, the table shows nothing at all. **The examples do not contain the answer for C.** Any answer is a guess from the nearest neighbours.

You have just done by hand what machine learning does by machine.

## 2. Four words for what you did

**Training data** is the set of examples from which a computer learns. Here it is the first table, with eight rows. Real training data can have thousands or millions of rows, or it can be pictures, sounds or texts.

A **label** is the right answer that belongs to an example. Here it is the last column, "yes" or "no". Somebody had to write it down: a technician looked into the repair records for each laptop. Labels are often the expensive part, because people must provide them.

A **model** is what the learning leaves behind: the patterns and settings that turn a new input into a result. Your model was one sentence with one number in it, "fewer than 4 hours". A real model can hold far more numbers than anybody could read. Finding these numbers from the examples is called **training**.

A **prediction** is what a model gives out for a new input. For laptop B, it was "will fail".

The word "prediction" confuses many people, because it sounds like the future. In machine learning it is used more widely. If a model looks at a photograph and says "cat", this is called a prediction too, although the cat is already there. It means: the model's best answer for a case whose true answer it was not given.

Here are both steps in one picture:

```text
TRAINING (once, or from time to time)

   examples with labels  ------>  learning  ------>  MODEL
   8 laptops, yes or no                              "fewer than 4 hours"

USE (every day)

   a new laptop  -------------->  MODEL  -------->  prediction
   12 months, 2.4 hours                             "will fail"
```

Two things in this picture are easy to miss.

**The examples and the model are not the same.** When laptop B came in, you did not search the table for a laptop like it. You used the rule. A model is not a store in which the examples lie side by side. All the same, a model can keep traces of its examples, so data that went into the training is not simply gone.

**Learning and use are two steps.** Many people think that a product with AI gets better every time they use it. Usually it does not. In most cases the model stays as it is after the training, until somebody trains it again and brings out a new version. Some products do go on learning while they are used. You have to ask.

### Are labels always necessary?

No. Imagine the table without its last column. You could still notice that laptops 3, 5 and 6 are different from the rest. A computer can also find groups, or notice what is unusual, without labels. It just cannot tell you that the group means "will fail", because nobody told it. Session 2 shows several kinds of models and which of them need labels.

And the chat assistants? They learned from very large amounts of text. For that step nobody has to write labels by hand, because the text itself holds the answer: cover the next word, guess it, and look. Session 3 tells this story properly.

## 3. What the computer does better, and what it does not do at all

You looked at two columns and eight rows. A computer can look at two hundred columns and a million rows, and test a huge number of possible borders. It finds patterns that no person would see. That is its real strength.

But look at what it does not do.

**It does not ask what the columns mean.** You know what a battery is. If the table had an extra column "colour of the bag", and by chance the three failed laptops had red bags, a computer could happily use the red bag. In eight rows, chance looks like a pattern. With more rows, it happens less, and it still happens.

**It does not know what is missing.** Perhaps the batteries failed because these three laptops lay on a hot window sill. There is no column "window sill". The model cannot miss it, because it does not know that window sills exist.

**It does not find out why.** Your rule says that short hours and failure go together. It does not say what causes the failure. For changing batteries, that is enough. For avoiding failures, it is not.

So training is less like teaching a colleague and more like drawing a line through points. Where there are no points, the line is a guess.

## 4. Where a model goes wrong

If you know how a model is made, you also know where to look when it fails. There are three places.

### The examples are not like the new cases

In May, the hospital buys a small, light laptop. Even when it is new, it runs for only 3 hours. Your model says "will fail" for every single one of them. Nothing is broken. The model has never seen a laptop like this, and it does not say so. It gives its answer in the same calm way as always.

This is an easy trap to fall into. A model that learned from another country, another kind of company, or another year may be excellent there and poor here. The NCSC, the UK's National Cyber Security Centre, gave the same advice in 2019: if the training data is too narrow, the tool is less likely to work well in a live environment.

### The labels are wrong

Suppose that a technician wrote "battery failed" when the charger was broken. The model learns this error as faithfully as everything else. It has no way to notice. **A model learns what the labels say, even when something else really happened.** If the labels come from busy people who clicked quickly, the model learns their mistakes.

There is a more serious version. If the labels come from decisions that were unfair, the model learns the unfairness. Think of a firm that hired mostly men for years and now trains a model with the label "was hired". Session 5 looks at this.

### The model fits the examples too well

Here is another rule that fits all eight laptops: "Laptops 3, 5 and 6 fail, and no others." It is right in eight of eight cases, and it is worthless, because it says nothing about laptop A. It has learned the examples by heart.

This is why nobody should judge a model by its training data. The honest way is to keep some examples back. The model does not see them during training. Afterwards it is tried on them, and its predictions are compared with the known answers. These examples are called **test data**. When somebody tells you a percentage, "right in 97 per cent of the cases", your first question can be: on examples that it had already seen, or on new ones?

## 5. The same words in a security team

Nothing changes when the examples come from security. Only the columns are different. This is the machinery behind many products that you will meet in Lesson S01-L04.

| | Laptops | A program that looks at files |
|---|---|---|
| Training data | eight laptops | many files, harmful and harmless |
| Label | failed: yes or no | harmful or harmless, decided earlier by people or by other tools |
| Model | "fewer than 4 hours" | patterns that go with harmful files |
| Prediction | "laptop B will fail" | "this new file is probably harmful" |
| Wrong because | a new kind of laptop | a new kind of program that the hospital wrote itself |

You can use the table as a set of questions. What were the examples? Who set the labels? What exactly does it give out? Which of our cases was not among the examples? With these four you can hold a serious conversation with any supplier, and nobody will notice that you began with laptops.

### A word about "it learned" and "it thinks"

People say that a model "knows", "thinks" or "wants". It is quick, and we all do it. Be careful in reports and in meetings, because these words hide the question that matters. "The system thinks that the file is bad" ends the talk. "The system says that the file is similar to harmful files from its training" opens it. Similar in what way? Trained when?

## Worked example

### Task

On Wednesday 7 April 2027 the lead of the hospital's IT service desk asks Salma Idris, who leads the AI programme, for advice. A supplier offers a model that predicts how many tickets will arrive each day, so that the lead can plan the shifts. The lead wants to know whether the numbers can be trusted.

### Input

The supplier's sheet with three facts: "Learned from 24 months of daily ticket numbers. The numbers come from a software company with 400 employees and office hours from Monday to Friday. Tried on the same 24 months, the forecast was on average only 3 tickets off." The sheet holds no personal data. She left out the price, because the question is about trust.

### Answer

The supplier's program gives a forecast for next Sunday: 12 tickets.

### Check

Salma uses the four words as a checklist and compares the forecast with the hospital's own numbers.

| Word | What the sheet or the desk shows | Problem |
|---|---|---|
| Training data | A software company with office hours | A hospital works at night and at weekends |
| Label | The number of tickets on each day | None: it was counted |
| Model | Not described | A question for the supplier |
| Prediction | 12 tickets on Sunday | On the last four Sundays, the desk had 61, 58, 66 and 63 |

"3 tickets off" was measured on the same 24 months from which the model had learned. So it shows how well the model remembers that company. It does not show how well it works on new days. It says nothing at all about a hospital.

### Decision

The lead does not use the forecast for the shifts. Salma suggests asking the supplier for two things: train the model with the hospital's own ticket numbers of the last two years, without the most recent three months, and then compare the forecast with these three months. The lead decides after that. Until then, the average of the last four Sundays is a better guide, and it costs nothing. Salma records the date, the sheet and the reason.

The model was not bad. But it had learned from a different kind of company.

## Knowledge check

1. A program sorts photographs of skin into "see a doctor" and "harmless". It learned from 10,000 photographs, and a specialist had written one of the two words under each. Name the training data, the label and the prediction.

Answer: The training data is the 10,000 photographs with their words. The label is the word that the specialist wrote under each. The prediction is the word that the program gives for a new photograph.

2. The makers of this program say: "It was right for all 10,000 photographs." Why should this not impress you?

Answer: It learned from these photographs, so it may simply fit them very well. The result that counts comes from new photographs with known answers that it did not see during training. You would also ask which people are in the pictures, because skin that is missing from the examples may be judged badly.

3. A colleague corrects a wrong result of an AI product and says: "Good, now it has learned." Is this right?

Answer: Perhaps, but usually not at that moment. Many models stay the same until somebody trains them again. Ask the supplier whether corrections are used, when, and who checks them.

## Key terms

- **Label** — The right answer that belongs to an example in the training data, usually provided by people.
- **Model** — What the learning leaves behind: the patterns and settings that turn a new input into a result.
- **Prediction** — What a model gives out for a new input: its best answer for a case whose true answer it was not given.
- **Test data** — Examples with known answers that a model did not see during training, used to measure how well it works.
- **Training** — The step in which the settings of a model are found from examples.
- **Training data** — The set of examples from which a model learns.

## Summary

- Training turns examples into a model. The model turns a new input into a prediction.
- A prediction is the model's best answer. It can be about the present as well as the future, and it can be wrong.
- A model knows only its examples. Ask how similar they are to your own cases, and who set the labels.
- A result on the training data proves little. Ask for a result on new examples.
- **At work this week:** take one tool that "learns", and try to fill in four words for it: training data, label, model, prediction. The gaps are your questions.

## References

- *Machine learning glossary*, Google: https://developers.google.com/machine-learning/glossary
- *Intelligent security tools: getting the most from artificial intelligence*, National Cyber Security Centre (UK), April 2019, under review: https://www.ncsc.gov.uk/collection/intelligent-security-tools/getting-the-most-from-artificial-intelligence
- *Explanatory memorandum on the updated OECD definition of an AI system*, OECD, March 2024: https://www.oecd.org/content/dam/oecd/en/publications/reports/2024/03/explanatory-memorandum-on-the-updated-oecd-definition-of-an-ai-system_3c815e51/623da898-en.pdf
