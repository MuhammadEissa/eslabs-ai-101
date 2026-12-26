# S07-L04 — A log that can answer

## Overview

Something strange happened yesterday, and an AI system was part of it. Can you say what it did, and for whom? Can you say what it had read, and who allowed it? In this lesson you decide what an AI system must record, which events must wake somebody up, who reads the rest, and how you do all this without collecting people's private stories.

## Learning objectives

- **AI101-S07-O4** Log and monitor an AI system

## 1. A log with one word

One morning 200 kg of fish arrive at Tamra Meals (fictional), and nobody remembers an order. Rawan, the security engineer, opens the log of the agent Basket:

```text
2027-05-17 14:02  agent run started
2027-05-17 14:03  order created
2027-05-17 14:03  agent run finished: success
```

"Success" is the only judgement in it. Rawan cannot see who started the run, which price list was read, what the model asked for, or which rule let the order through. The log says that the program worked. It does not say what it did.

**Logging** means that a system writes down what happens, at the time when it happens. **Monitoring** means that somebody, or a program, looks at it and reacts. You need both. A perfect log that nobody reads helps you only after the damage.

The NCSC gives a useful way to start with any log: begin with the questions that you will be asked in an incident. What has happened? What is the impact? What should we do next?

## 2. What to record

For an AI system, turn these questions into fields. One row for each step.

| Field | The question it answers | Example |
|---|---|---|
| Time, with the time zone | When, and in which order? | 2027-05-17 14:03:10, GST |
| Run number | Which steps belong together? | R-0931 |
| Who or what started it | A person, a timer, or a message from outside? | Timer; price list from an outside address |
| Identity used | With whose rights? | `agent-basket` |
| Version | Which model, instructions and connectors? | Model 4.2, instructions of 3 May |
| What the model read | Which text could have shaped the step? | Mail M-5512 |
| Tool request, with values | What did the model ask for? | `create_order`, fish, 200 kg |
| Answer of the check | What did the application or a person decide, and why? | Allowed: below 3,000 dirhams |
| Result | What did really happen? | Order 7741 created |

Three of these are forgotten most often.

**What the model read.** Without it, you see the wrong order and cannot find the reason. You do not have to store the full text. The number of the mail or the document is often enough, if the original still exists.

**The requests that were refused.** Many systems record only what worked. But a refused request is an early sign. If an agent asks for the same forbidden tool five times, something is leading it there. The NCSC says this about prompt injection: a system that notices failed tool calls may see an attack at an earlier stage.

**The version.** You know from Lesson S07-L03 that a model can change behind its name. "It was right last week" only makes sense if you know what ran last week.

### Say what was done, and by whom

In Lesson S06-L02 you learned that the assistant's sentence is no proof of an action. The same is true for an agent's own summary: "I have checked the stock and ordered fish." Let the *application* write the log, with the real values, and never the model. The best evidence is a second record from the other system. If the order system also shows order 7741 at 14:03 from `agent-basket`, two independent records say the same.

Protect the log from the agent as well. An agent that may delete or change files must not reach its own log. Send a copy to a place where it has no rights.

### Before you read on

Here is a better log of another run. Several fields from the table are missing. Find **two** that you would need to explain the last line to Bassam, the purchasing manager.

```text
time (GST)            run     identity       step
2027-05-18 14:02:40   R-0940  agent-basket   read mail M-5530 from Hazelbrook Grains
2027-05-18 14:03:05   R-0940  agent-basket   request: create_order, rice, 900 kg
2027-05-18 14:03:06   R-0940  agent-basket   order 7752 created
```

The most important one is the **answer of the check**: nobody can see whether a rule or a person allowed 900 kg. The **version** is missing as well, and so is **who or what started it**: the mail was read, but we do not see whether a timer or a person started the run. Any two of these three are right. Three things are there and useful: the run number, the mail and the values.

## 3. What should raise an alarm

An **alert** is a message that asks a person to look now. In security work, too many alerts are as bad as none. For an AI system, start with a few that are linked to your permission table. Each limit in the table gives you one.

| Alert | Why it matters | First look |
|---|---|---|
| An action from the field "large harm, hard to take back" | Rare by design, so each one is worth a look | Who asked, who approved? |
| A refused request, several times in one run | The agent is trying something outside its job | What did it read just before? |
| A tool, a receiver or a data source for the first time | New behaviour, good or bad | Was there a change yesterday? |
| A limit was reached | Something runs in a circle, or the work has grown | Stop first, then look |
| The agent's account is used from another place or by another program | The identity may be stolen | Block the account |
| A complaint about the system | People often see a problem before a program does | Which person gets it, and how soon? |

The third line is worth the most when you start. You need no knowledge of attacks for it. You only need a list of what is normal, and the permission table is this list.

Write three more things beside each alert: who gets it, how quickly this person must look, and what they may do. Do not send a night alert to somebody who may not switch anything off.

### When there is no alarm

Some problems never cross a line. The answers get a little worse every week. The agent asks a person more and more often, or less and less. For these, somebody looks at a few numbers once a week: runs, refused requests, approvals and refusals, average answer time for approvals, complaints. A slow change shows only when you compare with last month.

## 4. Who reads it

A policy often says "The logs are checked regularly." By whom? Name three roles, even if the same person has two of them.

- **The owner of the agent** reads the weekly numbers and a small sample. The owner knows what normal work looks like.
- **The security team** gets the alerts, and can see the log during an incident without asking for permission first.
- **A second person** can check the owner. If only the owner reads the log, nobody notices the owner's own mistakes.

Ask how much the agent can do between two readings. Let a program watch for the few dangerous actions, and let a person read the log for the slow questions.

Try it, too. Once a quarter, ask a colleague to answer one simple question from the log alone: "What did the agent do on Tuesday at 14:00, and why?" If this takes more than half an hour, you have found a gap on a quiet day.

## 5. Privacy: record the step, not the whole conversation

People write things to an AI system that they would not write into a form. "I need a day off, my son is in hospital." If you store every word for ever, your security log becomes the most sensitive collection in the organisation.

Lesson S06-L03 gave you the basic rules: named readers, a day for deletion, the class of the most sensitive content. For an agent you can do more, because you can choose what goes in.

1. **Separate the two kinds of record.** The *action log* holds steps, values, versions and results. The security team needs it every day. The *full text* of prompts and answers goes to a second place, with fewer readers and a shorter life. The run number connects them.
2. **Leave out what you will never need.** Passwords and keys never go into a log. A card number can be cut to its last four digits.
3. **Open the full text only for a reason.** Whoever opens it writes down the case number. So you can see later who read it, and why.
4. **Tell people.** Users should know that their messages are recorded, for what, how long and who can read them. A short sentence beside the input field is better than page 14 of a policy.
5. **Use it only for what you said.** A log for security is not a tool to compare how hard employees work. If you want this, it is a new purpose with new questions, and it goes to the people who are responsible for privacy.

How long is long enough? There is no single number. Two needs pull in opposite directions: an investigation wants a long time, privacy a short one. Choose a period for each of the two records and write down the reason. Laws may also set a time. Ask your legal or compliance team, and do not guess.

And if an incident happens, stop the automatic deletion for the rows that belong to it. Otherwise your evidence disappears on day 30 while you are still asking questions.

## 6. The plan on one page

A monitoring plan for an AI system needs no more than this:

| Point | Entry |
|---|---|
| What we record | The nine fields; full text in the second store |
| What we do not record | Passwords, keys, full card numbers |
| Alerts | At most six, each with a receiver and a time to react |
| Weekly look | Owner; five numbers and ten rows |
| Readers | By name or role, for each of the two stores |
| Deletion | A number of days for each store, with the reason; stopped during an incident |
| Test | Once a quarter: one question answered from the log alone |

## Case

Sandlark Hotels is a fictional group with three hotels in Fujairah. Its AI agent, Concierge, reads messages from guests and can do three things: send a member of staff to a room, book a table and give a refund of up to 200 dirhams. The project leader describes the monitoring:

> 1. We store every conversation in full, for five years, so that we can improve the service. All 140 employees can search it.
> 2. The log also shows each action that was carried out. If Concierge asks for something that is not allowed, the request is simply dropped, so that the log stays short.
> 3. There are no alerts, because Concierge has made no mistakes so far. The hotel manager gets a report with the number of actions at the end of the month.

In July, a member of staff opens the door of room 312 at 23:40, and a guest wakes up in fear. The employee shows a message from Concierge: "Please bring towels to 312." The guest never asked for towels. In the morning the manager finds one line in the log: "23:36 staff sent to room 312, done." There are also 400 conversations from that evening, and nothing links one of them to this line.

1. Find the weakness in each of the three points, and say what it could cost the hotel or a guest.
2. The manager wants to know why somebody came to room 312. Which fields must the log have, so that this can be answered?
3. Propose two alerts for Concierge. For each one, say who gets it and how quickly they must look.

**This Case is practice. You do not submit it.** Write your own answers before you read on.

### Model answers

**1. The three points.** *Point 1:* the full text is open to 140 people for five years. Guests write about health, family and travel, and nobody needs this for a table. One curious employee is enough for harm. Two stores, few readers and a short time are better. "To improve the service" is a purpose that guests must know about. *Point 2:* the refused requests are missing. If Concierge asks again and again for a refund of 2,000 dirhams, nobody sees it. *Point 3:* "no mistakes so far" only means that nobody has seen one. A monthly number does not show one wrong visit among 900 right ones, and a wrong refund could be repeated for 30 days.

**2. The fields.** The time and the run number; who or what started the run (which message, from which room); what the model read; the request with its values (which room, which member of staff); the answer of the check; the result; the version. A second record helps too, for example the electronic lock of the room. Perhaps another guest wrote from room 321 and the numbers were mixed up. Perhaps somebody typed 312 on purpose. Without a run number that links the action to a conversation, nobody can say.

**3. Two alerts.** Good answers name a person and a time. For example: "Staff are sent to a room between 22:00 and 7:00, and the message did not come from this room: the night manager gets it before anybody goes." And: "A second refund for one room in a day, or a refused refund: the front office looks in the same shift." An alert for each table that is booked would be noise. The first alert is really an approval, because it comes before the action. That is a good idea here: a frightened guest cannot be taken back.

## Knowledge check

1. A log shows: "14:10 agent: I have informed the customer and closed the case." The team calls this proof. What is missing?

Answer: This is the agent's own sentence. The application should record the tool that ran, the receiver and the result, and the mail system should show the message. Only then is it known that a message was sent.

2. A company deletes all AI logs after 14 days for privacy. On day 10 an incident is opened. What must happen today?

Answer: Stop the automatic deletion for the rows of this incident, and keep a protected copy with a few named readers. The rest is deleted as usual. After the case is closed, the copy gets its own date for deletion.

3. An agent sorts letters. The team gets 300 alerts a day, one for each letter from a new sender. What would you change?

Answer: New senders are normal for letters, so this alert says nothing. Keep alerts for what should be rare: a refused request, a new tool or receiver, a limit that was reached. Look at the number of new senders once a week.

## Key terms

- **Alert** — A message that asks a person to look at something now.
- **Logging** — A system writes down what happens at the time when it happens.
- **Monitoring** — A person or a program looks at what a system does, and reacts.

## Summary

- Start with the questions of an incident, and turn them into fields: who started it, what the model read, what it asked for, who allowed it, what really happened.
- Record refused requests and versions. Let the application write the log, and never the model.
- Choose few alerts, and link them to the permission table. Name who gets each one.
- Separate the action log from the full text, with fewer readers and a shorter life for the second.
- **At work this week:** choose one action that an AI tool or an automation carried out. Try to find out from the log who or what started it.

## References

- *Introduction to logging for security purposes*, National Cyber Security Centre: https://www.ncsc.gov.uk/guidance/introduction-logging-security-purposes
- *Prompt injection is not SQL injection (it may be worse)*, National Cyber Security Centre, 8 December 2025: https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection
- *Secure operation and maintenance*, in *Guidelines for secure AI system development*, National Cyber Security Centre: https://www.ncsc.gov.uk/collection/guidelines-secure-ai-system-development/guidelines/secure-operation-maintenance
