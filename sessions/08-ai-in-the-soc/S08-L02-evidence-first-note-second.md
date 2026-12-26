# S08-L02 — Evidence first, note second

## Overview

The alert is five minutes old, and a tidy note already lies beside it. The note names the country, the address and the probable reason. How much of it do you believe? This lesson gives you an order of work for an alert with an AI note, and three questions for each added fact.

## Learning objectives

- **AI101-S08-O2** Use AI in triage and enrichment, with evidence

## 1. An alert with a friendly note

It is Wednesday 7 July 2027 at Gulf Meridian Bank. Mona Aswad, an analyst in the security operations centre (SOC), opens an alert. The rule behind it reports sign-ins from a country that is new for the account.

```text
Alert     08:52  sign-in from a new country
Row 1     08:47  hr.officer06 signed in to the cloud mailbox from 203.0.113.176.
                 Right password, confirmed on the phone. Country: Turkey.
Row 2            Last 90 days: all sign-ins of this account came from the
                 United Arab Emirates. The last one was at 08:15 today,
                 from the office in Dubai.
```

TriageAid, the bank's assistant for triage notes, has written:

```text
hr.officer06 signed in from Turkey at 08:47. The password was right, and the
sign-in was confirmed on the user's phone. The address belongs to the network
of a hotel. It has a clean reputation: nobody has reported it in the last
twelve months. This looks like normal business travel.
Suggestion: CLOSE
```

**Before you read on:** which sentence of the note do you trust least? Which row speaks against it? Take two minutes.

Row 2 is the important one. At 08:15 this account signed in from the office in Dubai. Thirty-two minutes later it signed in from Turkey. Nobody travels that fast. The country of an address can be wrong, or a private network service can change it, but nothing in the evidence says so. The note does not mention the row at all.

Look at the other sentences too. The hotel and the reputation may both be correct, and they say something about the **address**. They say nothing about who sat at the keyboard. A thief can use the internet of a hotel, and an address that nobody has reported may simply be new to the thief.

The password is probably known to somebody else, so Mona tells the shift lead at once. He decides that the identity team disables the account and ends all its sessions. Then she phones hr.officer06 on the number in the staff directory. The user sits at a desk in Dubai and says: "Yes, a message came up on my phone. I tapped Yes to make it go away."

The note had no false sentence before its conclusion. It was still wrong, because it left out the one row that decides.

## 2. Look first, then read

The order matters. If you read the note first, the note decides what you notice. "Business travel" is in your head, and row 2 becomes a detail that will surely have a reason.

So work in this order:

1. **Read the alert.** What did the rule look for? Say it in your own words.
2. **Read the evidence, row by row.** Look at the time, the account, the computer and the address.
3. **Write your first idea in one line.** "Two countries in 32 minutes. Password probably known." It may be wrong. It only has to be yours.
4. **Now read the note.** Does it see something that you missed? Does it leave out something that you saw?
5. **Check, decide and write the reason.**

Step 3 takes 20 seconds and protects you from automation bias. The four cyber security centres behind the joint guidance of August 2026 say it in their way: verify AI output "against evidence and context before action".

Is there still a gain, if you read the evidence yourself? Often there is. The note can translate a long command, find the older ticket or remind you of a question. Sometimes there is no gain. Lesson S08-L05 shows how to find out.

### If your tool does not write notes by itself

Ask for help with the evidence, and not for a verdict. This request works with a general assistant:

```text
Task: Help me check a security alert. Do not tell me to close or escalate it.
Use only the rows below. If something is not there, write "not in the rows".
1. What do the rows show? Give the row number for each statement.
2. Name two harmless and two harmful explanations. Which row speaks for or
   against each one?
3. Which fact is missing, and who could know it?
---- ROWS START ----
(the rows)
---- ROWS END ----
```

Is the tool approved for alerts? If not, replace accounts, computers and addresses first, as in Lesson S04-L04. Passwords and keys never go in.

## 3. Three kinds of sentences

A note reads like one smooth text. In fact it mixes three kinds of sentences, and each kind needs a different check.

| Kind | Example | Your check |
|---|---|---|
| **Copied** from the evidence | "signed in from Turkey at 08:47" | Find the row. Compare the time, the name and the number |
| **Added** from another source | "the address belongs to a hotel" | Ask for the source, its date, and what it is about |
| **Concluded** by the model | "normal business travel" | Ask which rows support it, and look for a row that speaks against it |

There is a fourth kind, and it hides among the others: a sentence with **no source at all**. In Session 3 you learned why a language model produces such sentences. They sound exactly like the rest. If you cannot find the row, the record or the source, the sentence is not supported, however likely it sounds.

Good tools help you here. They print the row or the record behind each sentence. This makes checking quicker. It does not make it unnecessary, because the row may say something else.

### Ask what is missing

Copied, added, concluded: these are checks of what stands in the note. The note about hr.officer06 failed because of what did not. So finish with two questions:

- **Which row does the note not mention?** Go down the evidence once more, with a finger on each row.
- **What could the tool not see?** It knows only the sources that somebody connected, and only what had arrived when it wrote. TriageAid cannot see the staff's leave calendar, for example. You can pick up the telephone.

## 4. Enrichment: facts from somewhere else

**Enrichment** means adding facts from other sources to an alert: who owns this address, what is this computer for, was a change planned today? Every SOC does it. Much of it needs no AI, because a program can look up a name in a list. An assistant is useful for bringing the results into readable sentences.

Each source answers one question, and there is always a question that it leaves open.

| Source | It can tell you | It cannot tell you |
|---|---|---|
| Register of internet addresses | which organisation the address is assigned to | who used it this morning |
| Reputation service | whether others have reported it | whether it is harmless |
| List of the bank's computers | the purpose and the owner of a computer | what runs on it today |
| Staff directory | department, role, telephone | whether the person is at the desk |
| Change records | what was planned, where and when | whether this event was that work |
| Your own logs of the last 90 days | whether this has happened before | whether it was harmless then |

For each added fact, ask three things.

**From where?** "The address belongs to a hotel" needs a source with a name. If the tool cannot give one, look it up yourself.

**From when?** Addresses change hands. Lists of computers get old. A fact from March may be false in July.

**About the same thing?** Compare the exact name, the exact address and the exact day. Is the record about this computer, or about the one with nearly the same name? Is the planned work tonight, or was it last night? Details like these decide, and a fluent sentence makes them easy to miss.

And one warning about words. "Clean reputation" sounds like a certificate. It only means "not reported so far". "Known" is a word of the same kind: known to whom, and as what?

### Who could have written it?

Some of the text in an alert comes from outside. File names, subject lines, the name that somebody typed at a sign-in: another person chose these words. Session 6 called such text untrusted. That is as true for a log line as it is for a web page. A sentence in it can mislead you, and it can also mislead the assistant that reads it. That was indirect prompt injection. So look at each piece of text in the evidence and ask your question from Session 6: who could have written this?

TriageAid has no tool that changes anything. So a misled note can only do harm if a person acts on it. This is a good design, and it makes your check the last one.

## 5. Two answers, not one

At the end you give two answers. People often mix them up.

**Answer 1: what happens to the alert?** At Gulf Meridian Bank there are three decisions. You **close** it, if something in the evidence or the records explains it. You **escalate** it, which means that you hand it to the shift lead at once, if there are signs of an attack. Or you **ask**: you keep the alert open and find the one missing fact.

"Ask" is the decision that people forget. They think that they must choose between harmless and dangerous. But an honest "I do not know yet, and this person can tell me" is a good result, if you write down the question, the person and the time.

**Answer 2: what was the note worth?** You **accept** it, if its statements are supported and its suggestion is right. You **correct** it, if the suggestion is right and a statement is not. You **reject** it, if the suggestion is wrong.

Why should you bother with answer 2 when the alert is done? For two reasons. The next analyst who opens the ticket will read the note too, and may copy a false reason into the next ticket. And your verdicts are one of the best ways to learn how good the tool is. If everybody quietly repairs the notes and says nothing, the tool looks perfect.

### What the ticket should say

Compare three endings of a ticket:

> 1. "Closed. Agreed with TriageAid."
> 2. "Closed. Nothing suspicious found."
> 3. "Closed. The restart of GMB-APP03 at 02:10 is the planned change CHG-2027-0398, 02:00 to 03:00. Note accepted."

The first names no evidence. The second describes the search and not the result: perhaps the analyst looked in the wrong place. The third one lets another person follow the decision in half a minute. **An alert is closed because something explains it.** That nothing was found is only a reason to ask one more question.

## Worked example

### Task

On Tuesday 13 July 2027 at 23:46, Mona gets an alert: a supplier's account has signed in at night. She has to decide whether somebody must be called out of bed.

### Input

```text
Row 1   23:40  vendor-print02 signed in to the VPN from 198.51.100.56.
Row 2   23:43  The same account opened a session on the print server GMB-PRN01.
Record  CHG-2027-0431: supplier of the printers, account vendor-print02.
        New printer drivers on GMB-PRN02. Wednesday 14 July, 23:00 to 01:00.
List    Address of the supplier's office: 198.51.100.56.
```

The VPN is the protected way into the bank's network from outside. TriageAid may read all of this: the rows, the change record and the list are Confidential, and the tool is approved for that class.

### Answer

```text
The sign-in comes from the supplier's own office address. The supplier has an
approved change for the print servers this week (CHG-2027-0431), planned for
23:00 to 01:00. The time fits.
Suggestion: CLOSE
```

### Check

Mona's own line, before she reads the note: "Supplier at night. Is there a change?" Then she checks the note sentence by sentence.

| Sentence | Kind | Compared with | Result |
|---|---|---|---|
| supplier's own office address | added | the list | supported |
| approved change for the print servers this week | added | the record | too wide: it names GMB-PRN02, and the session is on GMB-PRN01 |
| 23:00 to 01:00, the time fits | copied, then concluded | the record | the hours fit, but the day does not: it is planned for Wednesday, and today is Tuesday |

"This week" and "the print servers" are true and vague. The two details that disagree have disappeared inside them.

### Decision

Mona rejects the note and does not close. She calls the supplier on the number in the contract, not on a number from an e-mail. The technician answers and is embarrassed: wrong night, and wrong server. The supplier's manager confirms the name and the visit. The night shift lead decides to end the session. The log of GMB-PRN01 shows no driver installation and no other change.

The ticket says: "Closed at 00:20. Supplier's technician worked one night early and on the wrong server; confirmed by phone with the supplier's manager. Session ended by decision of the night shift lead. Log of GMB-PRN01: nothing installed or changed. Change manager informed. Note rejected: day and server of CHG-2027-0431 do not match."

It was harmless this time. Neither the record nor the note could show that.

## Knowledge check

1. A note says: "The file is not known to any reputation service, so it is not malicious." What is wrong with this sentence?

Answer: "Not known" says only that nobody has reported the file. A new harmful file is not known either. The sentence turns a missing fact into a good one. Ask where the file came from, who started it and what it did.

2. You agree with a note's suggestion, but one of its three statements is false. The alert is closed anyway. Why do you still correct the note?

Answer: The reason stays in the ticket, and the next reader may use it for another alert. The correction also shows how reliable the tool is. The decision was right, but it now needs a reason that is true. An example:

- Note: "The server restarted because of a power failure. Suggestion: close."
- Record: planned restart, same server, same hour.
- Your line: CORRECT. Closed, but the reason is the planned restart.

3. An analyst writes: "Escalated, because I could not reach the user within five minutes." The evidence shows no sign of an attack. Was this the best decision?

Answer: Probably not. A missing answer is not a sign of an attack. "Ask" fits better: keep the alert open, write down the question and the person, try again, and hand it over if the shift ends. If the evidence had shown a stolen password, waiting for the user would have been the wrong choice.

## Key terms

- **Enrichment** — Adding facts from other sources to an alert, for example the owner of an address or a planned change.
- **Escalate** — To hand a case at once to the person who may decide the next step.
- **Reputation service** — A service that collects reports about addresses, websites and files; no report does not mean harmless.
- **Triage note** — A short text beside an alert that says what happened, what it probably means and what to do next.

## Summary

- Read the evidence first and write down your own idea. Then read the note.
- A note mixes copied, added and concluded sentences. Look also for sentences without a source, and for rows that the note leaves out.
- For each added fact, ask: from where, from when, and about the same thing?
- An alert is closed because something explains it. "Ask" is a full decision, with a question, a person and a time.
- **At work this week:** take five closed tickets, and look for the sentence that explains why each alert was harmless. In GRC: ask the SOC for five closed tickets without names, and look for the same sentence.

## References

- *Opportunities for AI in cyber defence*, joint guidance of the cyber security centres of Australia, Canada, New Zealand and the United Kingdom, August 2026: https://www.ncsc.govt.nz/protect-your-organisation/opportunities-for-ai-in-cyber-defence/
- *Prompt injection is not SQL injection (it may be worse)*, National Cyber Security Centre (UK), December 2025: https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection
