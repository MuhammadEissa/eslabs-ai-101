# S10-L04 — One set of facts, three readers

## Overview

You may have done all the work well, and it can still fail in five minutes: in front of a director who wants to know what to decide, a team that is afraid for its jobs, or an auditor who asks for proof. This lesson shows how to give each of them what they need from the same facts.

## Learning objectives

- **AI101-S10-O4** Brief executives, staff and auditors

## 1. The wrong page for everybody

The pilot at Rimal Cold Stores, the fictional company from this session, ended on Friday 5 November 2027. The IT lead, Zeina Habib, has the results. During six weeks, 36 notices concerned Rimal's own equipment. Fadi, reading alone, found 32 of them. NoticeFinch marked 35. The two together missed none that anybody knows of. The tool also marked 41 notices that did not concern Rimal. The whole job, without the double reading, took 3.5 hours a week. Fadi alone would need about 3 for the shorter mailing lists (estimate).

She writes this and sends it to the director, the technicians and the auditor:

> NoticeFinch uses a large language model that compares notices with our asset list. In the pilot, recall was 97 per cent and precision was 46 per cent. There is some residual risk of misinformation and of supply chain changes, which is mitigated by the control set in the annex (6 pages). Next steps are under discussion.

**Before you read on:** choose one of the three readers. What will this person ask after reading?

- The director, Imad Farra: "So do you want money from me or not?"
- Fadi: "Do I still read the notices next week? And why did you write down what I missed?"
- The auditor: "Who approved this, and where can I see the count?"

Each word of the text is right, and it helps none of the three. A **briefing** is a short message for one reader, with what this reader needs to decide, to do or to check. So the first step is always the same question: **what should this person be able to do afterwards?**

| Reader | Afterwards, they can | Their silent question |
|---|---|---|
| **Executives** | decide | What do you want from me, and what happens if I say no? |
| **Staff** | work, and react when something is wrong | What changes for me on Monday, and is this about my job? |
| **Auditors** | follow and test | Who decided, on which evidence, and can I see it? |

The facts are the same for all three. Only the choice, the order and the words change.

## 2. Executives: the decision first

People who decide read many papers and have little time for each. Put the decision into the first line, and not at the end of a story.

A form that works has five parts:

```text
1 Decision   what I ask you to decide, and by when
2 Reason     the problem and the result, two or three numbers
3 Risk       the worst thing that can happen, and what we do about it
4 Price      money, people, how long we are bound
5 Open       what we do not know yet, and when we will
```

**Before you read on:** write part 1 and part 2 for Imad Farra, in three sentences. Use the numbers from section 1.

Zeina writes:

> I ask you to approve NoticeFinch for twelve months, for the same four kinds of equipment, today. In six weeks, 36 notices concerned us. Fadi alone found 32, and the tool marked 35.
>
> It is not free of mistakes. It missed one notice about a camera, and it marked 41 that were not for us. The worst case is a missed notice about the firewall. So Joanna reads ten unmarked notices each week, and Fadi can switch the tool off at any hour.
>
> It costs 18,000 dirhams, and we are bound for a year. It saves no time against the shorter lists: 3.5 hours a week, and about 3 for Fadi alone. We pay for the notices that we would miss.
>
> We do not know enough about the controllers: only two notices came. I will tell you in February.

Look at some details. There is no "recall" and no "large language model". The mistakes and the missing time saving come before anybody has asked for them. And the risk has a name, "a missed notice about the firewall", instead of a colour.

### Red, yellow, green

Colours are useful in a table of twenty risks. In a briefing about one system, they hide the point. "The risk is yellow" cannot be discussed. "A stranger may learn which old versions we run" can. An executive does not have to know how a model works. But they have to know what they accept when they sign.

### Three questions that will come

1. **"Is it safe?"** Do not say yes. Say what can happen, what you do about it and what remains: "It can miss a notice. We have two ways to find that out. Neither is perfect."
2. **"What are others doing?"** If you do not know, say so, and say whom you can ask.
3. **"What happens if I say no?"** Have the answer ready, with the way without AI. If saying no is impossible, you are not asking for a decision.

"I don't know. I'll tell you by Thursday" is a strong sentence, if you do tell them on Thursday.

## 3. Staff: Monday morning

The people who work with a system need fewer reasons and more instructions. They have three worries, and they will rarely say the third aloud: more work, blame, and their job.

Here is the first draft for the technicians, and then a better one:

> **Draft:** We are happy to announce that we are taking an exciting step into the future with AI. NoticeFinch will support you and make your work easier. Please use it responsibly.

> **Better:** From Monday, NoticeFinch marks the security notices that may concern us. You open the marked ones and decide. The decision stays with you.
>
> A mark can be wrong, and a notice without a mark can matter. If something looks strange, do not open any link in the notice. Call Zeina, extension 114.
>
> The switch is on the first page of the tool. Any of you may use it, and nobody needs to ask first.
>
> We counted missed notices to test the tool, not to test Fadi. In February we take the names out of the lists.

**Before you read on:** which sentences in the better text answer the worries "more work", "blame" and "my job"? One of the three is not answered fully. Which?

"You open the marked ones" shows the work. "To test the tool, not to test Fadi" is about blame. The job is only touched: "the decision stays with you". If a tool saves hours, say what they will be used for. Here it saves none, and the text could say so. Do not promise what you cannot decide.

Three habits help with staff:

- **Tell them before it starts,** and before they hear it in the kitchen. The people who do the work also know its strange cases. Zeina learned about the camera list only because Joanna asked.
- **Say what to do when it goes wrong,** with a name and a number.
- **Do not measure against the check.** If people are praised for speed, they will check less. Session 7 said the same about approvals: if a manager counts how quickly requests are closed, people will close them quickly.

## 4. Auditors: show, do not tell

An auditor's work is to doubt, politely. They do not need to be convinced that the tool is good. They want to find out whether you did what you said, and whether somebody would have noticed if you had not.

Five questions cover most first talks. You can prepare the records on the day when they are made:

| Question | Record at Rimal |
|---|---|
| What is it, and who owns it? | The line in the AI inventory, with owner, use, data class and version |
| Who allowed it, for what, until when? | The approval of 9 September, and the new one of 11 November |
| On which evidence? | The Friday lists, the count, the page for the director |
| Do the controls work? | The test of the switch on 27 September; the weekly list of ten |
| What went wrong, and what did you do? | The missed camera notice, with date, cause and change |

Three rules for the talk itself:

**Answer the question that was asked.** "Do you test after a change of the model?" has three honest answers: "Yes, here is the last test", "No", and "It is planned from December, and there has been no change so far". Remember the difference between planned, built and worked from Session 9.

**Bring the gap yourself.** If the count of one Friday is missing, say so and say why. An auditor who finds it alone will trust the other weeks less.

**Do not repair the past.** If a record does not exist, it does not exist. A list that is written today and carries a date of October is a false record, and it is far worse than a missing one. Write a new note with today's date: "The count of 15 October was not saved."

## 5. Prepare all three from one page

You do not have to write three times. Make one fact sheet first. It has one line for each fact, with its number, its source and its date. Then take from it.

```text
F1 36 notices about our equipment, 27 Sept to 5 Nov | Friday lists | counted by Zeina
F2 Fadi alone 32, tool 35, together 36 | Friday lists
F3 41 marks that were not for us | Friday lists
F4 whole job 3.5 hours a week; Fadi alone, with the shorter lists, about 3
   (estimate); in August, with the long lists, 5 | time notes
F5 2 notices about controllers, both marked | too few to judge
F6 price 1,500 a month, bound for 12 months | offer of 1 November
```

The director needs F1, F2, F4 and F6, and F5 as the open point. The staff need F2 and F3: a mark is not a verdict. The auditor gets all six, with the lists.

An assistant can help with the three versions, if the data class allows it. Compare each number with the sheet, and count the facts that are missing.

## Case

Tilal Lamps is a fictional maker of lamps in Ajman, with 90 employees. Staff can report strange e-mails with a button. About 50 reports come in a day. Since 4 October 2027 a tool, SiftWren, has sorted them in a pilot of four weeks. Layan Odeh leads the IT team. Jamal Attar and a colleague answer the reports. This is Layan's fact sheet:

```text
G1 1,000 reports in four weeks | tool's list
G2 60 were really harmful | Jamal's second reading of all reports
G3 the tool put 57 of the 60 at the top of the list, 3 further down
G4 one of the 3 was a false invoice; accounting almost paid 22,000 dirhams;
   a phone call to the supplier on the known number stopped it
G5 median time until a harmful report is read: 25 minutes, before 3 hours
G6 on 12 October the tool answered an employee by itself: "This mail is safe."
   This function should have been off. It was switched off the same day
G7 price 900 dirhams a month; can be ended each month
```

The owner of the company has ten minutes on Thursday. The staff meeting is on Monday. An auditor of a large customer comes in December.

**This Case is practice. You do not submit it.** Write your own answers before you read on.

1. Write the first four sentences for the owner. Which fact would you like to leave out, and why must it stay in?
2. What do all 90 employees need to know on Monday? Write at most four sentences.
3. The auditor asks: "Did the tool ever do something that it was not allowed to do?" Answer in three sentences, and name the record.

### Model answers

**1.** "I ask you to approve SiftWren for three more months, for sorting only. Harmful mails are now read after 25 minutes and not after 3 hours. The tool put 3 of 60 harmful mails too low, and one of them was a false invoice for 22,000 dirhams, which a phone call stopped. So Jamal still reads the whole list each day, and accounting still calls before it changes or pays anything unusual." You may want to leave out the invoice (G4), because it looks bad. It must stay, because it is the worst case, and because it shows which control worked. G6 belongs to the next sentences.

**2.** For example: "Go on reporting strange mails with the button. A person answers you, not the tool. If you ever get an automatic answer that a mail is safe, do not trust it and call Jamal. If a mail is about money or a new bank account, call the other company on the number that you already have." The employees do not need the numbers. One group needs more: the colleague who received the message on 12 October should hear personally that it was wrong to send it.

**3.** "Yes, once. On 12 October it answered an employee by itself, and this function should have been off. We switched the function off on the same day; here are the entry in the log and Layan's note, which says who decided that the sorting went on, and why." Lesson S10-L02 calls such an event a reason to stop at once, so the auditor will ask about this decision. If the note does not exist, say so, and write one with today's date.

## Knowledge check

1. A manager's briefing for the board ends with: "In conclusion, we recommend approval." What would you change, and why?

Answer: Move it to the first line, and add what exactly is approved, until when, and at what price. The board can then read the rest with the decision in mind. If time runs out, they have seen the most important line.

2. An engineer wants to leave the tool's mistakes out of the message to the staff, "so that they don't lose trust". What do you say?

Answer: The staff are the ones who have to find the mistakes. They need to know which kind occurs and what to do then. They will meet the first mistake soon, and after that they will not believe the rest of the message either.

3. In November, an auditor asks for the monthly access review of October. Nobody did it. A colleague offers to "write it quickly". What do you do?

Answer: Refuse. Say that the review of October was not done, do the review now with today's date, and write down why it was missed. A record with a false date would make every other record doubtful.

## Key terms

- **Briefing** — A short message for one reader, with what this reader needs to decide, to do or to check.

## Summary

- Ask first what the reader should be able to do afterwards: decide, work or check.
- Executives get the decision in the first line, then the reason, the worst case, the price and what is open.
- Staff get Monday morning: what changes, what to do when it goes wrong, and an honest word about blame and jobs.
- Auditors get records. Bring the gap yourself, and never write a record for the past.
- **At work this week:** take a report that you sent to a manager. Can you find the decision in the first two lines? If not, write these two lines.

## References

- *Artificial Intelligence Risk Management Framework (AI RMF 1.0)*, NIST AI 100-1, GOVERN 2 and MANAGE 4, National Institute of Standards and Technology, January 2023: https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf
