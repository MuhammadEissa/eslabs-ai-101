# S04-L02 — Better in small steps

## Overview

The first answer is nearly right. Do you correct it by hand, ask again, or start over? This lesson gives you a way to choose: name the weakness, change one thing, and see whether it helped. It also shows when to stop.

## Learning objectives

- **AI101-S04-O2** Improve a result in steps

## 1. Nearly right

Huda Rahman is a detection engineer at Al Noor Health. On Thursday 15 April 2027 she wants a short guide for new analysts: what to write in a ticket when they close an alert. She has a general procedure of two pages, with no system details. Its data class is Internal: for staff, with only small harm if it leaks. AnhAssist, the hospital's assistant, is approved for this class. Her request has all five parts from Lesson S04-L01.

The answer is good, but it is twice as long as she wanted. It has ten rules, and she thinks that new analysts will remember four. These are the first five:

```text
1. Write the result: false alarm, harmless, or real incident.
2. Write who closed the alert, and when.
3. Write the evidence: what you looked at, and what it showed.
4. Write full sentences.
5. Link the related tickets.
```

She types: "Make it better." The new answer has ten rules again. These are its first five:

```text
1. State the outcome clearly: false alarm, harmless, or real incident.
2. Record the name of the analyst and the precise time of closure.
3. Use complete and professional sentences throughout.
4. Link all related tickets for a full overview.
5. Keep a neutral and objective tone.
```

**Before you read on:** compare the two. What is better? Which rule is lost, and does it matter?

The words are more formal, but the list is still too long. The rule about evidence is gone, and it stands nowhere in the other five rules either. It is the most important one, because without it nobody can see why an alert was closed. Huda did not notice until she put the two versions side by side.

"Better" is not an instruction. It did not say what was wrong, so the style changed but the number of rules did not. And because the whole text was produced again, a good part was lost while nobody was looking.

Huda goes back to the first answer, the one with the evidence rule. Under it, she sends another message:

> Keep only the rules that a new analyst needs on the first day. Keep rule 3, about evidence, word for word. At most four rules, at most 20 words each.

This one names what is wrong (too many rules), what must stay (rule 3) and how the result will be measured (four rules, 20 words). You can check in ten seconds whether it worked.

**Improving in steps means: say what is wrong, change one thing, and compare.** One such small loop, repeated as often as needed, is called **iteration**. The makers of these tools recommend it too: nobody expects the first request to be the best one.

## 2. Find the weakness before you type

When an answer disappoints, do not type at once. Read it as its reader, and finish this sentence: "I cannot use this, because …" The end of the sentence usually points to one of the five parts.

| "I cannot use this, because …" | Probable cause | The change to try |
|---|---|---|
| it is general; it could be about any hospital | the facts are missing | add **context** |
| it answers a different question | the purpose is missing | say in the **task** what the result is for |
| it is too hard, or too simple, for the reader | no reader was named | name the reader in the **role** |
| it holds things that my text does not say | no source was fixed | add a **limit**: only this text, and "not in the text" for a gap |
| I cannot find what I need in it | no shape was given | give an **output format**, with columns or headings |
| it did five things, and all of them badly | too much in one request | split the **task** |
| the facts in it are wrong | not a question of wording | go to the evidence and check, as in Lesson S04-L03 |

The last row matters most. If the assistant does not have the fact, no wording brings it out. Ask it how many phishing messages your organisation received in March, without giving it the report, and you may get a number. Ask in a better way, and you may get a better-looking number. **Wording repairs a misunderstanding. It does not repair missing knowledge.**

## 3. Change one thing at a time

Suppose that you change the reader, the length and the format in one message. The next answer is better in one way and worse in another. Which change did what? You cannot say. Next week, for the same job, you start again from zero.

Change one thing and you learn something that you can keep. The steps are:

1. **Name** the weakness in one sentence.
2. **Change** one part of the request.
3. **Say what must stay.** "Keep the table as it is" protects the good parts.
4. **Compare** the new answer with the old one, line by line.
5. **Keep** the change if it helped. Take it out if it did not.

Step 4 is the one that people skip. A new answer can lose a line, change a number or drop a warning, although you asked only for a different title. A person edits a text with a pen and leaves the rest alone. An assistant that writes the answer again produces every line again. Even the same request, sent twice, can give two different answers. So keep the previous version, and look at what is different.

Here is one change with its reason and its test:

| | |
|---|---|
| Weakness | The steps are right, but nobody can see who does them |
| Change | Format: add a column "who" to the table. If the text does not name a role, write "not in the text" |
| Must stay | The steps and their order |
| It worked if | Each row has a role or "not in the text", and the steps are the same as before |

Write down the last line **before** you see the new answer. Afterwards, almost anything looks like an improvement.

Is one change at a time always worth it? No. For a small job that you do once, change three things and move on. For a request that a team will use every week, one change at a time is the cheaper way.

### Two ways to make the change

You can send a **follow-up message** in the same conversation: "Shorten step 2." Or you can go back to your first request, **edit it and send it again**, best in a new conversation.

- A follow-up is quick, and good for small changes to one text.
- An edited request is better when you will use it again. All that you learned is then in one place. After eight follow-ups, the real request is spread over nine messages, and nobody can repeat it.

## 4. Split a big job

Some answers are weak because the request asks for too much. "Read this procedure, find the gaps, write a new version, and make a one-page poster" is four jobs. If the first goes wrong, the error travels into the other three, and you see only the poster.

Split it, and look at each result before the next step starts:

1. **Extract.** "List the steps of the procedure, each with its section number."
2. **Check.** You compare the list with the procedure. It takes a few minutes.
3. **Work.** "From this list, name the steps that have no responsible role."
4. **Check again,** then write the new version.

Language models often do better when a task is split into smaller steps, although one maker does not recommend this technique for its reasoning models. The second reason for splitting does not depend on the model: **you can check a list of twelve steps against its source. Checking a poster is much harder,** because you no longer see where each sentence came from. An error found in step 1 costs one minute. The same error found on the wall costs a week.

A useful first step for almost any text is to ask for the facts before the prose: a list of dates, roles or numbers, each with the place where it stands. Check the list. Then ask for a summary made only from the checked list.

### Show an example

Sometimes you cannot describe what you want, but you can show it. Give one or two examples of a good result, and ask for more in the same form. This is called a **few-shot prompt**. For ticket texts, one good ticket can say more than ten rules. Two warnings:

- The assistant may copy more than you meant. If your example has three lines, all the results may have three lines. Two different examples show better what may change.
- An example is also input. It must be made up, or allowed for this tool. A real ticket with real names is neither.

## 5. When to stop

Steps can also go in a circle. After the seventh message, the text is different but not better. Here are three signs that it is time to stop asking.

**The conversation has become too long.** Its earlier messages are part of the context, and so are your old instructions and the wrong turns. Something that you corrected five messages ago can come back. Start a new conversation, with one clean request that holds what you learned.

**The rest is quicker by hand.** Two words are wrong. Correct them yourself. A new answer could change ten other words, and you would have to check the whole text again.

**The same error comes back.** Then the wording is probably not the cause. Perhaps the fact is not in the material, perhaps the task needs a calculation that belongs in a spreadsheet, perhaps the tool is not right for this job. Go back to the table in section 2 and read its last row.

A practical rule for a start: **three rounds, then decide.** Finish by hand, begin again with a better request, or do the job without AI. The number three is this course's choice, and no study stands behind it. What helps is to have a number at all, because "one more try" always looks cheap.

### "Are you sure?" is not a step

Many people end with "Are you sure?" or "Check your answer". The assistant may then correct something. It may also change a correct fact into a wrong one, or say with full confidence that everything is right. In each case you get more text from the same source. You do not get evidence. A step that improves an answer changes the request or adds material. A check compares the answer with something **outside** the assistant.

There is one useful form of the question: "For each statement, quote the line of the text that supports it." It does not prove anything, because the quote can be wrong too. But it gives you a list of places to open. You open them.

## Worked example

### Task

The service desk of Al Noor Health gets many calls about guest Wi-Fi. On Tuesday 20 April 2027 the desk's lead wants a short checklist, so that every colleague asks the same questions. Source: the published page about guest Wi-Fi, which is Public.

### Input

Version 1 of the request had a role ("for service desk staff on the telephone"), a task ("make a checklist from the page below"), the page as context, and one limit ("use only this page"). It named no format. Nothing had to be left out, because the page is on the hospital's website.

### Answer

Nine points, in the order of the page. The first point is the opening hours of the help point in the entrance hall. The question that the staff need first, "Is the guest in Abu Dhabi or in Al Ain?", is point seven. Every fact is correct.

### Check

The lead compared the nine points with the page: all of them are there. Then the lead read the list aloud, as if on the telephone. The weakness, in one sentence: "The facts are right, but the order is that of the page and not that of a call."

So the lead changed one part, the format:

```text
Format: questions for the caller, in the order of a call. First the question that
decides which of the other questions are needed. Keep all nine facts.
```

Written down before sending: "It worked if the hospital comes first, and all nine facts are still there."

Version 2 began with "Which hospital are you in?" It had eight points. A comparison with version 1 showed what was lost: a guest's access ends after 24 hours. The page says so, and it is the reason for half of the calls.

### Decision

The lead kept the new order and wrote the missing point in by hand. A third round would have meant checking nine points again to save one sentence. They saved version 2 of the request as a template, with the line "give the number of facts at the end", for the next form. The note under the text says: "Drafted with AnhAssist and checked against the web page, 20 April 2027. Responsible: service desk lead."

The change worked, but it also cost something. Only the comparison with version 1 showed it.

## Knowledge check

1. An answer is well written, but it could have been written for any company. Which part of the request do you change first, and how do you see that it worked?

Answer: The context. Add the facts of your own situation. It worked if the new answer uses these facts, and if a reader could tell for which organisation it was written. A new role or a new format would not bring in facts that the assistant does not have.

2. You asked for a shorter title. The new answer has the shorter title. What do you still have to do, and why?

Answer: Compare the whole text with the previous version. The text was produced again, so a line, a number or a warning may have changed although you did not ask for it.

3. The assistant gives a wrong total for the third time, although you explained the task again each time. What is your next step?

Answer: Stop changing the words. The error is probably not a misunderstanding. Calculate the total in a spreadsheet from the source, or check whether the figures were in the material at all.

## Key terms

- **Few-shot prompt** — A prompt that contains a few examples of the wanted result, so that the assistant can follow their form.
- **Follow-up message** — A further message in the same conversation that asks the assistant to change or continue its last answer.
- **Iteration** — A small loop that is repeated: name a weakness, change one thing, compare the result.

## Summary

- "Make it better" is not an instruction. Name the weakness, and say what must stay.
- Change one part of the request at a time, and write down first how you will see that it worked.
- Compare the new version with the old one: the text was produced again, and good parts can be lost.
- Split a big job into parts that you can check.
- **At work this week:** the next time an answer disappoints you, finish the sentence "I cannot use this, because …" before you type anything.

## References

- *Prompt design strategies*, Google: https://aistudio.google.com/docs/prompting-strategies
- *Prompt engineering*, OpenAI: https://developers.openai.com/api/docs/guides/prompt-engineering
- *Prompt engineering techniques*, Microsoft: https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/prompt-engineering
