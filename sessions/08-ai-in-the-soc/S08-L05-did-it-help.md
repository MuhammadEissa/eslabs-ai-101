# S08-L05 — Did it help?

## Overview

After some weeks with an AI assistant, somebody asks the simple question: "Did it help?" Most teams answer with a feeling or with a figure from the supplier. This lesson shows how to answer with a small, fair comparison of your own, and how to say honestly what it does not prove.

## Learning objectives

- **AI101-S08-O5** Measure whether AI helped

## 1. "Our analysts agree with it"

It is August 2027 at Gulf Meridian Bank, a fictional bank. For four weeks, TriageAid has suggested an answer for e-mails that employees report: phishing or harmless. E-mails with customer data stay out, because the tool is not approved for them. An analyst sees the suggestion and decides. Ziad Harb, who leads the shift, gets this sentence for his report:

> In 190 of 200 reported e-mails, our analysts agreed with TriageAid. So it is right in 95 per cent of the cases.

**Before you read on:** write down two reasons why the second sentence does not follow from the first. Take three minutes.

One reason is automation bias. The analysts saw the suggestion before they decided. If they followed it without looking, they agreed with its mistakes too. Agreement shows what people did. It does not show what was right.

The other reason is the mixture. Among these 200 e-mails, 25 were really phishing and 175 were harmless. A tool that says "harmless" to everything would be right in 175 of 200 cases, which is about 88 per cent. It would find no phishing at all. You know this trap from Sessions 1 and 2: when one group is large, a high share of right answers says little.

So Ziad needs something better than agreement. He needs to know the truth for a number of e-mails, and he needs something to compare with.

## 2. Before you start: the job and the baseline

A measurement begins before the tool arrives. Three decisions belong on one page.

**Which job?** "AI in the SOC" is too large to measure. "The first answer to a reported e-mail" is one job. It has a beginning, an end and a result.

**What does better mean?** Name two or three measures, and at least one for each of these questions:

| Question | Examples of a measure |
|---|---|
| Is it quicker? | Minutes for the whole job, waiting time for the employee |
| Is it as good, or better? | Missed attacks, false alarms, errors found later |
| What does it cost elsewhere? | Questions from the next shift, corrections, tickets opened again |

The second question must not be missing.

**What is it like today?** The state before the change is the **baseline**. Without it, no later number has a meaning. "Four minutes for each e-mail" sounds good. Was it three before? The US standards institute NIST names human performance as one such comparison: when a system supports or replaces a person's work, you need to know how people do the job without it.

If the tool is already running, you have lost the easy baseline. You can still make one. Let a part of the cases be handled without the tool for two weeks, or look for old tickets with times.

### The whole job

Time is easy to measure in the wrong place. A stopwatch that runs only while a person types will show a wonderful result for any writing assistant. The work has not gone. Some of it has moved.

Follow the job to its end and ask who touches it. Does the author have to check and repair? Does the reader have to ask? Does somebody else do on Tuesday what was left out on Monday? Put all these minutes on the same side of the comparison.

## 3. Count both kinds of mistakes

For his 200 e-mails, Ziad asks an experienced analyst to judge them all again. She does not see TriageAid's suggestion or the first decision. Then he compares:

| | Really phishing | Really harmless | Together |
|---|---|---|---|
| TriageAid said "phishing" | 18 | 12 | 30 |
| TriageAid said "harmless" | 7 | 163 | 170 |
| Together | 25 | 175 | 200 |

From this table you can read the two measures of Session 2:

- **Precision:** of all alarms, the share that was right. TriageAid gave 30 alarms, and 18 were right: 60 per cent.
- **Recall:** of all real cases, the share that was found. There were 25 real cases, and 18 were found: 72 per cent.

The 7 missed e-mails are the ones that matter most.

**Before you read on:** is a recall of 72 per cent good or bad? What do you need to know first?

You need the baseline. Suppose that in May, before the tool, the team found 21 of 25 phishing e-mails. Then 72 per cent is worse. If it had found 15 of 25, the same 72 per cent would be progress. And remember that TriageAid only suggests. What counts in the end is the result of **the analyst together with the tool**. If the analysts caught 6 of the 7 missed ones, the pair found 24 of 25. If they agreed with all 7, the pair found 18, which is worse than the 21 of May.

So measure three things if you can: people alone, the tool alone, and people with the tool. The third one is what you are buying.

### Averages hide the difficult cases

Ziad sorts the 25 phishing e-mails once more:

| Kind | Real cases | Found by TriageAid |
|---|---|---|
| Well-known pattern, sent to many people | 16 | 16 |
| Written for one person, for example a false invoice | 9 | 2 |

The tool found every easy case and only two of the nine difficult ones. "72 per cent" is true, but it hides this. It also tells Ziad where people are needed: at the e-mails that were written for one person.

A test that contains only easy cases gives an excellent result. So ask of each impressive number: **which cases were in the test, and who chose them?**

## 4. A fair comparison

You do not need a laboratory. Five questions find most of the weak points in a small trial.

1. **Are the cases alike?** The best way is to give the same cases to both ways of working, to different people. If this is impossible, let chance decide which case goes where.
2. **Is only one thing different?** If the tool arrives in the same week as a new mail filter, you will not know which of them changed the numbers.
3. **Who decided what was right?** It should be a person who does not know what the tool said, and who has the evidence.
4. **Are there enough cases?** One missed attack more or less changes a share of 20 cases by five points. With small numbers, write the counts and be careful with percentages. If one team misses 1 of 20 and the other 2 of 20, you may say "twice as many". It is true, but it may be chance.
5. **Did people behave as usual?** In the first week, everybody is careful because the tool is new. In the third month they are not. Measure again later.

The joint guidance of the cyber security centres of Australia, Canada, New Zealand and the United Kingdom is plain about figures from outside: "Vendor claims, demonstrations and limited testing are not enough to show that a tool will perform well in a real environment." It recommends a test in your own environment before the tool goes into use.

This does not mean that the supplier lies. The supplier's cases were other cases.

A trial also has to be safe while it runs. New tool or not, the attacks are real. So nobody should close an alert on the word of a tool that is still being tested. Let the tool work in the shadow first: it writes its suggestion, nobody sees it, and the team works as before. After two weeks, compare the suggestions with what people found. This costs little, it gives you the numbers for "the tool alone", and a mistake of the tool harms nobody. Only then show the suggestions to the analysts, and measure the pair.

### What your use records can tell you

In Session 4 you began to record AI use: tool, date, purpose, what was checked, what was changed. After some weeks, these lines answer questions that no stopwatch can.

- **How often was something changed, and what?** If the same error is corrected ten times, change the request or the source that the tool reads.
- **How often was the answer thrown away?** That time belongs to the cost.
- **Does "changed: nothing" stand in every line?** Then the tool is excellent, or nobody is checking. Take ten lines by chance and look.

The records are written by the people who use the tool. They show what people noticed. They do not show what everybody missed. For that you need the second look from section 3.

## 5. From numbers to a decision

A measurement that leads to no decision is wasted work. So write down **before** the trial what will happen with the result. For example: "We go on if the time falls by at least a quarter and no more phishing is missed than in May. If more is missed, we stop using the suggestion and keep the summary."

Why before? When the numbers are on the table, it is easy to find a reason for the result that you wanted.

There are three honest decisions:

- **Go on,** with a date for the next check.
- **Change something,** for example use the tool for fewer kinds of cases, and measure again.
- **Stop.** The trial was still a success, because you know the answer.

Often "change something" is the best one. Ziad's table does not say "good" or "bad". It says: useful for the well-known patterns, weak for e-mails that were written for one person. He keeps the grouping of well-known messages. For the others, the analysts now decide before they see the suggestion.

### What numbers do not show

Two effects come slowly, and they are easy to miss in a trial of four weeks.

**People can lose practice.** If a tool explains each command line, a new analyst may never learn to read one. Some teams work without the tool on fixed days, and compare.

**The world changes.** Attackers write new messages, the supplier changes the model, and your own systems are different next year. Repeat the check after each large change, and at least on a fixed date.

And one sentence is worth more than another decimal place: "This is what we could not measure."

## Worked example

### Task

In September 2027 Ziad wants to know whether TriageAid should go on drafting the shift handovers. For ten days, people wrote them alone. For ten other days, they used a draft and corrected it. Mona Aswad, an analyst, collects the results.

### Input

```text
                                             alone     with draft
Handovers                                       10             10
Writer: minutes for each handover               25             12
Next shift: minutes of questions for each        5             11
Open points in the notes                        30             30
Open points missing in the handover              1              6
```

A second analyst counted the open points by comparing each handover with the original notes.

### Answer

Mona asks TriageAid to describe the result in two sentences:

> The use of drafts was a clear success. The time for a handover fell from 25 to 12 minutes, a saving of 52 per cent.

### Check

- **"52 per cent."** The calculation is right, but it uses only one line of the table. **Before you read on:** how many minutes did the whole job take, before and after? Mona gets 30 and 23.
- **"Clear success."** Six of 30 open points were lost, and before it was one of 30. The answer does not mention it, although the line was in the table.
- **What the numbers cannot say.** Twenty handovers are few, and the two groups of days were different days. The lost points may explain the extra questions, but nobody has checked this.

### Decision

Mona does not recommend stopping, because the saved time is real. She recommends a change: the assistant first lists the facts with their state, and the writer checks this list before the text is written. Ten more handovers follow. The condition stands in the plan before they begin: "We go on if at most one of 30 open points is missing. Otherwise people write the handover alone again." Ziad agrees, and the record says which sentences of the AI answer were corrected.

## Knowledge check

1. A team reports: "Since we have the assistant, we close 40 per cent more tickets a day." What two questions do you ask before you celebrate?

Answer: Ask whether the tickets were closed correctly, for example with a second look at a sample chosen by chance, and how many were opened again. Then ask what else changed: more staff, a noisy rule that creates many easy tickets, or a new way of counting. More closed tickets are not automatically better work.

2. A tool finds 9 of 10 attacks in a test, and another finds 45 of 50 in a different test. Is the result equal?

Answer: The share is equal, 90 per cent. The second one rests on more cases, so chance plays a smaller part. You still cannot rank the tools, because the tests used different cases. Give both tools the same cases, and look at the false alarms as well.

3. Your trial shows no clear difference. Your manager says that the trial was useless. What do you answer?

Answer: It was not useless. It shows that there is no large gain to be seen under these conditions, and this helps to decide about the cost. Say how many cases you had and what you could not measure. Then suggest one step: a longer trial, a different job for the tool, or no purchase.

## Key terms

- **Blind review** — A second judgement by a person who does not know the first result or the tool's suggestion.
- **Trial** — A limited test of how well a tool does one job, with measures and a decision rule that were written down before it began. It may use old cases or run beside the normal work.
- **Whole job time** — All minutes that a job needs until its result can be used, including checking, correcting and questions from others.

## Summary

- Agreement with a tool is not proof that the tool is right.
- Fix the job, the measures and the baseline before you start. Measure the whole job, for everybody who touches it.
- Count false alarms and missed cases, and look at the difficult cases separately.
- Write down before the trial what result leads to which decision: go on, change or stop.
- **At work this week:** choose one job in which you use AI, and time it five times without the tool. Now you have a baseline.

## References

- *Opportunities for AI in cyber defence*, joint guidance of the cyber security centres of Australia, Canada, New Zealand and the United Kingdom, August 2026: https://www.ncsc.govt.nz/protect-your-organisation/opportunities-for-ai-in-cyber-defence/
- *Artificial Intelligence Risk Management Framework (AI RMF 1.0)*, National Institute of Standards and Technology, January 2023: https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf
- *Classification: Accuracy, recall, precision, and related metrics*, Google for Developers: https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall
