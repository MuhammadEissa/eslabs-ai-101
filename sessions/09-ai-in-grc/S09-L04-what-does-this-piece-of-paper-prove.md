# S09-L04 — What does this piece of paper prove?

## Overview

A folder holds 40 files with the name "evidence", and a supplier has answered 60 questions with "yes". Somebody has to say whether the controls worked. In this lesson you learn to ask what an item really shows, and to use an assistant for the reading without handing over the judgement.

## Learning objectives

- **AI101-S09-O4** Review evidence and supplier answers

## 1. Three files for one control

Gulf Meridian Bank has this control: "All staff complete a course on phishing once a year." In August 2027 somebody has to show that it worked in the year that ended on 30 June. Three files are in the folder:

1. The bank's training policy, signed by the director. It says that every member of staff must complete the course each year.
2. The slides of the course, 24 pages, with a test at the end.
3. A summary from the training system, without names: 2,300 staff accounts invited on 1 March 2027, and the invitation opened by 2,214 of them.

An assistant looks at the three and writes: "The evidence is complete. The policy requires the training, the content is suitable, and 96 per cent of staff took part."

**Before you read on:** what does each file show? And did 96 per cent of the staff take part?

File 1 shows that the bank **wants** the training. File 2 shows that a course **exists**. File 3 shows who **received and opened an invitation**. Opening an e-mail is not a completed course. Nobody knows from these files how many people finished it. The calculation is right: 2,214 of 2,300 is 96 per cent. It is 96 per cent of the wrong thing.

The missing file is not hard to name: a list from the training system with the date on which each person completed the course and passed the test. Perhaps it exists, and somebody took the wrong export.

## 2. From the wish to the result

**Evidence** is information that shows whether a statement is true. For a control, there are three steps, and each needs another kind of evidence:

| Step | The question | Typical evidence |
|---|---|---|
| **Planned** | Is it decided what should happen? | Policy, standard, plan |
| **Built** | Is the thing there that does it? | Form, course, program, settings |
| **Worked** | Did it really happen, for everybody concerned, in the whole period? | Records with dates, reports, tests |

In a folder, evidence for the first two steps is usually easy to find, because it consists of documents that somebody wrote. Records of the third step have to be taken from a system or an archive.

All three are useful. A control that was never planned works by luck. But a question such as "Did the control work from January to June?" is only answered by the third step.

**Before you read on:** somebody sends the invitation to a monthly meeting on firewall rules as proof that the rules were reviewed. Finish the sentence "This item shows that …".

It shows that a meeting was planned. It does not show that it took place, or that anybody read the rules.

NIST describes three ways to get evidence when somebody assesses a control: **examine** (read documents and records, or watch an activity), **interview** (talk with the people), and **test** (let the thing run under known conditions and compare the result with what you expected). An assistant that receives files can help with a part of the first. It has not talked with anybody, and it has not tried anything.

### Five questions for each item

1. **Which control?** The item must belong to the statement that you want to prove, and not to its neighbour.
2. **Which step?** Wish, thing or result?
3. **Which period?** Compare the dates in the record with the period that you have to speak about. A record from last week says little about January.
4. **Everybody, or a part?** Is it the full list or a selection? If it is a selection, who chose it? Ten perfect examples chosen by the team itself prove less than ten that you picked from the full list.
5. **Where does it come from?** An export from the system, with date and name, is stronger than a table that somebody typed. A picture without a date is weak.

Then write one sentence: "This item shows that …" End it with what you see, and with nothing more. "This item shows that 2,214 people opened an invitation." If the sentence does not contain the control, you need another item.

## 3. What an assistant can do with evidence

**It can sort.** "Here are the titles and dates of 40 files. Which belong to which control?" You check the result by opening the files.

**It can read out.** "List each account with its date of opening from this text." Then compare the number of lines with the source. For counting and comparing dates, a spreadsheet is the better tool. It counts all 2,300 rows in the same way. A language model may miss some without telling you.

**It can prepare your questions.** "This is the control. This is the item. What does the item not show?" This request is much better than "Is this evidence sufficient?" The second question invites a yes. The first asks for the gap, and you can check each answer in the file.

**It should not give the verdict.** It can suggest one. But "sufficient" is a statement that somebody signs, and an auditor will ask this person for the reason.

An assistant can be wrong in both directions. It can accept a beautiful policy as proof. It can also refuse a good item because of a general rule, for example "each record needs two signatures", that your organisation never made. Then colleagues spend a day on papers that nobody needs. So check a "no" as carefully as a "yes".

### Evidence is often sensitive

Lists of accounts, screenshots with server names, names of people who failed a test: in most organisations this is confidential. At the bank, such an item may not go into Meridian Assist as it is. You have three ways: work with the empty form and the titles only; mask the item, as in Session 4; or read it yourself. For a list with eight lines, the third way is the quickest.

And do not change the original. Mask a copy. An auditor wants to see the record as the system produced it.

## 4. Supplier answers

A supplier's answer is evidence too, and usually of a weak kind: somebody says something about themselves. Session 5 gave you three marks for such answers: **shown**, **said** and **open**. They work for every supplier, also when no AI is sold. Here we use an assistant to go through many answers, and it brings its own errors.

Suppose that a supplier of door locks has filled in a long questionnaire. The assistant is asked for a short table with yes and no:

| Question | The supplier wrote | The assistant's table |
|---|---|---|
| Do you delete our data at the end of the contract? | "Deletion is done according to our internal schedule." | Yes |
| Was your service tested by an independent company in the last year? | "Our parent company was tested in March 2027." | Yes |
| Do all of your technicians get a background check? | "Since March 2026, all new technicians are checked." | Yes |

**Before you read on:** what is lost in each row?

In the first, the time. "Internal schedule" can mean one month or ten years. In the second, the company: the parent was tested, and we do not know whether your service was part of it. In the third, everybody who was hired before March 2026. Each answer starts in a friendly way, and a table with only yes and no has no place for "but". The format caused half of the error.

Ask for another format:

```text
For each question: the exact words of the answer that decide it; what the words
promise; what they leave open. Use "open" if the answer speaks about something else.
Do not write yes or no.
```

Then you read the middle column, and compare the quotation with the questionnaire. After that, choose. You cannot follow up on 60 points. Take the five that matter most for what this supplier does for you, and ask for something that can be shown: the report of the test with its date and scope, the list of technicians with the date of the check, the page of the contract about deletion.

### Certificates

A certificate is a document that an independent body has issued after an audit. Read four things on it: which standard, which part of the company (the **scope**), until when, and who issued it. An assistant that reads "certified" in a brochure writes "certified" in your table. If the scope is "head office" and your data lies in a data centre, the certificate is genuine and does not help you.

## 5. Write a finding that somebody can use

Sometimes the evidence shows that a control did not work. Then write a **finding**: a short statement of a difference between what should be and what is. Four parts are enough:

1. **What should be,** with the source: "All staff complete the course once a year (training standard, T3)."
2. **What you found,** with the item: "The record of 30 June shows 2,070 of 2,300 completed courses."
3. **What it can lead to:** "230 people have not practised how to recognise and report a false message."
4. **What is still open:** "We do not know whether these people were on long leave."

An assistant can put your four points into good sentences. Keep an eye on the second and the fourth part. "2,070 of 2,300" easily becomes "a significant number of staff", and the open question disappears because it makes the text longer. Leave the cause open as well, until somebody has looked for it. "Staff ignored the course" is a guess about people.

If the evidence is missing, the finding is "not shown", and that is different from "did not work". Say which one you mean. The colleague who runs the control will read the difference at once.

## Case

Ghaf Insurance is a fictional insurance company in Dubai. Its call centre is run by a supplier with 120 people. On Tuesday 10 August 2027 the head of compliance, Amira Sayegh, has to report whether the supplier keeps two promises of the contract: every new agent passes a test on data protection **before** the first call, and recordings of calls are deleted after 60 days.

The supplier sent three items for the first half of 2027. Amira let an assistant, which is approved for this data, read them:

> **Item 1.** Timetable of the supplier's training week: "Day 2, 9:00 to 12:00: data protection, with a test. Day 5: first calls."
>
> **Item 2.** Table "Test results", made by the supplier: 12 names, all with the result "passed" and a date. A note says: "Examples from our 31 new agents."
>
> **Item 3.** Report from the recording system of 1 July 2027, made automatically: number of recordings by age. Older than 60 days: 0. The same report exists for the first working day of each month since January.

The assistant's summary:

> "Both promises are kept. Training is confirmed by the timetable and by test results. The deletion is less certain, because the supplier did not provide a deletion policy."

1. What does each item show? Finish the sentence "This item shows that …" three times.
2. Where is the assistant's summary too generous, and where is it too strict?
3. Which record does Amira ask for, and why does she choose the names herself?

**This Case is practice. You do not submit it.** Write your own answers before you read on.

### Model answers

**1. The three items.** Item 1 shows that the supplier plans the test before the first call. It does not show who was there. Item 2 shows that 12 of the 31 new agents passed a test on a certain date. It does not show the date of their first call, so the word "before" is open. It also says nothing about the other 19. Item 3 shows that on each of seven days, from January to July, the system held no recording that was older than 60 days.

**2. The summary.** It is too generous with the training. A plan and a selection that the supplier made itself do not cover all new agents, and nobody compared the test with the first call. It is too strict with the deletion. A policy would show what the supplier wants. Item 3 shows a result, taken from the system, on seven days. This is the stronger evidence, and a missing policy does not weaken it. Two questions remain: what about the days between, and does the report count copies in other places?

**3. The next request.** Amira asks for the full list of the 31 new agents, with the date of the test and the date of the first call. With 31 lines, she can check all of them. If there were 3,000, she would choose a number of names herself, by a method that she writes down, for example every fiftieth line. If the supplier chooses, the examples may be the best ones, and nobody has to lie for this to happen.

What does the report say today? "Deletion after 60 days: on the first working day of each month from January to July, the system held no recording older than 60 days. Open: the days between, and copies in other places. Test before the first call: open, 12 of 31 people passed a test; the list with the first calls was requested on 10 August." This is less friendly than the summary, and Amira can defend each word of it.

## Knowledge check

1. A control says: "The backup generator is started once a month." A colleague sends a bill for the fuel of the generator from March. What does the item show?

Answer: It shows that somebody bought fuel in March. It does not show that the generator was started, and it says nothing about the other months. Ask for the log of the generator, or for signed records with a date for each month.

2. You asked an assistant to count the lines without a signature in a list with 900 entries. It says 14. What do you do before you use the number?

Answer: Count in a spreadsheet, for example with a filter on empty cells. It treats every row in the same way. A language model can miss lines, and nothing in its answer would show it. If the numbers differ, use the count that you can repeat.

3. A report of 30 June shows 3 of 40 laptops without disk encryption. The assistant writes: "Several laptops are unprotected because IT forgot them." What do you change?

Answer: Put the number and the date back: "On 30 June, 3 of 40 laptops had no disk encryption." Take out "because IT forgot them", which is a guess. Add: "The cause is not known yet."

## Key terms

- **Evidence** — Information that shows whether a statement is true, for example a log, a table or the text of a rule.
- **Finding** — A short statement of a difference between what should be and what is, with its evidence.
- **Scope (of a certificate)** — The part of an organisation, its services or its places for which a certificate is valid.

## Summary

- Ask of each item: does it show a wish, a thing or a result? Only records of results show that a control worked.
- Finish the sentence "This item shows that …" with what you see, and with nothing more.
- Ask an assistant what an item does not show. Do not ask it whether the evidence is sufficient.
- For supplier answers, ask for the deciding words and for what they leave open. Yes and no hide the "but".
- **At work this week:** take one item from an evidence folder and write the sentence. If the control does not appear in it, name the record that you need.

## References

- *Assessing Security and Privacy Controls in Information Systems and Organizations* (NIST SP 800-53A Revision 5), section 2.4, National Institute of Standards and Technology, January 2022: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53Ar5.pdf
