# S09-L05 — Could somebody else follow you?

## Overview

An auditor points at one line of your table and asks how you got there. If you can show the source, the first answer, your check and your change, the talk takes three minutes. This lesson shows how to keep such a trail while you work, with a folder, a check sheet and a short test by a colleague.

## Learning objectives

- **AI101-S09-O5** Keep an audit trail that another person can repeat

## 1. Line 31

On Monday 9 August 2027, Sana Qasim, the GRC lead of Gulf Meridian Bank, tries something out. She takes a control mapping that her team made with Meridian Assist, the bank's AI assistant, in the week before. She gives it to Nabil Shaheen, who joined the team this month, and asks him to explain line 31:

```text
31 | H7 Doors to the computer rooms are checked | GMB control 58 | Partial
```

Under the table stands: "Made with Meridian Assist and checked."

**Before you read on:** Nabil has the table and nothing else. Which three things does he need before he can say whether "Partial" is right?

He needs the text of H7, in the version that was used. He needs the text of control 58, also as it was on that day. And he needs the reason for "Partial": which part is missing? Your list may also hold the name of the person who checked. That helps, if the person still works here.

Nabil searches for an hour. He finds two versions of the standard, and H7 has a different wording in each. The colleague who made the line is on leave. In the end, Nabil makes the line again from the beginning. His result is "Full".

Who is right? Nobody can tell. The work of last week may have been good. It just cannot be used, because nobody can follow it.

## 2. More than an AI use record

In Session 4 you wrote an AI use record: tool, date, purpose, what was checked, what was changed. At the bank, rule B6 asks for the same five parts. For a letter or a summary, this is enough. GRC work often needs more, for two reasons. Other people build decisions on it, sometimes a year later. And somebody whose job is to doubt will look at it.

An **audit trail** is the set of records that lets another person follow a piece of work from its sources to its result, step by step, and repeat the checks. The use record is one part of it.

| | AI use record | Audit trail |
|---|---|---|
| Answers | How was AI used here? | How did this line come about, and is it right? |
| Size | Five lines for the whole work | One line for each statement, and the files behind it |
| Test | Does a reader know what was checked? | Does another person get the same result from the same sources? |

### What can be repeated, and what cannot

You may think of this: keep the request, and the auditor sends it again. This does not work. The same request can give another answer, because an assistant does not produce a fixed text. The tool may also have changed since then. So a second answer that differs proves nothing about the first, and a second answer that agrees does not prove that either is right.

What can be repeated is the **check**. The source of 2 August still says the same if you kept it. The first answer is still the same if you saved it. A person who lays the two side by side should reach your verdict, or be able to say where they disagree with you. So build the trail around the check.

## 3. What belongs in the folder

Six things are enough for most work:

| No. | Item | Why |
|---|---|---|
| 1 | **The sources,** as files, with version and date | A link leads to today's text, and not to the text that you used |
| 2 | **The request,** word for word | It shows what was asked, and what the assistant was allowed to use |
| 3 | **The first answer,** unchanged | Without it, nobody can see what you corrected |
| 4 | **The check sheet** | One line for each statement: source, verdict, reason |
| 5 | **The final version,** with its date | This is what others use |
| 6 | **The decision:** who approved it, and when | It shows who allowed others to use the paper |

Give the files names that sort themselves: `1-source-standard-v3.pdf`, `2-request.txt`, `3-first-answer.txt`. When the sources are many, add a list with one line for each: title, version, date, owner, and where the original is.

**Item 3 is the one that gets lost.** People correct the answer on the screen and save the result. After that, the trail says "checked", and nobody can see whether ten things were changed or none. Save the answer first. Then work on a copy.

### Classes and time

The folder has the data class of its most sensitive file. If you masked something, the table with the placeholders is in there too, so the folder may be Confidential although the assistant saw only Internal text. Keep it where such data is allowed.

How long do you keep it? Your organisation has a rule for working papers. Ask for it, and do not invent a number of years. If no rule exists, keep the folder at least as long as the result is in use, and tell the person who is responsible for records that a rule is missing.

## 4. The check sheet

This is the heart of the trail. It has one row for each statement, and these columns:

```text
No. | statement of the AI | source, version, place | what the source says | verdict |
change | checked by, date
```

Here is a weak row and a useful one for the same line of a risk paper:

> **Weak:** 7 | logs | policy | ok | – | N.
>
> **Useful:** 7 | "All logs must be kept for one year" | Logging standard, version 2, 1 March 2027, requirement F3 | "Sign-in logs must be kept for one year" | wrong, too wide | changed to "Sign-in logs must be kept for one year" | Nabil Shaheen, 9 August 2027

**Before you read on:** cover the useful row. Which questions can the weak row not answer?

You cannot tell which version was read, where the sentence stands, what it says, what "ok" means, and which N. it was on which day. The weak row was quicker to write, and it saves no time, because the next person has to do everything again.

Three habits make a good sheet:

- **Quote, do not describe.** "Says something about logs" is your memory. The words in quotation marks are the source.
- **Write a line for correct statements too.** Otherwise nobody knows whether you looked at them. The entry can be short: number, place, "same meaning".
- **Write what you did not check.** "Appendix B not checked" is a complete and honest entry.

You do not need a sheet for each e-mail. Use it when others decide, approve or report on the basis of the work. For a mapping, you can add the columns to the mapping itself. Then the reason stands beside the result, and the auditor needs only one file.

### May an assistant fill in the sheet?

It may prepare it. "Cut this text into single statements and number them" saves time, and you see at once whether one is missing. It may also suggest the place in the source. The verdict, the name and the date are yours. A check sheet that the same assistant filled in completely is not a check by a person.

## 5. Let a colleague repeat it

You can find out in twenty minutes whether your trail works. This small test is a **repeat test**: another person repeats a few checks from your folder, without your help.

1. **Choose** a few lines. The colleague picks the numbers at random. Afterwards, look whether both kinds are there: lines that you changed and lines that you did not.
2. **Hide your verdict.** Give the sources and the statement of the assistant, without your result. A person who has seen "partial" may simply find "partial" too. Session 8 called this a blind review.
3. **Do not explain.** If they need you, the folder has a gap. Write the gap down.
4. **Compare.** Count the lines with the same verdict, and talk about the others.

What does a difference mean? There are three cases, and each has its own repair:

| Difference | Repair |
|---|---|
| The colleague used another text | Fix the source list: version, place |
| One of you made a mistake | Correct it, and look for the same mistake in lines of the same kind |
| Both views can be defended | Write the reason for your choice, and ask the owner of the standard |

The third case is no failure. The two wordings of "partial" may differ from team to team. As soon as the reason is written, the next person knows what was meant.

## 6. When a source changes

On 1 September, a new version of a standard becomes valid. Which of your papers are now old? With a trail, this is a search: every sheet names its sources with their versions. Without it, you have to read everything, or hope.

1. **Find** the papers whose source list names the old version.
2. **Compare** the two versions. An assistant can list the differences. Then look at each of the changed requirements yourself, and also count the requirements in both versions.
3. **Check again** the lines that rest on a changed requirement. The others can stay, with a note.
4. **Give the paper a new version** and a date. Keep the old folder: somebody may ask next year what was valid in August.

The same search helps when an error turns up. Suppose that the assistant gave an invented number in one paper. Look for other papers of the same week and the same kind of request. The record of the tool, the date and the purpose shows you which ones.

### What a trail does not do

A trail does not make a result right. A careful sheet can hold a wrong verdict in every line. It gives other people a fair chance to find it, and it shows them that you wanted them to. If the trail becomes so heavy that nobody keeps it, make it lighter. Start with the source and the verdict, and add columns when you need them.

## Worked example

### Task

After the hour with line 31, Sana wants to see how a paper looks when the trail is made during the work. On Tuesday 10 August 2027, Nabil gets a small job: which of the bank's six rules for keys and badges were changed in the new version of the standard for buildings?

### Input

Two files, version 4 and version 5 of the chapter on keys and badges. Both are Internal and describe no building. Nabil saves them first, as `1a` and `1b`. Then he writes the request into a file and sends it: "Compare the two versions. List every change, with the exact words of both."

### Answer

```text
Four rules are the same. Two were changed:
P2  old: "Badges must be returned on the last working day."
    new: "Badges must be returned on the last working day, before 12:00."
P5  old: "Lost keys must be reported within one day."
    new: "Lost keys must be reported at once."
```

### Check

Nabil saves the answer unchanged. Then he opens both versions and makes a line for each of the six rules, and not only for the two that the answer names.

| Rule | What the versions say | Verdict |
|---|---|---|
| P1 | Same words in both | Correct: no change |
| P2 | As in the answer | Correct |
| P3 | Same words in both | Correct: no change |
| P4 | Old: "The owner of a room decides who gets a key." New: "The security desk decides who gets a key, after asking the owner of the room" | **Wrong:** the answer says that this rule is the same |
| P5 | As in the answer | Correct |
| P6 | Same words in both | Correct: no change |

The table is a short view. In the sheet itself, the row for P4 looks like this:

> P4 | "Four rules are the same" | Standard for buildings, versions 4 and 5, chapter "Keys and badges", P4 | old: "The owner of a room decides who gets a key"; new: "The security desk decides who gets a key, after asking the owner of the room" | wrong, the rule changed | added to the list of changes | Nabil Shaheen, 10 August 2027

He also counts: six rules in both versions, none added and none removed.

### Decision

The paper names three changes. For the test, Sana gives the folder to a colleague in Compliance, without the verdicts. She repeats P1, P4 and P5 in ten minutes, gets the same results, and has one question: which day does version 5 begin? It stands in neither file name. Nabil adds "valid from 1 September 2027" to the list of sources.

Sana accepts the paper as the first of its kind and signs with the date. The record names the tool, the day, the purpose, six rules compared in both versions, and one change that the answer had missed.

## Knowledge check

1. An auditor asks for proof that a table made with an assistant is right. A colleague suggests: "We send the same request again in front of the auditor." What do you answer?

Answer: The answer can come out differently, and even the same answer would prove nothing. Show the saved first answer, the source in the version of that day, and the check sheet. The auditor can repeat the comparison for any line.

2. In a folder you find the request, the final report and the note "checked, 14 corrections". What is missing, and what can nobody find out?

Answer: The first answer, the sources with versions, and the check sheet. Nobody can see which 14 things were wrong, whether the other statements were looked at, and against which text.

3. You repeat a colleague's check of eight lines and differ in one. Both of you have good reasons. What do you put into the trail?

Answer: Both reasons, the choice that was made, and who made it. If the standard can be read in two ways, tell its owner, because others will stumble over the same sentence.

## Key terms

- **Audit trail** — The set of records that lets another person follow a piece of work from its sources to its result, and repeat the checks.
- **Check sheet** — A table with one line for each statement: its source, the words of the source, the verdict, the change, and who checked it when.
- **Repeat test** — Another person repeats a few checks from the folder alone, without seeing the first verdict.

## Summary

- Repeat the check, and not the answer. The same request can give another text.
- Keep six things: sources with versions, the request, the first answer unchanged, the check sheet, the final version, the decision.
- Write one line for each statement, with the words of the source, also when the statement is correct.
- Let a colleague repeat a few lines without your verdict and without your help.
- **At work this week:** take a table that you finished last month and give one line to a colleague. Note what they have to ask you.

## References

- *Assessing Security and Privacy Controls in Information Systems and Organizations* (NIST SP 800-53A Revision 5), National Institute of Standards and Technology, January 2022: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53Ar5.pdf
- *Mapping Relationships Between Documentary Standards, Regulations, Frameworks, and Guidelines* (NIST IR 8477), National Institute of Standards and Technology, February 2024: https://nvlpubs.nist.gov/nistpubs/ir/2024/NIST.IR.8477.pdf
