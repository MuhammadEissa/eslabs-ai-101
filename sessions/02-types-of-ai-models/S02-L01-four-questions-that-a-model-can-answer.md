# S02-L01 — Four questions that a model can answer

## Overview

Two products both "use AI on your logs". One puts each event into a group that you named. The other shows you what looks unusual. They need different data, they make different mistakes, and you use their results in different ways. This lesson gives you four questions that tell them apart, and a simple way to count their errors.

## Learning objectives

- **AI101-S02-O1** Compare classification, clustering, anomaly detection and prediction

## 1. One log, four questions

It is Monday 3 May 2027 at Al Noor Health, a fictional hospital group in Abu Dhabi. Huda Rahman, a detection engineer, has the log of the electronic doors. Each time somebody holds a badge to a door, the log gets a line: badge number, door, time.

Huda has made a small table for eight badges. It shows an average day.

| Badge | Doors opened in a day | Share of them at night |
|---|---|---|
| A | 6 | none |
| B | 7 | 1 in 10 |
| C | 31 | 5 in 10 |
| D | 6 | none |
| E | 29 | 4 in 10 |
| F | 5 | 9 in 10 |
| G | 30 | 5 in 10 |
| H | 6 | 1 in 10 |

**Before you read on:** put the badges into groups that look alike. Is there a badge that fits nowhere? Take two minutes.

Most people see one group with A, B, D and H: few doors, by day. They see a second group with C, E and G: many doors, by day and by night. Badge F stands alone, with few doors and nearly all of them at night.

You have just done by eye what two kinds of model do with thousands of badges. You formed groups that nobody had named, and you found one item that differs from the rest. Notice also what you do **not** know. Who are C, E and G? Perhaps they are porters. Is F a problem? Perhaps it is the night pharmacist. The table cannot tell you.

Huda can ask four different questions of the same log:

| Question | Kind of model |
|---|---|
| Is this badge shared by several people, yes or no? | classification |
| Which badges are used in a similar way? | clustering |
| Which badge is used in an unusual way? | anomaly detection |
| How many people will come through the main door next Monday? | prediction of a number |

### Four words from Session 1

- A **model** is the result of learning: the part of a program that turns an input into an answer.
- **Training data** are the examples from which it learned.
- A **label** is the right answer that a person attached to an example, such as "shared badge".
- A **prediction** is the answer that a model gives for a new input. In this wide sense, nearly every answer in this lesson is a prediction. When this lesson speaks of predicting **a number**, it says so.

## 2. Classification: which of these groups?

**Classification** puts an item into one of the groups that people have named before. There can be two groups ("shared" and "not shared") or more, such as the topics of requests to a service desk: "printer", "sign-in", "telephone".

A classifier learns from examples **with labels**. For shared badges, somebody must first collect a few hundred badges and write down for each one whether it was really shared. That is often the expensive part. If nobody has the labels, there is nothing to learn from.

Two limits follow from this:

- **It knows only the groups that you gave it.** A new kind of misuse is still pressed into "shared" or "not shared".
- **It repeats the labels.** If the people who labelled were wrong in the same way again and again, the model learns their mistake.

Many classifiers do not answer with a plain yes or no. They give a **score**, for example between 0 and 1. A person then sets a **threshold**: from this score upwards, the answer counts as "yes". Remember this line. You will move it in section 6.

## 3. Clustering: what belongs together?

**Clustering** forms groups of similar items without labels. Nobody has said what the groups are called, or that they exist.

That is its strength when you do not know what is in your data. It is also the reason for its main limit. The result is "group 1, group 2, group 3". A person must look into each group and say what it means. Two people may choose different names, and a group may have no useful meaning at all.

"Similar" also depends on what you measure. Huda measured the number of doors and the share at night. If she measures which building a badge opens, the same eight people fall into other groups. No grouping is the only true one. Ask whether it helps with your job.

Here is how it differs from classification. **In classification, you bring the names. In clustering, you get groups and must find the names.**

## 4. Anomaly detection: what differs from normal?

**Anomaly detection** learns what is usual, and shows what differs from it. The usual pattern is also called a **baseline**: the normal state, with which you compare new values. The comparison can be with an item's own past ("this badge never opened a door at night before") or with others like it ("no other office badge opens the pharmacy store").

It needs a good amount of normal history. It needs no examples of attacks, and this makes it attractive in security. But two sentences belong to every anomaly:

- **Unusual does not mean harmful.** A nurse who changes to the night shift looks unusual for two weeks.
- **Harmful does not always look unusual.** A thief who uses a colleague's badge at ten in the morning, at the colleague's usual door, fits the pattern perfectly.

There is a third trap. If misuse was already going on while the model learned "normal", the misuse is part of normal.

You do not always need a learned model here. "Opens more than three times as many doors as the average badge of its department" is a comparison that you can calculate in a spreadsheet. If you took Detection Engineering 101, you built such baselines there. Always ask whether the simple version is good enough.

## 5. Predicting a number: how much, how many?

The fourth kind answers with an amount: how many visitors, how much water, how many hours. The technical name is **regression**. It learns from past cases for which the amount is known.

Three questions make a predicted number useful:

1. **How far was it off in the past?** "412 visitors" means little. "412, and in the last ten weeks it was wrong by 30 on average" tells you how many chairs to put out.
2. **What did it learn from?** If all examples come from the summer, a number for the winter is a guess.
3. **What will change?** The model does not know that a new clinic opens on Sunday, unless this is part of its input.

Do not mix up a number with a group. "Risk 87" looks like an amount. Often it is the score of a classifier, and nobody can say 87 of what. Ask.

### The four side by side

| | Classification | Clustering | Anomaly detection | Predicting a number |
|---|---|---|---|---|
| **Gives you** | one of your named groups | groups without names | items that differ from normal | an amount |
| **Needs** | examples with labels | items and what to compare | much normal history | past cases with the known amount |
| **A person must** | decide the groups and the labels | give the groups a meaning | find out why an item differs | know how far off it may be |
| **Typical mistake** | the wrong group | a group that means nothing | a harmless change is reported | wrong when conditions change |

## 6. Two kinds of mistake

A tool that says "yes" or "no" can be wrong in two ways.

- A **false positive** is a false alarm. The model says "shared badge", and the badge is not shared.
- A **false negative** is a miss. The model says "not shared", and the badge is shared.

"Positive" does not mean good. It only means that the model said yes to what it was looking for.

Huda tests a model on 200 badges for which the truth is known. 20 of them are really shared. The other 180 are not.

| | Really shared | Not shared | Total |
|---|---|---|---|
| Model says "shared" | 15 | 10 (false alarms) | 25 |
| Model says "not shared" | 5 (misses) | 170 | 175 |
| Total | 20 | 180 | 200 |

**Before you read on:** answer two questions from the table. Count badges, and leave percentages aside.

- (a) The model gave 25 alarms. How many of them were right?
- (b) 20 badges were really shared. How many of them did the model find?

The answers are 15 of 25, and 15 of 20. Here they are as a picture, with one sign for each badge:

```text
(a) The 25 alarms          ■■■■■ ■■■■■ ■■■■■ □□□□□ □□□□□
                           ■ right: 15      □ false alarm: 10

(b) The 20 shared badges   ■■■■■ ■■■■■ ■■■■■ ○○○○○
                           ■ found: 15      ○ missed: 5
```

Each answer has a name.

**(a) is the precision: when the model gives an alarm, how often is it right?** Here it is 15 of 25, or 60 per cent. If precision is low, the people who check the alarms waste much of their time.

**(b) is the recall: of all the real cases, how many did the model find?** Here it is 15 of 20, or 75 per cent. If recall is low, many real cases slip through.

Both questions start with the same 15 badges. What changes is the group that you compare them with: **all alarms** for precision, **all really shared badges** for recall. In the table, precision reads **across** the first row (15 of 25). Recall reads **down** the first column (15 of 20).

You need both. Suppose a model calls **every** badge "shared". It misses nothing, so its recall is perfect. But 180 of its 200 alarms are false. Now suppose a model gives one single alarm, and it is right. Its precision is perfect, but it missed 19 badges. So if a supplier gives you only one of the two numbers, ask for the other. Ask for the counts too: "60 per cent" can be 15 of 25 or 3 of 5.

### A third number: accuracy

Reports often name the share of **all** answers that were right. It is called **accuracy**. Here the model was right about 15 shared badges and 170 others, so 185 of 200.

Be careful with this number. It mixes both kinds of mistake, and it does not tell you which one was made. In Session 1 you saw a tool that does nothing and is still 99 per cent right. So ask for the false alarms and the misses as well.

### Move the threshold

Here are five badges from the test, with the score of the model:

| Badge | Score | Truth |
|---|---|---|
| K | 0.95 | shared |
| L | 0.80 | not shared |
| M | 0.62 | shared |
| N | 0.55 | not shared |
| P | 0.20 | not shared |

**Before you read on:** count the false alarms and the misses twice, once with the threshold at 0.70 and once at 0.50.

At 0.70, K and L are reported. L is a false alarm, and M is missed: one false alarm, one miss. At 0.50, K, L, M and N are reported. Nothing is missed, and there are two false alarms.

So a lower threshold usually finds more and raises more false alarms. A higher one does the opposite. No setting is right for everybody. It depends on which mistake costs more, and that is a question for the people who carry the cost. A missed fire is worse than ten false alarms. A blocked salary message may be worse than one more advertisement in the mailbox.

## Worked example

### Task

On Tuesday 4 May 2027 Faris Mansour, who manages the IT service desk, asks Huda for help. The door of the store for spare laptops is opened by about 40 badges. Two laptops are missing. "Can a model tell me who took them?"

### Input

Huda has four months of door events for this one door. She has no labels: nobody knows which visits were wrong. So a classifier has nothing to learn from. She chooses anomaly detection: compare the visits of the last two weeks with each badge's own past. She takes badge numbers without names. She does not need the names for this step.

### Answer

The tool reports 12 of the 40 badges as unusual.

### Check

Huda and Faris look at the reasons, one badge at a time.

| Reason found | Badges |
|---|---|
| Changed to the night shift, confirmed in the shift plan | 7 |
| New in the team since 20 April | 3 |
| Badge replaced on 29 April, so the new number has no past | 1 |
| Badge used at 02:10 while its owner was on leave | 1 |

So 12 alarms led to one badge that needs a closer look. In everyday words, one alarm in twelve was useful. The recall is not known: a person who took a laptop during a normal visit would not appear in the list at all.

### Decision

The model does not answer "who took them". Huda reports one fact: a badge was used while its owner was on leave. Faris, who is responsible for the store, asks the security office to talk to the owner. The badge may have been lent or lost, and the report says so. It also names the other 11 reasons, so that nobody becomes a suspect because of a new shift. Huda writes down the method, the dates and the limit: "A theft during a normal visit would not be seen."

They also agree on something simpler. From now on, every laptop is signed out on a list. A list would have answered the question without any model.

## Knowledge check

1. A supplier says: "Our product groups your alerts into families that nobody has defined before." Which kind of model is this, and what work is left for you?

Answer: Clustering. The product gives groups without names. A person has to look into each group, decide whether it means something, and give it a name. It does not say which group is dangerous.

2. A model reports 40 visitors' cars as "parked without permission". 30 of them really had no permission. Another 20 cars without permission were not reported. What are the precision and the recall?

Answer: Precision: 30 of 40 alarms were right, which is 75 per cent. Recall: there were 30 plus 20, so 50 cars without permission, and 30 of them were found. This is 60 per cent. The same 30 cars are compared with all alarms in the first case, and with all real cases in the second.

3. Why can anomaly detection work without any example of an attack, and what is the price?

Answer: It learns only what is normal, and shows what differs. The price is that it does not know what the difference means. Harmless changes are reported, and an attack that looks normal is not.

## Key terms

Baseline, false positive, false negative, precision and recall return in later sessions. Look up the others when you need them.

- **Accuracy** — Of all answers, the share that was right; it does not show which kind of mistake was made.
- **Anomaly detection** — A method that learns what is usual and shows items that differ from it.
- **Baseline** — The normal state, the state before a change, or the simplest method, with which something new is compared.
- **Classification** — Putting an item into one of the groups that people have named before.
- **Clustering** — Forming groups of similar items without labels; a person must find the meaning of each group.
- **False negative** — A miss: the model says "no", and the right answer is "yes".
- **False positive** — A false alarm: the model says "yes", and the right answer is "no".
- **Precision** — Of all alarms, the share that was right.
- **Recall** — Of all real cases, the share that was found.
- **Regression** — Predicting a number, such as an amount or a length of time.
- **Threshold** — The score from which an answer counts as "yes".

## Summary

- Four questions: which named group, what belongs together, what differs from normal, how much.
- Classification needs labels. Clustering and anomaly detection do not, and a person must find out what their results mean.
- Unusual is not the same as harmful.
- Count false alarms and misses. Precision asks how many alarms were right. Recall asks how many real cases were found.
- **At work this week:** take one product that "detects" something, and write down which of the four questions it answers. If you cannot tell, ask the supplier what it learned from.

## References

- *What is Machine Learning?*, Google for Developers: https://developers.google.com/machine-learning/intro-to-ml/what-is-ml
- *Classification: Accuracy, recall, precision, and related metrics*, Google for Developers: https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall
- *Machine Learning Glossary*, Google for Developers: https://developers.google.com/machine-learning/glossary
