# S02-L05 — Start with the task

## Overview

The best question in a sales meeting is short: "What would we do without it?" This lesson gives you five questions that lead from a task to a type of model, or to a plain rule, or to no AI at all. It also shows why a tool that sounds almost perfect can fill your day with false alarms.

## Learning objectives

- **AI101-S02-O5** Match a task to a model type, or to no AI

## 1. The wrong end

On Wednesday 12 May 2027, Yousef Karam, who leads a shift in the security operations centre (SOC) of Al Noor Health, comes back from a trade fair with a leaflet:

> Our AI finds anomalies in every kind of data!

"We should buy this," says Yousef. "What for?" asks Huda Rahman. There is a pause.

The leaflet starts with the tool and looks for a task. That is the wrong end. It produces projects that look modern and change nothing. Start with the task, and the tool is often much smaller than expected.

Huda takes a real one from the list of the SOC: "The refrigerators for vaccines must stay between 2 and 8 degrees. Each one sends its temperature every minute. Somebody must be called when a value is outside."

**Before you read on:** which kind of model would you take for this task?

None. The task holds two numbers, 2 and 8, and a person can write the rule in one line. A rule catches **every** value outside the limits that arrives, and a second rule calls somebody when no value comes. Both can be tested in five minutes, and everybody understands why they called at three in the morning. An anomaly model would have to learn what the limits already say. It could even learn that 9 degrees is normal, if one refrigerator has been too warm for weeks.

## 2. Five questions

Ask them in this order. Stop as soon as you have an answer that is good enough.

### Question 1. What will somebody do with the result?

Write one sentence: "When we get this result, **this person** does **this**." If you cannot finish it, stop. A list of interesting groups that nobody works with is a cost.

This sentence also shows what the result must look like: a yes or no, a group, a list of unusual items, a number, or a text.

### Question 2. Can a person write the rule?

Look for an exact limit, a list, a date or a calculation. If you can write the rule down and it covers nearly all cases, use it. A rule is **rule-based** in the sense of Session 1: a person wrote the logic. It is cheap, fast and easy to explain.

A rule reaches its end when the exceptions grow faster than the list, when the pattern hides in the wording, or when nobody can say how they recognise the thing.

A guide by Google for engineers says the same in one sentence: "Don't be afraid to launch a product without machine learning."

### Question 3. What kind of answer do you need?

| You need | Type |
|---|---|
| one of your own, named groups | classification |
| groups that nobody has named yet | clustering |
| items that differ from their normal state | anomaly detection |
| an amount | prediction of a number |
| a new text, picture, sound or piece of code | generative model |
| facts pulled out of texts that people write freely | generative model (a language model) |

### Question 4. Do you have what this type needs?

- For classification: labelled examples of **every** group, and enough of them.
- For anomaly detection: a history that is long and clean.
- For a number: past cases with the true amount.
- For a generative model: the facts that it should use, and a place where this class of data may go.

If you have only three examples, the answer is no.

### Question 5. What happens when it is wrong?

It will be wrong sometimes. Who notices? What does a false alarm cost, and what does a miss cost? Can the step be taken back? If a wrong result harms a patient, a colleague or a running system, a person must decide. At Al Noor Health, rule R5 of the AI policy says it like this: AI may suggest, never decide, an action that affects a patient, an account or a system.

## 3. "No AI" is a full answer

It comes in four forms. Each one is a proper result of your work, and you can write it in a report.

1. **A rule is enough.** See the refrigerators. In the lab, this form has its own word: "Rule".
2. **Change the work.** If staff send passwords by e-mail because the password vault, the approved place to store passwords, is slow, a model that searches e-mails for passwords treats the symptom. A faster vault removes it.
3. **A person must judge.** The question needs responsibility, or a conversation, or knowledge that is in no file.
4. **Not yet.** The data is missing, or may not be used. Write down what would have to change, and look again in a year.

There is also a mixed form, and it is common in good security work: a rule does the clear cases, a model sorts the rest, and a person decides about the difficult ones.

### Two good answers

Some tasks have more than one good answer. Look at this one: 900 staff have answered the question "What makes secure work difficult for you?" in their own words. The team wants to know the main topics.

- **Clustering** groups similar answers. A person reads ten of each group and gives it a name.
- **A language model** reads the answers and proposes topics with examples. A person checks them.

Both can be defended, but for different reasons. With many clustering methods, each answer lands in one group. With the same data and settings, including the starting point, you can repeat the result. With a language model you get readable names at once, but you must check whether the topics are really in the answers and whether the numbers are right. A third person might say: "Two colleagues read 900 short answers in an afternoon." That is not a bad idea either.

When two answers are good, do not look for the secret right one. **Name both, choose one, and give the reason that decided.** Take it from the task: who has time, what must be repeatable, where the data may go.

## 4. Few bad ones among many good ones

A supplier offers a scanner for files that patients upload, such as letters and photos. "It finds 9 of 10 harmful files, and it is wrong about only 1 in 100 good ones."

The hospital receives 10,000 files a month. In the past, about 10 of them were harmful.

**Before you read on:** the scanner raises an alarm. How likely is it that the file is really harmful? Write down a guess: about 90 per cent, about 50, or about 10?

Do not calculate with percentages. Count files. 10 files are harmful, and the scanner finds 9 of them. The other 9,990 are good. The scanner is wrong about 1 in 100 of these, so about 100 good files also raise an alarm.

| | Harmful files | Good files | Together |
|---|---|---|---|
| All files in a month | 10 | 9,990 | 10,000 |
| The scanner raises an alarm | 9 | about 100 | about 109 |
| No alarm | 1 | about 9,890 | about 9,891 |

There are about 109 alarms, and 9 of them are right. That is about **1 in 12**, or 8 per cent. For every useful alarm, somebody opens eleven good files. In the words of Lesson S02-L01: the recall is high (9 of 10), but the precision is low (9 of about 109).

The supplier did not lie. Both numbers are true. But there are very few harmful files and very many good ones. A small share of 9,990 is about 100 files. A large share of 10 is only 9.

How common the thing is that you look for is called the **base rate**. Here it is 10 in 10,000. **When the base rate is low, even a good tool can give mostly false alarms,** unless its false alarms are even rarer. This is normal in security, where attacks are rare and ordinary events are many.

What follows from this? Not that the scanner is useless. It reduces 10,000 files to 109, and it finds 9 of the 10. If opening a file takes five minutes, that is about nine hours of work a month. Perhaps this is a very good price. But you must know it **before** you buy, and the person who will open the files must be asked.

So, for every tool that raises alarms, ask three things:

1. How many real cases do we have in a normal month?
2. How many alarms will we get, and how many of them will be right?
3. Who looks at them, and how long does it take?

### Compare with the simple way

A model must earn its place. Compare it with a **baseline**: here, the simplest way of doing the job. This can be your current rule, a sorted list, or doing nothing. Use the same data for both and count the same errors. If the model is not clearly better, keep the simple way.

If you took Detection Engineering 101, you know this rule from there. It holds for every type in this session, language models included.

## 5. Your turn

Here are six short tasks. For each one, write the approach and the words in the task that led you to it. Then compare.

1. Somebody reports a broken door and asks how many days the repair will take. 6,000 finished repairs are stored, each with its type, its building and the days it took.
2. An approved public notice about a power cut must appear in four languages. A colleague who speaks each language is available.
3. A cleaner's badge opened a wrong door three times. Should the cleaner be suspended?
4. The camera at the ambulance entrance takes a picture every minute. 5,000 old pictures are marked "free" or "blocked by a car".
5. A meeting room screen must switch off after 15 minutes without a touch.
6. The lost property office has photos of 2,000 found things. It wants to put things that look alike on the same shelf. Nobody has decided yet which shelves there should be.

| Task | Approach | The words that decide |
|---|---|---|
| 1 | a number | "how many days", and past repairs with the true number |
| 2 | generative | a new text in four languages, and somebody who can check it |
| 3 | no AI: a person judges | a decision about a person; three events explain nothing by themselves |
| 4 | classification of pictures | two named groups, 5,000 labelled examples |
| 5 | a rule | "after 15 minutes" |
| 6 | clustering | "look alike", and nobody has named the shelves |

If you chose something else, look at your reason. For task 1, the average of past repairs of the same type is a simple way to compare with, and it may be good enough.

## Worked example

### Task

On Thursday 13 May 2027 a supplier writes to Salma Idris, who leads the AI programme. The offer: a model that reads sign-ins, printing and working hours, and names employees who will "probably steal data". The HR manager is interested and asks for a recommendation.

### Input

Salma and Huda Rahman have three facts: the hospital has 2,900 staff accounts; there were three confirmed cases in five years; and the supplier says that the model wrongly names "only 1 in 100" people.

### Answer

They go through the five questions.

| Question | Answer |
|---|---|
| 1. What will somebody do? | HR would "keep an eye on" the people named. Nobody can say what this means |
| 2. Can a person write a rule? | For some single events, yes: a large copy of patient files by somebody without a reason |
| 3. What kind of answer? | Two groups, "will steal" and "will not": classification |
| 4. Is the data there? | Three examples in five years. This is far too few to learn from or to test with |
| 5. What if it is wrong? | A colleague is under suspicion without having done anything, and probably never hears of it |

### Check

Then they count. One in 100 of 2,900 people is 29. Suppose that the model even found one real case. Then 30 names would be on the list, and 29 of them would be innocent. The supplier also cannot show how it knows the "1 in 100" for a hospital in Abu Dhabi.

They also check the simple way. A rule that reports a large copy of patient files looks at an **event** that happened. It accuses nobody of a future act, and an analyst can ask a clear question: "Why were these files copied?"

### Decision

Salma recommends no: no model that predicts which people will do wrong. The reasons go into the file: too few cases, 29 innocent people on the list even if it finds a real case, and harm that nobody can take back. The recommendation is not "do nothing". Huda will write a rule for large copies of patient files. HR and Lina Aziz, the privacy officer, get the calculation, because they decide about data on staff. The supplier gets a polite answer with one question: "With which cases was this tested?"

## Knowledge check

1. A team wants a model that sorts all messages from the printers into groups. You ask who will use the groups. The team says: "It would be interesting." What do you recommend, and why?

Answer: Stop for now. Question 1 has no answer: nobody can say who does what with the result. A list that nobody uses costs money and time. Start again when the team can finish the sentence "When we get this result, this person does this."

2. A tool for 5,000 parcels a week finds all 5 dangerous ones and gives a false alarm for 1 in 100 of the others. About how many alarms come in a week, and how many are right?

Answer: About 50 false alarms (1 in 100 of 4,995) and 5 right ones, so about 55 alarms. 5 of 55 are right, which is 1 in 11. Whether this is acceptable depends on who opens the parcels and how long it takes. For dangerous parcels, it may well be.

3. Two colleagues disagree: one wants clustering for a pile of notes, the other a language model. How do you help them?

Answer: Ask what decides in this task: must the result be repeatable, may the text go to the language model, who reads the result? Perhaps both ways are fine. Then choose one, write down the reason, and compare it with the simplest way, which is that a person reads a sample.

## Key terms

- **Base rate** — How common the thing you look for is among all items, for example 10 harmful files in 10,000.
- **Baseline** — The normal state, the state before a change, or the simplest method, with which something new is compared.

## Summary

- Start with the task: what will somebody do with the result?
- If a person can write the rule, use the rule.
- The kind of answer leads to the type of model. Then ask whether the data is there and what happens when it is wrong.
- "No AI" is a full answer: a rule, a change of the work, a person, or not yet.
- When the thing is rare, count: how many alarms, and how many of them are right?
- **At work this week:** take one tool that raises alarms, and write down the last 20. How many were right?

## References

- *Rules of Machine Learning*, Google for Developers: https://developers.google.com/machine-learning/guides/rules-of-ml
- *Classification: Accuracy, recall, precision, and related metrics*, Google for Developers: https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall
