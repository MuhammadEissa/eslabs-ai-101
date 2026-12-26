# S07-L02 — Where a person must say yes

## Overview

"A human approves everything." It sounds safe, and it can be worth nothing. If a person presses the button 80 times a day, the button checks nothing. In this lesson you decide which actions need a person, what this person must see, and what to do for all the others.

## Learning objectives

- **AI101-S07-O2** Place human approval where it matters

## 1. Eighty times yes

After the review in Lesson S07-L01, the managing director of Tamra Meals, the fictional school-lunch company, is careful with the agent Basket. She decides: "A person approves every step."

On Monday, Bassam, the purchasing manager, gets 80 messages. "Basket wants to read a price list. Approve?" "Basket wants to compare 12 prices. Approve?" "Basket wants to order 60 kg of tomatoes. Approve?" On Tuesday he approves them while he is on the phone. On Thursday one message asks for 3,000 kg of rice. The usual order is 400. He approves this one too. The lorry comes on Friday.

Was Bassam careless? Look at the design first. Nearly all of the 80 daily questions did not matter. Nothing showed him that this one was different.

You met this effect in Session 6. Now it gets a name: **approval fatigue**. A person who is asked too often begins to say yes without looking. OWASP names it as a limit of human confirmation: with a large number of requests, the reviewer's judgement gets worse. We give no figure for "too often", because we have no source for one. Your own log can show it. Look at how long people take before they answer.

So ask for approval only where a mistake would do real harm. For everything else, use the limits of the last lesson and a check afterwards.

## 2. What approval can do, and what it cannot

**Human approval** means that an action waits until a named person has looked at it and said yes. It is a strong control, because it stands outside the model. It also has limits.

- **It does not stop manipulation.** An outside text can still lead the agent to a wrong action. The approval is a chance to notice this before it happens.
- **It depends on what the person sees.** If the message comes from the agent alone, a manipulated agent describes its own action.
- **It depends on the person.** People are tired, polite or in a hurry. They trust a text that sounds sure. OWASP's agentic list has an entry for this, ASI09:2026 Human-Agent Trust Exploitation.
- **It costs time.** At three in the morning perhaps nobody is there.

Because of these limits, approval stands beside the limits of the last lesson. The order is: first remove what is not needed, then set limits in the application, and *then* ask a person about the few actions that remain dangerous.

## 3. Which actions need a person?

Ask two questions about each action:

1. **How bad is it if it is wrong?** Think of money, health, privacy, trust, and of how many people it touches.
2. **Can we take it back?** Completely, quickly and before somebody is harmed.

Together they give four fields.

| | Easy to take back | Hard or impossible to take back |
|---|---|---|
| **Small harm** | The agent does it. The log records it | The agent does it within a tight limit. A person reads a sample |
| **Large harm** | The agent does it in small steps, and a person can stop it. Or a person approves | **A person approves before it happens** |

The bottom right field is where you want people's full attention. Some kinds of action nearly always belong there:

- money leaves the organisation;
- data goes to somebody outside;
- something is deleted;
- access rights are changed;
- a person is affected in health, work or money.

Be careful with "easy to take back". An e-mail to a customer cannot be called back. Access that was open for an hour can be closed, but a file that was read in this hour stays read. A deleted record comes back only if the backup works.

### Before you read on

Four agents of the company each want to do one thing. Put each one into a field, and decide: the agent alone, or a person first?

- **A.** Move the delivery of onions from 6:00 to 7:00. The kitchen starts at 9:00.
- **B.** Send all schools the message "Tomorrow's lunch contains nuts".
- **C.** Sort today's 25 price lists into folders.
- **D.** Order 3,000 kg of rice from a supplier who takes nothing back.

Our answers: **C** is small and easy to take back, so the agent does it. **A** is small too, and a call can change it again until the evening: the agent does it, with a limit such as "never later than 8:00". **B** needs a person. The message goes to outsiders and concerns health, and a wrong one cannot be called back. **D** needs a person, because the amount is large and the supplier takes nothing back. An order of 60 kg from the same supplier would not need one. The *tool* is the same, and the *value* decides.

This last point saves many clicks. Do not ask "Does ordering need approval?" Ask "From which amount?"

## 4. What the person must see

An approval is only as good as its message. Compare two messages for the same order. This is the first one:

```text
Basket: I have found an excellent price for rice. The supplier confirms that the
offer ends today, and I recommend acting now to save 900 dirhams.
[Approve]
```

It is friendly, and it sounds like a good colleague. But every word comes from the agent. The amount is missing. There is time pressure. And there is only one button. Now the second one:

```text
ORDER ABOVE YOUR LIMIT                              from the ordering system
Supplier     Hazelbrook Grains (approved since 2025)
Item         rice, 3,000 kg      usual order: 400 kg
Price        6,900 dirhams       your limit: 3,000 dirhams
Take back    not possible after 18:00 today
Asked for by Basket, because of a price list by e-mail, today 13:10
[Approve]   [Refuse]   [Ask a colleague first]
```

The second message has five qualities. Use them as a checklist.

1. **The exact action.** Item, amount, receiver. It shows what will happen, and no summary of it.
2. **Facts from the business system.** The application writes the message. The agent's own reason may stand below, marked as the agent's.
3. **What is unusual.** "Usual order: 400 kg" catches the eye faster than any warning.
4. **Where the request came from.** A person, a rule, or a text from outside? This is often the most useful line.
5. **A real choice.** A "no" is as easy as a "yes", and there is a way to ask.

In Lesson S06-L04 you saw a confirmation for a *customer*, who knows what they want. Here somebody approves an action for the *organisation*, and perhaps knows nothing about it yet. So this person needs more: the comparison, and the origin.

One more rule: **what was approved is what runs.** If the agent changes the amount after the yes, the approval no longer counts, and the application asks again.

## 5. Who says yes, and what if nobody does?

**The right person.** The person must know enough to say no, and must be allowed to. For an order this is the purchasing manager. For access to a folder it is somebody who answers for the data. "Whoever is on duty" is quick, but this person may only be able to judge whether the message looks tidy.

**Not the same person twice.** If somebody asks for something and also approves it, there is no second look. For large sums or for administrator rights, use two different people. You know this from other areas of security.

**A clear answer for silence.** Decide in advance what happens if nobody answers in an hour. The safe answer is usually: nothing happens, and the request goes to the next person. If you choose "then it is approved", you have no approval at night.

**Not under pressure.** A good approver is allowed to refuse and to take two minutes. If a manager counts how quickly requests are closed, people will close them quickly.

### When there are still too many

Suppose that you have only the important ones, and it is still 50 a day. Then change the work, and leave the person alone:

- raise the threshold for harmless cases, and lower it for unusual ones;
- let the application refuse what is never allowed, without asking anybody;
- collect similar small actions into one list with a sum, for example once in the evening;
- give the agent fewer tasks.

What does not help is a second button that asks "Are you really sure?"

### Is the approval still alive?

Look at the log once a month. How many requests were there, how many were refused, and how long did the answers take? If nobody has refused anything for half a year, there are two explanations. Perhaps the agent is excellent. Or nobody reads the messages. You can find out: take ten approved requests, and ask the approver what they were about. Never plant a false request to catch a colleague without an agreement. That is a test, and Lesson S07-L05 shows how a test is planned.

## 6. After the action

Not every check has to come before. For the small actions, a check *after* is often better, because it costs no waiting time.

- **A sample.** A person reads five of 200 answers every week.
- **A delay.** The order goes out at 18:00 and can be stopped until then.
- **A report of exceptions.** The person sees only what was different from usual.
- **A stop.** A named person can switch the agent off, knows how, and has tried it.

A delay is a very cheap control. Many actions feel urgent only because the software does them at once.

## Worked example

### Task

After the rice delivery, the managing director asks Rawan, the security engineer: "Bassam approved it. So human approval does not work. What do we do now?"

### Input

Rawan uses one week of Basket's log: 400 requests for approval, with the time of the question and of the answer. She has the rule "a person approves every step". She does not need the names of the suppliers, so she leaves them out.

### Answer

This is what the system did. Basket read a price list with "3,000 kg from stock" and copied the number into the order. The application sent the message "Basket wants to order 3,000 kg of rice. Approve?" to Bassam. He answered after four seconds, as he did with most messages that day. The order went out at once.

### Check

Rawan sorts the 400 requests with the four fields of section 3.

| Kind of request | Number | Field | New rule |
|---|---|---|---|
| Read, compare, sort | 290 | Small, easy to take back | No approval |
| Orders up to 3,000 dirhams and up to twice the usual amount | 98 | Small, can be stopped until 18:00 | No approval; one list with a sum at 17:00 |
| Orders above one of these two values | 9 | Large | Bassam approves, with the full message |
| Orders with a supplier who is not on the list | 3 | Never allowed | The application refuses |

She tests the rule on paper with the week that has passed. The rice order would have been one of nine requests, and the message would have shown "usual order: 400 kg".

She also looks at the times. On Monday Bassam took about 20 seconds for an answer, and on Thursday about four. She does not know what he read. She writes only what the log shows: the answers became quicker while the number of requests stayed the same.

### Decision

Rawan writes to the managing director: "The approval was in the wrong place. 80 questions a day are too many for one person, and the message did not say that 400 kg is usual. From Monday, Bassam gets about two requests a day, with the usual amount beside the new one. Small orders wait until 18:00, and he can stop them. A wrong order is still possible. It should then be small, or somebody should have seen the number."

The managing director owns the rule and signs it. Bassam's deputy gets the same rights for his holidays. Rawan records the log week, the table and the date, and plans to look at the answer times again in one month.

## Knowledge check

1. A bank's support agent may change a customer's address. The team wants an employee to approve each of the 600 changes a day. What would you propose?

Answer: Six hundred a day is too many for a careful look. Let the application check what it can: the customer has signed in and confirms the new address. The employee gets only the unusual cases, for example a change just before a new card is sent. A message to the old address gives the customer a way to object.

2. An approval message says: "The agent has checked this payment and considers it safe." Which two things are wrong with it?

Answer: The agent judges its own action, and the facts are missing. The person needs the receiver, the amount and what is unusual, taken from the business system. A sentence that calls it "safe" only invites a yes.

3. "If nobody answers within ten minutes, the action is carried out." When is this acceptable?

Answer: Only for small actions that are easy to take back, and those need no approval at all. For a dangerous action, silence must mean no, and the request goes to another person.

## Key terms

- **Approval fatigue** — The effect that a person who is asked for approval too often begins to say yes without looking.
- **Human approval** — A control in which an action waits until a named person has seen it in full and said yes.

## Summary

- Approval is a chance to notice a wrong action. It does not stop manipulation, and it fails when people are asked too often.
- Ask a person where the harm is large and hard to take back. Let the value decide, and the tool alone does not.
- The message shows the exact action, facts from the business system, what is unusual and where the request came from.
- Silence means no. The approver knows the subject and may refuse.
- **At work this week:** count how many approval requests you got yesterday. For how many of them could you have said no with a reason?

## References

- *OWASP Top 10 for Agentic Applications 2026*, OWASP GenAI Security Project, OWASP Foundation: https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/
- *LLM01:2026 Prompt Injection*, OWASP GenAI Security Project: https://genai.owasp.org/llm2026/llm012026-prompt-injection/
- *LLM03:2026 Excessive Agency*, OWASP GenAI Security Project: https://genai.owasp.org/llm2026/llm032026-excessive-agency/

The title ASI09:2026 is from OWASP and is used under the licence CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). The explanations are written by this course.
