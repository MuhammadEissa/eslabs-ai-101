# S05-L02 — The list that nobody has

## Overview

You cannot assess, protect or stop an AI tool that you do not know about. The list of known tools is often shorter than the list of used ones. This lesson shows where to look, how to join sources that contradict each other, and how to ask people so that they tell you the truth.

## Learning objectives

- **AI101-S05-O2** Build an AI inventory, including unapproved tools

## 1. Two, or perhaps more

Amber Gazelle Hotels is a fictional group of six hotels. In May 2027 the general manager asks: "How many AI tools do we use?" The IT manager answers at once: "Two. The chat on our website, and the assistant in the office package."

The answer is honest. It is the list of tools that IT has bought. But the guard company's cameras in the car parks send a message when a person stands near the cars for a long time. The events team pays for a tool that draws table plans and pictures of the room. And since the last update, the telephone system writes a short summary of each call, with the caller's name, and stores it for a year. Nobody asked for this function. It was simply there.

**Before you read on:** how could you find these three tools without asking every one of 900 employees? Write down one place to look for each of them.

There are several right answers. The events team pays, so there is a bill. The guard company has a contract, and its guards know what the cameras do. The telephone system is on the list of ordinary software, and its supplier wrote a message about the update. Three tools, three different places. No single source shows all of them.

An **AI inventory** is the list of all AI systems that an organisation uses, with the purpose, the owner, the data and the status of each one. It is the base for everything else in this session. NIST's framework for AI risk also asks for a way to "inventory AI systems".

## 2. What goes on the list

### What counts as AI

You need one definition for the whole organisation, or you will discuss every line. In Session 1 you separated AI from ordinary programs. For an inventory, a short working test is enough:

> Did it, or a part of it, learn from examples or data?

If yes, it goes on the list. A tool that writes free text, or makes pictures or sound from a description, counts as learned unless its supplier shows otherwise. A program that only follows rules typed in by people does not go on the list.

**Before you read on:** try the test on the cameras in the car parks. The guard company says: "They are ordinary cameras." A guard says: "I get a message when somebody stands there for a long time. It does not come for cats." The data sheet says: "Person detection, trained on two million pictures." Is it AI, and which of the three sentences tells you?

It is. The data sheet settles it, because "trained on pictures" means that a part of the system learned from examples. The guard's sentence is a good hint. The company's sentence describes what people call the product. If no paper tells you, ask the supplier: "Did this function learn from data, or does it follow fixed rules?"

### What a line holds

| Column | The question behind it |
|---|---|
| Number and name | How do we speak about it without confusion? |
| Why it is AI | Which part of the test does it meet? |
| Purpose, and who uses it | What is it for, and in which departments? |
| Owner | Who answers for the use? |
| Highest data class | What is the most sensitive thing that goes in? |
| Status | Approved, in test, no approval found, stopped |
| Evidence | Where did we see it? |
| Need | What did people want to achieve with it? |

Two columns are often left out, and later you miss them. **Evidence** lets another person follow your work and see how sure it is. **Need** tells you what to offer when a tool has to go.

Give **one line to each system,** with all its departments in it. If the same assistant is used for two very different purposes, keep one line and list both uses. They will be assessed separately, as Lesson S05-L03 shows. A function inside a larger product gets its own line, because it can be switched on and off by itself, and because it may take other data than the product around it.

## 3. Three rows, one tool?

The security team of Amber Gazelle Hotels looks into three places and finds this:

| Source | Row |
|---|---|
| Payments | 14 May, Events, "Bluefin Software, 3 users, one year" |
| Sign-ins with the work account | "SalonSketch" may read the calendars of three people in Events |
| Talk with Events | "Our drawing tool makes a picture of the room for the customer." |

**Before you read on:** how many tools are these? Write one line for the list: name, department, data. Then write what you would still ask.

It is probably one tool. The department and the number of people agree, and each row gives a part that the others lack. The bill knows the price and the supplier. The sign-in knows what the tool can read: three whole calendars, with customers' names. Only the talk knows the purpose. Ask Events to confirm that the three rows belong together, and whether the tool needs the calendars at all.

So ask two questions about every row: **What does it prove? What can it not know?**

| Source | It proves | It cannot know |
|---|---|---|
| Payments, expense claims | Somebody paid | Whether anybody uses it. Free tools are missing |
| Web proxy, DNS records | Which websites were opened, and from which department. A proxy also shows how much was sent; DNS shows only that a name was looked up | Why. Private phones are missing |
| Sign-ins, installed software | A tool has access, or is installed | What people do with it |
| Update messages from suppliers | A product has a new function | Whether anybody uses it |
| A survey or a talk | What people do, and why | What they forget, do not see as AI, or do not dare to say |

A **web proxy** is a program through which the web traffic of an office passes. DNS turns the name of a website into its address. If you work in a security operations centre (SOC), you already read these records to find attackers. Here you read the same records to find a need.

Take at least one technical source and one talk. When two rows disagree, believe the one that describes what happens. If you cannot decide, write "to be confirmed" and the name of the person who can answer.

Here is another pair. The list of installed software shows the browser add-on "DunlinMail" on 14 computers in Reservations. The sign-ins show that DunlinMail may read and send e-mail for three people.

**Before you read on:** which of the two rows would you follow up first, and why?

The second. An add-on that is installed may never have been opened. For three people, the tool can already read guests' e-mails and write in the person's name. Ask these three what they use it for, and look at what else it may do. The other 11 come next: ask whether they still need it.

These records are data about colleagues. Ask your privacy and legal colleagues first, and work with departments and totals where you can. You want to know which tools exist. You do not need to know who read what at 14:10.

## 4. Unapproved is a message

**Unapproved AI**, often called shadow AI, is AI that people use for work without the approval of their organisation. Some of it has to stop on the same day. How you say this decides what you will hear next time.

> **Message 1.** Your department uses an unauthorised AI tool. This is a breach of the IT policy. Access has been removed. Any further breach will be reported to Human Resources.

> **Message 2.** We saw that Events uses SalonSketch to show customers a room before they book. We had not offered you anything for this. The tool can read three whole calendars with customers' names, and we have no contract with the company that covers this. So please remove its access today; the service desk will show you how. Use the photographs of the rooms for now. I will come on Wednesday at ten to see what you need.

**Before you read on:** both messages stop the same access. What will the other departments write in the next survey after message 1?

Probably "We use no AI". Message 2 says what was seen and why it has to stop. It also shows that somebody has understood the work of the events team. It is friendly, and it still names the problem.

Being fair does not mean looking away. If personal data has already gone out, the people who are responsible for privacy must hear about it, as Lesson S04-L04 showed. A person who knows the rule and breaks it on purpose is a matter for their manager. But a tool that ten colleagues use in the open is usually a sign that something is missing: an approved tool, an answer, or five minutes of explanation.

So write down the need for each unapproved tool. When you read the column from top to bottom, it is a list of what to buy or build next.

## 5. Keep the list true

An inventory starts to age on the day it is finished. Tie it to things that happen anyway:

- **When somebody buys.** The purchase form asks: "Does this product use AI, or can AI be switched on in it?"
- **When a product is updated.** The owner of each important product reads the update message and reports new AI functions. If the contract or the settings allow it, new functions stay off until somebody has looked.
- **When somebody asks for a tool.** The request itself becomes a line, also when the answer is no.
- **At fixed times.** Twice a year, compare the list with the payments and the network records again.
- **When a tool goes.** Set the status to "stopped", with the date. Do not delete the line. Somebody will ask one day what the tool was used for, and where its data is.

## Worked example

### Task

On Monday 17 May 2027 the IT manager of Amber Gazelle Hotels has to say whether the "summary of calls" in the telephone system belongs on the list. The reception manager says: "We do not use AI on the telephone."

### Input

Three sources: the list of installed software (the telephone system, version 9), the supplier's message about version 9, and a talk with two receptionists. The IT manager looks at no recording and no summary, because the question can be answered without them.

### Answer

The supplier's message says: "New in version 9: each call gets a short written summary. The function is active after the update." The receptionists say: "Yes, there is a text under each call now. It is practical. We thought that a colleague in the head office writes it."

### Check

| Question | Evidence | Result |
|---|---|---|
| Is it AI? | It turns speech into a new text. The supplier confirms by e-mail that a trained model does it | Yes |
| Is it used? | Two of two receptionists read the text | Yes, at least in one hotel |
| Which data goes in? | Everything that a caller says: names, dates, sometimes a health problem or a card number | The most sensitive class |
| Did anybody approve it? | No decision is found. The function came with the update | Not approved |
| How many hotels? | All six have version 9. Only one was asked | To be confirmed |

The "no" of the reception manager was not a lie. Nobody had told the reception manager that the function exists.

### Decision

The function gets its own line, separate from the telephone system. The IT manager proposes to switch it off in all six hotels until the use has been assessed, and the general manager agrees on the same day. The privacy colleague hears about it on that day too, because callers' health details and card numbers have been stored for weeks. The reception manager becomes the owner of the question whether the hotels want it at all. The line in the inventory names the need, "remember what a caller asked for", and one open point: how the stored summaries of the last weeks are to be deleted. The supplier is asked in writing.

## Knowledge check

1. The payments of a hotel show a yearly plan for "RoomWriter", paid in January. The network records of April and May do not show it at all. Does it go on the inventory as "in use"?

Answer: Not yet. The payment proves a purchase. Ask the department that paid. Perhaps nobody opens the tool, perhaps it runs on a private phone, or perhaps the website has another name. Until you know, write "to be confirmed", with the name of the person whom you have asked.

2. One colleague reports "the writing helper", another "the green button in the mail program". Both work in Reservations, and both say that it answers guests' e-mails. How many lines do you write?

Answer: Probably one, but look first. Let one of them show you the function, and ask the other whether it is the same. Two names from the same department with the same purpose often mean one system. Two lines for one system would later get two owners and two different decisions.

3. Why does the inventory have a column for the need?

Answer: Because the need stays when the tool goes. The column shows what people were trying to achieve, so that you can offer an approved way. It also changes the talk from "who broke the rule?" to "what was missing?".

## Key terms

- **AI inventory** — The list of all AI systems that an organisation uses, with the purpose, the owner, the data and the status of each one.
- **Unapproved AI (shadow AI)** — AI that people use for work without the approval of their organisation.
- **Web proxy** — A program through which the web traffic of an office passes, and which keeps a record of it.

## Summary

- No single source shows every tool. Join at least one technical source with what people tell you.
- Ask of every row what it proves, and what it cannot know.
- One line for each system, and a separate line for an AI function inside ordinary software.
- Write down the need behind each unapproved tool, and offer a way to meet it.
- **At work this week:** choose one product that your team has used for years. Read its last three update messages, and look for a function that writes, scores, recommends or summarises.

## References

- *Artificial Intelligence Risk Management Framework (AI RMF 1.0)*, NIST AI 100-1, National Institute of Standards and Technology, January 2023: https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf
- *Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile*, NIST AI 600-1, National Institute of Standards and Technology, July 2024: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf
