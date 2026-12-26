# S09-L01 — A source behind every line

## Overview

An assistant can write a policy page in ten seconds. It reads like something that the bank decided, although nobody decided anything. This lesson shows how to let an assistant draft rules only from sources that somebody approved, and how to find the lines that say more, less or something else.

## Learning objectives

- **AI101-S09-O1** Draft policies and standards from approved sources

## 1. Four rules on one page

Sana Qasim leads the team for governance, risk and compliance (GRC) at Gulf Meridian Bank, a fictional bank in the UAE. On Monday 2 August 2027 she needs a short guide for staff who work from home. The bank has a standard for this. Four of its requirements matter here:

```text
Standard for remote work, version 3, valid from 1 May 2027 (extract)
R1  Staff must use a laptop of the bank for remote work.
R2  Staff must not leave the laptop alone in a public place.
R3  If a laptop is lost, staff must call the IT Service Desk within two hours
    after they notice it.
R4  Staff may print Public documents at home. They must not print others.
```

Sana gives this text to Meridian Assist, the bank's AI assistant, and asks for four friendly rules. This comes back:

```text
1  Work only on your bank laptop. [R1]
2  In a public place, such as a cafe or a train, keep your laptop with you. [R2]
3  Laptop lost? Call the IT Service Desk as soon as possible. [R3]
4  Please do not print anything at home. [R4]
```

**Before you read on:** compare each rule with its requirement. Which rules changed the meaning, and who would notice it first?

Rules 1 and 2 use other words and keep the meaning. Rule 3 is **weaker** than its source. "As soon as possible" may be tomorrow morning, and by then somebody may have used the laptop for a night. Rule 4 is **stricter** than its source. It forbids something that the bank allows. A colleague who prints a published fee list is now breaking a rule that does not exist.

Both errors sound helpful. The first is friendly, and the second is careful. Neither of them looks like a mistake, unless R3 and R4 lie beside the text.

An assistant does not decide to change a rule. It produces likely text, as you learned in Session 3, and "as soon as possible" is a very likely phrase after "lost laptop". Many guides say it. Your standard does not.

## 2. What counts as an approved source

GRC work rests on documents with different jobs. These are the four that you will meet most often:

| Document | Its job | Example |
|---|---|---|
| **Policy** | Says what the organisation wants, and who answers for it | "Remote work must not put the bank's data at risk" |
| **Standard** | Sets requirements that can be checked | "Call the IT Service Desk within two hours" |
| **Procedure** | Describes the steps of a task | "Step 3: lock the lost laptop from the console" |
| **Guide** | Explains and advises | "Tips for working in a cafe" |

Here, a **requirement** is one numbered statement that says what must, should or may happen. The word "standard" has two uses. Inside an organisation, it is a document like the one above. Outside, it is a published document such as ISO/IEC 42001 from Session 5. The course [GRC 101](https://eslabs.academy/courses/grc-101) explains these documents, and how they are written and approved, in Session 3.

One example shows how the words of this session belong together:

| Word | The question | Example |
|---|---|---|
| **Requirement** | What must happen? | "Call the IT Service Desk within two hours" |
| **Control** | What do we do so that it happens? | The desk answers day and night and locks the laptop |
| **Evidence** | How do we know that it happened? | Tickets with the time of the loss and of the call |
| **Risk** | What could go wrong? | A stranger opens the laptop and reads customers' data |

This is the control of Session 6, seen from the rule: what we do so that the rule is followed makes harm less likely or smaller.

A **mapping** connects requirements with controls. A **risk register** is the list of risks. An **auditor** checks all of this and was not part of the work. The next lessons take these words one by one. If you work in a SOC, a security operations centre, you already make evidence: every ticket with a time is evidence.

A draft may rest on any of the four documents, if it is approved. An **approved source** passes four tests:

1. **It has an owner,** and this person or group has released it. A slide from a meeting has not been released.
2. **It is the version that is valid today.** Not the one on your desktop, and not the draft for next year.
3. **It covers your case.** A standard for branches may say nothing about people at home.
4. **It may go into the tool.** Its data class is one for which the tool is approved. At the bank, Meridian Assist is approved for Public and Internal data.

What is not a source? The assistant's own knowledge. Ask it "What does a good remote work standard contain?" and you get a useful list of subjects. You can take this list to a meeting. You cannot put a requirement from it into a bank document, because nobody at the bank has approved it. The same is true for a real standard that the assistant quotes from memory. The number may be invented, the wording may be changed, or the edition may be old. Open the document itself. If it is sold under a licence, ask whether its text may go into an AI tool at all.

## 3. Small words carry the duty

Look again at rule 3. The subject was right, the action was right, and the number was gone. When you check a draft, your eye must go to the small parts.

| Part | Question | A change that is easy to miss |
|---|---|---|
| **Strength** | Must, should or may? | "should" becomes "must", or the other way round |
| **Person** | Who has the duty? | "the owner" becomes "IT" |
| **Number** | How many, how long, how often? | "within two hours" becomes "quickly" |
| **Scope** | For whom, and for which systems? | "Public documents" becomes "documents" |
| **Condition** | When, and unless what? | "after they notice it" is dropped |

The first row deserves more attention than it usually gets. The three words are used with fixed meanings in many technical documents. The engineers who write the standards of the internet explain them in a short text, RFC 2119. "Must" means an "absolute requirement". "Should" means that there may be "valid reasons in particular circumstances to ignore a particular item", but you have to understand and weigh what follows. "May" means that something is truly optional.

Not every author follows this text. Ask how your own organisation uses the words, and then treat them as part of the content.

### Your turn

The Central Bank of the UAE has published a guidance note on the responsible use of AI. Session 5 explained what it is for: it tells licensed financial institutions what the authority expects, in flexible principles. One sentence says:

> "An inventory of all AI models, systems or technologies developed or deployed should be maintained"

An assistant writes for a management paper: "The Central Bank requires every bank to keep a register of its AI systems."

**Before you read on:** name what was changed.

"Should be maintained" became "requires". That turns an expectation in a guidance note into a duty. Perhaps the bank's compliance team treats it as a duty anyway, and that may be a wise decision. But it is their decision, and the paper must not make it in passing. Did you also name "every bank" or "its AI systems"? The scope changed too: the note speaks to licensed financial institutions, and about all AI models, systems or technologies. So quote the sentence word for word, name the note, and ask Compliance what follows for your organisation.

The opposite error is just as common in friendly texts: a "must" becomes "we recommend" or "please try". Then people believe that they have a choice.

## 4. Ask for a draft that you can check

You know the five parts of a request from Session 4. For a draft from sources, three limits do most of the work:

```text
Role: You write for staff of a bank who are not in IT.
Task: Turn the requirements below into short rules for people who work at home.
Context: The text is an extract of our standard for remote work, version 3.
Limits: Use only this text. Keep every must, should and may, every number, every
person and every condition. Add no rule of your own.
If you think that something is missing, list it under "Questions" and not as a rule.
Format: a table with three columns: rule, requirement number, exact words of the
requirement that support the rule.
```

The third column is the useful one. It puts the source beside each line, so that you compare two sentences and do not have to search. It does not replace your look into the document, because a quotation can be changed too. But a changed quotation is easy to find: search for the exact words in the source.

Look also at the line about questions. Without it, a good idea ends up as a rule. With it, a good idea has a place of its own.

### Work in small pieces

Give the assistant one chapter of a standard, and not the whole document with 40 pages. Ten rules can be compared with ten requirements in a quarter of an hour. A draft of 60 rules will be read once from top to bottom, and then somebody will say that it looks fine.

## 5. Check in two directions

**From the draft to the source.** Take each line of the draft and find its requirement. Compare strength, person, number, scope and condition. There are four results:

- **Same meaning.** Keep it.
- **Changed.** Put the meaning of the source back.
- **No source.** Take it out, or mark it as a proposal.
- **Not sure.** Ask the owner of the standard. Two people who read a sentence in different ways have found a problem of the standard, and not one of the draft.

**From the source to the draft.** Then go through the requirements and ask for each one: where is it in the draft? This is how you find what is missing. An assistant that shortens a text has to leave something out, and it does not always say so. Some gaps are fine. A guide for staff does not need the requirement on how IT locks a laptop. But you must have decided that, and not the assistant.

The second direction is skipped more often, because nothing on the page asks for it. So plan this step, for example as a last column in your table.

### New ideas are welcome, in their own place

Sometimes the assistant adds a rule that is really good. "Lock the screen when you leave the table" would make sense in the bank's guide. What do you do with it?

Do not delete it in silence, and do not leave it among the others. Mark it:

> PROPOSAL, no source: Staff must lock the screen when they leave the laptop at home. For the owner of the standard for remote work.

The owner can accept it, change it or refuse it. If they accept it, it goes into the next version of the standard, with a number and a date. After that, it has a source, and your guide can use it.

## 6. Who approves?

The person who has the right to approve, and never the tool. At the bank, rule B4 of the AI policy says that the person who uses the answer is responsible for it. For a policy or a standard, three roles matter:

- **The writer** answers for the comparison with the sources.
- **The people who must live with the rule** say whether it can be done. Give them the draft early.
- **The owner** approves, with a name, a date and a version.

An approval without a check is not worth much. So send the owner the draft **with** its table of sources, and with a list of the points that you changed. An owner who sees "rule 3: two hours, put back from R3" can decide in a minute.

## Worked example

### Task

Ziad Harb, who leads a shift in the bank's SOC, wants a card for the branches: what to do with a suspicious e-mail. On Tuesday 3 August 2027 he asks Sana for five lines that fit beside a screen. The source is the bank's standard for reporting security events, version 2.

### Input

Sana takes only the chapter for staff, which is Internal. It names no system and no person. She leaves out the chapter for the SOC, because it holds the steps of an investigation, and the card does not need them. Her request is the one from section 4, with another reader: "colleagues at a bank counter, with a customer in front of them."

### Answer

```text
1  Report a suspicious e-mail with the report button. [E1: "must report ... with the
   report button"]
2  Do it on the same day. [E2: "before they answer it or open anything in it"]
3  Do not delete the e-mail. [E3: "must not delete it until the SOC has answered"]
4  If you clicked on a link, disconnect your computer from the network. [E4: "must
   call the SOC at once"]
5  You will get an answer within four hours. [E5: "The SOC answers within four
   working hours"]
```

**Before you read on:** compare rules 2 and 3 with the words behind them.

### Check

Sana compares each rule with the words behind it and then opens the standard, where all five quotations stand as shown.

| Rule | Requirement | Result |
|---|---|---|
| 1 | E1: must report with the button | Same meaning |
| 2 | E2: before they answer or open anything | Changed: "on the same day" is later, and too late for a person who has opened the file |
| 3 | E3: not until the SOC has answered | Changed: the condition is missing, so people would keep the e-mail for ever |
| 4 | E4: call the SOC at once | No source for the network. The requirement is a call |
| 5 | E5: four working hours | Changed: "working" is missing, and an e-mail on Friday evening gets no answer in the night |

In the other direction she finds one gap. E6 says that staff must also report an e-mail when they are not sure. The card does not say this, and it is the sentence that a person at a counter needs most.

### Decision

Only one rule of five could stay as it was. Sana corrects four and adds E6. The idea about the network is sent to Ziad as a proposal. He says no: the SOC can isolate a computer from its own console, and it wants to choose the moment. The caller gets the right instruction on the telephone. The owner of the standard approves the card on 5 August. The record says: "Drafted with Meridian Assist from chapter 2 of the standard, version 2; all rules compared in both directions; four corrected, one added, one proposal refused."

The quotations in the answer were correct, and the rules beside them were not. The third column made that visible in five minutes.

## Knowledge check

1. A draft says: "HR must delete application letters after six months (HR standard, 4.2)." Requirement 4.2 says: "HR must delete application letters and test results six months after the position is filled." Name two changes.

Answer: The test results are missing, so the scope is smaller. And the draft does not say when the six months begin.

2. The assistant adds a sensible rule that is not in any of your sources. A colleague says: "Leave it in, it can only help." What do you do?

Answer: Mark it as a proposal without a source and send it to the owner of the standard. If it stays among the approved rules, staff have to follow something that nobody decided, and an auditor will ask where it comes from.

3. You compared every line of a draft with its requirement, and all of them are right. What is still open?

Answer: The other direction. Go through the requirements and look for each one in the draft. A requirement that was left out does not show in a check that starts from the draft.

## Key terms

- **Approved source** — A document that its owner has released, in the version that is valid today, that covers the case and may go into the tool.
- **Auditor** — A person who checks work against its requirements and was not part of that work.
- **Evidence** — Information that shows whether a statement is true, for example a log, a table or the text of a rule.
- **Requirement** — One numbered statement of a standard or another source that says what must, should or may happen.
- **Standard (inside an organisation)** — A document that sets requirements which can be checked.

## Summary

- An assistant may draft from approved sources. Its own knowledge is no source for a rule.
- Check strength, person, number, scope and condition. Weaker and stricter are both wrong.
- Ask for the exact words of the source beside each rule, and compare them.
- Check in two directions: from the draft to the source, and from the source to the draft.
- **At work this week:** take one guide that your team uses, choose three of its rules, and look for the requirement behind each. Note the ones without a source.

## References

- *Key words for use in RFCs to Indicate Requirement Levels* (RFC 2119), March 1997: https://www.rfc-editor.org/rfc/rfc2119.txt
- *Guidance Note on the Consumer Protection and Responsible Adoption and Use of Artificial Intelligence and Machine Learning by Licensed Financial Institutions in the U.A.E.*, Central Bank of the UAE, 2026: https://rulebook.centralbank.ae/en/rulebook/guidance-note-consumer-protection-and-responsible-adoption-and-use-artificial-intelligence
