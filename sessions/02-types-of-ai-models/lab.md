# Lab 02 — The right approach for twelve tasks

## Objectives

- **AI101-S02-O1** Compare classification, clustering, anomaly detection and prediction
- **AI101-S02-O2** Describe generative models for text, images, sound and code
- **AI101-S02-O3** Compare general, reasoning, small and specialised language models
- **AI101-S02-O4** Compare open-weight and closed models, and cloud and local hosting
- **AI101-S02-O5** Match a task to a model type, or to no AI

Time: under 2 hours. Task 1 takes 44 minutes, Task 2 takes 17 and Task 3 takes 32. This page, the template and the last note take 17.

You need a text editor, and a spreadsheet or a calculator. You need no AI tool.

## Scenario

It is Friday 14 May 2027 at Al Noor Health, a fictional hospital group in Abu Dhabi. Huda Rahman, a detection engineer, and Salma Idris, who leads the AI programme, have collected twelve security tasks. Salma writes to you:

> Please read each task as it stands. Tell us which approach fits, and which words of the task show it. If a rule is enough, say so. Then look at some offers for me, and at the numbers of our mail filter. The supplier is very proud of them.

## Before you start

Open the template "Lab 02 deliverable" now, and write your answers straight into it.

| File | What it holds | Open it in |
|---|---|---|
| `s02-tasks.txt` | The seven approaches and the twelve tasks | Task 1 |
| `s02-offers.txt` | What the hospital needs for one of the tasks (H1 to H5), three offers and a remark | Task 2 |
| `s02-mail-notes.txt` | How the mail filter was tried, and what the columns mean | Task 3 |
| `s02-mail-results.csv` | The results: five days, with two settings | Task 3 |

**Rules for this lab**

1. Use only what the files say. If a fact is missing, write "not stated".
2. Two rules of the hospital's AI policy count here. **R4:** a person checks every fact, figure and source before use. **R5:** AI may suggest, never decide, an action that affects a patient, an account or a system.
3. If a rule that a person can write does the job, choose it before a model. Write **Rule** when a fixed rule does the job. Write **No AI** only when a person decides or the work changes.
4. For some tasks, more than one approach can be defended. Choose **one**. Your reason earns marks.
5. All people, offers and numbers are invented.

## Tasks

### Task 1. Twelve tasks, one approach each (44 minutes)

Read `s02-tasks.txt`. Open the second file only when this task is finished. For each task, write one line with three short parts:

- **Approach:** one of the seven words at the top of the file. For "Generative", add what is made: text, code, an image or sound.
- **Reason:** why it fits, in at most 15 words.
- **Evidence:** a few words copied from the task.

This is the form, with a task that is not in the file: "The lamp in the car park must go on at sunset."

> Rule | the time of sunset is known for every day, so nothing must be learned | "at sunset"

If you are stuck, ask what comes out, and whether the task names the groups, the limits or the examples.

### Task 2. One job, three offers (17 minutes)

Read `s02-offers.txt`. It returns to one of the twelve tasks.

1. Which offer do you recommend? For each of the other two, name one need (H1 to H5) that it does not meet.
2. Fill in the four points for your offer: who holds the data, who updates, who carries the work, and what it costs.
3. The trial, a test of how well each offer does this one job, shows some errors for your offer. How many of the 50 requests were wrong, and what makes this acceptable here?
4. Read the remark in the meeting. It holds two mistakes. Correct each one in a sentence.

### Task 3. The mail filter in numbers (32 minutes)

Read `s02-mail-notes.txt`, and open `s02-mail-results.csv` in a spreadsheet. Here, an alarm is a **stopped** message. A bad message is phishing or malware. "Handled correctly" means that a bad message was stopped or a good one was delivered.

1. For each setting, add up the five days. Write the four totals.
2. For each setting, answer with counts first and a percentage after them:
   - Of all stopped messages, how many were really bad?
   - Of all bad messages, how many were stopped?
3. Read the sentence from the supplier's report. Imagine a mailbox with **no filter at all**, where every message of the sample is delivered. How many messages of the sample would be handled correctly? What does this tell you about the number in the report?
4. Do this for each setting:
   - How many messages were stopped on an average day **in the sample**?
   - The sample is one in ten of all mail. So about how many are stopped in a day in **all** mail?
   - Compare this with what the team can do.
5. Recommend a setting to the head of the mail team in two to four sentences. Say what your choice costs, in false alarms or in missed messages.
6. Name one thing that these numbers do not tell you.

## What to submit

Submit the filled template as one text answer of at most 18,000 characters, without an attachment. It ends with a note about your own use of AI. "None" is a full answer.

## If you have an AI assistant

Never enter real data. Use only the made-up text from this lesson, and only a tool that you are allowed to use.

This is practice without marks. Finish Task 1 first. Then give the assistant three of the twelve tasks with the seven approaches, and ask for an approach and the words that show it. Compare its reasons with yours. Does it ever choose "Rule" or "No AI"?

## References

- *Classification: Accuracy, recall, precision, and related metrics*, Google for Developers: https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall
