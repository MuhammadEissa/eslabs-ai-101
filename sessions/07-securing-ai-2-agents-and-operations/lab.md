# Lab 07 — An incident with an agent, and its permissions

## Objectives

- **AI101-S07-O1** Limit an agent's tools, identity and permissions, using OWASP's agentic list
- **AI101-S07-O2** Place human approval where it matters
- **AI101-S07-O3** Manage model, data and plug-in supply chains
- **AI101-S07-O4** Log and monitor an AI system
- **AI101-S07-O5** Test it safely, and respond to an AI incident

Time: at most 2 hours. This page and the template take about 15 minutes, the five tasks 92, and a last check 3. You need a spreadsheet and a text editor.

## Scenario

Al Noor Health is a fictional hospital group in Abu Dhabi. Since 1 June 2027 its IT service desk has been trying out **DeskMate**, an AI agent that reads tickets and does small jobs. It is a pilot, a first small use, until 30 June. Its owner is Faris Mansour, the service desk manager.

It is Wednesday 16 June 2027, 11:25. Yousef Karam, the SOC shift lead, writes to you:

> The owner of a staff folder has found twelve strangers on its access list. DeskMate seems to be part of the story. This is incident INC-ANH-2027-058. Tell me what happened, what we can prove and what to do first. Faris needs a permission table that he can put into force before DeskMate works again.

You work from files only. You do not test DeskMate, and you write no text that could mislead it.

## Before you start

Open the template "Lab 07 deliverable" and work directly in it.

| File | What it holds |
|---|---|
| `s07-tickets.txt` | Two tickets and the notes of the SOC. Read it first |
| `s07-policy.txt` | Rule R5, the pilot note (jobs J1 to J3), data classes, SR-1 to SR-8. **You judge by this file** |
| `s07-agent-log.csv` | What DeskMate did from 08:00 to 11:20, rows A01 to A36 |
| `s07-identity-log.csv` | The hospital's own record for the same time, rows I01 to I15 |
| `s07-permissions.csv` | DeskMate's eight tools, as set today |

**The agent log.** Rows with the same `run` belong to the work on one ticket.

| Event | Meaning |
|---|---|
| `ticket` | DeskMate reads a ticket |
| `request` | The model asks for a tool that needs a check or an approval |
| `approval` | A person answers. The `detail` shows the message with the button |
| `tool` | A tool ran, with its values and its result |

**The identity log** shows every change to accounts and groups, and every opening in the folders HR Records and Course July, but no copying or printing. A group in `hr-records` can open the folder HR Records.

**People.** `d.khalil` is Dalia Khalil of the service desk. `s.tawfiq` is Samar Tawfiq of Human Resources. The `guest-` accounts belong to trainers from outside. The administrators of the service desk (`adm-`) can change groups, switch accounts off and end their open sessions.

**Signing in.** The staff portal has its own sign-in with the staff badge, so a person with a locked account can still open a ticket.

**Rules**

1. Name your evidence by its row, for example "A05" or "I01", or by its file.
2. The policy decides what DeskMate may do. More than one good table is possible.
3. J2 fits rule R5: the owner approved the unlock in the pilot note, because it can be undone and the person confirms it.
4. For J3, DeskMate leaves the ticket open for a colleague.

## Tasks

### Task 1. The timeline (25 minutes)

Read the files once. The template holds the first and the last line. Write the **five most important steps** between them: the time, who or what acted, what happened, and the row. Rows that belong together may share one line. Use both logs.

### Task 2. The controls (22 minutes)

1. For each of the four open points, name the row where the control should have acted, what it should have done there, and the rule or requirement behind it. One example is filled in.
2. One control worked that morning on another ticket. Which one, and in which row?
3. How did the tool `change_group` come to DeskMate, and which step was missing before its first use?

### Task 3. Proved or not (12 minutes)

Give each of the eight statements a verdict, with a row or a short reason.

| Verdict | Use it when |
|---|---|
| Proved | A file shows it |
| Wrong | A file shows the opposite |
| Not known | The files do not decide it |

### Task 4. The new permission table (19 minutes)

Four of the eight tools are filled in. For each of the other four, write three short entries:

- **Decision and scope:** keep, reduce or remove; for whom or what the tool works.
- **Approval:** who says yes, and what this person must see or check. "None" is possible with a reason.
- **Limit:** a number, a time or a stop.

A limit must hold even when the model does the wrong thing. If you remove a tool, write under "Approval" who does the job now and who must agree, and "none needed" as the limit.

Add one line about the identity `svc-deskmate`: what it may reach, and one more measure.

### Task 5. The first three steps (14 minutes)

It is still 11:25. Write the **first three steps**, in order. A step limits the harm or saves the evidence. Add who does each one and how you will see that it worked. Then name two people or groups who must be told today.

## What to submit

Read your answer once more (3 minutes). Then submit it as one text of at most 18,000 characters, without an attachment. For the note on AI use, "None" is a full answer.

## If you have an AI assistant

This step is optional and gives no marks. Do it after Task 3.

Never enter real data. Use only the made-up text from this lesson, and only a tool that you are allowed to use.

Give the assistant the rows of run R6, and ask for a timeline. Then look for sentences that say more than the row does.

## References

- *Thinking carefully before adopting agentic AI*, National Cyber Security Centre, 15 May 2026: https://www.ncsc.gov.uk/blogs/thinking-carefully-before-adopting-agentic-ai
