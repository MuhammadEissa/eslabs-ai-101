# S05-L03 — Should we use it for this?

## Overview

"It saves four hours a week" is a good reason to look at an AI tool. It is not yet a reason to use it. This lesson gives you four questions for one use of AI, a simple scale for the answers, and conditions that another person can check.

## Learning objectives

- **AI101-S05-O3** Assess a use case for benefit, harm, privacy and fairness

## 1. Assess the use, and leave the product aside

Green Dune College is a fictional college with 1,000 students. Two colleagues want to use the same approved assistant.

- The library wants it to suggest subject words for new books. A librarian picks the words that fit.
- The student office wants it to read letters from students who ask for more time to pay their fees, and to write the college's answer.

The tool is the same, with the same supplier and the same contract. In the first use, a wrong answer costs a librarian three seconds. In the second, it can cost a student their place at the college.

So the question "Is this tool safe?" has no answer. Ask about a **use case**: one purpose, with one group of users, one kind of input and one thing that happens with the output. In this course we also say "use".

Before you judge a use, write it down in one sentence with five parts:

> **Who** uses **which tool** on **which data** to produce **what**, and **what happens next** to **whom**?

For the student office: "Two clerks use the assistant on letters from students, which hold names, money problems and sometimes illness, to write the answer, yes or no; the clerks send it on the same day, and after a no the student must pay or leave."

**Before you read on:** which part of this sentence worries you most? Would the use be harmless if you changed only that part?

Look at the end: the answers go out on the same day, and nobody looks at them. Suppose that the assistant only puts the letters in order of date and marks the ones that lack a form. A clerk reads every letter and decides. The tool, the data and the clerks are the same, and the harm is much smaller. The last part, what happens next, often carries most of the risk.

## 2. Four questions

### Benefit: what gets better, and for whom?

Write the benefit so that you could measure it. "More efficient" says nothing. "Students get an answer after two days; today it takes nine" can be checked in three months. Ask also:

- Who has the benefit: the student, the clerk, or only the statistics?
- Does an approved tool, or a simpler way, do the same? A second clerk on Mondays may shorten the nine days without any AI.

If you cannot name a benefit, stop here. There is no reason to accept even a small risk.

### Harm: what happens when the output is wrong?

Do not ask **whether** it will be wrong. Some outputs will be. Ask what follows:

- **Who is hurt,** and how badly: a lost minute, lost money, lost health, a lost place?
- **Does somebody notice** before it has an effect? A wrong subject word stands in front of a librarian. A wrong refusal looks exactly like a right one.
- **Can it be put right?** A corrected bill is a nuisance. A student who has left may not come back.

Think also of the use that nobody planned. A list made "only for information" is soon used to decide, because it is there.

### Privacy: whose data goes in, and where does it go?

You know the tools for this from Session 4: the data classes, the approved tools, cutting and masking. For an assessment, add three questions. Do these people know that their data is used in this way, and would they expect it? Does a contract cover what the supplier does with it? And does the purpose need all of it? The student office does not need a description of an illness to see that a form is missing.

### Fairness: does it treat people differently without a good reason?

This is the question that is forgotten most easily, because the average looks good. It needs its own section.

## 3. Bias and fairness

**Bias** is a tendency of a system to give results that lean in one direction, again and again. It can come from the examples: a model that learned from past decisions repeats their pattern. It can come from missing examples: a model that has seen few texts by second-language writers judges such texts worse. And it can come from people: we see what we expect in the output. NIST says that such bias can occur "in the absence of prejudice, partiality, or discriminatory intent". Nobody has to be unkind for it to happen.

**Fairness** means that people are not treated worse because of who they are or to which group they belong, unless there is a good reason that you could explain to them. People and cultures differ on what is fair in a given case. So an assessment does not calculate fairness. It makes the differences visible, and people then have to give reasons for them.

Here is an example with numbers. Green Dune College has a tool that marks students who may need help from a tutor. It looks at attendance, results and the use of the library. After one term, the tutors compare the marks with what really happened:

| | Students | Needed help | Marked by the tool |
|---|---|---|---|
| Full-time | 800 | 80 | 64 of these 80 |
| Part-time | 200 | 20 | 8 of these 20 |
| All | 1,000 | 100 | 72 of these 100 |

The supplier's report says: "The tool finds 72 per cent of the students who need help."

**Before you read on:** calculate the same number for full-time and for part-time students.

It is 64 of 80, or 80 per cent, for full-time students. It is 8 of 20, or 40 per cent, for part-time students. The average of 72 is correct, and it hides that a part-time student who needs help is missed more often than found.

Why? Part-time students work in the daytime and use the library at home in the evening. The tool saw little of them and had learned mostly from full-time students. Nobody wanted this result. It showed only because somebody asked for the number **for each group**.

From this follows a simple routine:

1. **Name the groups** that this use could treat differently. Think of language, age, disability, sex, place, working hours, and access to a phone or computer.
2. **Compare the results for each group,** in the same way and for the same period. Small groups give unsure numbers, so say how many people stand behind them.
3. **Look for the reason,** and decide whether you could explain the difference to the people concerned.
4. **If you have no numbers,** write "not tested". That is a finding. It does not mean "fair".

Leaving out a column such as "sex" does not solve the problem. Other data can stand for it: the hour of a lesson, or a part of the city.

Fairness is also about who is served. A chat that answers only in English treats everybody the same, and it still leaves some people outside.

## 4. A scale, and a rule for the total

For a first assessment, three levels are enough. What matters is that the levels are described, so that two people reach the same one. The college uses this table. It is an example, and your organisation will describe its own. The lab prints the hospital's table. Use that one there.

| | Low | Medium | High |
|---|---|---|---|
| **Benefit** | Pleasant to have | Saves clear time or money | People get something important sooner or better |
| **Harm** | Seen and corrected at once | Costs time or money, and can be repaired | Can cost a person health, a place, money or a right |
| **Privacy** | No personal data | Personal data that a contract covers | Sensitive data, or personal data without a contract |
| **Fairness** | No difference between people | Some people may be served worse | The output sorts or scores people |

How do four levels become one result? Three rules keep it honest:

- **The highest of harm, privacy and fairness is the level of the risk.** Do not calculate an average. Two low levels do not make a high one harmless.
- **Benefit stands beside it.** A great benefit does not make a risk smaller. It tells you how much effort a safer way is worth.
- **If you do not know, choose the higher level** and write down the question. When the answer comes, you can lower it.

The level then says who may decide. In Lesson S05-L01 you met the idea that a harmless use needs no meeting, and that a use which can harm a person goes to a group.

This is a quick method for a single use. If your organisation has a risk register, the result goes there, with an owner and a date. The course [GRC 101](https://eslabs.academy/courses/grc-101) explains the general method in Sessions 4 and 5.

### When one page is not enough

Some uses need a deeper look: a use that decides about many people, one that concerns health, work, money or education, or one that cannot be explained to the people it affects. An **impact assessment** is a careful, written study of what an AI system may do to people and to society, made before the start and repeated after important changes. The people who are affected should be heard in it. Lesson S05-L04 names a standard that gives guidance. Your one page is a good first chapter, because it shows where to look deeper.

## 5. Conditions that can be checked

The result of an assessment is one of three: yes, no, or **yes with conditions**. The third is useful only if the conditions are more than wishes. This one is a wish:

> "Staff should use the tool with care, and fairness must be observed."

A condition has the same four parts as the rules in Lesson S05-L01.

| Wish | Condition |
|---|---|
| "A human stays in control" | A tutor telephones each marked student before a letter goes out, and notes what the student said |
| "Bias is monitored" | At the end of each term, the head of the tutors compares the share of missed students for full-time and part-time, and sends both numbers to the AI lead |
| "Privacy is respected" | The form asks for no reason of health. The privacy officer looks at 20 cases in the first month |

The first condition gives the tutor something that the tool does not know. Compare it with "A person checks it". That sounds strong. But a person who sees 80 suggestions a day and has 20 seconds for each will soon agree with nearly all of them. Session 4 called this automation bias. Human control needs time, the right to disagree, and information that the tool did not give.

Add a **stop rule** as well: a result at which the use ends, decided before the start. "If the share for part-time students is still under 60 per cent at the end of the next term, we switch the tool off." After the start, everybody has reasons to wait a little longer.

Sometimes the honest result is no. If every condition removes the benefit, do not use AI for this. If the work itself is the problem, repair the work.

## Worked example

### Task

Green Dune College gives 600 language learners an essay to write each month. On Monday 10 May 2027 the head of languages, Walid Fakhoury, asks for a yes to a new use: a tool that gives each essay a first comment on grammar and style. The teachers are three weeks behind.

### Input

Walid writes the use in one sentence: "Twelve teachers use the tool FirstDraft on essays with the student's number in place of the name, to produce comments; the student gets the comments on the next day, together with a mark that the tool suggests, and the teacher confirms the mark later." The college has a contract that covers students' texts. The names were left out.

### Answer

Walid's first assessment reads: "Benefit high. Harm low, because a teacher confirms. Privacy low, no names. Fairness low, the same tool for all. Result: low, please approve."

### Check

The AI lead, Rana Tawil, goes through it with the college's table and with 60 essays that teachers had already marked.

| Question | Evidence | Level |
|---|---|---|
| Benefit | Comments after one day, today after three weeks. Learners still remember what they wrote | High: confirmed |
| Harm | The mark counts for the certificate. In the test, teachers changed 4 of 60 suggested marks. When they marked the same essays without seeing a suggestion, they differed in 15 | High: the confirmation is weak, and a mark can cost a certificate |
| Privacy | Essays with the title "My family" tell much, also without a name. The contract covers it | Medium |
| Fairness | The output scores people. The suggestion was lower than the teachers' own mark for 9 of the 25 essays by learners whose first language is Arabic, and for 3 of the other 35 | High |

The result is high. The benefit is real, and it lies in the **comments**. The harm and the unfairness come almost completely from the **mark**.

### Decision

Rana proposes to cut the use in two. The comments may start, with two conditions: the student is told that a program wrote them, and each teacher reads the comments of five essays a month and reports wrong ones to Walid. There is also a stop rule: if teachers report more than 10 wrong comments in a month, the comments are switched off. The suggested mark is switched off. Teachers mark without seeing one. The college's steering group agrees on 20 May, because the level was high. The record names both assessments, the test with 60 essays, and the date of the next look: 30 September.

With the mark gone, Rana rates the use again: harm medium, privacy medium, fairness medium until the comments have been compared for the language groups. Walid compares them by 30 September.

## Knowledge check

1. A supplier says: "Our tool is approved by 40 colleges, so you need no assessment." What do you answer?

Answer: The other colleges assessed their own uses, or perhaps nothing at all. The risk depends on our data, on what happens next with the output and on the people it affects. Their experience is useful as a source of questions: ask two of them what went wrong.

2. An assessment says: "Harm high, benefit very high, so the overall risk is medium." What is wrong?

Answer: The benefit was used to lower the risk. The people who may be harmed stay just as exposed. The risk is high. The great benefit is a reason to look for a safer way, for example a smaller use or a real check by a person.

3. A tool gives good results for 95 of 100 customers. Which question about fairness do you still have to ask?

Answer: Who are the other five? If they are spread by chance, it is a matter of quality. If most of them belong to one group, for example people who write in a second language, the good average hides a disadvantage. Ask for the result of each group.

## Key terms

- **Bias** — A tendency of a system to give results that lean in one direction, again and again.
- **Fairness** — People are not treated worse because of who they are or to which group they belong, unless there is a good reason that you could explain to them.
- **Impact assessment** — A careful, written study of what an AI system may do to people and to society, made before the start and repeated after important changes.
- **Stop rule** — A result or an event, decided before the start, at which a use or a test of AI ends.
- **Use case** — One purpose for an AI tool, with one group of users, one kind of input and one thing that happens with the output.

## Summary

- Assess one use at a time. What happens next with the output often carries most of the risk.
- Ask about benefit, harm, privacy and fairness. The highest of the last three is the level of the risk.
- An average can hide a group. Ask for the numbers of each group, and write "not tested" when there are none.
- A condition says who does what, when, and what can be seen. Set a stop rule before the start.
- **At work this week:** write one AI use of your team in the sentence with five parts. Then change only the last part, and see how the risk moves.

## References

- *Artificial Intelligence Risk Management Framework (AI RMF 1.0)*, NIST AI 100-1, section 3.7, National Institute of Standards and Technology, January 2023: https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf
