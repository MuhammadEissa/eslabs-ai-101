# S10-L05 — Review, change, goodbye

## Overview

An approval describes one day. After that, the model changes, the people change, and the use grows. This lesson shows how to plan the review, how to notice a change that matters, and how to end the life of an AI system properly. Then it closes the course.

## Learning objectives

- **AI101-S10-O5** Plan review, change and retirement

## 1. How an approval gets old

Rimal Cold Stores, the fictional company from this session, approved NoticeFinch on 11 November 2027, for twelve months, for four kinds of equipment, with marks only. Now jump forward to May 2028. The IT lead, Zeina Habib, walks past Fadi's desk and sees this:

> - The tool also reads the notices for the new solar panels on the roof.
> - Three technicians use Fadi's account, because it is quicker.
> - Joanna has not read her ten unmarked notices since March.
> - The tool's page shows a new button: "Ask Finch about your network".

**Before you read on:** nobody meant any harm. For each line, say what has become untrue in the approval of November.

The use has grown, because solar panels were not among the four kinds. The log now shows "Fadi" for the work of four people. A control has stopped, and nobody noticed, because nothing shows when a control is not done. And the product has a new function that nobody has assessed. It invites people to type in details of the network.

The model behind a product can change without any new button. In Session 2 you read that makers retire old model versions and that a request to a retired version fails. Somebody has to know which version is behind the product, and what happens on that day.

So plan three things before the start: a **review** on a fixed date, a list of **changes** that force an earlier look, and the **end**.

NIST's framework asks for "post-deployment AI system monitoring plans", and names change management and decommissioning as parts of them.

## 2. The review

A review asks one question: **would we approve this again today, as it is now?** It is not a meeting in which everybody says that things are fine. Somebody looks at six points and writes down what they saw.

| Point | Look at | Typical finding |
|---|---|---|
| **Use** | What people really do with it, and not the approval | New cases, new people, new data |
| **Result** | The success measures from the business case, with today's values | Nobody has counted since the start |
| **Controls** | The last three records of each control | A weekly job that ended in March |
| **Access** | List of accounts and rights | Shared accounts; people who have left |
| **Supplier** | Version, new functions, new terms, other companies | A function that is on by default |
| **Events** | Errors, complaints, incidents, uses of the switch | Small ones that nobody added up |

Take the list of accounts and the version from the system itself. If you ask "is everything still the same?", people will say yes, and they will believe it.

How often? Let the harm decide. For a tool that marks notices, twice a year is enough. For a system that touches customers' money, once a month may be right in the beginning. The first review should come early, about three months after the start. By then, people have found their short cuts.

A review ends with a decision, as a pilot does: go on, change or stop. It also has a date for the next one. If nobody has time for the review, that is an answer too. A system that nobody can look after should be smaller or off.

Here is a complete note of a review. It took Zeina 40 minutes:

> 22 May 2028. The review of 14 February did not take place. Six accounts, three in use, one shared by four people: own accounts from today. Solar panels: not in the approval; off until Imad Farra has decided. Weekly ten: not done since March, because Joanna has a new task; Fadi takes it over. New button: switched off. Misses since November: not known, because nobody counted. We count in June. Next review: 3 July.

The most important words are "not known". A review that finds only good news has often looked only at the paper.

### Let the approval end by itself

The strongest review is an approval with an end date. If nobody renews it, the use ends. At Rimal the approval ends on 10 November 2028. In October, Zeina has to ask for a new one, and she needs the numbers for it. Without the date, she would have to find time for a review that nobody asks for.

## 3. Changes that cannot wait

Some changes come between two reviews. A **change trigger** is an event, named in advance, after which a system is looked at again before it goes on. The list should be short, because people have to recognise the events.

| Change | How you hear of it | What you do again |
|---|---|---|
| **New model or version** | Notice from the supplier; the version in the log | Run the saved test cases, compare with the old results |
| **New function** | The supplier's news; a look at the settings | Keep it off. Assess it like a new use |
| **New data or new people** | The people themselves, if they know that they should ask | The assessment, for the difference |
| **New right for the tool** | A request to the administrator | The threat model, and a new approval |
| **New terms or another company** | A letter from the supplier, often in small print | The contract check |
| **An incident or a wrong result with harm** | An alert, a complaint | Everything that has to do with the cause |

**Before you read on:** on Tuesday 16 May 2028 the supplier writes: "Good news! From 1 June, NoticeFinch uses a new and smarter model. You do not have to do anything." What do you have to do, and in which order?

Zeina's plan has four steps:

1. **Ask.** Can we stay on the old version for some weeks? Which data does the new one receive, and is another company involved?
2. **Test.** She has the 40 old notices from the control set, with the right answer for each. She runs them with the old model now, and with the new one as soon as the supplier offers it. "Smarter" is a word from an advertisement. For her notices, the new model may be better or worse.
3. **Decide.** If the result is at least as good, the tool goes on. If not, it is off, and Fadi reads as before.
4. **Write.** One line in the log of changes: date, old version, new version, result, name.

The test takes an hour, because the cases were ready. Without them, she could only try three notices and get a feeling.

A small change needs a small look, and a large one needs a new approval. Write the border down before you need it. At Rimal it says: "A new right, a new class of data or a new group of people always goes to Imad Farra. A new version goes to Zeina."

Decide also who receives the supplier's messages. The mail of 16 May went to Zeina, and she read it on the same day. If such a mail goes to a mailbox that nobody opens, or to a person who has left, the best list of triggers does not help. Two names are better than one. Ask the supplier in the contract to write to both, and to say in the subject line that something will change.

At each review, add a few new cases to the test set, and take out those that no longer fit.

## 4. The end

Systems end for many reasons: they did not help, something better came, the supplier closes, or it costs too much. **Retirement** is the planned end of a system: its use, its access and its data end, and people know what happens instead. NIST's framework says that phasing out should be done "safely and in a manner that does not increase risks". It is easy to see why. A forgotten system still has accounts, rights and data, but it no longer has a person who looks after it.

**Before you read on:** Rimal decides in October 2028 not to renew NoticeFinch. Write a list of what must happen. Try to find at least six things.

Compare it with Zeina's plan:

| Step | What happens | How somebody can see it |
|---|---|---|
| 1 **Tell** | Check the notice period and whether the contract renews itself. Users, the supplier and the auditor's contact hear the date | The letter of notice; the message |
| 2 **Replace** | Fadi and Joanna read notices again; both have practised for two weeks | The Friday list |
| 3 **Save** | Take out what you need: decisions, incident notes, the test set. Not everything | A list of the files |
| 4 **Switch off** | The tool is off for all users | A sign-in is refused |
| 5 **Close** | Disable accounts and end keys and open sessions; delete the accounts later. End the rights and keys that the supplier or connected systems still hold. Delete the mail rule that sends notices to the tool | The list of accounts and rights; a test mail does not arrive |
| 6 **Delete** | First check that no open incident, complaint or audit needs the data. Then the supplier and its other companies delete it, backups included. Rimal deletes its own exports. Ask whether data was used for training: that cannot simply be taken out again | Written confirmation, which is a statement and no proof; Rimal's list of exports |
| 7 **Keep** | Records stay as long as your organisation's rule says | The folder, with an end date |
| 8 **Write down** | The line in the inventory gets "stopped" and a date. The money stops | The inventory; the last bill |

Two steps are forgotten most easily. Step 2 comes before step 4: people who have not read notices for a year cannot do it well on the first Monday. That is a reason to let them practise now and then during the life of the tool. And step 5 has more parts than you think. The mail rule would still send Rimal's notices to a company with which it has no contract any more.

As in Session 5, the line stays in the inventory. In a year, somebody will ask whether Rimal ever used this supplier, and where its data went.

Plan the end when you sign the contract. The contract of Session 5 already holds the main points: deletion within a fixed time, and a confirmation.

### Three dates on one line

You can put the whole lesson into one line of the inventory:

```text
NoticeFinch | owner Zeina Habib | approved until 10 Nov 2028 | next review 14 Feb 2028 |
look earlier if: model, function, data, people, right, terms, incident |
at the end: accounts, keys, mail rule, deletion confirmed
```

## 5. The end of the course

In Session 1 you sorted products into AI and not AI. Since then you have corrected fluent answers, found a hospital's unapproved tools, and followed an agent through its log. One piece of work is left before the exam: the capstone. It puts these skills together for a system that you have not seen. Take it in four sittings.

You have practised how to

- say in plain words what AI is, and when a task needs none
- give a language model a clear task with safe input, and check the answer against its source
- keep an inventory, assess one use, and write conditions that another person can check
- read a design, find the threats, and choose controls that still work when the model is wrong
- limit an agent, and plan its logs, its alerts and its bad days
- use AI in SOC and GRC work, and keep the evidence and the decision with a person

This is a beginner's course. It does not make you a data scientist, a tester of AI systems, a lawyer or an auditor. For that work you need other people, and you now know what to ask them. Our cases were also tidier than yours will be. A real design note is longer, older and partly wrong, and the person who knows the answer is on leave. Write "not known", and ask when they are back.

Some of what you learned will get old: names of products and models first, then the lists of threats, then the rules of authorities. Read the dates in Sessions 2, 5, 6 and 7 before you use a fact from them, and for the other sessions the dates in the reference lists. Four questions will stay useful. Who could have written this text? What happens if the answer is wrong? Who sees it? Who can stop it?

You do not need a title or a budget to begin. Take one tool that is already in use near you, and write its line for the inventory. Thank you for the time and the care that you have put into this course.

## Knowledge check

1. A hospital's booking assistant was approved in January for appointments. In June it also answers questions about bills. Nobody has complained. What should happen?

Answer: The use has grown beyond its approval, so the new part needs its own look: which data, what harm if an answer is wrong, who checks. Until then it is switched off for bills, or somebody with the right to decide allows it for a short time in writing. The absence of complaints shows nothing, because patients may not know that an answer was wrong.

2. Your supplier offers a new model version "with better results in all tests". Why do you run your own cases?

Answer: The supplier's tests are not your work. A model can be better on average and worse for your kind of text. With saved cases and known answers, you can compare the old and the new version in an hour and write down the result.

3. A company ended its contract with an AI supplier. It asks you whether the matter is closed. Name three things that you would want to see.

Answer: For example the written confirmation that the data was deleted, backups included; proof that accounts, keys and automatic transfers ended; and the line in the inventory with the date. A trained person who does the work instead is also a good answer.

## Key terms

- **Change trigger** — An event, named in advance, after which a system is looked at again before it goes on.
- **Retirement (of a system)** — The planned end of a system: its use, its access and its data end, and people know what happens instead.

## Summary

- An approval gets old without anybody doing something wrong. Ask at each review: would we approve this again today?
- Look at records, account lists and versions, and not only at what people say.
- Name the change triggers in advance, and keep a set of test cases with known answers.
- Plan the end at the beginning: replace, close accounts and transfers, get the deletion confirmed, keep the line.
- **At work this week:** choose one AI tool near you and write its inventory line: owner, approved until, next review, what forces an earlier look.

## References

- *Artificial Intelligence Risk Management Framework (AI RMF 1.0)*, NIST AI 100-1, GOVERN 1, MANAGE 2 and MANAGE 4, National Institute of Standards and Technology, January 2023: https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf
