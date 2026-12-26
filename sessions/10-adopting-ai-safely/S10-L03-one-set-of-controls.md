# S10-L03 — One set of controls

## Overview

By now you know many controls: approvals, contract lines, permission tables, logs, checks by people. A real system needs only some of them, and they have to fit together. This lesson shows how to choose one set from three sides, how to judge each control, and how to see what the set leaves open.

## Learning objectives

- **AI101-S10-O3** Build the control set from governance, security and operations

## 1. Fourteen wishes

Before the pilot starts at Rimal Cold Stores, the fictional company from this session, Zeina Habib collects ideas. Everybody helps. After two days she has fourteen lines. Here are six of them:

> - All staff do an AI training.
> - The supplier signs that it will not train on our data.
> - The prompt tells the tool to be careful.
> - Multi-factor sign-in (MFA).
> - Somebody checks the results.
> - Everything is logged.

**Before you read on:** choose the two lines that you would trust least, and write down why.

Many people choose the third and the fifth. An instruction to the model is a request, and the tool may not follow it. "Somebody" names no person, and "checks" does not say what against what. The first line deserves a doubt as well: only two people will use the tool. And "everything is logged" helps only if somebody reads it.

The list is not bad. It has the usual fault: it began with controls. Nobody wrote down what they are for. So nobody can say which of them can go, or whether one is missing.

A **control set** is the group of controls that you choose for one use, so that together they answer its main risks. "Together" is the important word. No single line has to do everything, and no risk should be left without a line by accident.

## 2. Three sides

You have met the controls of this course in three places. Each side does something that the others cannot.

| Side | What it does | Examples | Its weak point |
|---|---|---|---|
| **Governance** | Decides and agrees: who may use what, for which purpose, on which terms | Owner, approval with an end date, contract, policy, risk accepted in writing | A rule on paper does not stop an action |
| **Security** | Enforces: a program or a setting allows or refuses | Sign-in, small rights, fixed list of receivers, limits on number and size, logs | It does not know whether an allowed answer is wrong |
| **Operations** | Does the daily work: people look, decide, react | Check against the source, weekly count, alert with a receiver, the switch, the old way as a reserve | People get tired, go on holiday, and get used to things |

An easy way to sort a control is to ask: what would be missing if it failed? A signature or a decision: governance. A refusal by a program: security. An action by a person on a certain day: operations.

Many good controls need two sides. "The tool may only mark" is a decision (governance) and a setting (security). Without the setting, the decision is only a wish. Without the decision, the next administrator may change the setting.

In a large organisation, three different teams hold these sides, and somebody has to bring them to one table. That is a good job for a GRC analyst.

## 3. From the risk to the control

Begin with what can go wrong. For NoticeFinch, four lines are enough. Zeina takes them from the assessment and the threat model, which you know from Session 5 and Session 6.

| No. | Risk |
|---|---|
| K1 | The supplier or a thief gets the equipment list and learns which old versions Rimal runs |
| K2 | The tool marks an important notice "not relevant", and nobody sees it |
| K3 | A criminal sends a false notice in the name of a maker, with a link to a harmful "update". The tool marks it as urgent, and somebody installs it |
| K4 | The supplier changes the model, and the results change with it |

Now ask three questions of each risk. They come from daily security work and need no AI:

1. **What makes it less likely, or smaller?**
2. **How do we notice it?**
3. **What do we do then?**

**Before you read on:** take K3, the false notice. Find one answer to each question. It is allowed to use controls that Rimal would need without any AI.

Zeina's answers for K3:

- *Less likely, smaller:* The tool only receives notices from a fixed list of addresses, and the mail system checks that the mail really comes from the sender's domain. Technicians get updates only from the maker's own site, which they open themselves, and never through a link in a notice.
- *Notice:* Fadi sees a notice about a product with a strange sender or a link to an unknown address, and reports it.
- *Then:* Nobody installs anything. If somebody has already done so, the normal incident process begins.

The strongest line here has nothing to do with the model: updates come from the maker's own site. It works even if the tool is completely fooled. This is the rule from Session 6: a control must work even when the model does the wrong thing. Look for such lines first.

Here is the whole table in short form. The letters show the side, and the names show who does the work.

| Risk | Less likely, smaller | Notice | Then |
|---|---|---|---|
| K1 list gets out | Contract: no training, deletion (G). List without places and addresses (S). Own account for each user, with a second factor (S) | Alert for a sign-in from an unknown place (O, Zeina) | End accounts and open sessions, ask the supplier, tell the director (O, Zeina) |
| K2 notice missed | Fadi reads first during the pilot (O, Fadi) | Friday count of what only one of them found (O, Fadi) | Stop rule (O, Fadi) |
| K3 false notice | Fixed list of senders (S). Updates only from the maker's own site (O, Fadi) | Report button for strange notices (O, Fadi) | Nobody installs; incident process (O, Zeina) |
| K4 change of model | Contract: notice before a change (G) | A set of 40 old notices is run again after each change (O, Fadi) | The tool stays off until the result is as before (O, Zeina) |

You see at once that operations carries a lot. That is normal for a small tool in a small company. But Zeina counts the names behind the O's: Fadi stands in six of ten places. If he is ill, half of the set is ill too. So Joanna learns the Friday count and the switch.

## 4. Is this a good control?

Four questions sort strong lines from decoration:

| Question | Weak | Strong |
|---|---|---|
| **Which risk does it answer?** | "Encryption, because it is best practice" | "Second factor, for K1: a stolen password alone does not open the list" |
| **Does it work when the model is wrong?** | "The prompt says: never miss a notice" | "Fadi reads first" |
| **Who does it, and can they?** | "The team checks regularly" | "Joanna, on Fridays, 20 minutes" |
| **How can another person see it?** | "We are careful" | "The two lists of each Friday are in the folder" |

The third question is about the right as well as the time. A person who should stop a tool needs the switch, the permission to use it, and a chief who will not complain afterwards.

The fourth prepares the audit. In Session 9 you learned to ask whether a record shows a wish, a thing or a result. When you write a control, choose its record at once. It costs one line now. In a year it cannot be made any more.

Written out in full, one line of Zeina's set looks like this:

```text
Risk      K1, the equipment list gets out
Control   own account for each user, with a second factor
Side      security, with the decision in the approval of 9 September
Who       Zeina Habib, before 27 September
Proof     a sign-in with the password alone is refused; the test and its date are
          in the folder
Remains   somebody who gets both the password and the second factor
```

It takes a few minutes to write. A new colleague can read it, repeat the test and see what the control does not do. A line that you cannot fill in shows you where to ask.

### Too many

Each control has a price. It takes time, it slows people down, and if nobody follows one control, people take the others less seriously. Take a control out if

- it answers no risk on your list,
- another one does the same job better, or
- nobody can name the person who will do it.

"All staff do an AI training" goes out of this set. For this tool, two people need half an hour on the marks, the switch and false notices.

## 5. The whole set

Single lines can all be good, and the set can still have a hole. Look at it from above with five questions:

1. **Does each risk have at least one line that makes it less likely or smaller, and one that notices it?** With a contract line alone, you depend on a promise.
2. **Does one person or one part carry too much?** Think of holidays, and of the tool's own supplier.
3. **Does a line depend on another?** The Friday count needs Fadi's list from before. If he forgets to save it, two controls fail together.
4. **What must be there before the first real case?** Mark these lines. The others get a date.
5. **What remains?** Write it down, with the name of the person who accepts it.

**Before you read on:** Zeina wants to start on 27 September. Which of these can wait until October, and which cannot?

> a. The supplier signs that it will not train on Rimal's list
> b. The report button for strange notices
> c. The tool can only mark
> d. The set of 40 old notices for the test after a change

**a** and **c** cannot wait. Data that has been given away does not come back, and a right that is there can be used on the first day. **b** can wait for a week if Fadi and Joanna know whom to call in the meantime. **d** can wait too, as long as the supplier has signed that no change comes in the six weeks. Otherwise it belongs at the start.

The reason is simple: what cannot be taken back must be ready first.

At Rimal, this remains: a new kind of notice that both Fadi and the tool overlook. Zeina writes: "Not solved. In the old way it is the same. Accepted by Imad Farra, 23 September 2027."

## Worked example

### Task

Zeina wants a second view. She asks the office assistant, which is approved for Internal data at Rimal, for a short control set for K2, the missed notice.

### Input

She enters the text of K2, the fact that two people work on the pilot, and this request: "Suggest five controls. For each one say who does it and how another person can see it."

### Answer

```text
1 Instruct NoticeFinch to mark a notice when in doubt. Zeina. Visible in the prompt.
2 The supplier guarantees 99 per cent accuracy. Supplier. Visible in the contract.
3 A second AI tool checks the first. IT team. Visible in its report.
4 Someone reads ten unmarked notices each week and notes the result. Joanna. List in the folder.
5 A monthly AI risk committee discusses the results. Management. Minutes.
```

### Check

| No. | Judgement |
|---|---|
| 1 | Useful, because more marks mean fewer misses. But it is an instruction to the model. It cannot be the only line, and it costs reading time |
| 2 | Nobody has offered this. A promise also does not show a single miss. And accuracy hides misses, as in Lesson S10-L02 |
| 3 | A new tool with the same list brings K1 a second time. Two tools can also miss the same notice |
| 4 | Strong. It looks exactly where nobody looks: at the unmarked ones. It has a name, a day and a record. It also goes on after the pilot, when Fadi no longer reads everything |
| 5 | Three people run this tool. The Friday count does the same job, and sooner |

She also asks what is missing. The answer has nothing about "then". What happens when Joanna finds a missed notice among her ten?

### Decision

Zeina takes number 4 for the time after the pilot, and adds the missing half: "If one of the ten concerns us, she opens a ticket at once, and we read all the unmarked notices of that week." She takes number 1 as a small help and writes behind it "not counted as a control". She refuses 2, 3 and 5, each with half a sentence in the record, because the same ideas will come back.

The final set fits on one page. Each line has a risk, a name and a record. The lines for what cannot be taken back are ready before 27 September.

## Knowledge check

1. A company's set for an AI writing tool has these three lines: a policy, a contract with the supplier, and an approval by the head of the department. What is missing?

Answer: All three are governance. No program enforces anything, and no person looks at the results. Ask for one line that refuses something, such as a sign-in or a block on certain files, and one that is done on a certain day, such as a weekly look at a sample.

2. A security engineer says: "Every action of the AI agent is logged. So we are safe." What do you answer?

Answer: A log makes nothing less likely. It helps to notice and to find out later, if somebody reads it or an alert goes to a person who can react. Ask who reads it, how quickly, what they may do, and which control makes the harmful action less likely in the first place.

3. Two controls answer the same risk: a person approves each payment, and the tool cannot pay more than 500 dirhams. Is one of them unnecessary?

Answer: Not by itself. They fail in different ways. The person can be tired and click too quickly, and the limit does not see whether a small payment is wrong. If the harm of one mistake is large, two different lines are worth their price.

## Key terms

- **Control set** — The group of controls that are chosen for one use, so that together they answer its main risks.

## Summary

- Begin with the risks. A control that answers none of them can go.
- Governance decides, security enforces, operations does the daily work. A good set has all three.
- Ask three questions of each risk: what makes it less likely or smaller, how do we notice it, what do we do then?
- What cannot be taken back must be ready before the first real case. Write down what remains, and who accepts it.
- **At work this week:** take the controls of one system and write behind each of them the name of the person who does it. Look at the lines without a name first.

## References

- *Artificial Intelligence Risk Management Framework (AI RMF 1.0)*, NIST AI 100-1, MANAGE 1 and MANAGE 2, National Institute of Standards and Technology, January 2023: https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf
