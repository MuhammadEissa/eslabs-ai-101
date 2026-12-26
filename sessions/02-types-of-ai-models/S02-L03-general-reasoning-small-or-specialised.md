# S02-L03 — General, reasoning, small or specialised?

## Overview

Suppliers offer general models, reasoning models, small models and models for one field. This lesson shows what the four words mean, what each kind costs you in time and checking, and how to choose with a small test of your own.

## Learning objectives

- **AI101-S02-O3** Compare general, reasoning, small and specialised language models

## 1. Three jobs, one budget

It is Thursday 6 May 2027. Salma Idris, who leads the AI programme at Al Noor Health, has three wishes on her desk. The supplier of AnhAssist, the hospital's assistant, lets her try several models in a test area. She may use Public and Internal text there. The hospital sorts information into four classes: Public, Internal (for staff), Confidential (real harm if it leaks) and Patient.

> **Wish 1.** The service desk gets 700 short tickets a day. Each needs one of eight topics, such as "printer" or "sign-in", within a second.
>
> **Wish 2.** Staff want help with all kinds of text: a letter, a translation, an idea for a title.
>
> **Wish 3.** Two long procedures were written by two departments. Somebody must find the places where they contradict each other. This is done once.

**Before you read on:** would you use the same model for all three? For each wish, write down what matters most: speed, a wide range, or careful work in several steps.

The first wish needs speed, and the job is narrow. The second needs a wide range. The third needs several steps: read rule A, keep it in mind, find the matching rule B, compare the two. Time hardly matters there, because it is done once.

One model could perhaps do all three. But you would pay for power that wish 1 does not need, or you would get weak work on wish 3. The four words in the title help you to see this before you sign.

**Checked on 26 December 2026.** This part of the field changes quickly. The ideas below should last longer than the examples, and the examples carry a date.

## 2. What "size" means

A language model (LLM, in full large language model) holds what it learned in a great many numbers, called **parameters** or **weights**. During training, these numbers are changed again and again until the model continues texts well. After training they stay as they are, until somebody trains the model further.

More parameters can hold more patterns. They also need more memory, more electricity and more expensive computers each time the model answers. So size is a trade: range and strength on one side, cost and speed on the other.

There is no fixed border between "small" and "large". Publishers draw it in different places, and it moves. When a supplier says "small", ask what that means for you: on which computer does it run, and how fast?

## 3. Four kinds

### General models

A **general model** is made for many kinds of tasks and many subjects. It is the usual choice for an assistant that a whole company uses, because nobody knows beforehand what people will ask.

Its strength is its range. Its weakness is that it is rarely the cheapest or fastest way to do one fixed job. And "general" does not mean "knows your organisation". It knows nothing about your procedures until somebody gives it the text.

### Reasoning models

A **reasoning model** is trained to work through a problem in steps before it gives the answer. It first produces a text of its own, often long, with a plan, attempts and corrections. Then it writes the answer. Some tools show this text or a summary of it, and others hide it.

This helps with jobs that have several steps: comparing two documents, planning, difficult code, a puzzle with many conditions. It costs time and money, because all these steps are also produced piece by piece. For "Which of eight topics is this ticket?" you would wait and pay for thinking that the job does not need.

Here is an example. The question was: "A badge is valid for 30 days from 20 April 2027. Is it valid on 20 May?"

```text
Steps:   30 days from 20 April. If 20 April is day 1, then day 30 is 19 May.
         If counting starts on the next day, day 30 is 20 May. The rule does not
         say which. Many rules count the first day.
Answer:  No. The last valid day is 19 May.
```

The answer sounds certain. The steps show the weak place: the rule can be read in two ways. Here they are useful, because now you know what to ask the owner of the rule.

But there is also a trap in such steps. They look like a proof, and they are generated text too. In 2025, the AI company Anthropic tested how well such steps describe what the model really used. It gave its report the title "Reasoning models don't always say what they think". So read the steps as a helpful sketch. **Check the answer against the evidence,** as with every other model.

At the time of writing, several suppliers let you choose how much a model reasons, or let the model decide it for each question. Then "reasoning" is a setting more than a separate product. Ask which setting you are testing.

### Small models

A **small model** has far fewer parameters. It needs less computer power, answers faster and costs less for each answer. Some run on an ordinary server, a laptop or a telephone. This is why a small model is often the first candidate when the data must not leave the building. The next lesson looks at that.

It fits narrow, well-described jobs: sort short texts, fill in fixed fields, shorten a paragraph. It is weaker when a job needs broad knowledge or many steps. A small model can still sound as sure as a large one. The style tells you nothing about its limits.

### Specialised models

A **specialised model** is made or adapted for one field or one job, for example medical text, legal text, program code or one language. Often it starts as a general model and is trained further with examples from the field. This is called **fine-tuning**, and Session 3 explains it.

It can know the words and forms of its field better. Three questions belong to it:

- **What was it tested on?** Good results with American hospital letters say little about letters in Abu Dhabi.
- **Does it still do the simple things well?** A model for code may write poor notices.
- **Is it special, or only named so?** Some products are a general model with a few added instructions and a new name. That can be useful. But it is not a model with special training, and the price should show it.

A dated example: in December 2026, Google described MedGemma, a model for medical text and pictures, as open for developers. The same page says that it "isn't clinical-grade" and that developers should validate their adapted version, which means testing it for their own use. You still have to check the answers, above all in medicine and security.

### The words overlap

The four words are not four boxes. They describe different things:

| Word | It describes |
|---|---|
| general or specialised | how wide the range of tasks is |
| small or large | how much computer power it needs |
| reasoning | how it works towards an answer |

So one model can be small **and** specialised, or large, general **and** reasoning. If a supplier says "Ours is a specialised model", you have the answer to one question of three.

**Before you read on:** a supplier offers "a compact model for security alerts that thinks before it answers". Which words describe it? Which question is still open?

It is small ("compact"), specialised ("for security alerts") and reasoning ("thinks before it answers"). What is still open is the important part: does it do **your** job well enough, and how do you know?

## 4. Compare them

| | General | Reasoning | Small | Specialised |
|---|---|---|---|---|
| **Fits** | many different requests | several steps that depend on each other | narrow, short, frequent jobs | the words and forms of one field |
| **Usual price** | medium | higher, and slower | lower, and faster | depends on its size |
| **Weak when** | one fixed job is repeated a thousand times | the job is simple or urgent | broad knowledge or many steps are needed | the job lies outside its field |
| **Do not believe** | "it knows our company" | "its steps prove the answer" | "small means harmless" | "special means correct" |

"Usual" stands there for a good reason. Prices and speeds change every few months. Take them from the offer in front of you.

## 5. Choose with a small test

Published comparisons, called **benchmarks**, test many models with the same tasks. They give a first impression. But the tasks are not yours, and a model may have seen some of them during training. Your own small test tells you more, and it needs an afternoon.

1. **Collect 20 to 50 real examples of the job.** If the data is sensitive, replace names and other sensitive details, or invent similar examples. Include the boring cases, and a few difficult ones.
2. **Write down the right answers first.** Do it before you see any answer of a model. Otherwise you will find many answers "also fine".
3. **Say what is good enough.** For example: at least 42 of 50 right, no invented field, less than two seconds.
4. **Give all the models the same examples and the same request.**
5. **Count.** How many are right? What kind of errors? How long did it take? What does it cost for a normal month?
6. **Take the smallest and simplest one that is good enough.** You can change to a bigger one later, and your test is ready for it.

Step 6 surprises people. They want "the best". But a model that gets 46 of 50 right and answers in 20 seconds may be worse for the service desk than one with 43 of 50 in half a second, if a person sees every ticket anyway.

The numbers in step 1 and step 3 are this course's advice for a start. With 50 examples, a difference of one or two means very little. 44 against 43 is a draw. If a single error can do great harm, 50 examples are not enough to rest on.

### Keep the test

A supplier can change the model behind a product, and the name on the screen stays the same. Keep the examples and the right answers, and run them again after each change of version. It is the only way to see that something got worse. Session 7 comes back to this.

## Worked example

### Task

Salma takes wish 3. Two procedures describe how staff from other companies get into the building. One is from the security office and has 9 pages, the other is from purchasing and has 14. Lina Aziz, the privacy officer, needs a list of the contradictions before the two are joined. Both procedures are Internal and hold no names.

### Input

First Salma builds a test. A colleague takes copies of both procedures and plants six contradictions in them, for example "visitors keep the badge for 7 days" against "for 30 days". Only the colleague has the list. Then three models get the same copies and the same request: "List every pair of rules that contradict each other, with the page of each."

The procedures may also hold contradictions that nobody planted. So Salma decides beforehand: a correct pair that is not on the list is noted as an extra find, and it does not count as false.

### Answer

| Model | Planted contradictions found | False ones reported | Time |
|---|---|---|---|
| small | 2 of 6 | 0 | 5 seconds |
| general | 4 of 6 | 1 | 15 seconds |
| reasoning | 5 of 6 | 2 | 4 minutes |

### Check

Salma opens each pair in the two copies. There is no extra find. One of the false ones of the reasoning model is interesting: it says that "guests" and "visitors" have different rules. Its steps explain this at length and in a convincing way. But the first page of the procedure says that both words mean the same. The explanation was good, and the result was wrong.

She also looks at the contradiction that all three models missed. One rule stands in a footnote.

### Decision

The small model is out for this job, with 2 of 6. Between the other two, 5 against 4 is too close to choose by. Salma does not have to choose. The work is done once and four minutes do not matter, so she runs both models on the original procedures and joins the two lists. Lina opens every pair anyway, so a false one costs her a minute. A colleague also reads all the footnotes by hand, because the test showed a blind spot there.

For wish 1, she will **not** take this result as an answer. The ticket job needs its own test with its own examples, and the small model that was weakest here may be the best one there. The record holds the six contradictions, the three results, the date and the names of the versions.

## Knowledge check

1. A supplier offers a reasoning model to sort 5,000 log lines a minute into four groups. Which two doubts do you raise?

Answer: The job is narrow and simple, so the extra steps bring little. And they cost time and money for each line, which matters at 5,000 a minute. Ask for a test against a small model, a classifier and a plain rule.

2. A colleague shows you the visible steps of a reasoning model and says: "Look, it explains everything, so the answer is right." What do you say?

Answer: The steps are generated text too. They may leave out what really led to the answer, and a good explanation can end in a wrong result. Open the evidence and check the answer itself.

3. Two models were tried with 50 examples. One had 46 right and the other 45. Your manager wants the "winner". What do you recommend?

Answer: One example is too small a difference to choose by. Look at the kinds of errors, the time, the cost and where the model runs. If these are also equal, take the simpler one, or test with more examples.

## Key terms

- **Benchmark** — A published set of tasks with which different models are compared.
- **General model** — A language model for many kinds of tasks and subjects.
- **Parameters (weights)** — The numbers in which a model holds what it learned in training.
- **Reasoning model** — A language model that is trained to produce steps towards a solution before it gives its answer.
- **Small model** — A language model with far fewer parameters, which needs less computer power; there is no fixed border.
- **Specialised model** — A model that is made or further trained for one field or one job.

## Summary

- General or specialised describes the range, small or large the computer power, and reasoning the way of working. One model can be several of these.
- Reasoning helps with jobs in several steps and costs time. Its visible steps are not a proof.
- Small models fit narrow jobs. Special models still need a test with your own examples.
- Write down the right answers first, then count. Take the smallest model that is good enough.
- **At work this week:** choose one job that you would give to a language model, and collect 20 examples with their right answers. You need them whichever model you choose.

## References

Read on 26 December 2026.

- *Reasoning models*, OpenAI: https://developers.openai.com/api/docs/guides/reasoning
- *Reasoning models don't always say what they think*, Anthropic, 3 April 2025: https://www.anthropic.com/research/reasoning-models-dont-say-think
- *Concepts: Small and large language models*, Microsoft: https://learn.microsoft.com/en-us/azure/aks/concepts-ai-ml-language-models
- *MedGemma*, Google: https://developers.google.com/health-ai-developer-foundations/medgemma
