# S10-L01 — What do we get for it?

## Overview

Somebody has found an AI tool, and somebody else has to pay for it, secure it and answer for it. Before they say yes, they need one honest page. This lesson shows how to write a business case that starts with the problem, counts all the costs, and says how you will know that it worked.

## Learning objectives

- **AI101-S10-O1** Write a business case with success measures

## 1. A sentence that nobody can decide on

Rimal Cold Stores is a fictional company in Sharjah. It keeps frozen food for shops and restaurants in three large cold stores. It has 180 employees, and an IT team of three. On Monday 6 September 2027 the IT lead, Zeina Habib, sends this to the director:

> We would like to buy NoticeFinch, an AI tool for security notices. It will make us more efficient and more secure. The supplier says that it saves 90 per cent of the reading time. It costs 1,500 dirhams a month.

A **security notice** is a message from a maker or a public authority. It says that a product has a weakness, and what to do about it. Rimal receives about 120 a week: for its firewall, its office programs, its cameras, and the controllers that keep the stores at minus 20 degrees.

**Before you read on:** you are the director. Write down three questions that you would need answered before you say yes or no.

The director, Imad Farra, wrote these:

1. What goes wrong today?
2. How shall we know in January that it was worth the money?
3. What else will it cost us, apart from the 1,500 dirhams?

Your questions may be different. But look at what Zeina's message offers: a price, a promise by the seller and two good adjectives. You cannot be against "more secure", and so you cannot decide about it either.

A **business case** is a short text that shows why a change is worth its cost and its risk, so that somebody can decide. For an AI tool of this size, one page is enough. The rest of this lesson builds that page.

## 2. Start with the problem

Leave the tool out of the first paragraph. Describe the work, the people who do it and what is wrong with it. If you cannot do this without the name of a product, you probably have a tool that is looking for a problem.

Zeina asks Fadi Sleiman, the technician who reads the notices. He does it on Monday mornings, and it takes him five hours. Most of the notices are about products that Rimal does not own. When one matters, he opens a ticket. He finds the work dull and is afraid of missing one.

Then she looks at August. A colleague goes through the 480 notices of these four weeks again, with the equipment list beside her and without seeing Fadi's tickets. It takes her two days.

| August 2027 | Number |
|---|---|
| Notices received | 480 |
| About equipment that Rimal owns | 24 |
| Of these, found by Fadi | 21 |
| Missed | 3 |
| Working days from the notice to the ticket, on average | 4 |

Now the problem has a shape. It is not "too much reading". Three notices about Rimal's own equipment were missed, and one of them concerned the firewall. The four days have a simple cause: a notice of Tuesday waits until Monday. Zeina opens a ticket for all three on the same day.

You know the word for this table from Session 2 and Session 8. It is the **baseline**, the state before the change. Zeina made it before the tool arrived. In October it would have cost much more.

### What else could solve it?

A fair case compares at least three ways: change nothing, change something without AI, and use the AI tool. NIST's AI Risk Management Framework asks for the second one in plain words. It wants "viable non-AI alternative systems, approaches, or methods" to be taken into account.

**Before you read on:** find one way to help Fadi that needs no AI. The table and the paragraph above hold two hints.

First hint: 456 of the 480 notices are about other people's equipment. Rimal is still on the mailing lists for products that it sold years ago. Zeina checks, and 200 of the 480 come from lists that nobody needs. It takes one afternoon to leave them.

Second hint: the waiting comes from "Monday". Three short readings a week shorten it without any tool.

Neither idea finds the three missed notices for certain. But if Rimal does both first, the tool has less left to improve. So compare the tool with **the improved way without AI**.

## 3. Success that somebody can count

"More efficient" is a hope. A **success measure** is a number, chosen before the start, that shows whether the change does what it was bought for. It has five parts:

| Part | Weak | Useful |
|---|---|---|
| **What** | "better detection" | notices about our own equipment that get a ticket |
| **Today** | "not good enough" | 21 of 24 in August |
| **Goal** | "a clear improvement" | at least 23 of 24 |
| **By when** | "soon" | the four weeks before the decision |
| **Who counts, and how** | "the system shows it" | a colleague reads the notices of these four weeks without seeing the tool's result |

Choose two or three measures. More will not be counted for long. They should not all look in the same direction. From Session 8 you know the three questions: is it quicker, is it as good, and what does it cost elsewhere? If all your measures are about time, a tool that skips half of the work looks excellent.

**Before you read on:** write the measure "working days from the notice to the ticket" in the same five parts.

Zeina writes: "Working days from the notice to the ticket. Today 4, in August. Goal: 2. In the four weeks before the decision. Joanna, a colleague, compares the dates of the notice and the ticket."

Her first list also held "the number of notices that NoticeFinch has read". This tells her nothing about success. The tool will read everything that she sends to it. That is activity, and so are "number of users" and "number of prompts". Ask of each measure: could this number go up while the work gets worse? If it could, it needs a partner that would show it.

### Write what would disappoint you

One more line is worth its place. Finish this sentence before you buy: "It was not worth it if …" Zeina writes: "It was not worth it if we still miss two or more in four weeks, or if the whole job takes more than four hours a week." A goal is easy to forget when a result is almost good. This sentence is harder to forget, and in Lesson S10-L02 it becomes a stop rule.

## 4. All of the costs

The offer says 1,500 dirhams a month. That is the price, and only a part of the cost. NIST's framework asks about the costs of errors too, including "non-monetary costs". For AI, look in six places:

| Place | The question | At Rimal, for the first year |
|---|---|---|
| **Price** | What do we pay, and for how long are we bound? | 18,000 dirhams; bound for 12 months |
| **Start** | Who sets it up, and who approves it? | 6 days of work: equipment list, sign-in, contract, assessment |
| **Checking** | Who looks at the output, each week, for ever? | 1.5 hours a week |
| **Care** | Who looks after accounts, updates, new versions? | about half a day a month |
| **Errors** | What does a mistake cost, and who pays? | a missed notice about the firewall can cost far more than all the rest |
| **The end** | What does it take to leave? | deletion confirmed, the reading done by a person again |

Do the sum with Rimal's figures. Today: 5 hours a week. With the supplier's 90 per cent, half an hour would be left. That is what the message promised. With the check, it is 0.5 plus 1.5, so 2 hours, and the care adds about one more. So the saving is about 2 hours a week, and not 4.5.

But Rimal will leave the old mailing lists first. Then about 70 notices a week remain, and Fadi alone needs about 3 hours for them. Against this improved way, the tool probably saves no time at all.

So the case has to rest on something else: the missed notices. This is a common discovery. **The best reason for a tool is often not the one in the brochure.** If missing fewer notices is the reason, then it must stand first, and the measure of found notices becomes the most important line.

Put data and risk on the page as well. NoticeFinch needs the list of Rimal's equipment, so that it can compare. A list of every firewall, camera and controller with its version is Confidential: it would help an attacker. So the case names the class of data, and says whether the assessment from Session 5 is done.

## 5. The page

Seven headings carry the whole case. The form is this course's own, and you may use another.

```text
1 The problem       what goes wrong, for whom, with a number
2 The ways          nothing / without AI / with the AI tool
3 The proposal      the use in one sentence, and its owner
4 Success           two or three measures: today, goal, by when, who counts
5 Cost              price, start, checking, care, errors, the end
6 Risk and data     class of data, level of risk, what is still open
7 The decision      what we ask for, from whom, until when; what we do not know
```

Heading 7 is often missing. "We hope for your support" is no request. "We ask you to approve six weeks of trying and 3,000 dirhams, until 16 September" can be answered with yes or no.

The words "what we do not know" belong there too. If you write "we do not know how it handles notices about the cold store controllers, because there were only two in August", you have shown that you looked. And you have found the first question for the pilot.

One warning about numbers. If you have counted something, say how. If you have estimated it, write "estimate" and who made it.

## Worked example

### Task

Zeina wants a new version of her case for the director's meeting on Thursday 9 September 2027. She has the August count, Fadi's times and the offer. She asks the office assistant, which is approved for Internal data at Rimal, for a first draft of headings 1 to 5.

### Input

She enters the August table, the five hours and the price. She takes the equipment list out, because it is Confidential, and writes "our firewall" without its name and version. The request says: "Use only these facts. Where a fact is missing, write 'not known'."

### Answer

```text
Problem: The team misses 12.5 per cent of all security notices.
Proposal: With NoticeFinch, no notice will be missed any more.
Success: All notices are read by the tool within one hour.
Cost: 1,500 dirhams a month, 18,000 a year. Saving: 4.5 hours a week.
```

### Check

Zeina goes through it with her own table.

| Sentence | What she finds |
|---|---|
| "12.5 per cent of all security notices" | 3 divided by 24 is 12.5 per cent. But the 24 are the notices about Rimal's **own** equipment, and there were 480 in all |
| "no notice will be missed any more" | Nobody has shown this. No number about misses stands in the offer |
| "read by the tool within one hour" | Activity. It says nothing about found or missed |
| "Saving: 4.5 hours a week" | The supplier's 90 per cent of five hours. The checking is left out |

She also asks what is missing. The way without AI does not appear, although she had mentioned the mailing lists.

### Decision

She writes the page herself, puts the misses first and asks for a small step:

```text
1 Problem     In August we missed 3 of 24 notices about our own equipment, one of
              them about the firewall. A notice waits 4 working days for its ticket.
2 Ways        Nothing. Or: leave the old mailing lists and read three times a week
              (one afternoon of work). Or: the same, and NoticeFinch.
3 Proposal    NoticeFinch marks notices that may concern us. Fadi decides.
              Owner: Zeina Habib.
4 Success     Found: 21 of 24 in August, goal 23 of 24. Whole job: at most 4 hours
              a week. Counted by a colleague who does not see the marks.
5 Cost        3,000 dirhams, 6 days to set up, 1.5 hours of checking a week, half a
              day of care a month. It ends after six weeks.
6 Risk, data  The equipment list is Confidential. The assessment is still open.
7 Decision    Yes or no, by 16 September, to six weeks and 3,000 dirhams. Not known:
              how it handles the controllers. We had only two such notices in August.
```

The record names the tool, the date, the four corrections and the source of each figure. Imad Farra says yes to six weeks, once the assessment is done, and no to the contract for a year.

## Knowledge check

1. A hotel's IT manager writes: "The chatbot was a success. It held 9,000 conversations in the first month." What do you need to know before you agree?

Answer: What the chatbot was bought for. Conversations are activity. Ask how many guests got what they needed, how many had to call the reception afterwards, what the numbers were before the chatbot, and who read a sample of the answers.

2. A case for an AI tool says: "Cost: 200 dirhams a month for each user. No other costs." Name three places where you would look for more.

Answer: For example the start (approval, setup, training), the checking of the output each week, and the end (getting data out, going back to the old way). Care, errors and the length of the contract are right as well. "No other costs" usually means that nobody has looked.

3. Why should the way without AI be improved before you compare it with the tool?

Answer: Otherwise the tool gets the credit for a repair that needed no AI. A shorter list or a fixed order of work may solve most of the problem for a small price and without new risks. The tool then has to show what it adds.

## Key terms

- **Business case** — A short text that shows why a change is worth its cost and its risk, so that somebody can decide.
- **Security notice** — A message from a maker or an authority that a product has a weakness, and what to do about it.
- **Success measure** — A number, chosen before the start, that shows whether a change does what it was made for.

## Summary

- Start with the problem and a baseline. The name of the tool comes later.
- Compare three ways: nothing, something without AI, and the AI tool.
- A success measure says what, today's value, the goal, by when, and who counts. Activity is no success.
- Count the start, the checking, the care, the errors and the end, and put what you do not know on the page.
- **At work this week:** take one AI tool that your team wants or already has. Finish the sentence "It was not worth it if …" with a number.

## References

- *Artificial Intelligence Risk Management Framework (AI RMF 1.0)*, NIST AI 100-1, MAP 3 and MANAGE 2, National Institute of Standards and Technology, January 2023: https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf
