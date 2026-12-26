# Lab 08 — Eight alerts with AI notes

## Objectives

- **AI101-S08-O1** Find the SOC tasks where AI helps, and those where it must not decide
- **AI101-S08-O2** Use AI in triage and enrichment, with evidence
- **AI101-S08-O3** Draft and check queries and detections
- **AI101-S08-O4** Write incident summaries and handovers
- **AI101-S08-O5** Measure whether AI helped

Time: under 2 hours.

You need a text editor and a calculator. You need no SIEM and no AI tool.

## Scenario

Gulf Meridian Bank is fictional. Since 5 July 2027 its security operations centre (SOC) has used **TriageAid**, an assistant that writes a short note for each alert.

It is Tuesday 6 July 2027, 14:15. You work in the day shift, which ends at 15:00. The alert queue broke down in the night and has just come back, so eight alerts are waiting. TriageAid went on writing its notes. Karim Nassar, the SOC lead, writes to you:

> Please take all eight. I do not know yet how far we can trust the notes. So tell me two things for each alert: what the note is worth, and what you decide. Show me the row that made you decide.

## Before you start

Open the template "Lab 08 deliverable" and write straight into it.

| File | What it holds | Open it in |
|---|---|---|
| `s08-policy.txt` | The AI policy. Read only B4 to B6, the notes and the approved tools | Task 1 |
| `s08-triage-guide.txt` | Three decisions and three verdicts | Task 1 |
| `s08-records.txt` | Records K1 to K8 of the bank | Task 1 |
| `s08-alerts.txt` | Alerts AL-1 to AL-8. Row 3.2 belongs to AL-3 | Task 1 |
| `s08-ai-notes.txt` | The recorded notes | Task 1 |
| `s08-search.txt` | A request and a drafted search | Task 2 |
| `s08-update.txt` | What happened later with one alert | Task 3, **not before** |
| `s08-trial.csv`, `s08-trial-notes.txt` | Results of a trial in June | Task 4 |

**Words in the files.** `svc-` marks a service account, used by a program, and `adm-` an administrator's account. Staff can sign in to the server GMB-RDS01 from home and work on it. PowerShell and cmd.exe run commands on a Windows computer. All web traffic leaves the bank through the web proxy. A phone confirmation is the second proof of identity, after the password.

**Rules**

1. Apply this policy and this triage guide, also where your own workplace does it differently.
2. Name your evidence by its number, for example "4.1", "K3" or "S5".
3. The notes and the search are recorded. This AI answer was made for this course and may contain errors.

## Tasks

### Task 1. Eight alerts (53 minutes)

Read the policy, the guide and the records once. Then take one alert after the other. In real work, you first look through the whole queue for anything still going on, and escalate that at once. Here you may keep the order of the list.

1. Read the alert and its evidence. Look for a record that belongs to it.
2. Note your own decision with one letter: C (CLOSE), E (ESCALATE) or A (ASK).
3. Only now read the note. Check its statements a, b and c. Some notes are good, and rejecting them costs marks too.
4. Write one line: your **verdict** on the note (ACCEPT, CORRECT or REJECT), your **decision**, the **evidence** that carries it, and in a few words **what is wrong** in the note. If nothing is wrong, write "nothing". If you decide ASK, name the missing fact and the person.
5. The supplier proposes a new setting: "If nobody objects within ten minutes, TriageAid carries out its suggestion CLOSE." How many of today's CLOSE suggestions did you agree with, whatever your verdict on the note? What do you answer the supplier, and which rule stands behind it?

### Task 2. A search for Rana (11 minutes)

Read `s08-search.txt`.

1. For each test row Q1 to Q7, decide: does Rana want it, and does the draft find it? List the rows for both.
2. Find **two** lines of the draft that do not do what Rana asked. For each one, write the corrected line, or "remove", and name a test row that shows the error.

### Task 3. The handover (14 minutes)

Now open `s08-update.txt`. It continues one of the eight alerts. The evening shift has seen nothing of this. Write it a handover in at most 130 words. Headings, bullets and list numbers do not count. Use four headings: **What happened**, **Done**, **Not known**, **Next**. Under "Next", say who does or decides each step, and when, if the files name a time. A step without a name belongs to the evening shift. Add one line for each alert that you keep open with ASK.

### Task 4. Did it help? (12 minutes)

Use the two trial files.

1. How many minutes did one alert take, from the first look to a finished decision, without and with a note? What did the supplier's report leave out?
2. Of the alerts that needed escalation, what share was closed by mistake, without and with a note? Write the counts first, then the percentage. Why is the supplier's 2.5 per cent wrong?
3. Name one reason why this trial cannot settle the question.
4. What do you recommend to Karim: go on, change something or stop? Give a reason, one number and one condition, in two or three sentences.

### The record

Complete the record for rule B6 in the template. For "checked" and "changed", name real examples from your work with the notes.

## What to submit

The filled template, as one text answer of at most 18,000 characters, without an attachment.

## If you have an AI assistant

This step is optional, gives no marks and comes after Task 4.

Never enter real data. Use only the made-up text from this lesson, and only a tool that you are allowed to use.

Give the assistant the guide, the records and the evidence of one alert, without TriageAid's note. Ask for a decision, with the row that supports each statement. Then check it as you checked the notes.

## References

- *Opportunities for AI in cyber defence*, joint guidance of the cyber security centres of Australia, Canada, New Zealand and the United Kingdom, August 2026: https://www.ncsc.govt.nz/protect-your-organisation/opportunities-for-ai-in-cyber-defence/
