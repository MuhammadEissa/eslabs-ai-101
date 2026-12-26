# S04-L01 — A request that says what you need

## Overview

Two people ask the same assistant for the same thing. One gets a page to throw away, and the other gets a draft to use. The difference is what they told the assistant. This lesson shows the five things worth telling it.

## Learning objectives

- **AI101-S04-O1** Write a prompt with a role, task, context, limits and output format

## 1. Same need, two requests

It is Monday 12 April 2027 at Al Noor Health, a fictional hospital group in Abu Dhabi. On Sunday the hospital will change how staff confirm a sign-in on their phone. Until now they tapped "Approve". From Sunday they must type a two-digit number that they see on the computer screen.

Someone in the security team has to tell the ward staff. They open AnhAssist, the hospital's approved AI assistant, and type:

> Write something about the new MFA.

MFA is multi-factor authentication: a second proof, after the password, that it is really you. The assistant answers with six paragraphs. They explain what MFA is, why cyber attacks matter, and why everybody must be careful. The text is correct and polite. It does not say what changes, on which day, or what a nurse must do at seven in the morning with a patient waiting. Nobody will read it to the end.

**Before you read on:** the first writer knew more than they typed. Write down three facts that the assistant would need for a useful notice.

A colleague tries again:

> You are writing for busy hospital staff who are not technical.
>
> Write a short notice about a change in how they sign in.
>
> Context: From Sunday 18 April 2027, staff who confirm a sign-in on their phone must type the two-digit number shown on the computer screen. Until now they tapped "Approve". Nothing else changes. If a request appears and they are not signing in, they must choose "No" and call the service desk.
>
> Limits: Use only the facts above. Do not explain what MFA is. If something important is missing, list it under the notice and do not fill it in yourself.
>
> Format: a title, then at most 40 words, then three numbered steps.

This comes back:

```text
Signing in changes on Sunday 18 April

From Sunday, you confirm a sign-in on your phone by typing a two-digit number.
You no longer tap "Approve". Nothing else changes.

1. Sign in on the computer. A two-digit number appears on the screen.
2. Type this number on your phone.
3. If a request appears and you are not signing in, choose "No" and call the
   service desk.

Missing: the telephone number of the service desk.
```

There is one line under it, and it is right: the colleague forgot the number.

Compare the notice with your three facts. It uses the date, the new step, and what to do with a request that nobody expects. Your three may be others, and just as useful. The notice could use these facts because they stood in the request. **An assistant cannot use what you know and did not say.** The rest of this lesson shows how to say it.

## 2. What the assistant has to work with

In Session 3 you met the LLM, the large language model behind an assistant. It produces text piece by piece, and each piece is called a token. It chooses the next token from two things: the patterns of its training, and its context. The context is everything in front of it for this answer: your request, the text you gave it, and the earlier messages of the conversation.

Two consequences matter for a request.

**What is not in the context cannot shape the answer.** The assistant did not attend your meeting. It does not know that the reader is a nurse, that the change starts on Sunday, or that your manager hates long texts. Some assistants can also search documents, which Session 3 called retrieval. Even then, it finds only what it can reach, and it cannot look up what you meant.

**What is missing gets filled with what is usual.** Ask for "something about MFA" and you get what most texts about MFA say. This is why weak requests bring back general advice. It is also a place where invented facts slip in. A gap in your request is an invitation to guess.

So a request is a briefing. The instruction that you give to an AI system is called a **prompt**. In this course, "request" and "prompt" mean the same thing.

Two makers of AI models give much the same test. Show your request to a colleague who does not know the job, and ask them to do it. If they must ask you three questions first, the assistant needs the same three answers. A colleague will usually ask. An assistant will often just answer.

## 3. The five parts

A complete request has five parts. You can write them as headings or as plain sentences, in any order.

| Part | The question it answers | Weak | Better |
|---|---|---|---|
| **Role** | Who is writing, and for whom? | "You are an expert" | "You write for ward staff who are not technical" |
| **Task** | What is the one thing to produce? | "Help me with this" | "Write a notice that tells staff what to do from Sunday" |
| **Context** | What must it know to do this? | "It is about MFA" | The change, the date, the old way, the new way |
| **Limits** | What must it not do, and what if it cannot? | "Be accurate" | "Use only the facts above. If one is missing, list it" |
| **Output format** | What does the result look like? | "Keep it short" | "A title, at most 40 words, three numbered steps" |

### Role

A **role** tells the assistant from whose position to write, and for which reader. It can change the words, the tone and the level of detail. It does not make the answer accurate. "You are a senior lawyer" can produce text that sounds like a lawyer. It does not produce legal advice that you can rely on. Name the reader whenever you can: the reader is usually the more useful half of the role.

### Task

Use one clear verb: list, compare, rewrite, shorten, sort, draft. "Look at this" and "help with this" are not tasks. If you find the word "and" three times in your task, you probably have three requests. Lesson S04-L02 shows how to split them.

Say what the result is **for**. "Summarise this report" can mean a hundred things. "Summarise this report so that a manager can decide whether to pay for a second year" tells the assistant what to keep.

### Context

Give the facts, the background and the reason. A sentence with the reason often helps more than another instruction: "The staff read this on a phone between two patients" explains why the text must be short.

More is not always better. Pasting forty pages "to be safe" can hide the two that matter, and it may include things that you are not allowed to enter. Ask of each piece: would the answer be different without it? If not, leave it out. Lesson S04-L04 shows how to decide what may go in at all.

### Limits

**Limits** say what must not happen, and what to do when the assistant cannot do the task. Three limits are useful in almost every work request:

1. **Where the facts come from.** "Use only the text below."
2. **What to do with a gap.** "If the text does not say it, write 'not in the text'." This gives the assistant an acceptable answer other than a guess.
3. **What stays with people.** "Do not recommend whether to approve the request."

Compare these with "write only true facts". That sounds strict, but it says nothing about where the facts are or what to do without them. An instruction like this may not be enough on its own.

### Output format

The **output format** is the shape of the result: a table with named columns, a list, a length, headings in a fixed order. Think of what you do next with the answer. If you will check it against a log, ask for a column with the line number of the log. If you will paste it into a ticket, ask for the fields of the ticket. A format that makes checking easy saves more time than one that looks nice.

## 4. Keep the instructions and the material apart

Many requests have two kinds of text: your instructions, and the material to work on. If they run together, the assistant may treat a sentence of the material as an instruction, or an instruction as part of the material.

Mark the border so that anybody can see it:

```text
Task: List every date in the text between the lines, with the event it belongs to.
Format: a table with two columns, date and event. If there is no date, write "none".

---- TEXT STARTS ----
(the text)
---- TEXT ENDS ----
```

This makes the request clearer. It is **not** a protection. A document that somebody else wrote can contain sentences aimed at the assistant, and lines of dashes do not stop them. Session 6 deals with this problem. For now, remember one rule: be more careful with an answer when the material came from outside.

## 5. What a good request cannot do

It is easy to finish a lesson like this and believe that the right words make the answer right. They do not. Here are four things that a good request does not change.

- **It does not make the answer true.** It can reduce the number of errors, but some will remain. You always check, and Lesson S04-L03 shows how.
- **It does not enforce the limits.** "At most 40 words" is an instruction, but an answer can still come back with 60. "Do not name anybody" can fail too. If a limit really matters, check it yourself.
- **It does not make forbidden data allowed.** "Keep this confidential" is a sentence in a request. It changes nothing about where the text goes.
- **It does not stay the best.** Assistants change. A list of "100 perfect prompts" gets old. The five questions in the table last longer, because they are about your job.

And sometimes no request is the right one. If you can write the notice yourself in two minutes, write it. If you cannot say what a good answer looks like, stop: you would not be able to judge the result.

### How long should it be?

As long as the job needs. For "Give me three other words for 'urgent'", one line is enough, and five labelled parts would be silly. Use all five parts when somebody else will rely on the result, when the facts must come from a given text, or when you will do the same job again next week. For a job that returns, save the request as a template, and leave an empty place for the material.

## Worked example

### Task

Salma Idris leads the AI programme at Al Noor Health. On Wednesday 14 April 2027 Salma needs a one-page comparison for a meeting: how do three departments want to use AnhAssist? Salma has general notes of three short talks. The notes name no person and no system, so their data class is Internal: for staff, with only small harm if they leak. AnhAssist is approved for this class.

### Input

Salma's first idea was: "Compare these notes." Then came the colleague test, done in her head. A colleague would ask: compare what, for whom, and what do I do if one department did not say? So Salma wrote:

```text
Role: You prepare papers for a hospital's AI steering group. The readers are managers.
Task: Compare what three departments want to use an AI assistant for, so that the
group can choose one department for the first training course.
Context: The notes come from talks of 20 minutes each. Nobody has decided about the
training yet.
Limits: Use only the notes. If a department did not mention a point, write "not said".
Do not recommend a department.
Format: one table. Rows: the three departments. Columns: wanted use, who would use
it, what worries them, what they asked for. At most 15 words in a cell.
```

The notes stood under it, between two marked lines. Salma left out a fourth page about the budget, because the table does not need it.

### Answer

A table with three rows and four columns. In the row for Physiotherapy, the column "what worries them" says "not said". In the row for Human Resources, "who would use it" says "about 12 people in recruitment".

### Check

Salma compared each of the twelve cells with the notes. Eleven agreed. The notes for Human Resources say "recruitment, a small team". They give no number, so the "12" had been invented, although the limit said "use only the notes". "Not said" for Physiotherapy was right: that question was never asked in the talk.

### Decision

Salma used the table after changing "about 12 people" to "a small team in recruitment". She also called Physiotherapy to ask the missing question. The "not said" was the most useful cell in the table, because it showed her a hole in her own work. The paper says: "Table drafted with AnhAssist from the talk notes and checked against them. Responsible: Salma Idris." The group chooses the department. The table does not.

Notice what the request did and did not do. It gave a usable shape at the first try. It did not stop an invented number.

## Knowledge check

1. A colleague writes: "You are the world's best security expert. Summarise the attached meeting notes perfectly." Which of the five parts are missing or empty, and which one would you add first?

Answer: The role is there, but it names no reader. The task has a verb and no purpose. Context, limits and output format are missing. Add the reader and the purpose first, for example "so that the network team sees what it has to do by Friday". They decide what the summary keeps. "World's best" and "perfectly" add nothing that the assistant can use.

2. You ask for a table "only from the text below", and one cell holds a number that you cannot find in the text. The limit was clear. What does this tell you?

Answer: A limit in a request is an instruction. It guarantees nothing. The number is not supported, so remove it or find a source for it. Keep the limit, because it can still reduce the guesses, and keep checking.

3. When is a request of one line good enough?

Answer: When the job is small, no important fact is needed, and you can judge the result at a glance, such as another word for "urgent". When other people rely on the result, use all five parts.

## Key terms

- **Limits** — The part of a prompt that says what the assistant must not do, where the facts must come from, and what to do when something is missing.
- **Output format** — The part of a prompt that says what the result looks like: its shape, length, headings or columns.
- **Prompt** — The instruction, with any material, that a person or a program gives to an AI system to get a result.
- **Role** — The part of a prompt that says from whose position the assistant writes, and for which reader.

## Summary

- An assistant cannot use what you know and did not say. It fills a gap with what is usual, or with a guess.
- Give five parts: role, task, context, limits and output format. Name the reader and the purpose.
- Tell the assistant what to do when a fact is missing.
- A good request can reduce errors. It does not make an answer true, and it does not make forbidden data allowed.
- **At work this week:** take one request that disappointed you, and write down the questions that a colleague would have asked. Those questions are your missing parts.

## References

- *Prompt design strategies*, Google: https://aistudio.google.com/docs/prompting-strategies
- *Prompting best practices*, Anthropic: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
- *Prompting*, Mistral AI: https://docs.mistral.ai/inference/prompting
- *Prompt engineering techniques*, Microsoft: https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/prompt-engineering
