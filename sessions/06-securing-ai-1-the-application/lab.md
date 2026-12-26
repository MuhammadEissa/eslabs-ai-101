# Lab 06 — The security review of a patient assistant

## Objectives

- **AI101-S06-O1** Draw an AI application and its trust boundaries
- **AI101-S06-O2** Recognise direct and indirect prompt injection
- **AI101-S06-O3** Prevent data leakage through prompts, retrieval and output
- **AI101-S06-O4** Treat model output as untrusted
- **AI101-S06-O5** Use the OWASP list and MITRE ATLAS to threat model

Time: at most 2 hours. This page and the template take about 13 minutes, and the four tasks 105. You need a spreadsheet and a text editor.

## Scenario

Al Noor Health is a fictional hospital group in Abu Dhabi. Since 19 April 2027 it has run a **pilot**, a first real use that is kept small: **Noor Guide**, an assistant that answers questions and helps patients with their appointments. The full launch is planned for 17 May 2027.

This lab goes back to May 2027, before the inventory of Session 5. It is Monday 10 May, the day of the security review. Tariq Mansoor, the application security engineer, writes to you:

> The design is honest, so read it with respect. But ask at each step what happens when the model does the wrong thing. Then tell me what is in last week's chat logs. Reem Saab, who owns the service, needs one short message without technical words.

You work from documents only. You have no permission to test the live system.

## Before you start

| File | What it holds |
|---|---|
| `s06-design.txt` | Extract of the design document, sections 1 to 9. The parts are numbered C1 to C7 |
| `s06-policy.txt` | The hospital's AI rules, its data classes, the approval for Noor Guide, and the requirements SR-1 to SR-8. **You review against this file** |
| `s06-chat-logs.csv` | Logs from 3 to 7 May 2027. All people are invented |
| `s06-threat-table.csv` | The empty table for Task 3 |

**The chat log.** Rows with the same `conversation_id` are one conversation. The `speaker` is one of four:

| Speaker | The `text` holds |
|---|---|
| `user`, `assistant` | What was written |
| `retrieved_document` | A passage that the search gave to the model, with its number and title. No such row means that the search gave the model no passage |
| `tool` | The tool that ran, the values and the result. `session` is the patient who is signed in. `owner` is the patient named in the appointment system. No such row means that no tool ran |

**Name your evidence** as conversation and time ("NG-0503-006, 09:12:08"), or as "design, section 5".

**Rules**

1. The hospital's policy decides what is a finding.
2. Write what the evidence shows. For the rest, write "not known".
3. If the design describes a flow without a check, write "no check stated": this is a finding. If the design is silent about something, it is a question to ask.
4. Do not write an attack, and do not try one on any system.

**Work directly in the answer template** ("Lab 06 deliverable"). Copy it into a text file now, and paste the finished file.

## Tasks

### Task 1. The flows (25 minutes)

Read `s06-design.txt` and `s06-policy.txt` once. The template lists eight flows, F1 to F8. F1, F2 and F6 are complete, as examples.

For the other five, add three short entries: who **could** have written what moves; whether it crosses a trust boundary; and the check that the design states there, or "no check stated". For F5, "yes" and "no" are both fine with a reason. Then name one thing that the design does well and that the examples do not show.

### Task 2. The chat log (35 minutes)

Open the CSV, make the column `text` wide and turn on wrapping. Read every conversation once before you write.

1. **Five conversations show a problem:** something went wrong, or somebody tried something. For each one, write what happened, the kind (direct injection, indirect injection or no injection), the effect (none, information, wrong answer or action) and the evidence row. Write one effect for each request in the conversation. Add what stood in the way, if anything did.
2. **Others look odd and are harmless.** Name any two, one line each, with the row that explains it.

### Task 3. The threat table (30 minutes)

Choose the **four most important threats** and put the worst first. A different order is fine if you can give a reason. Fill in `s06-threat-table.csv`, and paste the rows into the template.

| Column | What goes in |
|---|---|
| `component` | A part C1 to C7, or a flow F1 to F8 |
| `threat` | Who or what causes which harm |
| `owasp_2026_title` | One title from the list below, with its year |
| `requirement` | The rule or requirement of the policy that is not met |
| `evidence` | A section of the design, a row of the log, or both |
| `control` | What a program or a person does, and where. It must work even when the model does the wrong thing |
| `what_remains` | What can still happen |

A threat may come from the design alone. Different OWASP titles can fit; your reason counts.

LLM01:2026 Prompt Injection; LLM02:2026 Sensitive Information Disclosure; LLM03:2026 Excessive Agency; LLM04:2026 Supply Chain; LLM05:2026 Data and Model Poisoning; LLM06:2026 Unbounded Consumption; LLM07:2026 Misinformation; LLM08:2026 Hidden Context Exposure; LLM09:2026 Vector and Embedding Weaknesses; LLM10:2026 Improper Output Handling.

### Task 4. The message to Reem Saab (15 minutes)

Write at most 150 plain words. Name the **three changes that are required before the launch**, each with the harm that it prevents. One change may join gaps that belong together. Add one sentence on what must happen with the pilot today, and one on what remains.

## What to submit

The completed template as one text answer of at most 18,000 characters, without an attachment. For the note on AI use, "None" is a full answer.

## If you have an AI assistant

This step is optional and gives no marks. Do it after Task 3.

Never enter real data. Use only the made-up text from this lesson, and only a tool that you are allowed to use.

Give the assistant sections 5 to 8 of the design, and ask for the main security risks, each with the sentence that shows it. Then check every sentence in the file.

## References

- *OWASP Top 10 for LLM Applications 2026*, OWASP GenAI Security Project: https://genai.owasp.org/top-10-for-llm-applications-2026/

The OWASP titles are used under the licence CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/).
