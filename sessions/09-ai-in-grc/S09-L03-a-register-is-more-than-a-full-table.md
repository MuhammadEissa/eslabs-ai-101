# S09-L03 — A register is more than a full table

## Overview

Ask an assistant for the risks of a new ticket system, and you get twenty rows with likelihood, impact and a colour. The table is complete, and it may say nothing about your organisation. This lesson shows which parts of a risk register an assistant can help with, and which parts need a fact or a person.

## Learning objectives

- **AI101-S09-O3** Support risk assessments and registers

## 1. Three rows that look alike

Lulwa Ferries is a fictional company with nine ferries. It sells tickets on its website and at the harbour. The risk officer, Hani Halabi, prepares the yearly risk review. A **risk register** is the list in which an organisation keeps its risks, with a rating, an owner and an answer for each. Hani gives an assistant one sentence, "We sell ferry tickets online", and asks for the main risks. Three of the rows:

```text
1  Lack of employee awareness                      Likelihood: high    Impact: high
2  No second internet line at the harbour office   Likelihood: medium  Impact: high
3  The website fails on the day before a holiday,  Likelihood: medium  Impact: high
   so passengers cannot buy tickets and queue at
   the harbour
```

**Before you read on:** only one of the three describes a risk that you could discuss with the harbour manager. Which one? And where do the ratings come from?

Row 3 says what happens, when, and what follows. The manager can answer: "That was in June. We opened two more counters." Row 1 is a complaint about people, and it fits any company in the world. Row 2 names a missing measure. Perhaps it is one cause of a risk. But what is the risk? The line fails, and then what?

The ratings come from nowhere. The assistant knew one sentence. It could not know how often the website failed or how long the queue was. It wrote "high" because "high" often stands in such tables.

## 2. What a risk line must hold

NIST describes the fields of a register in a report on cybersecurity and enterprise risk. The names differ between organisations. The content is much the same:

| Field | The question | Where the content comes from |
|---|---|---|
| **Risk** | What could happen, and what would follow? | People who know the work; an assistant can help to find and phrase it |
| **Likelihood** | How probable is it? | Records, experience, tests |
| **Impact** | How bad would it be? | People who would have to deal with it |
| **Level** | What do the two give together? | The organisation's scale |
| **Response** | What do we do about it? | Decided by the owner |
| **Owner** | Who answers for this risk? | A person who can act and who has agreed |
| **Status** | What is done, what is planned, until when? | The people who do it |

Look at the third column. Only the first line is a text task. The others need a fact or a decision.

### Cause, event, effect

A good risk line has three parts:

> Because of **a cause**, **an event** could happen, and that would lead to **an effect** on something that we care about.

NIST gives the same advice in other words. It recommends a cause-and-effect format, and says that threats, assets, methods and impacts should be present in every scenario. A **risk scenario** is a short description of one way in which something could go wrong.

Take row 2 and repair it: "Because the harbour office has only one internet line, ticket sales at the counter could stop when the line fails, and passengers would miss a ferry." Now you see that it is a sister of row 3. In both, passengers cannot get a ticket. Perhaps one good answer helps against both.

## 3. Where an assistant helps

**It finds scenarios that you did not think of.** Give it a description of the process, step by step, and ask for each step: "What could go wrong here, and what would follow?" You get a list of candidates. Many are useless, and three may be new. This is a good use, because a person looks at each one, and a bad idea costs ten seconds. Security teams can do the same with a description of how an account is opened, changed and closed.

**It makes the wording equal.** Twelve departments write their risks in twelve styles. An assistant can put them into the form with cause, event and effect. Compare each line with the original, as in Lesson S09-L01. A changed "could" or a lost "only at night" changes the risk.

**It finds relatives.** "Which of these 60 lines describe the same event?" It gives you pairs to look at. You decide whether they are the same.

**It prepares questions.** "Which facts would we need to rate this risk?" is often the best request of all. The answer is a list for your next workshop.

What do these four have in common? The assistant makes material, and a person with knowledge of the work chooses.

### A request for risk lines

```text
Task: Turn the notes below into lines for a risk register.
Context: notes of a talk with the harbour manager; our incident list; our scale.
Limits: Use only these texts. One event in each line, with cause, event and effect.
Behind each rating, write the entry of the list on which it rests. If there is none,
write "not known" and the question to ask. Name no owner who is not in the notes.
Format: a table with risk, likelihood, impact, fact, open question.
```

### What it cannot give you

- **The likelihood in your organisation.** It has not seen your incidents, unless they stood in the text.
- **The impact on you.** Two hours without tickets are a nuisance in February and a crisis on the evening before a holiday.
- **An owner.** It can write "IT Manager". Nobody has asked the IT manager.
- **The decision to accept a risk.** That belongs to a person with the authority to make it. An AI tool cannot lose money or trust.

## 4. A rating needs a fact

Lulwa Ferries uses this scale. It is an example, and the scale of your organisation will look different.

| | Small: one ferry is late, or less than 5,000 dirhams are lost | Serious: ferries are cancelled for a day, or more money is lost | Severe: people are hurt, or passengers' data is lost |
|---|---|---|---|
| **Often:** every year | Medium | High | High |
| **Sometimes:** every two to five years | Low | Medium | High |
| **Rarely:** less than that | Low | Low | Medium |

A scale with words such as "every year" is better than one with "likely", because you can compare it with a record. Two people can still differ, but they can look at the same record.

The rule is simple: **beside each rating stands the fact on which it rests.** "Often: the website failed on 3 June 2026 and on 28 March 2027 (incident list)." If you ask an assistant for ratings, ask for the fact too, and give it the list. If there is no fact, the correct entry is "not known", with a question and the name of a person who may know.

Many people do not like "not known" in a register. It looks unfinished. But a "medium" without a basis is also unfinished, and it hides this. Later, somebody will sort the register by level and spend money from the top. An invented rating can then move a real risk down.

### Your turn

Hani gives the assistant the incident list, the scale and row 3. It answers:

> "Likelihood: often. Around a third of companies have a website outage each year. Impact: severe, because the reputation of the company would suffer. Level: high."

**Before you read on:** the level may even be right. What is wrong with the way to it?

The likelihood rests on a number about other companies. Nobody knows where it comes from, and the assistant had the company's own list in front of it. The impact uses a reason that the scale does not contain. "Severe" means here that people are hurt or data is lost, and a queue at the harbour is neither. Hani opens the list. Two failures in two years give "often". On both days, all ferries sailed, and one left 20 minutes late. That is "small". The level is **medium**.

The result matters. With "high", the company would buy a second website. With "medium", two more counters on days before a holiday may be enough.

## 5. Five traps in a finished register

When you check a register that an assistant wrote or changed, look for these:

| Trap | How it looks | Your question |
|---|---|---|
| **A lack in place of a risk** | "No encryption", "missing training" | And then what happens? |
| **Twins** | Rows 4 and 17 tell the same story in other words | Would the same measure help against both? |
| **A level that does not fit** | The level says one thing, and the scale another | What does the table give for these two ratings? |
| **A name that nobody asked** | "Owner: Head of Digital" | When did this person agree? |
| **A response without a state** | "Nightly copies to a second site" | Is this done, decided, or only an idea? |

The last one is easy to read over. Three states hide behind such a sentence, and an assistant that makes sentences shorter may leave the state out. Ask for a date.

Check the whole table as well. Did a row disappear when the assistant joined two lists? Count before and after. If 34 risks go in and 31 come out, you should be able to name the three.

### The class of a register

A risk register describes in one place where an organisation is weak. With names of systems, it is very useful for an attacker. So look at the data class before you enter it into a tool. At many places it will be Confidential. You can often work without the sensitive part: "a system for ticket sales" is enough for the wording, and the real name goes back in later, outside the tool. Session 4 showed how. But taking out the names is not always enough. "Our partners sign in without a second step until November" names nobody and still helps an attacker. Ask the person who decides about the class.

## 6. From the register to a decision

A register is made so that somebody can decide. There are four usual answers to a risk: do something that makes it smaller, stop the activity, share it with somebody else, for example with an insurance company, or accept it. The **risk owner** chooses: the person who answers for a risk and has the right to decide about it, within the limits that the organisation has set. A higher risk goes to the management.

An assistant can prepare a page for this person: the scenario, the facts, the possible answers with their costs from your own documents, and the open questions. Ask it to leave out a recommendation, or to mark it clearly as a suggestion. A sentence such as "the risk is acceptable" looks like a decision that was already made.

The general method, with scales and treatment, is in Sessions 4 and 5 of [GRC 101](https://eslabs.academy/courses/grc-101). Assessing the risk of a use of AI itself was the subject of Lesson S05-L03. Here, AI helps with the writing, and the risks are those of ferries, accounts or suppliers.

## Worked example

### Task

On Thursday 5 August 2027 Hani needs three lines for the management meeting of Lulwa Ferries: the risks around the work of seasonal staff. Every summer, about 80 people help at the harbours for ten weeks.

### Input

Hani has the notes of a talk with the harbour manager and the incident list of the last five years. He takes out the names of two former helpers and of the ticket program. What is left is Internal in his company, and the assistant is approved for it. The request is the one from section 3.

### Answer

```text
A  Because helpers share one account at the counter, a wrong refund could not be
   traced to a person, and money could be lost.
   Often (list: 2025, 2026, 2027). Small. Medium. Owner: harbour manager.
B  Because helpers take the counter tablets home, a tablet could be lost. A new one
   costs about 1,500 dirhams.
   Sometimes (list: 2024). Small. Low. Owner: IT manager.
C  Because several people use one password, nobody could see who paid back too much.
   Often (list: 2026, 2027). Small. Medium. Owner: finance.
```

### Check

Hani opens the incident list and the notes and goes through the lines.

| Line | What he finds |
|---|---|
| A | The three refunds are in the list. The harbour manager was present and has agreed to be the owner. Each was below 5,000 dirhams, so the impact is small. The scale gives medium. Correct |
| B | The list has one case, in 2024. "Sometimes" is right. But the notes say that the tablet opens the passenger list, with names and telephone numbers, without a password. The assistant left this out. Lost passenger data is "severe", so the level is **high**. The IT manager was never asked |
| C | The same event as A, in other words. Two of the three cases are counted a second time |

He also asks what is missing. The notes mention that helpers write the password on a card at the counter. This is another cause of A, so he adds it there.

### Decision

Two lines go to the meeting: A with two causes, and B with the level high. Line C disappears, and the record says why. The IT manager agrees on the telephone to own B, and sets a password on every tablet the same day. He also asks for a decision: the tablets stay at the harbour in a locked cupboard. The management decides, because the risk is high and each harbour needs a person with the key. The record holds the notes, the list with its date, the first answer and the three changes.

## Knowledge check

1. A register says: "Risk: no video camera at the back door." Rewrite it so that somebody can discuss it.

Answer: Name a cause, an event and an effect, for example: "Because nobody sees the back door at night, a stranger could enter the store room and take laptops, and staff could not work the next day." The camera is one possible answer, and a better lock may be another.

2. An assistant rates a risk "low" and gives the reason: "Such events are rare in this industry." Your own list shows two cases in one year. What do you enter?

Answer: The rating that your scale gives for two cases in one year, with the list as the fact. A general statement about the industry has no source here, and your own record is about your organisation.

3. After an assistant has "cleaned" a register, it is shorter and easier to read. Name two things that you check first.

Answer: Count the rows before and after, and explain each one that is gone. Then compare the changed lines with the originals: the event, the effect, the owner and the state of the response must still be the same.

## Key terms

- **Risk owner** — The person who answers for a risk and has the right to decide about it, within the limits that the organisation has set.
- **Risk register** — The list in which an organisation keeps its risks, with a rating, an owner and an answer for each.
- **Risk scenario** — A short description of one way in which something could go wrong, with a cause, an event and an effect.

## Summary

- A risk line needs a cause, an event and an effect. A missing measure is not yet a risk.
- An assistant is good at finding candidates, equal wording, relatives and questions.
- Each rating rests on a fact from your organisation. Without one, write "not known" and ask.
- Owners and decisions are people's work. Ask each owner before you write the name.
- **At work this week:** choose three lines of a register and look for the fact behind each rating. Note where you find none.

## References

- *Integrating Cybersecurity and Enterprise Risk Management (ERM)* (NIST IR 8286r1), National Institute of Standards and Technology, December 2025: https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8286r1.pdf
- *Identifying and Estimating Cybersecurity Risk for Enterprise Risk Management* (NIST IR 8286Ar1), National Institute of Standards and Technology, December 2025: https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8286Ar1.pdf
