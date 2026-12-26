# S10-L02 — Small on purpose

## Overview

The first real use of an AI system should be so small that you can take it back. This lesson shows how to set the limits, how to run the old and the new way side by side, and how to write a stop rule that people will follow when they have started to like the tool.

## Learning objectives

- **AI101-S10-O2** Plan a pilot with limits and a stop rule

## 1. "Let's switch it on and see"

Rimal Cold Stores, the fictional company from the last lesson, has a yes for six weeks. NoticeFinch, an AI tool, will read the security notices, compare them with the equipment list and mark the ones that concern Rimal. The IT lead, Zeina Habib, writes a first plan:

> We will switch NoticeFinch on next Monday for all notices. Fadi can stop reading them, so that he sees the full benefit. If there are problems, we will talk about it. After some weeks we will look at how it went.

**Before you read on:** it is the middle of November and the plan has been followed. Imad Farra, the director, asks: "Is it better than Fadi?" Why can nobody answer? And which two sentences of the plan would you change first?

Nobody can answer because Fadi stopped reading. If the tool missed a notice, nobody knows. The plan has removed the only thing that it could be compared with. "If there are problems, we will talk about it" is weak too. It does not say what a problem is, who decides, or what happens to the tool in the meantime.

A plan like this one rarely ends with a decision. Usually the tool stays, and nobody has decided it.

A **pilot** is the first real use of a system, small on purpose, with limits, an end date and a stop rule. "Real" matters here: results are used, and mistakes can hurt somebody. So a pilot needs an approval, for exactly this use and this time. In Session 5 you saw how a list made "only for information" is soon used to decide. A test can become daily work in the same way.

In Session 8, a **trial** was a limited test of how well a tool does one job. It may use old cases or run beside the normal work. A pilot asks one more question: can we run this safely with our own people, accounts and supplier? Other organisations mix the two words. Ask whether the results are used, and what happens if they are wrong.

## 2. Six limits

A limit is useful if somebody could cross it and somebody else would notice. "We start carefully" is no limit.

| Limit | The question | Zeina's answer |
|---|---|---|
| **Work** | Which cases, and which not? | Notices about the firewall, the office programs, the cameras and the controllers. No patches, no changes to equipment |
| **People** | Who uses it? | Fadi and one colleague, Joanna |
| **Data** | What may go in? | Notices (Public) and a short equipment list without places and addresses |
| **Rights** | What can the tool do? | It can mark notices. It cannot open tickets or send anything |
| **Time** | From when to when? | Monday 27 September to Friday 5 November 2027 |
| **Money** | How much, and how are we bound? | 3,000 dirhams, no contract after the six weeks |

Look at the fourth line. NoticeFinch can also open tickets by itself, and the supplier calls this its best function. Zeina leaves it off. If the tool only marks, a wrong mark costs Fadi a minute. If it opens tickets, a wrong one sends a technician to a cold store. **In a pilot, choose the smallest right that still lets you learn what you want to know.** You can add rights later, one at a time.

### Who holds the limit?

For each limit, ask whether a program enforces it or a person has to remember it. The rights are set in the tool, by an administrator. The end date is only a date in a calendar, unless the supplier's access really ends on that day. Zeina asks the supplier to let the accounts expire on 5 November. If somebody wants to go on, they must do something, and doing nothing ends the pilot.

### Which cases are easy?

It is tempting to begin with easy cases. That is reasonable, because mistakes cost less. But then say so in the result. A pilot with notices in English about office programs tells you nothing about a badly scanned notice for a controller. Choose cases that are harmless **and** that include some of the difficult ones, or write down which kind you have not tried.

## 3. The old way goes on

For the six weeks, Fadi goes on reading all notices as before, before he sees what the tool has marked. Joanna looks at the tool's marks. On Fridays they lay the two lists side by side.

This costs time. In a pilot, the whole job takes longer than before, and people should hear this in advance. The time is the price of an answer. If the double work cannot be done for all cases, do it for a part, for example every second week. Decide which part before you see any results.

| What happened | What it tells you |
|---|---|
| Both marked it | Little. It was probably an easy one |
| Only Fadi marked it | The tool missed it, or Fadi was too careful. Read the notice |
| Only the tool marked it | Fadi missed it, or the tool was wrong. Read the notice |
| Nobody marked it | You do not see this case at all, unless a third person reads some of the rest |

**Before you read on:** in week 1, the tool marked 14 notices and Fadi 8. Joanna says: "The tool found six more. It is better." What do you ask her?

Ask how many of the 14 really concern Rimal. She reads them and finds 7. The other seven are about a camera model that Rimal does not have. Fadi's 8 contain 6 that concern Rimal. So the tool found one more, and it also gave the team seven notices to read for nothing. Both facts belong in the result.

### Small numbers

About six notices a week concern Rimal's own equipment. In six weeks this makes about 36. If the tool misses 1 and Fadi 3, that is a sign and no proof. Another six weeks could turn it round.

You do not need statistics to be honest about it. Write the numbers and not only the percentages: "3 of 36", and beside it "1 of 36". Say what was rare. Perhaps only two notices about controllers arrived, and both were found. "100 per cent for controllers" would be true and misleading. "2 of 2, too few to know" is right.

## 4. The stop rule

In Session 5 a **stop rule** was one line in a condition: a result or an event, decided before the start, at which a use of AI ends. In a pilot you need two kinds.

**Stop at once.** One event is enough, and nobody waits for the end of the week. Choose events that you could not take back or that show that a limit does not hold:

- data went to a place that was not agreed
- the tool did something that it should have no right to do
- a serious weakness in the firewall was marked "not relevant", and only Fadi's reading caught it

**Stop at the count.** A number that you look at on a fixed day:

- on any Friday: two or more notices about our own equipment that the tool missed since the start and Fadi found
- on 5 November: the whole job takes more than four hours a week, the double reading not counted

A stop rule has four parts, and the last two are often forgotten:

```text
1 What     the event or the number
2 When     at once, or on which day somebody looks
3 Who      one name, and a second one for holidays; they need nobody's permission
4 And then the tool is off, the old way goes on, who is told, who decides about a new start
```

**Before you read on:** write one "stop at once" rule for a missed firewall notice, with the four parts.

Zeina's rule:

> If the tool misses a serious firewall notice, Fadi switches it off the same hour and tells Zeina. She decides about a new start, in writing.

A tired person can follow this without a meeting. Compare it with "if the quality is no longer acceptable, the team will discuss how to go on". That rule needs an agreement about "acceptable" at the very moment when people disagree.

NIST's framework has the same idea for all AI systems. Responsibilities should be "assigned and understood, to supersede, disengage, or deactivate AI systems" that do not do what they were meant for. The word "understood" is worth a test. On the first day, ask Fadi to switch the tool off and on again, and look whether it is really off.

### When the number moves

In week 4, the rule for the count is close. The tool has missed one. Somebody will say: "Let's make it three. The tool is learning." A stop rule may be changed, but not by the people who are waiting for the result, and not on the day when it hurts. The person who approved the pilot decides, in writing.

## 5. The last day

A pilot ends with one of three decisions, and all three are good results if they rest on the count:

| Decision | When it fits | What follows |
|---|---|---|
| **Go on** | The goals were met, and nothing broke a limit | A new approval for the larger use, with its own conditions. The step may still be small |
| **Change** | One thing was wrong, and it can be repaired | A second pilot, with a new end date and only this change |
| **Stop** | A goal was clearly missed, or a stop rule applied | Accounts closed, data deleted, the lesson written down |

Fix the meeting before the start. Rimal's is on Thursday 11 November 2027, six days after the end. Zeina brings one page: the measures from the business case with the new values, the events, the things that were too rare to judge. Imad Farra decides.

"Let's extend it a little" is a fourth answer that you will hear often. Accept it only with a written question that the extra weeks can answer.

A good pilot does not show that the large use will be good. Two interested people have watched the tool closely, and later ten people with less time will use it. So the step after a pilot needs a number that somebody looks at, too.

## Worked example

### Task

Zeina wants to give Fadi and Joanna one page for the pilot. She asks the office assistant, which is approved for Internal data at Rimal, to write limits and a stop rule from her notes.

### Input

She enters her notes: six weeks, two people, notices and the short list, marks only, Fadi reads first. She writes: "Use only these notes. Give limits, a stop rule, and say who does what."

### Answer

```text
1 The pilot runs from 27 September for about six weeks.
2 NoticeFinch marks notices. Fadi compares his own result with the marks.
3 Stop rule: if the tool shows poor results, the pilot is paused.
4 The accuracy of the tool must be above 95 per cent.
5 After a successful pilot, the tool is rolled out to all systems.
```

### Check

| Line | What Zeina finds |
|---|---|
| 1 | "About" removes the end. The notes do not give a date, and that was her own gap |
| 2 | The order is lost: Fadi reads **before** he sees the marks |
| 3 | No event, no number, no day, no name |
| 4 | The number was in no note. Accuracy also hides misses: of about 70 notices a week (Rimal has left the old mailing lists), only 6 concern Rimal. A tool that marks nothing would be right in 64 of 70 cases, or 91 per cent |
| 5 | This is a decision that nobody has made |

### Decision

She keeps the form and writes the content herself:

> **27 September to 5 November. Accounts end on 5 November.** Fadi reads first and saves his list. Then he opens the marks. The tool marks, and it does nothing else.
>
> **Switch it off at once** if a serious firewall notice is marked "not relevant" or if the tool does anything except mark. Fadi does it, or Joanna when he is away. Call Zeina. The normal reading goes on. Zeina decides in writing when it starts again.
>
> **Every Friday** we count what the tool missed and Fadi found. At two since the start, it is off. On 5 November we also look at the whole job: at most four hours a week, the double reading not counted.
>
> **11 November:** Imad Farra decides: go on, change or stop.

On 27 September at 08:30, Fadi switches the tool off and on again as a test. It takes a minute, and he needs nobody's help. The page and the first answer of the assistant go into the folder of the pilot, with the date.

## Knowledge check

1. A school starts a chatbot for parents "as a pilot". It is on the public website, has no end date, and all parents can use it. Which words would you use instead of "pilot", and what is missing?

Answer: It is simply a start. Missing are a limit on people or questions, an end date, a stop rule and a meeting that decides. The word "pilot" changes nothing about the risk for the parents who read a wrong answer.

2. A team writes: "We stop if more than 5 per cent of the summaries contain an error." What must be added before the rule can work?

Answer: Who counts, how many summaries, on which day, what counts as an error, who switches the tool off, and what happens then. Without a person who reads a sample, the number will never exist, and the rule can never apply.

3. During a pilot, the old way and the new way run together, and staff complain about double work. What do you tell them?

Answer: That they are right, and that it ends on a fixed day. The old way is the only thing that shows what the tool misses. If it is too much, do the double work for a part of the cases that was chosen in advance.

## Key terms

- **Limit (of a pilot)** — A border for the work, people, data, rights, time or money of a pilot that somebody can check.
- **Pilot** — The first real use of a system, small on purpose, with limits, an end date and a stop rule.

## Summary

- A pilot is real use. It needs an approval, limits that somebody can check, and an end that comes by itself.
- Give the tool the smallest right that still answers your question.
- Let the old way go on, and count what only one of the two found. Write small numbers as numbers.
- A stop rule names the event or number, the day, the person, and what happens next.
- **At work this week:** find something that runs "as a test" in your organisation. Ask for its end date and for the person who may stop it.

## References

- *Artificial Intelligence Risk Management Framework (AI RMF 1.0)*, NIST AI 100-1, MANAGE 1 and MANAGE 2, National Institute of Standards and Technology, January 2023: https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf
