# Lab 04 — Write a request, mask a note, check a summary

## Objectives

- **AI101-S04-O1** Write a prompt with a role, task, context, limits and output format
- **AI101-S04-O2** Improve a result in steps
- **AI101-S04-O3** Check facts, figures, sources and code before use
- **AI101-S04-O4** Decide what may be entered, and mask the rest
- **AI101-S04-O5** Record and disclose AI use

Time: about 2 hours. Task 1 takes 27 minutes, Task 2 takes 27, Task 3 takes 43 and Task 4 takes 9. The rest is for reading this page and the template.

You need only a text editor, and no AI tool. Checking code is left to the quiz.

## Scenario

This lab goes back to April 2027, before the events of Session 3. It is the evening of Tuesday 6 April at Al Noor Health, a fictional hospital group. A phishing message has led to a stolen staff sign-in. Yousef Karam leads the shift in the security operations centre (SOC) and has to write a handover for the morning shift:

> My first request was one line, and I nearly pasted the whole note under it. I need a request that works, a note that I am allowed to enter, and somebody who checks the answer.

## Before you start

Open the template "Lab 04 deliverable" now, and write your answers straight into it.

| File | What it holds | Open it in |
|---|---|---|
| `s04-policy.txt` | Four data classes, rules R1 to R6 and four notes | Task 1 |
| `s04-poor-request.txt` | Yousef's first request, and what he needs | Task 1 |
| `s04-incident-note.txt` | The raw note, with lines N1 to N14 | Task 2 |
| `s04-ai-summary.txt` | A recorded AI answer, with statements A1 to A10 | Task 3, **not before** |

- The policy file is the only rule set for this lab.
- People, accounts and the password are invented. Treat them as real.
- In the note, an MFA "prompt" is a message on the phone that asks whether it is you. It is not a prompt for an AI tool.
- This AI answer was made for this course and may contain errors. It does not come from a real product.

## Tasks

### Task 1. Write a better request (27 minutes)

Read the policy and `s04-poor-request.txt`.

1. Name one thing that an assistant cannot know from the first request.
2. Write **version 1**, in 80 to 130 words, with five labelled parts: role, task, context, limits and output format. Write "[masked note goes here]" for the note. You may name the kind of incident, phishing. Put in no name, time, account or address of this incident.
3. A colleague reads the result and says: "I want to see which step comes first in time." Make **one** change to version 1. Write only the changed line, the reason, and how you will see in the next answer that it worked.

### Task 2. Mask the note (27 minutes)

AnhAssist is approved for Public and Internal data. The raw note is Confidential.

1. The template holds a worked start: the header and line N1, already masked, with their placeholders in the table. Use it as your pattern.
2. Copy N2 to N14 under it. Find every item that R2 and R3 do not allow.
3. Replace each item with a placeholder that shows its kind. Continue the numbers of the worked start. Use "find and replace", and the longest form first: a whole e-mail address before the account name alone, a full name before the first name alone.
4. A person and their account may share one placeholder. In N2 it then stands twice. That is normal.
5. One item needs a different treatment. Do it, and name the rule.
6. Complete the table: placeholder and real value. At work it stays in the case record. Here you submit it, because the values are invented.
7. Search the masked note for `@` and for each real value in your table. None may be left.
8. Name one detail that you left in, and say why the policy allows it.

### Task 3. Check the answer and correct it (43 minutes)

Now open `s04-ai-summary.txt`. From here on, use the placeholders at the top of that file.

1. Give each statement A1 to A10 a verdict, with the line of the note as evidence. If it is not "supported", add a few words that show why.

| Verdict | Use it when |
|---|---|
| Supported | The note says it, or it follows from the note, for example by a calculation |
| Wrong | The note or the policy says something else |
| Not supported | No file shows it, or it sounds more certain than the note |

"Wrong" and "not supported" can both fit one statement. Your evidence earns the mark. Rejecting a correct statement costs marks.

2. Write a **corrected summary** for the morning shift, in at most 180 words. Headings, bullets and list numbers do not count. Correct every error, add what the answer left out, and make everything that is not known stand out.

### Task 4. Record the use of AI (9 minutes)

Yousef used AnhAssist at 22:40 on 6 April 2027 with a masked note, and you checked the answer. Yousef uses the summary, so Yousef is responsible for it under rule R4.

1. Write the record for rule R6, one line for each of its five parts. Name real points from Task 3.
2. Write one sentence for the reader, to stand under the summary: what AI did, what was checked, and who is responsible.

## What to submit

Submit the filled template. It ends with a note about your own use of AI in this lab. "None" is a full answer and costs nothing. The limit is 18,000 characters, without an attachment.

## If you have an AI assistant

Never enter real data. Use only the made-up text from this lesson, and only a tool that you are allowed to use.

This is practice without marks. Finish your own answers first. Then enter your improved request with **your masked copy**, and check the answer in the same way.

## References

- *ChatGPT and large language models: what's the risk?*, National Cyber Security Centre (UK), March 2023: https://www.ncsc.gov.uk/blog-post/chatgpt-and-large-language-models-whats-the-risk
