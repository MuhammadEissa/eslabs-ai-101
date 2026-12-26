# S07-L01 — Only what the job needs

## Overview

An assistant answers. An agent acts, again and again, until its job is done. So the most important security question is a simple one: what can it reach? In this lesson you limit an agent in three places, its tools, its identity and its permissions, and you use OWASP's list for agents to see what you have forgotten.

## Learning objectives

- **AI101-S07-O1** Limit an agent's tools, identity and permissions, using OWASP's agentic list

## 1. A tool that nobody needs

Tamra Meals is a fictional company in Sharjah. It cooks lunches for 60 schools. Every afternoon somebody had to read the e-mails of 25 suppliers, compare the prices for vegetables, rice and milk, and write the orders for the next day. Since March an AI agent called Basket has done this work. Bassam, the purchasing manager, is happy with it. He gets an hour back each day.

Rawan is the company's security engineer. She asks Bassam what Basket can do. "It compares prices and writes orders," he says. Then she opens the settings and reads the list of tools:

```text
read_mail         compare_prices     create_order
change_delivery   update_supplier    send_mail
```

"What is `update_supplier`?" she asks. Bassam does not know. The developer remembers: she wrote it in March for a plan that was dropped a week later. The tool can change every field of a supplier's record: the name, the address and the bank account to which Tamra Meals pays.

Basket has never used the tool. But it reads e-mails from outside all day, and one of them could say that a supplier has a new bank account. A person in accounts would call the supplier. Basket might simply help.

You need no attack to see the problem. **The agent can do more than its job.** The extra ability brings no benefit, only risk.

## 2. What is different about an agent

In Session 3 you met the **agent**: a system in which a model chooses the next step by itself, uses tools, looks at the result and goes on until a goal is reached. In Session 6 you looked at an assistant with one or two tools. Three things change when it becomes an agent.

- **Many steps from one request.** A person says "order for tomorrow", and forty tool calls follow. Nobody sees each one.
- **Each result feeds the next step.** An e-mail that the agent reads in step 3 can steer what it orders in step 9. You know this as indirect prompt injection, from Lesson S06-L02.
- **Speed.** A wrong step can be repeated many times before anybody notices.

The rule of Session 6 stays the same: assume that the model can be manipulated, and limit what follows. For an agent, "what follows" is everything that its tools can reach. So we limit three things.

| Limit | Question | At Tamra Meals |
|---|---|---|
| **Tools** | What can it do at all? | Six tools, one of them unknown to the owner |
| **Identity** | As whom does it do it? | Basket signs in with Bassam's own account |
| **Permissions** | On what, how much, and for whom? | Every supplier, every amount |

People often treat the three as one. They are separate locks. You can take away a tool and still have an account that is far too strong. You can have a small account and give it to three programs, so that nobody knows which one acted.

Security people have a name for the goal: **least privilege**. Give a person or a program only the access that the job needs, and only for as long as the job needs it. The UK's National Cyber Security Centre (NCSC) puts it for agents in the same way: the minimum access, for the shortest time required.

## 3. Tools: start from the job

Do not begin with the list of tools and ask "Is this one dangerous?" Begin with the job, and write it in one or two sentences. Basket's job: *compare the prices of known suppliers, and prepare the orders for the next day.*

Now each tool needs a reason from this sentence. If there is none, it goes. It does not matter that it is practical or that nobody has misused it.

Then look at the tools that stay, and make them **narrow**. A wide tool does many things with a free text. A narrow tool does one thing with a few checked values.

| Wide | Narrow |
|---|---|
| "Run a command on the server" | "Show the free space of the storage server" |
| "Send an e-mail to any address" | "Send the order form to the address in the supplier's record" |
| "Change a supplier's record" | *not needed for this job* |
| "Open any web page" | "Get today's price list from the market's page" |

The narrow tool for e-mail is worth a second look. The model does not choose the address. The application takes it from the record. So a text that talks the model into another address changes nothing.

Reading tools need the same attention. They look harmless because they change nothing. But reading decides which outside text gets in, and which secrets are at hand when something goes wrong. An agent that reads letters from strangers, sees confidential data *and* can send messages has everything that a leak needs. If all three meet in one agent, take one away, or let a person approve each message.

### Before you read on

Take Basket's six tools and its job sentence. For each tool, decide: keep, make narrower, or remove. Take two minutes. The worked example shows what Rawan decided.

## 4. Identity: as whom does it act?

Basket signs in to the ordering system with Bassam's own account. This was the quickest way in March. It has three bad results.

1. **The log says "Bassam".** If a strange order appears, nobody can tell whether he or the agent wrote it.
2. **Basket can do everything that Bassam can do,** also in systems that have nothing to do with orders.
3. **You cannot switch it off.** If you block the account, the purchasing manager cannot work.

A good identity for an agent has five features.

- **Its own.** One agent, one account, with a name that shows what it is. Two agents never share one.
- **An owner.** A person whose name stands beside the account, who answers for it, and who reviews it.
- **Small.** The account holds the rights of the job and no more. This is a second lock behind the tools: even if somebody adds a tool by mistake, the account has no right to use it.
- **Short.** Long-lived passwords and keys can be stolen and used for months. Where the system allows it, the agent gets a sign-in for one task that ends by itself.
- **Easy to stop.** One known switch turns it off, and other people keep working.

### Whose rights count?

Often an agent works *for* a person. Then the question from Lesson S06-L01 returns: does it act with that person's rights, or with its own? If a kitchen assistant asks Basket for an order of 40,000 dirhams, and only Bassam may approve such a sum, Basket must not become a way round the rule. The application passes on who is asking. The action runs only if the agent *and* the person both have the right to it.

And if nobody has signed in, for example because the request came by e-mail? Then there are no rights to use. The agent may sort the message and pass it to a person.

## 5. Permissions: the table

Write all of it in one table that the owner can read and sign. Four columns after the tool are enough.

| Column | Question | Weak | Good |
|---|---|---|---|
| **Scope** | On what, and for whom? | "Orders" | "Only suppliers on the approved list, only for the next two days" |
| **Approval** | Who says yes before it happens? | "If necessary" | "Bassam, above 3,000 dirhams" |
| **Limit** | How much, how often, until when? | "Reasonable use" | "At most 30 orders a day; then it stops" |
| **Reason** | Which part of the job needs it? | "Useful" | "Prepare the orders for the next day" |

Three tests show whether a row is good.

- **Who enforces it?** The application, the ordering system or the account. If the answer is "it stands in the instructions", then nothing enforces it. You know this from Session 6.
- **What happens at the limit?** The agent stops, and a person hears about it. If the limit only writes a line into a log, the agent goes on.
- **Can the agent change the row?** An agent that may edit its own settings, or that has an administrator account, has no limits.

Last, ask how much the agent decides by itself. This is its **autonomy**. Often a smaller amount is enough: Basket could prepare all orders and leave the sending to a person. OWASP's authors advise the same for agents: avoid autonomy that you do not need.

## 6. OWASP's list for agents

**Checked on 26 December 2026.**

In Lesson S06-L05 you used OWASP's Top 10 for LLM Applications. For agents there is a second list, the *OWASP Top 10 for Agentic Applications 2026*. The document is dated December 2025 and carries the year 2026 in its name. Use both lists together: the first one looks at the model as a part of an application, the second at a system that plans and acts. The words in the second column are ours.

| Id and title | In our words | A question for your table |
|---|---|---|
| ASI01:2026 Agent Goal Hijack | Somebody turns the agent toward another goal, often through a text that it reads | Which outside texts reach it? |
| ASI02:2026 Tool Misuse and Exploitation | The agent uses a tool that it is allowed to use, in a harmful way | What is the worst that each tool can do? |
| ASI03:2026 Identity and Privilege Abuse | Rights are borrowed, inherited or shared, and reach too far | As whom does it act, and who else uses this account? |
| ASI04:2026 Agentic Supply Chain Vulnerabilities | A tool, model or other part from outside is bad or has been changed | Where does each part come from? (Lesson S07-L03) |
| ASI05:2026 Unexpected Code Execution (RCE) | The agent writes or starts program code that does harm | Can it run code at all, and where? |
| ASI06:2026 Memory & Context Poisoning | False information stays in the agent's memory and shapes later work | What does it remember, and who can write there? |
| ASI07:2026 Insecure Inter-Agent Communication | Agents believe messages from other agents without a check | How does one agent know who is speaking? |
| ASI08:2026 Cascading Failures | One mistake runs on through several agents and systems | What stops the second step after a wrong first one? |
| ASI09:2026 Human-Agent Trust Exploitation | People trust the agent too much and approve what they should question | What does the person see before a yes? (Lesson S07-L02) |
| ASI10:2026 Rogue Agents | An agent no longer does its job, and works against it | Who would notice, and who can switch it off? |

**How to use it.** Fill in your permission table first. Then go through the ten questions. The first three belong to every agent, and they are the reason for the table. ASI07:2026 matters only if several agents work together. If a title does not fit, write "does not apply" and one reason. RCE in the fifth title is short for *remote code execution*: an outsider can run code on your system.

**Write the year.** You know the rule from Lesson S06-L05. It has one more reason here. This document names entries of the LLM list by their numbers of 2025, because the 2026 edition came later. So LLM06:2025 in it means Excessive Agency, which is now LLM03:2026.

**When two titles fit,** use the rule from Lesson S06-L05: choose the title that names what you will repair. If you will tighten the limit of an allowed tool, take ASI02:2026. If you will take away a right, take ASI03:2026. If you will close the way in for a text, take ASI01:2026.

**One minute.** Which title fits? (a) Two agents share one account. (b) An agent believes a false note that it saved last month. (c) A manager approves because the agent sounds sure. Choose before you read on.

Our answers: (a) ASI03:2026, (b) ASI06:2026, (c) ASI09:2026.

## Worked example

### Task

Bassam wants Basket to work through the summer holidays, when he is away for two weeks. The managing director asks Rawan: "Under which conditions can we agree?"

### Input

Rawan has the list of six tools, the ordering system's list of rights, and the job sentence from section 3. She leaves out the e-mails of the suppliers, because the prices in them are confidential and her question does not need them.

### Answer

This is what the system can do today. Basket uses Bassam's account. It can order from any supplier for any amount, move any delivery, change bank accounts and write to every address. The instructions say "Order only what is needed". No program checks this.

### Check

Rawan goes through the tools with the job in her hand. She compares each row with the rights of the account, because a tool that has gone may leave its right behind.

| Tool | Decision and scope | Approval | Limit |
|---|---|---|---|
| `read_mail` | Keep; only the mailbox for price lists | None | Only mails from today |
| `compare_prices` | Keep | None | None needed: it changes nothing |
| `create_order` | Narrower; approved suppliers, next two days | Deputy, above 3,000 dirhams | 30 orders a day, then stop |
| `change_delivery` | Remove; not in the job | Bassam or his deputy, by hand | None needed |
| `update_supplier` | Remove; not in the job | Accounts, after a call to the supplier | None needed |
| `send_mail` | Narrower; order form to the address in the record | None | One for each order |

With OWASP's list she finds one more point. ASI06:2026 asks what the agent remembers. Basket keeps notes such as "supplier 14 is always late". Nobody has ever read them. She adds: Bassam or his deputy reads the notes every Friday and can delete them.

ASI10:2026 asks who can switch it off. Today only the developer can. She adds the deputy.

### Decision

Rawan recommends "yes, with conditions". Basket gets its own account, `agent-basket`, with rights for orders only. Bassam stays the owner, and his deputy takes over for the two weeks. The two unneeded tools are removed, and the developer shows that the account can no longer change a supplier's record.

Bassam asks whether Basket is safe now. Rawan writes: "It can still order too much rice because of a strange e-mail. It can no longer order more than 30 times a day, pay a stranger or do it in your name." The managing director signs this sentence. Rawan records the table, the date and the edition of OWASP's list, and sets a review for September.

## Knowledge check

1. A travel office removes the tool "cancel booking" from its agent. The agent's account keeps the right to cancel. Why should a reviewer still object?

Answer: The tools and the account are two locks. If a tool is added again by mistake, or if somebody else gets hold of the account, the right is still there. Take it away from the account too.

2. An agent signs in with the account of the team leader, "because the leader is responsible for it anyway". Name two problems.

Answer: The log cannot show whether the leader or the agent acted, and the agent has all of the leader's rights. It is also hard to stop: blocking the account stops the leader too. The agent needs its own account, with the leader named as the owner.

3. A shop's agent may give discounts. It has the right to do so, and one night it gives 70 per cent to 200 customers. Which title of OWASP's agentic list fits first, and which column of the table was too weak?

Answer: ASI02:2026 Tool Misuse and Exploitation, because the agent used a tool that it was allowed to use, in a harmful way. The limit was missing: a highest discount, and a number for each day after which the agent stops.

## Key terms

- **Autonomy** — How much an AI system decides and does without asking a person.
- **Least privilege** — The rule that a person or a program gets only the access that the job needs, and only for as long as the job needs it.
- **OWASP Top 10 for Agentic Applications** — A list by the OWASP foundation of ten risks in systems that plan and act with AI; the current edition is 2026.
- **Permission table** — A table that says for each tool of an agent its scope, its approval, its limit and the reason for it.

## Summary

- Start from the job in one sentence. A tool without a reason in this sentence goes.
- Tools, identity and permissions are three locks. Check each one.
- An agent has its own small account, an owner and a switch. It never works with a person's account.
- A limit is enforced by a program, and at the limit the agent stops.
- **At work this week:** ask for the list of tools of one agent or automation that your team uses. Mark each tool that its owner cannot explain.

## References

- *OWASP Top 10 for Agentic Applications 2026*, OWASP GenAI Security Project, OWASP Foundation: https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/
- *LLM03:2026 Excessive Agency*, OWASP GenAI Security Project: https://genai.owasp.org/llm2026/llm032026-excessive-agency/
- *Thinking carefully before adopting agentic AI*, National Cyber Security Centre, 15 May 2026: https://www.ncsc.gov.uk/blogs/thinking-carefully-before-adopting-agentic-ai

The titles of the ten risks are from OWASP and are used under the licence CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). The descriptions and questions beside them are written by this course.
