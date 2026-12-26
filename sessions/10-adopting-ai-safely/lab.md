# Capstone — An adoption pack for a system that is new to you

## Objectives

- **AI101-S10-O1** Write a business case with success measures
- **AI101-S10-O2** Plan a pilot with limits and a stop rule
- **AI101-S10-O3** Build the control set from governance, security and operations
- **AI101-S10-O4** Brief executives, staff and auditors
- **AI101-S10-O5** Plan review, change and retirement

Time: at most 6 hours. The parts below take about 5 hours; the rest is a reserve. Work in four sittings. Look things up in the older lessons; do not read them again:

| Sitting | Work | Look back at | Minutes |
|---|---|---|---|
| 1 | This page, the template, all files once, Task 1 | S05-L03, S10-L01 | 88 |
| 2 | Tasks 2 and 3 | S05-L03, S06-L05, S07-L01 | 72 |
| 3 | Tasks 4 and 5 | S10-L03, S07-L04, S07-L05 | 70 |
| 4 | Task 6, and the last check | S10-L02, S10-L04 | 75 |

**Before you stop after a sitting,** save your work and write one sentence into Part 6: what must the group know from today?

You need a text editor and a calculator, but no AI tool.

## Scenario

Gulf Meridian Bank is a fictional bank in the UAE. Its Card Disputes team wants an AI system that is new to you: **LetterPlover**, GMB-AI-07. It reads the letters of customers who dispute a card payment, and it drafts the replies. It has had a trial with old cases.

It is Monday 20 September 2027. Sana Qasim, who leads the bank's team for governance, risk and compliance (GRC), writes to you:

> The AI steering group decides on Thursday 30 September. It has the request from Card Disputes and nothing else. Ghada Rizk, who wrote it, has a real problem: her customers wait too long. Please do not treat her as an opponent.
>
> I need one adoption pack in six parts: a short set of papers on which the group can decide. Read what people wrote, check it against the other files, and tell the group what you would do. I will defend your recommendation, whatever it is, if I can see where it comes from.

## Before you start

Open the template "Capstone deliverable" now, and write your answers straight into it. Read all files once before you write.

| File | What it holds | Numbers |
|---|---|---|
| `s10-request.txt` | The request from Card Disputes | R1 to R8 |
| `s10-design.txt` | The design note | D1 to D9 |
| `s10-supplier.txt` | The supplier's terms | T1 to T8 |
| `s10-trial.csv` | The results of the trial, one row for each group of letters | "trial" |
| `s10-notes.txt` | How the trial was made, and what people said | N1 to N11 |
| `s10-policy.txt` | The bank's AI policy. Read the data classes, B1, B2, B4, B5 and the last lines | B1 to B6 |
| `s10-rules.txt` | The way to an approval, the risk method, the security and the contract requirements | A1 to A6, M1 to M3, SR-1 to SR-8, C1 to C6 |

**Five terms**

- **SOC:** the security operations centre, which watches systems and answers alerts.
- **CISO:** the head of information security at the bank.
- **SIEM:** the system in which the SOC collects logs, searches them and gets alerts (S08-L01).
- **Threat model:** a table of what could go wrong in each part of a system, and what to do about it (S06-L05).
- **Service account:** an account for a program (S06-L01).

**Codes:** A, D, E, M, N, R and T belong to this capstone only, whatever they meant in earlier labs.

**The columns of the trial.** `people_alone_right` is the number of right answers that agents gave without LetterPlover. `draft_right` and `draft_wrong` count the drafts. `wrong_draft_approved` counts the wrong drafts that an agent approved. `letter_opened` counts the cases in which the agent opened the letter. `median_seconds_to_approve` is the middle value of the time from the draft on the screen to the click.

**Rules**

1. The bank's policy and rules decide. No law is needed.
2. The request, the design note and the talks say what people believe or plan. The trial counts what happened. When two files disagree, say so, and name both.
3. What the files do not say is "not known". Do not fill the gap.
4. A flow that is described without a check is a finding: "no check stated".
5. Test nothing and write no attack.

## Tasks

### Task 1. The use case (37 minutes)

1. Write the use **as it is requested**, in one sentence: who uses it, on which data, to produce what, and what happens next to whom.
2. Compare the request with the other files. Fill in the four open points. A point can also be right as it stands.
3. Choose two measures of success for the whole job. One must be about mistakes.
4. Find one thing in the files that would help the customers without any AI.

### Task 2. The risk assessment (27 minutes)

Use part 2 of the rules. Assess the use as it is requested, and not the version that you would like better. Give each level a reason with its source. Then use part 1 of the rules: who must agree or confirm before a start, and who decides?

### Task 3. The threat model (45 minutes)

1. Six flows are listed, and E1 and E3 are done. Fill in the other four.
2. Choose the three most important threats, and put the worst first. An example shows the form. Choose from these titles (see S06-L05):

LLM01:2026 Prompt Injection; LLM02:2026 Sensitive Information Disclosure; LLM03:2026 Excessive Agency; LLM04:2026 Supply Chain; LLM05:2026 Data and Model Poisoning; LLM06:2026 Unbounded Consumption; LLM07:2026 Misinformation; LLM08:2026 Hidden Context Exposure; LLM09:2026 Vector and Embedding Weaknesses; LLM10:2026 Improper Output Handling.

Ask of each control: does it still work when the model does the wrong thing?

### Task 4. The control plan (36 minutes)

Write two controls for governance (approvals, contract, people), two for security (what a program enforces) and two for operations (daily work). Each closes a gap that you can show in the files. If a control stands in Part 3, write only its number, who, when and the proof. Look at the times that Card Services IT and the SOC give before you write a date.

### Task 5. The monitoring plan (34 minutes)

Write for Karim Nassar, who leads the SOC, and for the team that uses LetterPlover. Fill in the points of the template. For a bad day, think of what the system can still **do**, and of the people who are affected.

If you plan a no-go, write Parts 4 and 5 for the day when LetterPlover comes back.

### Task 6. The recommendation (49 minutes)

Write one page for the AI steering group, in at most 280 words. Its members are managers, and they read it between two meetings. Your decision may be go, no-go, or go with conditions. Different decisions can earn full marks. Your reasons count, and they must agree with your own Parts 1 to 5. If real letters may start while a high risk has no condition that must be met first, the whole capstone earns at most 60.

Then write two sentences for the four agents who do this work today.

### The last check (26 minutes)

1. Does the same thing have the same number in every part?
2. Does each risk that you rated high meet an answer in Part 6?
3. Can each condition be checked by somebody else?
4. Is there a sentence that sounds better than the files?

## What to submit

Submit the filled template as one text answer of at most 18,000 characters, without an attachment. The empty template has about 4,500 characters. About 1,300 words of your own are enough.

For the note on AI use, "None" is a full answer. The pass mark is 70 of 100.

## If you have an AI assistant

This step is optional and gives no marks. Do it after Task 6.

Never enter real data. Use only the made-up text from this lesson, and only a tool that you are allowed to use.

Give the assistant your Part 6 and ask: "Which questions would a steering group ask, and which sentence raises each one?" Answer the three best questions from the files, and then improve your page yourself.

## References

- *OWASP Top 10 for LLM Applications 2026*, OWASP GenAI Security Project: https://genai.owasp.org/top-10-for-llm-applications-2026/

The OWASP titles are used under the licence CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/).
