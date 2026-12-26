# S08-L04 — What the next shift must know

## Overview

At three in the afternoon, one team goes home and another one takes over. All that the second team knows is what the first team has written down. If an assistant writes the note, it sounds finished even where the work is not. This lesson shows how to keep the open points visible, and how to write a next step that somebody can carry out.

## Learning objectives

- **AI101-S08-O4** Write incident summaries and handovers

## 1. "The incident is contained"

It is Monday 12 July 2027 at Gulf Meridian Bank. Ziad Harb's shift has worked on incident IR-2027-032 since the morning: a browser add-on that nobody approved. These are the notes of his team.

```text
M1  09:10  Alert: unknown add-on in the browser on GMB-WKS-B05-017.
M2  09:25  The same add-on is on GMB-WKS-B05-021 and GMB-WKS-B05-030.
           Branches 1 to 8 searched, nothing more found. Branches 9 to 14 are
           still open.
M3  09:40  Shift lead: cut off all three computers. Done at 09:52 for 017 and
           021. 030 is switched off.
M4  10:15  A security company writes that this add-on can read what people type
           into web pages. We have not tested our copy.
M5  10:50  Users of 017 and 021 reached by phone. Both had typed their password
           into a web page since Friday. Passwords changed, sessions ended.
M6  11:00  The user of 030 is on leave until Thursday.
```

Ziad asks TriageAid, the bank's assistant, for a summary for the evening shift:

```text
On 12 July at 09:10, a malicious browser add-on was detected on three branch
computers. All three computers were isolated from the network. The add-on steals
passwords. The affected users were contacted, and their passwords were changed.
The incident is contained.
```

**Before you read on:** compare the summary with M1 to M6. Which sentence could lead the evening shift to do nothing when it should do something? Take three minutes.

Several sentences go too far, and one time is wrong: at 09:10 the add-on was known on one computer, not on three.

- **"All three computers were isolated."** Computer 030 is only switched off. When its user comes back on Thursday, it will be on the network with the add-on.
- **"The add-on steals passwords."** M4 says that it **can** read what people type, and that the bank has not tested its copy.
- **"The affected users were contacted."** Two were. The third is on leave.
- **"The incident is contained."** Branches 9 to 14 have not been searched. No note uses the word "contained".

The last sentence is the most dangerous, because it gives permission to stop. It sounds like a fact from the notes. The assistant has added it, since many incident summaries end like this.

## 2. Four boxes

A handover answers four questions. Put them down as headings, and the text cannot hide a gap so easily.

| Heading | Question | Usual error in a draft |
|---|---|---|
| **What happened** | What do we know, with times? | A step is missing, or a guess is told like a fact |
| **Done** | What has really been carried out? | "Ordered" becomes "done", and "two of three" becomes "all" |
| **Not known** | What is open, and until when? | The box is empty, or missing |
| **Next** | Who does what, and when? | "Continue to monitor the situation" |

The third box is the one to fill first. If you begin with it, you write the rest more carefully. An empty box "Not known" is itself a statement: "We know everything." This is rarely true on the first day.

For the add-on, the four boxes look like this:

```text
WHAT HAPPENED
- 09:10: an unapproved browser add-on was found on 017, at 09:25 also on 021 and
  030. All three stand in branch 5.
- A security company reports that it can read what people type into web pages.

DONE
- 09:52: 017 and 021 cut off from the network.
- 10:50: passwords of their two users changed, sessions ended.

NOT KNOWN
- Whether the add-on is on computers in branches 9 to 14. Not searched yet.
- What our copy does. Not tested.
- 030 is switched off and NOT cut off. Its user is on leave until Thursday. We do
  not know what was typed there since Friday.

NEXT
1. Now, evening shift: tell the shift lead that the password of 030's user may be
   known. The shift lead decides; the identity team changes it and ends the
   sessions today.
2. By 20:00, evening shift: search branches 9 to 14. If the add-on is found, call
   the shift lead at once.
3. Today: block 030, so that it cannot join the network when it starts. The shift
   lead decides; the endpoint team does it.
4. Thursday, day shift: phone the user of 030 on the number in the staff
   directory. What was typed into web pages since Friday?
```

It is longer than the summary and quicker to use. A person who arrives at three o'clock knows what to do at five past three.

## 3. Seen, concluded, not known

Under pressure, words slide. "Can read" becomes "reads", "reads" becomes "steals". So keep three kinds of sentences apart, and give each its own words.

| Kind | What it means | Words that show it |
|---|---|---|
| **Seen** | A log, a record or a person shows it | "The log shows", "the user says", with time and source |
| **Concluded** | We think so, because of what we saw | "probably", "this fits", with the reason |
| **Not known** | Nobody has looked, or the result is not there yet | "not searched", "result expected on Friday" |

"The user says" belongs to the first kind, and it needs its words. You have seen that the user said it. You have not seen that it is so.

Two pairs are mixed up again and again:

- **"We found nothing" and "there is nothing."** The first one is honest if you add where you looked and up to what time.
- **"Requested" and "carried out."** A command was sent. Did the computer receive it?

An assistant can easily make these slides, because it shortens. The small words that carry doubt look like the words that one can do without.

## 4. Facts first, then the text

You can ask for a better draft. In Session 4 you learned to split a big job, and here it helps twice. Ask for the facts first, and check them while they still stand in a list.

**Step 1.** "List each event in the notes: time, what happened, state (done, ordered, open), and the number of the note. Do not add anything. If a time is missing, write 'no time'."

```text
09:10 | add-on found on 017                      | done    | M1
09:25 | add-on found on 021 and 030              | done    | M2
09:25 | search of branches 9 to 14               | open    | M2
09:52 | 017 and 021 cut off                      | done    | M3
09:40 | 030 cut off                              | ordered | M3
```

These are only the first five lines. M4 to M6 follow in the same way.

**Step 2.** You compare the list with the notes. Here it takes one minute, because each line names its note.

**Step 3.** "Write a handover with four headings from this list only. Put each line with the state 'open' or 'ordered' under Not known or Next. Do not use the words contained, resolved or secure."

**Step 4.** You read the result once as the person who arrives at three. What would you do first? If you cannot tell, the text is not ready.

Keep the words in step 3 on a short list. "Contained", "resolved", "secure" and "no impact" are decisions. The person who leads the incident says them.

The US standards institute NIST recommends that a team tracks for each incident a summary, the state of each assigned action, and "next steps to be taken". An assistant can keep such a list tidy. It cannot know that somebody forgot to write down a telephone call. So each action still needs a person who notes it when it happens.

## 5. A different reader needs a different text

The evening shift wants the names of computers. The head of the branches does not. She needs to know whether branch 5 can work, and what she must decide. From the same checked list, Ziad makes a second text:

> This morning we found an unapproved browser add-on on three computers in branch 5. Two are cut off from the network. The third is switched off, and we are making sure that it cannot connect. The add-on may have read passwords; two have been changed, and the third is being changed today. We have not yet searched branches 9 to 14. You will hear the result this evening. Please ask the branches not to install browser add-ons themselves.

It is short, it has no names of computers, and it still says what is not known. **Shorter for a manager means fewer details. It does not mean fewer doubts.** If the open search disappears from this text, she will be surprised tonight, and she will trust the next message less.

An assistant is good at this change of style. Check two points each time: did a doubt get lost, and does the text promise something that nobody has decided?

A text for customers, for the press or for an authority is a different matter. At the bank, the shift does not send one. Communication, Legal and the data protection officer decide about it.

## 6. The summary is not the evidence

After a week, many people read only the summary. That is why it must be right. It is also why the notes behind it must stay.

- **Keep the original notes and logs unchanged.** NIST asks that the records of an investigation are kept so that their "integrity and provenance are preserved": nobody has changed them, and everybody can see where they came from.
- **Do not make a summary from a summary.** Each round drops small words. On the third day, go back to the notes.
- **Correct openly.** If a handover was wrong, write a new version with the time and the change. The people who read the first one must hear about it.
- **Watch the data class.** The notes of an open incident are Confidential, and TriageAid is approved for them. Customer data is not allowed there. If customers' names are in the notes, leave them out or write that part by hand.
- **Record the use of AI.** Rule B6 asks for the tool, the date, the purpose, what was checked and what was changed. For a handover, one line in the ticket is enough.

Who answers for the text? Rule B4 says it: the person who uses the answer. If Ziad sends the handover, it is Ziad's handover.

## Case

On Thursday 15 July 2027 a colleague has worked on a new incident, IR-2027-033, and has to leave. Here are the notes, and a handover that TriageAid has drafted from them. All of it is invented.

```text
C1  14:20  risk.analyst07 phones: the work laptop was left in a taxi at about
           13:30. The lid was closed, and the user was still signed in.
C2  14:35  Laptops of this model encrypt their disk. The console last confirmed
           this for the lost one on 2 June.
C3  14:45  Command sent: lock the laptop and wipe it. It runs when the laptop
           next has a network. No answer from the laptop by 15:00.
C4  14:50  Shift lead decided: account's sessions ended, password changed. Done.
C5  14:55  Taxi company called. They will call back by 18:00.
C6  15:00  The user remembers a folder with about 20 letters from customers,
           copied to the laptop on Monday.
```

> The laptop of risk.analyst07 was left in a taxi at about 13:30. The disk is encrypted, so no data is at risk. The laptop was wiped at 14:45. The user's sessions were ended and the password was changed. Next step: wait for the call from the taxi company.

1. Which two statements go further than the notes? Correct each one.
2. What is missing? Write the box "Next", with who and when.
3. The head of the risk department asks for one sentence: "No customer data was lost." May you write it?

**This Case is practice. You do not submit it.** Write your own answers before you read on.

### Model answers

**1. Two statements.** "The laptop was wiped at 14:45": at that time the command was sent. By 15:00 the laptop had not answered. Better: "The command to lock and wipe it was sent at 14:45 and had not run by 15:00." And "the disk is encrypted, so no data is at risk": the console confirmed the encryption on 2 June, six weeks ago. The user was also still signed in, so a person who opens the lid may get past the encryption. Better: "The disk was encrypted on 2 June. The user was signed in when the laptop was lost. A risk to the data is not excluded."

**2. What is missing.** The letters from customers are missing completely, and they are the most important fact for the next hours. A good box "Next":

- Now: the shift lead tells the data protection officer about the 20 letters.
- Every hour: the evening shift looks whether the laptop has answered. If the wipe has run, note the time.
- 18:00: if the taxi company has not called, the evening shift calls it, on the number from its official website or a receipt.
- Friday morning: the shift lead decides with the user's manager which data was on the laptop, and whether other passwords must be changed.

Other times are fine. Each line needs a person and a moment.

**3. The sentence.** No. About 20 letters from customers were on the laptop, and nobody knows where it is. An honest sentence is: "About 20 letters from customers are on a laptop that was lost today; we do not know whether anybody has seen them, and the data protection officer decides about the next steps." An assistant would write the wanted sentence at once, and it would sound very good.

## Knowledge check

1. A draft says: "The team will continue to monitor the situation closely." Why is this not a next step? Improve it with an example.

Answer: It names no person, no action and no time, so nobody can carry it out or see that it was forgotten. For example: "At 20:00 the evening shift searches the VPN log for sign-ins of this account since 15:00 and calls the shift lead if there is one."

2. The night shift summarises the handover of the evening shift, which was a summary of the day shift's notes. What can happen, and what do you suggest?

Answer: Each summary drops small words, so a "probably" can become a fact by the morning. Go back to the original notes for each new summary, and keep the box "Not known" until somebody has closed each point with evidence.

3. For a manager's version, the assistant has left out the sentence "Two servers have not been checked yet", because the text should be short. Do you agree?

Answer: No. Leave out names and technical details. An open point that may change the manager's decision stays, in plain words and with the time when the answer is expected.

## Key terms

- **Contained** — Said of an incident when the harm can no longer grow or spread; the person who leads the incident decides this.
- **Handover** — A text or talk that gives the next team what happened, what was done, what is not known and what comes next.
- **Incident summary** — A short text about an incident for a named reader, made from checked facts.
- **Provenance of a record** — Where a record comes from and who has handled it since.

## Summary

- Four boxes: what happened, done, not known, next. Fill "not known" first.
- Keep seen, concluded and not known apart. Watch for "ordered" that became "done".
- Let the assistant list the facts first, check the list, and only then ask for the text.
- "Contained" and "no impact" are decisions of a person.
- **At work this week:** take your last handover and underline each open point. Then ask the reader which ones they noticed.

## References

- *Incident Response Recommendations and Considerations for Cybersecurity Risk Management* (NIST SP 800-61, revision 3), National Institute of Standards and Technology, April 2025: https://csrc.nist.gov/pubs/sp/800/61/r3/final
- *LLM07:2026 Misinformation*, OWASP: https://genai.owasp.org/llm2026/llm072026-misinformation/
