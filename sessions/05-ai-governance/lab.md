# Lab 05 — An inventory, three uses and a contract

## Objectives

- **AI101-S05-O1** Set roles, principles and an AI policy
- **AI101-S05-O2** Build an AI inventory, including unapproved tools
- **AI101-S05-O3** Assess a use case for benefit, harm, privacy and fairness
- **AI101-S05-O5** Assess an AI supplier and its contract terms

Time: at most 2 hours. You need a spreadsheet and a text editor.

Objective O4, the frameworks and laws, is left to the quiz: here you work with the hospital's own policy and with no law.

## Scenario

Al Noor Health is a fictional hospital group in Abu Dhabi. It is Thursday 3 June 2027. Salma Idris leads the AI programme and has a list of the AI systems that everybody knows. Salma writes:

> I asked for three extracts: what we paid, which websites we used, and what people told us. They do not agree with each other. Next Thursday, 10 June, the AI steering group wants one list, three risk assessments, and an answer to a supplier who is waiting for a signature.
>
> Please be fair to our colleagues. Nobody used a tool to annoy us.

## Before you start

Open the template "Lab 05 deliverable" now, and write straight into it.

| File | What it holds | Open it in |
|---|---|---|
| `s05-policy.txt` | Rules and data classes, inventory rules I1 to I6, the risk method, and the supplier requirements C1 to C6 | Task 1 |
| `s05-expenses.csv` | 12 payments of April and May 2027 | Task 1 |
| `s05-proxy.csv` | 13 rows on websites, both months added up | Task 1 |
| `s05-survey.csv` | 12 answers from staff, 17 to 28 May 2027 | Task 1 |
| `s05-inventory.csv` | The list so far. You write your new lines in the template | Task 1 |
| `s05-uses.txt` | Three uses, A to C | Task 2, **not before** |
| `s05-contract.txt` | A supplier's terms, H1 to H9 | Task 3, **not before** |

The numbers on the list were given out in blocks, so a gap means nothing. Three learned functions that Salma found in April are kept on another sheet and are not part of this lab: the canteen forecast, the handwriting scanner in medical records, and the risk scores of the sign-in system.

**In the proxy file,** `accounts` is how many staff accounts opened the website, `uploaded_mb` is how much they sent to it, and `proxy_label` is a category that the maker of the proxy chose.

**Rules**

1. The hospital's policy decides.
2. Name your evidence by its row: E02, P07, Q11.
3. What the files do not say is "not known". Do not fill the gap.

## Tasks

### Task 1. One list from three extracts (33 minutes)

Read parts 1 and 2 of the policy. Then read all three extracts once before you write. Make the text columns wide, and turn on wrapping.

1. Find the AI systems that are missing on the list, and give each one a line. Write:
   - the name, and why it is AI under rule I2;
   - every department that uses it;
   - the highest data class that goes in;
   - one or two rows as evidence, and one of them must show the use;
   - the need that it met, or "not known".
2. Some things are called AI in an extract and do not belong on the list. Name them, with the row and the reason.

Take one name and follow it through all three files before you take the next one.

### Task 2. Three uses, one page of method (27 minutes)

Read part 3 of the policy, and then `s05-uses.txt`.

1. Rate the open cells for each use: low, medium or high. Add a reason of a few words from the file. Five cells are done.
2. Give the overall risk under rule M1.
3. Say who decides, and whether the use stops now.
4. Write **one condition** for each use, in the form of rule M4. Choose one that lowers a high risk of this use, and for use A its highest one. The stop itself is not a condition.

### Task 3. A contract on the desk (18 minutes)

Human Resources wants to sign the terms in `s05-contract.txt`. Read part 4 of the policy, and then the terms.

1. For each requirement C1 to C6, name the clause that answers it, and write "met" or "not met". Calling a good clause "not met" costs its mark.
2. For each one that is not met, write the new wording that the hospital should ask for. One or two sentences are enough, in plain words.
3. Suppose that the supplier accepts your changes today. May Clinical Coding go on recording its case meetings with this tool? Give the reason.

### Task 4. People and rules (13 minutes)

1. Write to the clerks of Patient Services about use B, in at most 70 words. Their manager, Reem Saab, will send it. Say which need you have understood, what stops and why, what they can do today, and what happens next. If the files show no fast way, say whom they should ask today.
2. Read rule R5 again with use C in mind, and write a better R5 in one or two sentences. Say how somebody could check that it is followed.

## What to submit

Submit the filled template as one text answer of at most 18,000 characters, without an attachment. For the note on AI use, "None" is a full answer.

## If you have an AI assistant

This step is optional, gives no marks and comes after Task 2.

Never enter real data. Use only the made-up text from this lesson, and only a tool that you are allowed to use.

Give the assistant part 3 of the policy and use C, and ask for the levels with the sentence that shows each. Check every reason in the file.

## References

- *Artificial Intelligence Risk Management Framework (AI RMF 1.0)*, NIST AI 100-1, National Institute of Standards and Technology, January 2023: https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf
