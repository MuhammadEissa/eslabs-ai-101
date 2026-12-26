# S04-L03 — Check before you use it

## Overview

You have an answer on your screen. It reads well, and the meeting starts in twenty minutes. Which parts do you check, against what, and how long may it take? This lesson gives you an order of work for facts, figures, sources and code.

## Learning objectives

- **AI101-S04-O3** Check facts, figures, sources and code before use

## 1. Why a good text is hard to check

Read these two sentences from a draft at Al Noor Health:

> The backup test of 9 April restored 41 of 44 servers. The three that failed were restored in a second test on 11 April.

One is true. The other was produced by the assistant without any basis in the test report: there was no second test. Can you tell which one from the style? Nobody can. Both have a date, a number and a calm tone.

A language model gives no sign when it invents something. In Session 3 you learned the reason: it produces likely text, and likely text can be false. NIST, the US standards institute, describes models that "confidently present erroneous or false content". In this course we call them invented facts. Many people say "hallucination".

There is a second problem, and it sits on our side of the screen. We trust text that is fluent and well ordered. We can also trust machines more than we should. NIST calls this **automation bias** and describes it as "excessive deference to automated systems". So the rule for this lesson is simple: **the tone of an answer is not evidence.** Look for evidence outside the answer.

## 2. Turn the text into claims

You cannot check "a text". You can check a **claim**: one statement that is either true or false. So the first step is to cut.

Take this sentence: "On 9 April the backup test restored 41 of 44 servers in under two hours, as the backup standard requires." **Before you read on:** how many separate claims does this one sentence hold? Count them.

There are five:

1. The test took place on 9 April.
2. 44 servers were tested.
3. 41 were restored.
4. It took less than two hours.
5. The backup standard requires this.

Four can be right while the fifth is wrong. If you check the sentence as a whole, you read "9 April, 44, 41, yes" and your eyes slide over the end.

Give each claim a number or underline it. Then sort. You do not need to check "Backups are important". It carries no decision. Mark first the claims that would change what somebody does: dates, numbers, names, "all" and "none", causes, duties, and everything that says what is allowed.

For each claim, use one of three verdicts:

| Verdict | Meaning | What you do |
|---|---|---|
| **Supported** | The evidence says it, or it follows from the evidence | Keep it, and note where the evidence is |
| **Wrong** | The evidence says something else | Correct it from the evidence |
| **Not supported** | You find nothing that shows it, or the claim is stronger than the evidence | Take it out, weaken it, or find a source |

The third verdict is the one that people forget. "I found nothing against it" is not support.

## 3. Facts and figures

Put the answer and the source side by side and go from claim to claim. Here are the places where errors hide.

**The stronger word.** The source says "may have", and the answer says "has". The source says "we have not seen", and the answer says "there is no". Small words carry the uncertainty, and a summary makes text shorter by dropping small words. Look for "may", "so far", "about", "except" and "until" in the source, and check that they survived.

**The missing half.** A statement can be true and still mislead, because the condition was cut off. "Staff may use the guest Wi-Fi" is true. "With a private device only" was the second half. OWASP, which publishes a list of the main risks of LLM applications, names exceptions and times among the things that summaries leave out. So do not only check what is in the answer. **Go through the source once and ask what is not in the answer.**

**The number.** Check the figure, its unit and what it counts. Then calculate again. An assistant can copy every figure correctly and still add them up wrongly. For a percentage, always ask: per cent **of what**?

**The date and the order.** Check each date. Then check the sequence: could B happen before A?

**The name and the role.** "The IT manager approved it." Did they, or did they only receive the e-mail?

Here is a small example. The source says: on Monday, 40 tickets were open; during the week, 25 new ones came and 30 were closed. The answer says: "30 tickets were closed, so 10 are still open." Every copied figure is right, and 40 minus 30 is 10. But the 25 new tickets are missing. The correct number is 40 plus 25 minus 30, which is 35. You find this only if you ask what belongs in the sum, and then calculate it yourself.

### Surprising is not wrong

Checking is not the same as doubting everything. Sometimes a claim sounds odd and the evidence supports it. Reject it because of a feeling, and you remove a true and perhaps important fact. A claim that surprises you deserves the same treatment as one that pleases you: open the evidence, and then decide.

## 4. Sources

An answer with a source looks checked. It is not checked before you have opened the source. An assistant can invent reasons and citations that seem to support its answer. It can also give a real document that says something else, and that is harder to notice.

Ask four questions, in this order:

1. **Does it exist?** Open it. Find the title, the publisher and the section. A number such as "section 7.3" proves nothing.
2. **Does it say this?** Find the sentence. Read the one before and the one after.
3. **Is it the current version?** Look at the date, and look for a newer edition. A standard from three years ago may have been replaced.
4. **Does it apply here?** A rule for banks does not bind a hospital. A guide for one product says little about another.

If you stop at question 1, you accept a real document that does not support the claim. A good deal of false support looks exactly like that.

When you cannot open the source, because it costs money or does not load, write that: "source not read". Do not replace it with a second answer from an assistant. Two answers that agree may share the same error. They are not two witnesses.

## 5. Code, formulas and commands

You may not write programs, but assistants will give you formulas for a spreadsheet, searches for a log, and commands for a computer. The danger is special: **code can run without any error and still give a wrong result.** A formula does not complain that you asked the wrong question.

Three checks are possible without being a programmer.

**1. Read it part by part.** Suppose that the hospital's rule says: look at every account with **five or more** failed sign-ins in a day. The number for each account stands in column C. The list begins in row 2 and ends in row 812. The assistant gives you a formula with `COUNTIF`, which counts the cells in a range that meet a condition:

```text
=COUNTIF(C2:C500,">5")
```

It works at once and shows a number. **Before you read on:** find two errors.

The range `C2:C500` stops at row 500, so 312 rows are never counted. And `">5"` means more than five, while the rule says five or more, which is `">=5"`. Two errors, and no error message anywhere. If you do not know a formula, ask for an explanation of each part and compare it with the rule.

**2. Test it with data whose answer you know.** Make a small table with six made-up accounts and these failed sign-ins: 2, 4, 5, 5, 6, 9. By the rule, four accounts must be counted. The formula with `">5"` gives 2. Now you know that something is wrong, even if you cannot read formulas at all. Put values exactly **on** the border into your test, here the two fives. Errors like to live there.

**3. Ask what it touches.** Does the command only read, or does it change or delete something? Which files, which accounts? If you cannot answer, do not run it. Give it to somebody who can. Run code from an assistant only where you are allowed to, first on a copy, and never directly on a live system.

One more trap concerns software parts, called **packages**: ready-made pieces of code that a program downloads and uses. An assistant can recommend a package that does not exist. That sounds harmless, because the installation would fail. But an attacker can publish a harmful package under exactly this name and wait. So nobody should install a package only because an assistant named it. Look for it at its official home, see who maintains it, and follow your organisation's rule for new software.

## 6. How deep must you check?

If you checked everything with the same care, AI would save no time. Spend your minutes where an error hurts.

| If it is wrong, then … | Example | How deep |
|---|---|---|
| you smile and correct it | ideas for the title of a workshop | read it once |
| a colleague loses an hour | a summary of a long manual for your own team | check the claims that somebody will act on |
| money, trust or a decision is affected | a report for management, an answer to an auditor | every claim, figure and source, with a note |
| a person, an account or a live system can be harmed | a change on a server, a statement about a patient | every claim, and a second person who knows the field; AI never decides |

This table is this course's advice, and your organisation may have its own.

Plan the checking before you ask. A request can prepare it: "Give the page number for each statement" or "Put the figures into a table with their source line". Checking then means opening ten places, and not searching for them. The page numbers may also be wrong, but you will see this quickly.

And be honest about the sum. If the check takes longer than the work without AI, do the work without AI. That is a normal result.

**What is not a check:** asking the same assistant "Are you sure?"; asking for a confidence in per cent; asking another assistant and taking the majority; finding that the text "sounds right". None of them opens the evidence.

## Worked example

### Task

Three times a year, each manager at Al Noor Health confirms which people in their team still need their accounts. On Wednesday 21 April 2027 Yousef Karam needs three sentences about the last review for the monthly report. The IT manager will read it and decide whether more reminders are necessary.

### Input

A table of results without names, which is Internal: 240 accounts reviewed, 180 confirmed, 36 removed, 24 without a reply. The request asked for three sentences, only from the table. Names of managers were not entered, because the task does not need them.

### Answer

```text
The access review covered 240 accounts. All managers replied, and 20 per cent of the
accounts were removed. According to the hospital's access standard, the next review
is due after 90 days.
```

### Check

Yousef cut the text into five claims and opened two documents: the table and the access standard.

| Claim | Evidence | Verdict |
|---|---|---|
| 240 accounts were covered | table, total | supported |
| all managers replied | table: 24 accounts without a reply | wrong |
| 20 per cent were removed | table: 36 divided by 240 is 15 per cent; 20 is 36 divided by 180, the confirmed accounts | wrong |
| the access standard sets the time of the next review | the standard exists and has a section on reviews | supported |
| it is due after 90 days | the section says "every four months" | wrong |

The last error is the most dangerous one. The document is real, and the section is real. Only a reader who opens it sees that the number is different. And the second error would have answered the IT manager's question in the wrong way: no reminders needed.

### Decision

Yousef corrected three claims and wrote: "The access review covered 240 accounts. 36 (15 per cent) were removed, and for 24 there is no reply yet. The access standard asks for the next review in four months." The IT manager decides about reminders. The record says: "Draft by AnhAssist, 21 April 2027, checked against the results table and the access standard. Corrected: replies, percentage, date of the next review."

The check took nine minutes. Writing the three sentences by hand would have taken about ten. For the next report, Yousef will write them without help.

## Knowledge check

1. An answer says: "The new rule applies from 1 June (Remote Work Policy, section 4)." You open the policy, and section 4 exists. Is the claim supported?

Answer: Not yet. You know only that the source exists. Find the sentence that gives the date, check that this is the current version of the policy, and check that it applies to the people you write about. If section 4 speaks of something else, the claim is not supported.

2. An assistant gives you a search that should find sign-ins "from 22:00 to 06:00". How do you test it without knowing the language of the search?

Answer: Take a few made-up or known lines whose result you know, with some exactly on the border: 21:59, 22:00, 02:00, 06:00 and 06:01. Decide first which must be found. Then compare. Ask also whether the search only reads, and run it only where you are allowed to.

3. The source says "no customer has complained so far", and the summary says "no customers were affected". Which verdict do you give, and what do you write?

Answer: Not supported. The summary is stronger than the source. A customer can be affected without complaining, and "so far" has disappeared. Write "no customer has complained so far", with the date.

## Key terms

- **Automation bias** — The habit of trusting the result of a machine more than the evidence allows.
- **Claim** — One statement that is either true or false, and that can be checked by itself.
- **Evidence** — Information that shows whether a statement is true, for example a log, a table or the text of a rule.
- **Package** — A ready-made piece of code that a program downloads and uses.
- **Unsupported claim** — A statement for which the evidence shows nothing, or less than the statement says.

## Summary

- The tone of an answer is not evidence. Open the source.
- Cut the text into claims and give each a verdict: supported, wrong or not supported.
- For figures, calculate again and ask "of what?". For sources, ask whether they exist, say this, are current and apply here.
- Code can run and still be wrong. Test it with data whose answer you know, with values on the border.
- **At work this week:** take one AI answer that you have already used. Cut one paragraph into claims and check them. Count how many you had never opened.

## References

- *Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile* (NIST AI 600-1), National Institute of Standards and Technology: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf
- *LLM07:2026 Misinformation*, OWASP: https://genai.owasp.org/llm2026/llm072026-misinformation/
- *Reduce hallucinations*, Anthropic: https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations
