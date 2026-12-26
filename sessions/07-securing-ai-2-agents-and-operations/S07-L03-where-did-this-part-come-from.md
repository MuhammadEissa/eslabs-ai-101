# S07-L03 — Where did this part come from?

## Overview

An AI system is put together from parts that other people made: a model, data, and small programs that connect it to your systems. Each part can be weak, can be changed, or can disappear. In this lesson you list the parts, ask three questions about each one, and decide what may change without you.

## Learning objectives

- **AI101-S07-O3** Manage model, data and plug-in supply chains

## 1. Nothing was changed, and everything was different

At Tamra Meals (fictional), Bassam, the purchasing manager, calls Rawan, the security engineer, on Tuesday 4 May 2027. "Since this morning our agent Basket writes the weights in pounds. Yesterday it was kilograms. Who changed something?"

Rawan asks the developer. Nobody at Tamra Meals has touched anything: no new program, no new instruction, no new setting. After an hour Rawan finds the reason in an e-mail from the supplier of the model. "On 4 May, the name `buyer-model-latest` will point to our new version. Most customers will notice no change." The e-mail had gone to a former colleague.

The company had not chosen a model. It had chosen a *name*, and the supplier decides what stands behind it.

Nothing bad happened, because Bassam looked. But think of the review in Lesson S07-L01. Everything that Rawan had tested was tested with the old version.

This is a **supply chain**: all the people, companies and parts on which your system depends. You know the idea from ordinary software. For AI it has more links, and some of them are hard to look into.

## 2. Three kinds of parts

| Kind | Examples | What can go wrong |
|---|---|---|
| **Model** | A supplier's cloud service; a model file from a public collection; a small addition that adapts a model to a task | A new version behaves differently. A file is not the one that you think it is. A model was trained with bad examples |
| **Data** | Training examples; the documents that the search reads; price lists and product tables from outside | Somebody adds false or harmful content, on purpose or by accident. Nobody updates it |
| **Plug-ins** | Connectors to e-mail, a calendar or the list of staff accounts and groups (a directory); ready-made tools; shared instructions | It can do more than you need. Its maker changes it. It sends data elsewhere |

A **connector**, also called a plug-in, is a small program from a third party that links an AI system to another system. It usually brings one or more tools with it. It also needs a key or an account for your system, and this makes it interesting for attackers.

People often use the term **model supply chain** for the first line: everybody who has built, trained, changed, packed or delivered the model before it reaches you.

OWASP has an entry for each view: LLM04:2026 Supply Chain, LLM05:2026 Data and Model Poisoning, and, for agents, ASI04:2026 Agentic Supply Chain Vulnerabilities. The last one adds an important thought. Agents can load tools and other parts while they are *running*. So the list of parts that you checked on Monday may not be the list of Thursday.

## 3. Three questions for each part

You do not need to understand how a model is built. Three questions are enough for a first check.

### Where does it come from?

Name the maker and the place from which you got it. A public collection of models tells you where the file was, but not who made it. Anybody can put a file there under a name that looks like a known one. So write down the exact name, the version and the address. If you cannot find out who made a part, this is already your answer: do not use it for real work.

### Who can change it?

This is the question that was missing at Tamra Meals. For each part, find out:

- Can the maker change it without asking you? For a cloud model and an automatic update, the answer is usually yes.
- Can somebody inside your organisation change it? Who can edit the instructions, or add a document to the search?
- Would you notice?

### What can it reach, and what does it bring in?

A connector stands between two systems. Look in both directions. Which rights did you give it in your system? And whose texts and tools does it bring in? The description of a tool is also text that the model reads. If its maker writes something misleading there, your agent reads it with every request.

### Before you read on

Tamra Meals is offered a free connector to a weather service, "so that Basket can order less soup on hot days". Its page says:

> Works with every agent. Updates itself. Needs permission to read and send e-mail, so that you get weather warnings.

Which of the three questions has a bad answer? Find one problem for at least two questions before you read on.

- **Who can change it?** "Updates itself": the maker decides what runs in your system, at any time.
- **What can it reach, and what does it bring in?** It wants to read and send e-mail. For the weather, it needs neither. A connector that asks for more than its job brings a risk without a benefit.
- **Where does it come from?** The page names no maker. That is an open question, and it alone is enough to wait.

## 4. Five habits that help

**1. Keep a list of parts.** Write down each model, data source and connector, with version, maker, owner in your organisation and the date of the last check. For software, such a list is called an SBOM, a *software bill of materials*. For AI systems you may meet the name AIBOM. A spreadsheet is a good start. In Session 5 you built an inventory of AI *systems*. This list looks *inside* one system. Basket's list could begin like this:

| Part | Version | Maker | Our owner | Can change without us? | Switch off |
|---|---|---|---|---|---|
| Model | `buyer-model-latest` | Supplier | Nobody yet | Yes | Developer |
| Price lists | Today's e-mails | 25 suppliers | Bassam | Yes | Close the mailbox |
| Instructions | 3 May | Developer | Rawan | No | Go back to the last version |

**2. Fix the version.** Choose an exact version where the maker allows it, and not "latest". This is called **version pinning**. A new version then arrives on the day that you decide. It has a price: you must look for updates yourself, because an old version may keep a known weakness. So a fixed version needs a date on which somebody checks it.

**3. Treat a new version as a change.** Read what is new. Try your own test questions, and compare with the old results. For a connector, compare the list of tools and of rights **before and after**, and compare it with the job of the agent. Then let the owner say yes. The NCSC's guidelines say why: changes to data, models or prompts can lead to changes in the behaviour of the system.

**4. Check that it is the real thing.** Get files only from the maker's own address. Many makers publish a **hash**, a short value that is calculated from a file. If one character of the file changes, the hash is different. Some also sign their files. Then you know that the file comes from this maker and was not changed on the way. Here a signature is a digital seal by the maker. It is not the malware signature of Session 1.

**5. Know how to take it out.** For each part, write down how you switch it off and what still works without it. If a connector turns out to be bad on a Friday evening, you do not want to begin by asking who has the password.

### What a signature does not tell you

Be careful with habit 4. A correct signature proves *who sent it* and *that it is unchanged*. It does not prove that it is good. If the maker was careless, or if somebody broke into the maker, a bad file carries a perfect signature. OWASP makes this point about models: signing shows where a model comes from, and it does not show that it is safe.

The same is true for a "passed" from a scanning program. It finds known problems. A model that was trained to behave badly in one rare situation can look normal in every test that you think of. This is no reason to skip the check. It is the reason why the limits of Lesson S07-L01 must hold, even when a part is bad.

## 5. Data is a part too

People check programs and forget data. Yet for an agent, data often decides what happens next.

**Data poisoning** means that somebody puts false or harmful content into the data that a model learns from or uses. In Lesson S06-L02 you saw one form of it, an order hidden in a page. Another form needs no order at all. If somebody changes "price per kilogram" in a shared table, the agent calculates correctly with a wrong number.

It also happens without any enemy. A colleague copies an old table over the new one. A partner changes the unit. OWASP's entry covers unsafe processes as well as attacks.

Four questions help with each data source:

1. **Who can write to it?** By name or by role.
2. **Would we see a strange change?** Compare the new table with the last one: number of rows, highest and lowest value.
3. **Can we go back?** Keep the last good versions.
4. **When does it get old?** Give each source an owner and a date.

What about data that your organisation gives *away*? If you use a supplier's service, your own texts are a part of its supply chain. The questions about training and storage were in Session 5. Ask them again when a new version or a new connector comes.

## 6. How much checking is enough?

You cannot examine everything, and a small team has to choose. Look at what the part can *do* in your system.

| The part can… | Example | Enough for a start |
|---|---|---|
| Only show something to a person | A weather box on a page | Maker known, on the list |
| Read internal data | A connector to the calendar | Plus: smallest rights, fixed version, owner |
| Change something, or send something out | A connector to orders or e-mail | Plus: test before each new version, approval by the owner, a tried switch |
| Shape every answer | The model, the instructions | Plus: your own set of test questions, repeated after each change |

If a supplier will not tell you when it changes something, you have learned a fact about the supplier. Write it into the table. You can still decide to use the service, for a job in which a surprise does little harm.

And one honest sentence belongs in every review: *we rely on this maker*. A list and a contract reduce the risk. They do not remove it.

## Worked example

### Task

Bassam wants a connector called MarketLink. It would let Basket take prices directly from the wholesale market, with no more e-mails from outside. Rawan has to say yes or no by Thursday.

### Input

Rawan has the maker's page, the list of rights that MarketLink asks for, and the text of its tool descriptions. She installs nothing on the real system. Tamra Meals' own price data stays out of the trial, because the contract is not signed.

### Answer

This is what MarketLink would do, by its own description. It brings three tools: `get_prices`, `get_history` and `place_bid`. The maker is a company in Dubai with a contract, an address and a person for security questions. Updates are automatic, but a customer can turn this off. The data stays in the region, says the page.

### Check

Rawan takes her three questions and compares each answer with a document.

| Question | Evidence | Result |
|---|---|---|
| Where does it come from? | The market's own website names this company as the maker | Good |
| Who can change it? | "Automatic" is the standard setting. Version 3.1 can be fixed | Must be changed |
| What can it reach, and what does it bring in? | It needs an account at the market. `place_bid` can buy goods. It is not needed for prices | Too much |
| The page says "stays in the region" | The contract says nothing about it | Not known: ask |

She reads the three tool descriptions as the model would read them. They speak only about prices and dates. She keeps a copy, so that she can compare it with the next version.

She thinks about the data as well. Prices from the market replace e-mails from 25 senders. So much less outside text reaches the agent. But one wrong number from the market would now reach every order.

### Decision

Rawan says "yes, with four conditions":

1. Version 3.1 is fixed. Each new version goes through a trial with last week's prices.
2. `place_bid` is switched off, and the account at the market may only read.
3. If a price differs from yesterday's by more than 30 per cent, Basket does not use it, and Bassam looks at it.
4. The maker answers the open question about the place of the data in writing before the start.

Bassam becomes the owner of MarketLink. Rawan adds it to the list of parts with the version, the maker, the four conditions, the date and the way to switch it off. The 30 per cent is their own choice, and they will look at it again after a month.

## Knowledge check

1. A museum downloads a model file from a public collection. The page has 10,000 downloads and a friendly description. What is still missing before it may be used for real work?

Answer: The maker, and proof that the file is really theirs. A number of downloads shows that a file is popular. The museum should find the maker's own page, compare the hash or the signature, write down the exact version and try the model with its own questions.

2. A colleague says: "The connector is signed by its maker, so we can skip the test of the new version." What do you answer?

Answer: The signature shows who sent it and that nobody changed it on the way. It says nothing about what the new version does. Compare the tools and rights with the old version, and run the usual test.

3. An agent for a car park uses a table of prices from the city. One day all prices are 100 times too high, and nobody attacked anything. Is this a supply chain problem, and which control would have caught it?

Answer: Yes. The table is a part from outside, and it changed without a check. A comparison with the last version, such as a highest value, would have stopped the new table before the agent used it.

## Key terms

- **Connector (plug-in)** — A small program, usually from a third party, that links an AI system to another system and often brings tools with it.
- **Data poisoning** — False or harmful content is put into the data that a model learns from or uses, on purpose or by accident.
- **Hash** — A short value calculated from a file; if the file changes, the value changes.
- **Model supply chain** — Everybody who has built, trained, changed, packed or delivered a model before it reaches you.
- **Version pinning** — To use one exact version of a part, so that a new version arrives only when you decide.

## Summary

- An AI system depends on models, data and connectors from others. List them, with version, maker and owner.
- For each part ask: where does it come from, who can change it, what can it reach and what does it bring in?
- A new version is a change. Compare tools and rights before and after, and let the owner say yes.
- A signature proves origin and that the file is unchanged. It does not prove that the part is safe.
- **At work this week:** find out for one AI tool whether its model or its connectors can change without anybody telling you.

## References

- *Secure development*, in *Guidelines for secure AI system development*, National Cyber Security Centre: https://www.ncsc.gov.uk/collection/guidelines-secure-ai-system-development/guidelines/secure-development
- *Secure operation and maintenance*, in the same guidelines: https://www.ncsc.gov.uk/collection/guidelines-secure-ai-system-development/guidelines/secure-operation-maintenance
- *LLM04:2026 Supply Chain*, OWASP GenAI Security Project: https://genai.owasp.org/llm2026/llm042026-supply-chain/
- *LLM05:2026 Data and Model Poisoning*, OWASP GenAI Security Project: https://genai.owasp.org/llm2026/llm052026-data-and-model-poisoning/
- *OWASP Top 10 for Agentic Applications 2026*, OWASP GenAI Security Project, OWASP Foundation: https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/

The OWASP titles are used under the licence CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). The explanations are written by this course.
