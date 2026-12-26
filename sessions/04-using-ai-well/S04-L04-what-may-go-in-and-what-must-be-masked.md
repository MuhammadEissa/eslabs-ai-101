# S04-L04 — What may go in, and what must be masked

## Overview

You have a text on the screen and an assistant that could help. One "paste" later, the text has left your hands. This lesson gives you four questions for the moment before, a way to mask what may not go in, and an honest view of what masking cannot do.

## Learning objectives

- **AI101-S04-O4** Decide what may be entered, and mask the rest

## 1. The moment before you paste

Tariq Mansoor is an application security engineer at Al Noor Health. On Thursday 22 April 2027 the room booking program stops working. It writes this error, which is invented like everything in this lesson:

```text
2027-04-22 09:14:07 ERROR app=roombook host=anh-app-17 user=l.nasser@anh.example.org
Cannot connect to anh-db-06.anh.example.org port 5432 from 10.16.9.20
Connection settings: user=svc-roombook password=Copper-Lantern-22 timeout=5
```

Tariq wants to know what the error means. An assistant can probably explain it in seconds. What is in these three lines? The names of two computers. An internal address. The account of a colleague. A service account, which is an account that a program uses, and its password.

Nothing in the question "What does this error mean?" needs any of them.

Why be so strict? Four points are enough.

- **Somebody else receives the text.** The provider of a public tool can see what you type. The UK's National Cyber Security Centre says so directly.
- **It may be stored.** Stored prompts can be stolen, leaked or made public by accident.
- **It may be used to improve the service.** Whether prompts are used for training depends on the tool and on its contract. Do not guess. Until you know, assume that the text can be kept and read.
- **You cannot take it back.** Deleting the conversation on your screen does not prove that every copy is gone.

The same centre gives two tests for public tools. Do not enter sensitive information. And do not send a question that would cause a problem if it became public. The second test catches more than you may expect. "How do we tell staff that the Al Ain laboratory will close?" holds no password and no name, but it is still not for a public tool.

## 2. Four questions before input

Ask them in this order. If the answer to question 1 or question 4 is "no", the text does not go in.

**1. Is this tool approved for my work?** A tool that you like at home is not automatically a tool for work. At Al Noor Health, rule R1 of the AI policy names AnhAssist, and only for two classes of data.

**2. Which class does the text have?** A **data class** is a label that says how much harm a leak would do, and so how the data must be handled. The hospital has four:

| Class | Meaning | Into AnhAssist? |
|---|---|---|
| Public | already published | yes |
| Internal | for staff; small harm if it leaks | yes |
| Confidential | real harm if it leaks: staff personal data, host names, addresses, accounts, open incidents, contracts | no |
| Patient | anything about an identifiable patient | no |

The whole text takes the class of its most sensitive part. Forty lines of harmless text with one patient's name are Patient data.

These are the hospital's classes. Your organisation has its own, and its rule wins at work.

**3. What does the task really need?** Cut before you mask. For Tariq's question, one line is enough: "Cannot connect to a database server, port 5432, timeout 5 seconds." What is not there needs no masking and cannot leak. **Leaving out is safer than masking,** because you cannot overlook something that you never copied.

**4. Can I mask the rest, so that the answer is still useful and nobody can be recognised?** If yes, mask and check. If no, do not use the tool for this text. Do it by hand, or ask the person who is responsible for the data.

Two answers do not count as a "yes". "The assistant promised to keep it confidential" is only text that it produced. "I have a paid account" says nothing about what your employer allows.

## 3. How to mask

**Masking** means to replace each sensitive item with something that has no value by itself. Here it is a **placeholder**: a neutral label such as [USER-1]. The assistant can still follow the story, because the label shows the kind of thing and is always the same.

Suppose that Tariq needs the whole error, because the order of the lines matters. **Before you read on:** mask the three lines in section 1 yourself. A password is removed completely and gets no numbered placeholder. For every other item, decide: replace it or leave it.

This is one good result:

```text
2027-04-22 09:14:07 ERROR app=[APP-1] host=[HOST-1] user=[USER-1]
Cannot connect to [HOST-2] port 5432 from [ADDRESS-1]
Connection settings: user=[SERVICE-1] password removed timeout=5
```

This table belongs to it:

| Placeholder | Real value |
|---|---|
| [APP-1] | roombook |
| [HOST-1] | anh-app-17 |
| [HOST-2] | anh-db-06.anh.example.org |
| [USER-1] | l.nasser@anh.example.org |
| [SERVICE-1] | svc-roombook |
| [ADDRESS-1] | 10.16.9.20 |

The password is not in the table. The reason stands below, under "Passwords are different".

Six rules make this work.

1. **Work on a copy.** Keep the original where it belongs.
2. **Say the kind, and give a number.** [HOST-1] and [HOST-2] tell the assistant that two different computers are meant. "XXX" for everything destroys the story: who connected to what?
3. **The same item always gets the same placeholder.** If a person appears as [USER-1] in line 1 and as [USER-3] in line 9, the assistant sees two people, and the summary will speak of two people.
4. **Look for the same item in other forms.** A person appears as a full name, a first name, an e-mail address, an account and sometimes a signature. A server appears with a short and a long name.
5. **Replace the longest form first.** If you replace `roombook` first, `svc-roombook` becomes `svc-[APP-1]`, and half of the account name is still there.
6. **Keep the list apart.** The **placeholder table** links each placeholder to its real value. It is as sensitive as the original. It stays where the original is, for example in the case record. It never goes into the assistant.

### Passwords are different

A password, a key or a token must not be masked with a number. It must go. (A token is here a sign-in pass that a program shows. It has nothing to do with the tokens of a language model.) At the hospital, rule R2 says "removed completely". There is no use for [PASSWORD-1] in an answer, and a table with real passwords would be a new danger. Write "password removed" and nothing else.

There is a second job. A password that stands in a log, a ticket or an e-mail is no longer secret. Tell the owner, and have it changed. This is true even if you never open an AI tool.

### What may stay

Do not mask everything. If times, counts and the order of events are gone, the answer is useless, and people stop masking because "it does not work". In Tariq's error, the time, the port number and the word "timeout" can stay. They are what the question is about, and alone they point to nobody. Look twice at numbers that your organisation gives out itself: a case number can begin with its initials. The hospital's policy allows case numbers. Yours may not.

### Check before you enter

Search the masked copy for each real value in your table. Search also for `@`, for the beginning of your host names, and for names in lower case. Then read it once from top to bottom, as a stranger would. The search finds what you know. The reading finds what you forgot.

### Put the real values back last

The answer comes back with placeholders. First check it against your masked copy, as in Lesson S04-L03. Look for placeholders that were mixed up: "[HOST-1] could not reach [HOST-2]" is not the same as the opposite. An answer can also contain a placeholder that you never used. Then, and only outside the assistant, replace the placeholders with the help of your table, and only if the reader needs the real values. From this moment, the text has the class of the original again. The finished handover with real host names is Confidential, although the assistant never saw one of them.

## 4. What masking cannot do

Masked is not the same as anonymous. Look at this sentence:

> [PERSON-1], the only night pharmacist in Al Ain, was ill from 6 to 9 April.

The name is gone, but every colleague knows who it is. A role, a place, a date and a rare detail together can point to one person. This matters most for health, for small teams and for unusual events. When you see such a sentence, make it wider ("a member of staff", "in April") or leave it out.

Other things hide outside the visible text:

- a spreadsheet with hidden columns or a second sheet;
- a document with comments and earlier versions;
- a screenshot with an open mailbox at its edge;
- a file name such as `complaint-maryam-h.docx`.

Copy the plain text that you need into a new file. Do not upload the original.

Some texts lose their sense when they are masked, and some stay recognisable whatever you do. For these, the correct answer is: not with this tool.

## 5. When it has already happened

Sooner or later, somebody enters something that they should not have entered. Perhaps it is you. Then act quickly.

1. **Stop.** Do not continue the conversation, and do not ask the assistant to "forget it".
2. **Report it at once,** by the usual way for a security incident. Say what was entered, into which tool, from which account and when. Do not repeat the secret itself in the report.
3. **Change what can be changed.** A password or a key is replaced immediately. It is quick, and it takes the value out of the leak.
4. **Let the responsible people decide the rest.** At the hospital, this is the privacy officer when personal or patient data is involved. They decide whether the provider must be asked to delete it, and who must be told.

A colleague who reports after five minutes has made a small mistake and a good decision. A team that punishes the report will hear about the next case from somebody else.

## Case

Reem Saab manages patient services at Al Noor Health. On Friday 23 April 2027 she has 40 written complaints from the last month, and she wants to know the main topics before a meeting on Monday. Reem writes to Lina Aziz, the privacy officer:

> I will paste all 40 into AnhAssist and ask for the five main topics. Do not worry: I will delete the patients' names first.

Two of the complaints, both invented:

> **Complaint 12.** My mother Amal Rashed, record PT-30417, had an appointment at the eye clinic in Al Ain on 14 April at 10:30. We waited for two hours. Nobody told us why.

> **Complaint 27.** I am the only swimming teacher in my village, and since my kidney transplant in January everybody asks me about it. Your nurse spoke about my new medicine in front of the whole waiting room.

1. Which class do the complaints have, and why is "delete the names" not enough?
2. Rewrite complaint 12 so that it holds only what the task needs.
3. What would you do with complaint 27, and who decides?

**This Case is practice. You do not submit it.** Write your own answers before you read on.

### Model answers

**1. The class.** They are Patient data: each one is about a person who can be identified. AnhAssist is approved for Public and Internal data only. Without the name, complaint 12 still holds a record number, and that number leads to one patient. A clinic alone identifies nobody, but the clinic with the exact date and time of the appointment does. Complaint 27 has no name at all, but it is the easier one to recognise.

**2. Complaint 12.** The task is to find topics. One sentence is enough: "A relative reports a wait of two hours at an outpatient clinic, without any information about the reason." The name, the record number, the date and the time are left out, because no topic depends on them. A version with placeholders, such as "[PATIENT-1] waited two hours at [CLINIC-1]", must also lose the record number, the date and the time. It still carries more than the task needs.

**3. Complaint 27.** The village, the job and the transplant point to one person. The topic can be written without them: "A patient reports that staff discussed their treatment where others could hear it." If a rewritten sentence can still point to somebody, the complaint stays out of the tool, and Reem counts it by hand.

**Who decides?** For both complaints, the hospital's policy says: "Masked patient text has no general rule. Ask the privacy officer first." So Reem needs the agreement of Lina Aziz **before** the first paste, also for the short versions. A good answer notices the size of the job too: somebody must read and rewrite all 40, and a person who has read 40 complaints may already know the five topics.

## Knowledge check

1. A colleague replaces every name in a report with "XXX" and says that the assistant's summary is now confused. What went wrong, and how is it repaired?

Answer: All people became the same person. Use placeholders that show the kind and a number, such as [USER-1] and [USER-2], and use the same one for the same person in every place. Keep the list of real values with the original report.

2. You find an access key in a log that you want to mask. Is it enough to replace it with [KEY-1]?

Answer: No. Remove it completely and write "key removed". Do not put it into the placeholder table. Then tell the owner that the key stands in a log, so that it is replaced.

3. A text holds no names, accounts or addresses. Your organisation has not announced it yet. May it go into a public AI tool?

Answer: No. Ask what would happen if it became public. An unannounced decision can do harm without a single name in it. Look at its class and use only a tool that is approved for this class.

## Key terms

- **Data class** — A label that says how much harm a leak of the data would do, and so how the data must be handled.
- **Masking** — Replacing each sensitive item in a text with something that has no value by itself, so that the text can be used without it.
- **Placeholder** — A neutral label, such as [USER-1], that stands for one real item.
- **Placeholder table** — The list that links each placeholder to its real value; it is as sensitive as the original text.

## Summary

- Four questions before input: approved tool, data class, what the task needs, and whether the rest can be masked.
- Leaving out is safer than masking.
- The same item always gets the same placeholder. Passwords, keys and tokens are removed completely, and then changed.
- Masked is not anonymous: a role, a place and a rare detail can point to one person.
- **At work this week:** find out which AI tools your employer has approved, and for which data. If nobody can tell you, that is worth reporting.

## References

- *ChatGPT and large language models: what's the risk?*, National Cyber Security Centre (UK), March 2023: https://www.ncsc.gov.uk/blog-post/chatgpt-and-large-language-models-whats-the-risk
- *Generative artificial intelligence (AI), ITSAP.00.041*, Canadian Centre for Cyber Security: https://www.cyber.gc.ca/en/guidance/generative-artificial-intelligence-ai-itsap00041
