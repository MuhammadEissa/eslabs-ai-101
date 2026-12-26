# S01-L04 — The AI that you already have

## Overview

A security team can discuss for months whether to "introduce AI", while four of its tools have used it for years. This lesson goes through mail filters, endpoint protection, sign-in risk and behaviour analytics. For each one, you learn which part is a written rule, which part is learned, and how to tell from the outside.

## Learning objectives

- **AI101-S01-O4** Recognise AI already inside security products

## 1. "We do not use AI in security"

It is Friday 9 April 2027 at Al Noor Health, a fictional hospital group. Salma Idris is writing the hospital's first list of what is AI. In the security operations centre (**SOC**), the team that watches for attacks, Yousef Karam leads the shift. They talk about the message from the start of the session. The conversation is short:

> **Salma:** Which AI do you use here?
>
> **Yousef:** None. We are waiting for your programme.
>
> **Salma:** Why was this message held back last night?
>
> **Yousef:** The mail filter gave it 91 out of 100.
>
> **Salma:** Who decided that it is a 91?

Yousef opens the settings. There is a list of blocked senders, which the mail team keeps. The message was not on it. There is a rule about dangerous attachments. The message had none. There is a field with the text "content model, version 14", and the 91 comes from there.

**Before you read on:** look back at Lesson S01-L02. What must have existed before "content model, version 14" could give a new message a number? Write down two things.

It needed training data: many messages from the past. And it needed labels: which of them were harmful. So who decided that it is a 91? No person did. People chose the examples and the labels, and a model worked out from them how similar this message is to harmful ones. So Salma writes the first security entry on the list: *mail filter model, used by the mail team, in use*.

Why does it matter? Because Yousef's team treated the 91 like a measurement, similar to a temperature. It is a prediction. It can be wrong, it can be wrong in a pattern, and somebody should know what it learned from.

This is normal, and nobody has hidden anything. Security has a huge volume of data and an opponent who changes all the time, so people cannot write every rule by hand. The NCSC, the UK's National Cyber Security Centre, wrote as early as 2019 that tools which used to work with manually developed rules were increasingly learning rules from data.

## 2. Mail filters

A mail filter decides what reaches the mailbox. Many of them combine several ways of deciding. Think of a building with three doors, one behind the other.

| Door | How it decides | Rule or learned? |
|---|---|---|
| 1. The list | Is the sender or the link on a list of known bad ones? | Written. A list has no opinion |
| 2. The rules | Does the message break a rule? "No programs as attachments" | Written by people |
| 3. The model | How similar is this message to harmful messages from the past? | Learned |

The first two doors are quick, exact and easy to explain. They fail with everything that is new: a sender who appeared an hour ago is on no list. The third door is there for this. It can catch a message that nobody has seen before, because it is similar to others.

"Similar" also explains its errors. A real message from the salary department, with a link and the word "urgent", can be similar to phishing. Then a harmless message is held. And an attacker who writes a quiet, polite message without a link may look like normal business. Then a harmful one gets through. If a list makes an error, you remove the entry. If the model makes an error, there is no single line to remove. You report the message, and with some products the next version learns from it.

## 3. Endpoint protection

An **endpoint** is a computer or a phone that people work on. **Endpoint protection** is the software on it that looks for harmful programs and actions. Many people still call it antivirus.

The classic way uses a **signature**. In its simplest form, this is a fingerprint of a harmful file that is already known. The program compares each file with a long list of fingerprints. This is exact, and it does not involve any learning on your computer. Its weakness is well known: change the file a little, and the fingerprint no longer fits.

So many products add other ways:

- **A model for files.** It has learned from many harmful and harmless files. It looks at the features of a new file, for example how it is built, and gives a judgement before the file runs.
- **Rules for behaviour.** "A text document starts a program that changes a thousand files" is a rule that a person can write.
- **A model for behaviour.** It looks at a chain of actions and compares it with chains from known attacks.

Do you see the second and the third point? Both are about behaviour, and only one is learned. The word "behaviour" in a product text does not tell you which one you have.

What should you expect from the learned part? It can recognise a relative of a known harmful program without a fingerprint. And it can be wrong about harmless programs that are unusual. At a hospital, this may be a small tool that somebody wrote for one laboratory machine. Nobody outside has ever seen it, so there was no example of it in the training.

## 4. Sign-in risk

Somebody types the right name and the right password. Is it the right person? Many sign-in systems now give each sign-in a **sign-in risk**: an estimate of how likely it is that somebody else is using the account.

**Before you read on:** a sign-in from Abu Dhabi, and 30 minutes later one from Toronto. Does a system need to learn anything to notice this?

No. It is a calculation: distance divided by time. Again, two kinds of thinking are mixed.

**Fixed knowledge.** The calculation belongs here, and so does a list: does the sign-in come from an address that is known for attacks? People can write both.

**Learned habits.** Has this person used this device before? Do they usually sign in from this country, at this hour, with this browser? Nobody writes down the habits of 2,900 people. The system collects them from past sign-ins and compares.

A system that learns habits needs time. For a new member of staff it knows nothing yet, so some products wait a few days or longer before they judge. In this time, this part of the protection is weak or switched off. It is worth asking how long it takes, because an account is also new for the system when a person comes back after a long leave.

Look carefully at what the result means. "High risk" does not say that an attack took place. The fixed part may say: this address is on a list. The learned part says only: **this is unusual for this account.** A doctor at a conference is unusual. An attacker in a hotel two streets from the hospital, on a stolen laptop, may not be unusual at all.

## 5. Behaviour analytics

The fourth kind takes the same idea further. **Behaviour analytics** learns what is normal for people, computers and accounts from their past activity, and reports what differs from it. You may see the short form UEBA, for user and entity behaviour analytics. An "entity" is anything that is not a person, such as a server.

The system collects from many logs: sign-ins, opened files, printing, traffic. It builds a picture of the normal state, often also of the group: what do other people in Finance do? Then it adds up the differences and gives a score.

Behaviour analytics can see things that no single rule catches. An account that reads ten files a day and reads 4,000 tonight breaks no rule, and it stands out clearly. But remember two limits.

**Unusual is not harmful.** The end of the year, a new project, a move to another department: normal life is full of unusual days. Behind every alert stands the same question: is there a harmless reason? A person has to answer it.

**What was there from the beginning is normal.** If something harmful was already going on while the system learned, it became a part of the normal picture. The system will not report it. It learned what is usual, and nobody told it what is right.

There is also a point that is not technical. This kind of tool watches how colleagues work. A score next to a person's name can do damage, even when it is wrong. Before such a tool is switched on, the people who are responsible for privacy and for staff must be asked, and a score alone should never lead to a step against a person.

## 6. How to recognise it from the outside

You will rarely get to see a model. But a product shows signs. None of them is a proof. Two or three together are a good reason to ask.

| Sign | Points to a learned part | Points to a written rule |
|---|---|---|
| **What it gives out** | a score, a probability, "suspicious", "unusual" | a clear reason: "sender is on the block list" |
| **What it needs at the start** | a learning period, or many examples | a list or a limit that you type in |
| **How it is repaired** | "mark as wrong", "will improve with the next version" | you change or remove one entry |
| **What the supplier publishes** | versions of a model, retraining | versions of a list or of a rule set |

A score is the weakest of the signs, because people can also write a rule that adds up points. So always ask the question from Lesson S01-L01: where did the rules come from?

When you find a learned part, ask three more things and write the answers down:

1. **What did it learn from?** From data of the supplier, from our own data, or from both? And how old is this data?
2. **What does it do by itself?** Does it only show something, or does it block, delete or lock?
3. **How do we correct it?** Who sees a wrong result, and what happens after a correction?

The second question decides how much the others matter. A model that puts a yellow flag on a message can be wrong ten times a day, and life goes on. A model that locks accounts by itself can lock out a doctor at two in the morning.

You do not need to switch anything off because it holds a learned model. These tools do useful work. You only need to know what they are, so that you read their results as predictions.

## Case

On Sunday 11 April 2027 two things reach Yousef at the same time. Both concern the sign-in system, which holds the lists and the learned habits from section 4. The people are invented.

> **Alert 1.** Account of Dr Mariam Nasr. Sign-in risk: HIGH. Reasons shown: new country, new device, unusual time (02:40). The second proof of identity (**MFA**, multi-factor authentication) was completed with the doctor's usual phone. Action taken by the system: none. It only reports.

> **A phone call.** The laboratory in Al Ain has found out that six people have been sharing one account, `lab-night`, since long before the sign-in system was introduced in January. They sign in from four computers, at every hour. The system has never reported this account.

A colleague says: "So the AI is wrong twice. It shouts about a doctor, and it sleeps through a real problem. Let us switch it off."

1. For Alert 1: which of the reasons need a learned picture of the person? What does HIGH mean here, and what does it not mean?
2. Why did the system never report `lab-night`?
3. What do you do about each of the two, and what do you answer the colleague?

**This Case is practice. You do not submit it.** Write your own answers before you read on.

### Model answers

**1. The alert.** All three reasons compare the sign-in with the past of this account: "new" and "unusual" have no meaning without a picture of what is normal. HIGH means that this sign-in differs strongly from the doctor's habits. It does not mean that somebody has stolen the account. The completed MFA with the usual phone makes the harmless explanation more likely, and it is no proof, because people sometimes approve a request that is not their own.

**2. The silence.** The shared use was there from the first day. The system learned that `lab-night` is used from four computers and at every hour. So this is normal for this account, and nothing differs from it. The system does what it was made for. It has no rule that says "one account, one person". That is a rule of the hospital, and it has to be checked in another way, for example with a simple rule or with a review of accounts.

**3. What to do.** For Alert 1, Yousef's team calls Dr Nasr on a known telephone number, not by e-mail, and asks two things: "Did you sign in yourself at 02:40, on a new device? And did you approve the request on your phone?" The team closes the case only if both answers are yes, and writes down the reason. "Are you travelling?" is not enough: a doctor can be abroad while somebody else uses the account. If one answer is no, or if the team cannot reach the doctor, Yousef treats the account as stolen. He has it locked, its open sessions ended, its password changed and its registered devices checked, and he arranges with the ward how the doctor can go on working. For `lab-night`, the shared account is reported to the owner of the system in the laboratory, and each person gets an account of their own. This has nothing to do with the alert.

**The answer to the colleague:** the system was not wrong in Alert 1. It said "unusual", and it was unusual. The second case shows what it cannot see. Switching it off would lose the first ability and would not add the second. One question stays open, and it goes on Salma's list: did anybody check the accounts before the system began to learn from them?

## Knowledge check

1. A web filter in a school blocks pages in two ways: teachers enter addresses in a list, and a second part judges unknown pages "by their similarity to pages that were blocked before". Which part is learned, and which sign shows it?

Answer: The second part. It judges new pages by their similarity to earlier examples, so it learned from data. The list is written by people, and an entry can simply be removed.

2. A new accountant started yesterday. Today the behaviour analytics shows no alerts for them. A colleague says: "Good, then everything is fine." What do you answer?

Answer: Silence means little here. The system has hardly any past activity of this account, so it does not know yet what is unusual. Ask how long the learning takes, and rely on other checks until then.

3. An endpoint product reports: "Blocked. The file matches the fingerprint of a known harmful program." Is this a prediction of a model?

Answer: No. It is a comparison with a list of known files. The result is exact as long as the list is right. A learned model would speak of a probability, a score or a similarity.

## Key terms

- **Behaviour analytics** — Tools that learn what is normal for people, computers and accounts from past activity, and report what differs from it. Also called UEBA.
- **Endpoint protection** — Software on a computer or phone that looks for harmful programs and actions; often still called antivirus.
- **Sign-in risk** — An estimate of how likely it is that somebody other than the owner is using an account.
- **Signature** — In its simplest form, a fingerprint of a known harmful file, used to recognise the same file again.

## Summary

- Mail filters, endpoint protection, sign-in risk and behaviour analytics often mix written rules with learned models.
- A score from a learned part is a prediction. Read it as "similar to" or "unusual for". It is not a fact.
- Unusual is not harmful, and what was there while the system learned counts as normal.
- Ask what it learned from, what it does by itself, and how you correct it.
- **At work this week:** open one security tool, look at one result, and ask Salma's question: who decided that it is a 91?

## References

- *Intelligent security tools: defining artificial intelligence*, National Cyber Security Centre (UK), April 2019, under review: https://www.ncsc.gov.uk/collection/intelligent-security-tools/defining-artificial-intelligence
- *Artificial intelligence, ITSAP.00.040*, Canadian Centre for Cyber Security: https://www.cyber.gc.ca/en/guidance/artificial-intelligence-itsap00040
