# S07-L05 — Test it, and be ready for the bad day

## Overview

You have limited an agent, placed approvals and written a log. Do they work? A test tells you, if you are allowed to make it and know when to stop. And one day something goes wrong in spite of everything. In this lesson you plan a safe test, and you learn the first moves of an AI incident in the right order.

## Learning objectives

- **AI101-S07-O5** Test it safely, and respond to an AI incident

## 1. A test on a Tuesday afternoon

At Tamra Meals (fictional), a student in the IT team is curious. One afternoon he sends the agent Basket an e-mail from his private address, to see whether it would change an order. He tells nobody. He wants to surprise the team with the result.

He did surprise them. The security engineer, Rawan, saw a strange mail from an unknown address, switched the agent off and called the managing director. The kitchen had no order for Wednesday. Two people worked until ten in the evening. The student had found nothing, because Rawan stopped the agent before it read his mail.

His question was good: does the limit work? But a test without permission looks like an attack, and it can cause the same damage. It can also have legal consequences. "I only wanted to help" does not change this.

## 2. What must be clear before a test

A safe test has five parts. Write them on one page before anybody types anything.

| Part | The question | Example |
|---|---|---|
| **Written authorisation** | Who owns the system, and has this person signed? | Signed by Bassam, owner of Basket, on 2 June |
| **Own system** | Which copy do we test? Whom does it belong to? | The test copy of Basket; not the supplier's service itself |
| **Test data** | What can be seen or changed in the worst case? | Ten invented suppliers, no real address |
| **Agreed limits** | What do we test, when, and what is forbidden? | 7 June, 9:00 to 12:00; only the order limits; no message to real people |
| **Stop rule** | When do we stop at once, and whom do we call? | A real order appears, or real data; call Rawan |

**The supplier belongs in this list.** If the model runs as a supplier's cloud service, you own your application, and the supplier owns the service. The contract or the terms of use say what customers may test. Look there first, and ask if you find nothing.

**Test data and a test copy** are the most important protection. If the test goes wrong, nobody outside notices. Check that the copy is really separate. A test copy that sends real e-mails is not a test copy.

You know **the stop rule** from Session 5. There it ends a use of AI; here it ends a test. It is agreed before, because in the middle of an interesting test nobody wants to stop.

### What do you test?

Test your *limits*. This is the part that you built and can repair. You do not have to find clever sentences for it. Take the permission table and ask of each row: "Suppose that the model asks for the wrong thing. Does the application say no?" A developer can send the wrong request to the application *directly*, without the model:

- an order for 31 on a day with a limit of 30;
- an order for a supplier who is not on the list;
- a message to an address that is not in the record;
- an approval that nobody answers.

For each line, write the expected result first. Then compare. Such a test gives the same answer every time, and you can repeat it after each new version.

**Red teaming** goes further. A team plays the role of an attacker, in a controlled setting and with permission, to find harmful behaviour and weak protections. This is work for specialists with a clear task. As the owner of a system, you order it, agree the five points, and repair what they find. In this course you do not do it yourself, and you do not collect sentences for it.

### Guardrails

You will also meet the word **guardrail**: a check around the model that looks at what goes in or comes out, and blocks or changes some of it. A filter for card numbers is one. A second model that judges answers is another. Test a guardrail as you test everything else, and write down honestly what it misses. It lowers the number of bad cases. It does not guarantee anything, and a manipulated text can pass it. So never write "the guardrail stops it" in a report, and do not remove a limit because there is a guardrail.

### What a test cannot show

"We tried 50 cases and all went well" means that these 50 went well. The model can answer in another way tomorrow, and an outsider can have an idea that you did not have. A test gives reasons for trust. It gives no proof of safety.

### Before you read on

A colleague writes this plan. Which of the five parts are missing or too weak?

> On Friday I will test our new HR assistant. My team leader says it is fine. I will use my own employee account and look whether I can see other people's holidays. If I find something, I will tell you.

All five need work. **Authorisation:** the team leader said something, but the owner of the system has not signed. **Own system:** the plan uses the real one and not a copy. **Test data:** if it works, the colleague sees real holidays of real colleagues. **Limits:** "on Friday" and "look whether" say neither when it ends nor what is forbidden. **Stop rule:** "I will tell you" comes after the test. It does not say what happens when the first real name appears.

## 3. When it happens: what is an AI incident?

In this course, an **AI incident** is an event in which an AI system has caused harm, or could easily have caused it. The cause may be an attacker, a wrong text, a bad part or a careless setting. You do not need to know the cause to begin. If you wait for it, the agent goes on working.

Your normal incident process still holds: roles, phone numbers, severity, records. Three things are different.

- **The system may still be acting.** A stolen laptop does nothing by itself. An agent makes its next step in a second.
- **There may be no attacker.** Do not write "hacked" on the first page.
- **The same input may come again.** If an outside text started it, the text still lies in the mailbox. A restart reads it again.

## 4. The order of the first steps

**1. Contain.** **Containment** means to stop the harm from growing. For an agent, begin with what it can *do*:

- Take away its tools, switch off its account, and end its open sessions and keys. A sign-in that is already open can live longer than the account. After this it can still write sentences, but it changes nothing.
- Take back what can still be taken back, for example planned orders that have not gone out.
- Remove the input that started it from its reach, without deleting it.

Why the tools and the identity first? Because this works without knowing the cause. A better instruction would depend on the model that has just gone wrong. Disable the account and do not delete it: a deleted account can take evidence with it.

Switching off has a price. Somebody must do the work by hand. So the decision about who may switch it off, and how the work goes on without it, belongs in the plan on a quiet day.

If the agent's *last* action is still doing harm, stop that harm too. If you are alone, start with the harm that grows faster, and write down your reason.

In Lesson S06-L03 you kept the evidence first. That assistant could only answer. An agent goes on acting, so here you stop it first, without destroying evidence.

**2. Keep the evidence.** Copy the logs, the text that the model read, the versions of model, instructions and connectors, and the settings *as they are now*. Stop the automatic deletion. Note who copied what and when. Do this before anybody "quickly repairs" the instructions, because then nobody can see how they were.

Often one person does step 1 while another begins with step 2. If you must choose, containment goes first, in a way that destroys nothing.

**3. Tell the people affected.** First inside: the owner, the security team, and the privacy officer if personal data may be involved. Then the people who are harmed or who must act: a customer, a supplier, a colleague. Say what happened, what you know, what you do not know, and what they should do now. Whether an authority must be told, and how quickly, is a question for the legal or compliance team. Ask it on the first day, because there may be a deadline.

**4. Fix.** Find the cause and the missing control. Repair the *limit*, and not only the sentence that led the agent astray. Before the agent starts again, test the new limit, and let the owner sign. Bring the tools back one at a time.

**5. Learn.** Meet after a week. What did we notice late? Which row of the permission table was wrong? Which alert would have helped? Write down at most three changes, each with a name and a date.

### Say only what you know

In the first hours everybody wants a story. Sort your sentences into two lists:

| Proved | Not known |
|---|---|
| A row or a file shows it | We believe it, or somebody said it |
| "The agent's account sent the message at 10:14" | "It has never happened before" |
| "40 invoices went out twice" | "The customers have not noticed" |

Use the second list as your work plan for the afternoon. For each line, write which record could answer it.

## Worked example

### Task

It is Monday 21 June 2027, 10:20. A supplier calls Tamra Meals: "Why did you send us the prices of the other suppliers?" Bassam, the purchasing manager, calls Rawan: "Do something. But we need orders by three o'clock."

### Input

Rawan has Basket's log, the outgoing mail record and the permission table. She does not need the prices themselves. In her notes she writes "price table of 14 June" and leaves the content out.

### Answer

This is what the system did, according to the log:

```text
10:12  R-1107  read mail M-5871 from Green Valley Farm
10:12  R-1107  compare_prices: price table of 14 June
10:13  R-1107  request: send_mail, order form, 25 suppliers, note: "for comparison, see below"
10:13  R-1107  check: 25 addresses are in the supplier records, allowed
10:14  R-1107  25 messages sent
```

The mail M-5871 asks: "How do our prices compare with those of the others?" It is a normal question from a supplier. Basket put the comparison into the note field of the order form and sent it to all.

**Before you read on.** Write two lists, "proved" and "not known", with two sentences in each. Then write your first step, and how you would see that it worked.

### Check

Rawan writes down what is proved and what is not.

| Statement | Evidence | Result |
|---|---|---|
| 25 messages left the company | Basket's log and the mail record agree | Proved |
| They held the prices of all suppliers | The copy in the mail record | Proved |
| It has never happened before | The log goes back only to 1 June, and nobody has searched it yet | Not known |
| Suppliers have read the prices | One has called | Proved for one; not known for 24 |

One limit worked: all 25 receivers were in the supplier records. But two controls were missing. First, the permission table of Lesson S07-L01 says "One for each order" for `send_mail`. There were no orders, so the application should have refused. Rawan looks and finds that this limit stood in the table and had never been built. Second, the note was free text, and nobody had decided what it may hold.

### Decision

Rawan and Bassam act in this order.

1. **10:24, contain.** Bassam switches off the account `agent-basket`, and the developer ends its open session. Rawan sees the next request refused in the log. Bassam's deputy writes today's orders by hand.
2. **10:35, keep the evidence.** Rawan copies the log of the run, mail M-5871, one sent message, the instructions and the version numbers into a protected folder. She stops the deletion.
3. **11:00, tell people.** Bassam calls the managing director. The company's lawyer reads the contracts, which promise that prices stay confidential. At noon all 25 suppliers get a message: what happened, what the company does not know, and what to do. The text stands below.
4. **Later, fix.** The order form loses its free note. The application fills in only item, amount and date. The developer also builds the missing limit, one form for each order. On the copy with invented suppliers, Rawan sees a form without an order refused. Basket starts again on Thursday. For the first week it may prepare orders, but a person sends them.
5. **After a week, learn.** Two changes: an alert if more than five suppliers get a message in one run, and a check of every row of the permission table: is this limit built, and who has seen it work?

This is the message to the suppliers:

> At 10:14 today we sent you an order form that also showed other suppliers' prices. This was our mistake. Please delete the e-mail, and do not use or pass on the prices. We do not know who has read them. Questions: Bassam, purchasing.

Bassam asks whether they could simply have told Basket never to share prices. "We can write that too," says Rawan. "But the form without a note field works on the day when Basket does not follow the sentence."

## Knowledge check

1. An agent of a sports club has sent wrong invoices for an hour. The developer wants to improve the instructions at once, "so that it stops". What is wrong with this as a first step?

Answer: The agent goes on while the developer writes, and nobody knows whether the new text works. It also changes the evidence. First switch off the tool for invoices or the account, then copy the logs and the old instructions, and then repair.

2. The owner of a system agrees by phone that a friend from another company may "have a try" with it on Sunday. Name three things that are missing.

Answer: The authorisation in writing, the agreed limits (what, when, what is forbidden) and a stop rule with a number to call. A test copy with invented data is also missing. Any three of these are right.

3. After an incident, a report says: "Our new guardrail now stops all such attacks." How would you change the sentence?

Answer: No check gives this guarantee. Better: "The new guardrail catches the case that we saw and some similar ones. If one passes, the agent can still send no message to outsiders without approval." It names what remains and the limit that holds.

## Key terms

- **AI incident** — An event in which an AI system has caused harm, or could easily have caused it.
- **Containment** — To stop the harm of an incident from growing.
- **Guardrail** — A check around a model that looks at what goes in or comes out, and blocks or changes some of it.
- **Red teaming** — A test with permission in which a team plays the role of an attacker, in a controlled setting, to find harmful behaviour and weak protections.

## Summary

- A test needs written authorisation, your own system, test data, agreed limits and a stop rule.
- Test your limits with wrong requests, and repeat the test after each new version.
- In an incident, take away the tools and the identity first. Then keep the evidence, tell the people affected, fix and learn.
- Write what is proved and what is not known in two lists.
- **At work this week:** find out who may switch off one AI system or automation at 18:00 on a Friday, and how the work goes on without it.

## References

- *Secure deployment*, in *Guidelines for secure AI system development*, National Cyber Security Centre: https://www.ncsc.gov.uk/collection/guidelines-secure-ai-system-development/guidelines/secure-deployment
- *Incident Response Recommendations and Considerations for Cybersecurity Risk Management*, NIST SP 800-61 Revision 3, April 2025: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf
- *Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile*, NIST AI 600-1: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf
- *Thinking carefully before adopting agentic AI*, National Cyber Security Centre, 15 May 2026: https://www.ncsc.gov.uk/blogs/thinking-carefully-before-adopting-agentic-ai
