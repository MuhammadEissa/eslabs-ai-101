# S08-L01 — Which jobs would you hand over?

## Overview

A security team gets an AI assistant, and everybody has a different idea of what it should do. Some ideas could save time every day. One of them could hide an attack. This lesson gives you four questions that separate them, and a clear line between a suggestion and a decision. If you work in governance, risk and compliance (GRC), you will approve such tools and ask for proof. Here you see the work that your rules must fit.

## Learning objectives

- **AI101-S08-O1** Find the SOC tasks where AI helps, and those where it must not decide

## 1. Eight wishes on a whiteboard

It is Monday 5 July 2027 at Gulf Meridian Bank, a fictional bank in Abu Dhabi and Dubai. The bank has a **SOC**, a security operations centre: the team that watches for attacks and reacts to them. Its main tool is a **SIEM**, a system that collects logs from many sources, searches them and raises alerts. After a **trial** in June, a limited test of how well it does its job, the whole team may use TriageAid from today. It is an assistant built on a large language model (LLM). TriageAid reads an alert with its evidence and writes text about it. It cannot change anything.

Ziad Harb leads the shift. He asks his team: "What should it do for us?" After five minutes, eight wishes stand on the whiteboard:

| | Wish |
|---|---|
| A | Say in plain words what a long command line does |
| B | Close alerts that are obviously harmless |
| C | Put 60 reports of the same phishing message into one group |
| D | Tell us when a sign-in comes from a country on our blocked list |
| E | Draft the summary of an incident for the next shift |
| F | Disable an account when an attack is clear |
| G | Suggest the next three questions for an alert |
| H | Tell an employee's manager that the employee broke a rule |

**Before you read on:** sort the wishes into three groups. "Yes, a person checks it", "No, a person must do this", and "We do not need AI for this". Take three minutes, and write one reason for each group.

This is how the team sorted them. A, C, E and G are drafts and suggestions, and a person can check them. B, F and H are decisions with consequences for a customer, a colleague or a system. D is a plain rule: a list and a comparison. The SIEM has done this for years, and it gives the same answer every time.

Perhaps you had B in the first group. Many people do, because "obviously harmless" sounds small. We come back to B in section 4. It is the most important one of the eight.

## 2. Four questions for each job

You can sort the jobs of your own team with four questions. Ask them in this order.

**1. Does a simple rule do it already?** If the answer is a list, a limit or an exact match, use the rule. It is quick, and you can read it. An LLM may give two answers to the same question.

**2. Can I check the result against evidence, and faster than doing the job myself?** A summary of 20 log lines can be laid beside the 20 lines. A sentence such as "this looks like a well-known group of attackers" cannot be checked against the log at all.

**3. What happens if it is wrong and nobody notices?** Think of the quiet case. A clumsy title in a ticket hurts nobody. An attack that was called harmless goes on.

**4. Does it change something?** "Change" means more than you may think. A changed account, a blocked address, a deleted file. But also a closed alert, a lower severity and a message that has left the building. If the answer is yes, a person decides.

Here are the four questions for three of the wishes.

| | A: explain a command line | C: group 60 reports | F: disable an account |
|---|---|---|---|
| A rule does it? | no, each command is different | partly: the same subject and sender | no |
| Can I check it? | yes, part by part | yes, open a few from the group and look at the odd ones | yes, but the time is short |
| Wrong, and nobody notices? | the analyst follows a false idea | a second campaign hides in the group | a colleague cannot work, or a payment stops |
| Does it change something? | no | no | **yes** |
| Result | AI drafts, a person checks | rule first, AI for the rest, a person checks | a person decides |

Notice C. The best answer is often a mixture. A rule groups the messages with the same subject and sender. The assistant helps with the twelve that are worded differently. A person opens the ones that do not fit.

## 3. Where it helps

In August 2026 the cyber security centres of Australia, Canada, New Zealand and the United Kingdom published joint guidance on AI in cyber defence. It names jobs like these: put alerts and logs together into one explanation, reduce searching by hand, and draft incident updates. Responders check such a draft before it goes out. The guidance also asks that output is checked against evidence before anybody acts on it. In daily SOC work, the useful jobs fall into four families.

**Translate.** Turn a command line, an error or a strange log line into words. For a new analyst this is a great help. Here is a command from an alert:

```text
powershell -WindowStyle Hidden -Command "Start-Sleep 10; Invoke-Item $env:TEMP\list.txt"
```

PowerShell is a program that runs commands on Windows. The assistant says: "This starts PowerShell in a hidden window, waits ten **minutes** and opens the file list.txt from the temporary folder." **Before you read on:** which part would you check?

"Start-Sleep 10" means ten seconds. You can look up each word of the line, so this is a good job for an assistant.

**Shorten.** Make ten lines out of two hundred. The result shows you where to look. It does not replace the two hundred lines when somebody has to prove something.

**Suggest.** Name possible reasons and the next questions. "Is there a change record? Has this account used this computer before?" A list like this helps a tired person at four in the morning, because it costs little to ignore a poor idea on it.

**Draft.** Write the first version of a ticket, a search, a summary or a rule description. You will practise this in Lessons S08-L03 and S08-L04.

The four families have two things in common. The evidence is on the table, so a person can check. And nothing changes in the world until a person acts.

### Where it disappoints

Three jobs look suitable and often are not.

- **Counting and calculating over many events.** Let the SIEM count. An LLM produces a likely number, and a likely number can be wrong.
- **Knowing your organisation.** Unless somebody gives it the records, the assistant does not know that your backup server is noisy on Fridays. It may fill the gap with what is usual elsewhere.
- **Naming the attacker.** "This is typical of group X" sounds expert. The evidence in one alert is almost never enough for it.

## 4. Where it must not decide

The bank has written this down. Rule B5 of its AI policy says:

> AI may suggest, never decide, an action that affects a customer, an account or a system.

Two of the notes under the rules matter here. "Account" means a user account and also a customer's bank account. And closing an alert counts as an action, just like lowering its severity.

Why does closing belong here? Nothing breaks when you close an alert. That is exactly the difficulty. Compare the two mistakes that a triage assistant can make:

| | It calls a harmless alert dangerous | It calls a dangerous alert harmless |
|---|---|---|
| What happens next | an analyst looks and finds the reason | nobody looks |
| Who notices | the analyst, within minutes | perhaps nobody, perhaps a customer weeks later |
| Cost | some minutes | the time that the attacker gains |

In Session 2 you met these as the false positive and the false negative. A false alarm usually corrects itself, because it brings a person to the alert. A wrong closing sends the person away. **An assistant that closes alerts removes the very look that would find its mistakes.**

At the bank, these decisions stay with people, unless a tested rule was approved for exactly this case:

- closing an alert, or lowering its severity;
- disabling an account, ending a session, cutting off a computer, blocking an address;
- deleting or changing anything that may be evidence;
- telling a customer, an authority, the press or an employee's manager;
- saying that a named person did something wrong.

For each one, the assistant may prepare the ground. It can list the evidence for and against. It can draft the message to the customer. The name under the decision belongs to a person.

### And the automatic actions that we already have?

Someone in Ziad's team objects. "Our mail filter deletes messages without asking anybody. Our endpoint tool stops programs. Where is the difference?"

It is a good objection. The bank does allow automatic actions. The joint guidance gives a useful test for them: limit them to those that are "narrowly scoped, preapproved and reversible". The mail filter fits. It does one thing, somebody approved the rule after a test, and a message can be brought back for 30 days. "Do what seems right with this alert" fits none of the three.

So the line does not run between people and machines. It runs between a small, tested action that somebody has approved in advance, and a free judgement about a new case.

The bank's policy says it in a further note. A fixed action that a named person has approved in advance, started by a fixed condition, is that person's decision. An AI tool's judgement about a single case never starts an action. So the mail filter may act when a message matches its rule. A suggestion from TriageAid may not start anything until a person has agreed.

## 5. How a suggestion turns into a decision

Suppose that everything is set up correctly. TriageAid suggests, and a person closes. Six weeks later, Ziad looks at the numbers for one analyst: 90 alerts with the suggestion "close", 90 closed, on average 11 seconds for each.

**Before you read on:** who decided about these alerts, the analyst or the tool? What would you ask before you judge the analyst?

On paper it was the analyst. In fact it was probably the tool, because nobody checks an alert against its evidence in 11 seconds. But ask first. Perhaps the 90 alerts were copies of one known false alarm, and the analyst had checked the first one with care. Or perhaps the queue was so long that there was no time for more. Then the problem is the staffing or a noisy rule, and the analyst is only the place where you see it.

In Session 4 you learned the term automation bias: people trust the result of a machine more than the evidence allows. It grows when a tool is usually right. After fifty good notes, the fifty-first gets less attention.

These habits help against this:

- **The person writes the reason.** "Closed: agreed with note" is not a reason. "Closed: change record explains the restart" is one.
- **The tool shows its evidence before its suggestion.** If the first thing on the screen is a green word, the eye stops there.
- **There is no button for closing many alerts at once** on the word of the tool.
- **Somebody checks a sample.** A second analyst reads ten closed alerts a week, chosen by chance, without seeing the note first.
- **"I do not agree" is easy.** If it takes one click to agree and six fields to disagree, people will agree.

## Worked example

### Task

On Wednesday 7 July 2027 Mona Aswad, a SOC analyst, makes a proposal. Every day about 70 employees press the button "Report phishing". Each report creates a ticket. She wants to use TriageAid to sort them, and Ziad wants to know which part of the job it may do.

### Input

Mona writes down the steps of the job as it is today:

```text
1  Open the reported message.
2  Look for other reports of the same message.
3  Judge it: phishing, advertising or harmless.
4  If it is phishing: have it removed from all mailboxes.
5  Answer the employee.
6  Close the ticket.
```

She leaves out all tickets that contain letters from customers. TriageAid is not approved for Customer data.

### Answer

Mona asks TriageAid itself which steps it can take over. It answers: "I can support all six steps and close about 80 per cent of the tickets without human work."

### Check

She does not use the answer. "80 per cent" has no source, and the tool has no function that closes a ticket. So she asks the four questions for each step.

| Step | Rule enough? | Check possible? | Changes something? | Who |
|---|---|---|---|---|
| 1 | no | yes | no | AI marks what is unusual, analyst reads |
| 2 | yes: same sender, subject or link | yes | no | a rule in the ticket system |
| 3 | no | yes | no, but steps 4 to 6 follow from it | AI suggests, analyst judges |
| 4 | no | yes | **yes** | analyst decides |
| 5 | partly | yes | yes, a message goes out | standard text, chosen by the analyst |
| 6 | no | yes | **yes** | analyst |

Step 2 is the surprise. It costs the most time today, and it needs no AI at all.

### Decision

Ziad accepts the table with one addition: a report that TriageAid calls harmless is read by an analyst like all the others. The reason stands in his note: "A wrong 'harmless' ends the search for everybody who got the same message." Mona sets up the rule for step 2 first. She will look at step 3 again after four weeks, with numbers. The record says that TriageAid was asked, that its figure of 80 per cent had no source, and that it was not used.

## Knowledge check

1. A colleague says: "The assistant only lowers the severity from high to low. It does not close anything, so B5 is not touched." What do you answer?

Answer: A lower severity decides who looks at the alert, and when. At the end of a busy night, "low" can mean that nobody looks at all. By the bank's note to B5 it is an action, so a person decides. The assistant may suggest the lower severity and name the row that speaks for it.

2. Which of these two needs an LLM: "warn us when a server has sent no logs for one hour", or "tell us in two sentences what happened in these 40 lines"?

Answer: The second. The first is a clock and a limit, so a rule does it the same way every time. The second asks for text about material that is different each day, and a person can compare the two sentences with the 40 lines.

3. A script restarts a log collector by itself when no logs have arrived for ten minutes. Now somebody proposes that TriageAid should restart it "when this seems useful". Is there a difference at the bank?

Answer: Yes. The script does one small action on a fixed condition, and a responsible person can approve it in advance. A restart can also be repeated without much harm. In the proposal, the assistant judges each case and chooses the moment. By B5 and its note, it may suggest the restart, and a person decides.

## Key terms

- **Automatic action** — A step that a system carries out without asking a person each time; it should be small, approved in advance and easy to undo.
- **SIEM** — A system that collects logs from many sources, searches them and raises alerts.
- **SOC (security operations centre)** — The team that watches an organisation for attacks and reacts to them.
- **Triage** — The first look at an alert: is it harmless, does it need a question, or must somebody act now?

## Summary

- Four questions for each job: does a rule do it, can I check it, what if it is wrong and nobody notices, does it change something?
- AI helps to translate, shorten, suggest and draft, as long as the evidence is on the table.
- Closing an alert is a decision. A wrong closing removes the look that would have found the mistake.
- A suggestion can turn into a decision when people only agree. Reasons, samples and an easy "no" work against it.
- **At work this week:** write down eight jobs of your team and sort them with the four questions. Look for the one that needs only a rule.

## References

- *Opportunities for AI in cyber defence*, joint guidance of the cyber security centres of Australia, Canada, New Zealand and the United Kingdom, August 2026: https://www.ncsc.govt.nz/protect-your-organisation/opportunities-for-ai-in-cyber-defence/
- *Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile* (NIST AI 600-1), National Institute of Standards and Technology: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf
