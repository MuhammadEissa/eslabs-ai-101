# S02-L04 — Who holds it, who updates it, who carries the work

## Overview

"It is open" and "it runs in our own building" sound like safety. "It is in the cloud" sounds like risk. None of these sentences is enough for a decision. This lesson separates two questions that are often mixed up, and gives you four points with which you can compare any offer.

## Learning objectives

- **AI101-S02-O4** Compare open-weight and closed models, and cloud and local hosting

## 1. Two questions, not one

It is Monday 10 May 2027. At Al Noor Health, two colleagues discuss where a new language model should run. One says: "We take an open model, so our data stays here." The other says: "Cloud is safer, because the supplier has more security people."

Both may be right, and neither sentence follows. They mix two questions:

1. **Can you get the model itself?** Is it possible to download it and keep a copy?
2. **Where does it run?** On whose computers is your text processed?

**Before you read on:** look at the first sentence again: "We take an open model, so our data stays here." What else must be true before the data really stays here?

The model must also **run** on the hospital's own computers. A model that everybody can download can still run at a cloud company, and then your text goes there. "Open" answers question 1, and "our data stays here" depends on question 2.

**Checked on 26 December 2026.** Offers and conditions change. The four points in section 4 are made so that you can use them again with next year's offers.

## 2. Can you get the model? Closed and open-weight

In Lesson S02-L03 you met the weights: the numbers in which a model holds what it learned.

With a **closed model**, the maker keeps the weights. You send your text to a service and get an answer back. You can use the model, but you cannot have it.

With an **open-weight model**, the maker publishes the weights. You can download them, keep a copy, run them on computers of your choice, and often train the model further for your own job.

A maker can do both. In 2025, OpenAI, which was known for closed models, also published two open-weight models under the name gpt-oss. So "open or closed" is a property of **one model**. It is not a property of a company.

### Open-weight is not open source

People use the two words as if they were the same. They are not.

With open-source software, you get the source code, and you may use, study, change and share it. The Open Source Initiative, which looks after the best-known definition, has written one for AI too. For a machine-learning system it asks for three things: the weights, the code that trained and runs the model, and detailed information about the training data.

An open-weight model may give you the first of the three only. Think of a cake. You get the cake, and you can eat it and put cream on top. You do not get the recipe or the list of ingredients.

| | Closed | Open-weight | Open source (Open Source Initiative) |
|---|---|---|---|
| Use through a service | yes | often | often |
| Download the weights | no | yes | yes |
| Training code | no | often missing | yes |
| Detailed information about the training data | no | often missing | yes |
| Conditions of use | the contract | its own licence; read it | an open licence |

Why does it matter for security? In open-source software, others can read the code and find a weakness. In a file of weights there is nothing to read. It is a very long list of numbers. If a model was trained with manipulated data, you will not see it by looking. CISA, the US cyber security agency, goes further in its guidance of July 2026. It tells US agencies to be careful even with models that carry an open-source licence, because the training data itself does not have to be public.

Two consequences:

- **"Open, so everybody has checked it" is wrong.** Many people may have used it. Using a model does not show what is wrong in it.
- **Read the licence.** Some allow almost everything. Others forbid certain uses or set conditions for companies. "Free to download" is not the same as "free for every purpose". Ask the person who is responsible for contracts.

## 3. Where does it run? Cloud and local

With **cloud hosting**, the model runs on computers of a supplier. Your text travels there and the answer travels back.

With **local hosting**, it runs on computers that your organisation controls: in its own server room, or on a laptop.

Put the two questions together, and you get four fields:

| | Runs at a supplier (cloud) | Runs with you (local) |
|---|---|---|
| **Closed** | The most usual form of an AI assistant | Only if the maker offers it, under a special contract |
| **Open-weight** | A cloud company runs a published model for you | You download the weights and run them yourself |

The field "open-weight, runs at a supplier" is the one that people forget. The model is "open", but your text still leaves your organisation.

There are also forms between the two, for example a part of a cloud that is reserved for one customer. Ask about the four points of the next section.

### "Local" does not mean "safe"

A model in your own server room does not send your text to a supplier. That is a real advantage, and for some data it decides the matter. But the rest of security does not come with it. You still need to answer:

- Who may use it, and who can read the log of the questions?
- Who installs the security updates of the server, and of the program that runs the model?
- Where did the file come from, and is it really the file that the maker published?
- Does the program around it send anything out, for example error reports?

Joint guidance by the cyber security agencies of the USA and partner countries says it for models from outside: "Do not run models right away in the enterprise environment." It advises you to inspect them first in a separate, secure area. A model file is a file from the internet. Treat it like one.

## 4. The four points

These four points work for every offer. Fill in the table before you talk about how clever the model is.

| Point | Closed, in the supplier's cloud | Open-weight, on your own computers |
|---|---|---|
| **Who holds the data?** | The supplier receives it. The contract says how long it is kept, who may read it and whether it is used for training | You. Nobody outside receives it, if the program is set up in this way |
| **Who updates?** | The supplier. New versions come without work for you, and an old version can disappear | You. Nothing changes without you, and nothing gets repaired without you |
| **Who carries the work?** | Mostly the supplier. You still manage accounts, data classes and checking | You: servers, access, logs, updates, tests, and somebody for the weekend |
| **What does it cost?** | Usually a price for use. It grows with use | Computers and people. You pay also when nobody uses it |

If a cloud company runs an open-weight model for you, the answers for data and work look like the left column. The updates may be different. You may be able to stay on the version that you tested, or take the same weights to another supplier. Ask.

### Who updates: an advantage and a risk

With a cloud service, the supplier removes old versions. Anthropic, for example, wrote in December 2026 that it gives at least 60 days' notice before a public model is retired, and that requests to a retired model then fail. If your process depends on one version, you have those days to test the next one. Write into the plan who does this.

With a local model, nobody takes the version away. It can run for years. That sounds good until a weakness is found in the program that runs it. The maker of a downloaded file does not come to your server room. If nobody in your organisation has this job, the honest answer to "Who updates?" is "nobody".

### Three weak arguments

- **"Local is free."** The download may be free. The server, the electricity and the people are not.
- **"Cloud suppliers read everything."** Some contracts forbid it, or allow it only in certain cases. Read yours.
- **"The contract says that they do not train on our data, so we may send everything."** Not training is one promise. The text still lies with the supplier for some time. Your own rules on data classes still count.

## 5. A way to decide

1. **Start with the data.** Which class is it, and where may it go? If it may not leave your organisation, all cloud offers are out, however good they are.
2. **Then look at your people.** Who will run and update it, on a normal Tuesday and in August? If there is nobody, local hosting is out, or you need a partner.
3. **Then at the job.** Which of the offers that are left is good enough in your test?
4. **Then at the cost,** for a whole year and with the work of your own people.
5. **Plan the way out.** What happens if the supplier stops, or the price doubles? Can you take your examples, your requests and your data with you?

If step 1 and step 2 remove everything, that is a result too. Then the job is done without this kind of AI for now, or the data is changed so that it may travel. Masking and leaving out are the subject of Session 4.

At Al Noor Health, the policy names the tools and the data classes. AnhAssist runs at a supplier and is approved for Public and Internal data. A model on the hospital's own servers would not be approved by itself either. It is a new system, so it needs its own approval. "It runs here" answers the first point of four.

## Worked example

### Task

On Tuesday 11 May 2027, Reem Saab asks for a tool that turns the published visiting rules into easy language and into six languages. The texts are on the website. She needs about ten texts a month. Which offer fits?

### Input

Salma Idris has two offers. *Offer 1:* a closed model in a supplier's cloud, paid by use. *Offer 2:* an open-weight model that the digital services team would run on a hospital server. Both had the same test: five old texts, read by colleagues who speak the languages. Four of five were usable in both cases.

### Answer

Salma fills in the four points.

| Point | Offer 1 | Offer 2 |
|---|---|---|
| Data | The supplier receives public texts | Stays in the hospital |
| Updates | By the supplier, with notice | By the digital services team |
| Work | Accounts, and reading the results | The same, and a server to look after |
| Cost | Very little for ten texts a month | A server that is idle most of the time |

### Check

The first point usually decides against the cloud. Here it does not. The texts are Public, and everybody can read them already. Salma checks this with the text list: all ten are on the website today. Then she asks the digital services team who would update the server of offer 2. The answer is "we would find somebody".

She also asks what happens if somebody pastes something else into offer 1, such as a patient's letter. That is a real risk, and it comes from the way people use the tool. A server in the hospital would make the harm smaller. The rule about data classes is needed in both cases.

### Decision

Salma recommends offer 1, for published texts only. It is a new system, so it needs its own approval before the first use. The reasons: the data may go there, nobody has time for a server, and the results are equally good. A colleague who speaks the language reads every text before it appears. She writes down one condition for a new decision: if the tool is ever wanted for letters to patients, the comparison starts again at point 1.

## Case

Wadi Lines is a fictional company that runs long-distance coaches. Omar, its security engineer, works with two other people in IT. After each trip, drivers write a short report in their own words, about 60 a week. Some reports name passengers, and a few describe an illness or a quarrel. The company wants a language model that writes one page every Monday: what were the most common problems of the week?

The operations manager writes to Omar:

> I found a model that anybody can download, so we are not in the hands of a supplier. It is free. A cloud company will run it for us, so our passengers' data stays with us and we have no work. Can we start on Monday?

What Omar knows: the maker's page offers the weights, with a licence of its own. The cloud company's offer names a price for each month. It does not say how long the texts are kept.

1. Find three statements in the message that are wrong or not supported, and correct each one.
2. Fill in the four points for this offer. Write "not stated" where Omar does not know.
3. What should Omar recommend, and which part of the reports does the job not need?

**This Case is practice. You do not submit it.** Write your own answers before you read on.

### Model answers

**1. The statements.** Any three of these four. *"The data stays with us":* anybody can download the model, but this one runs at a cloud company. The reports with passengers' names go there. *"It is free":* the weights may be, and the cloud company asks for a price each month. Omar must also read the licence before a company uses the model. *"We have no work":* Wadi Lines still manages the accounts, checks the page every Monday and answers for its passengers' data. *"Not in the hands of a supplier"* is half true. The company depends on the cloud company today, and it could take the same model to another one.

**2. The four points.** *Data:* the cloud company receives the reports; how long it keeps them is not stated. *Updates:* not stated. Omar asks who changes the version, and whether Wadi Lines hears about it first. *Work:* the cloud company runs the server; accounts, checking and responsibility stay with Wadi Lines. *Cost:* a price for each month; the time for checking comes on top.

**3. The recommendation.** Not on Monday. The reports hold personal data and sometimes health information, and nobody knows how long the texts are kept. Omar asks for the missing answers and brings in the person who is responsible for personal data. Running the model in the company is no quick way out: three people already have enough to do, and somebody would have to update it.

The job does not need any names or illnesses. A page about common problems needs only what went wrong, on which route and when. If these parts are left out before the texts travel, the first point looks much better. Session 4 shows how to do this, and why it needs care. A good answer also asks whether the person who reads these 60 reports already knows the most common problems.

## Knowledge check

1. A cloud company offers an open-weight model as a service. Who holds your data, and what does "open-weight" change about this?

Answer: The cloud company receives your text, and the contract says what it may do with it. "Open-weight" changes nothing about this. It means that the weights can be downloaded, so you could move the same model to another place later.

2. Your team wants to run a downloaded model on its own server. Name two jobs that a supplier would do in a cloud service, and that are now yours.

Answer: For example: security updates for the server and for the program that runs the model; tests before a new version; access rights; storing and protecting the log; checking where the file came from; somebody who acts when it fails.

3. Why can "the supplier updates it for you" be an advantage and a risk at the same time?

Answer: You get repairs and better versions without work. But the behaviour can change, and an old version can be switched off. You need your own examples to test the new version, and a person who does it in time.

## Key terms

- **Closed model** — A model whose weights the maker keeps; you can use it only through a service or a product.
- **Cloud hosting** — The model runs on a supplier's computers, and your text is sent there.
- **Local hosting** — The model runs on computers that your own organisation controls.
- **Open-source AI** — By the Open Source Initiative's definition, an AI system that may be used, studied, changed and shared, with its weights, its code and detailed information about its training data.
- **Open-weight model** — A model whose weights are published, so that others can download and run it; the training data and code may stay secret.

## Summary

- Two questions: can you get the model, and where does it run? The answer to one does not give you the other.
- Open-weight is not open source, and neither word means "checked".
- Compare every offer by four points: who holds the data, who updates, who carries the work, and what it costs.
- Local hosting keeps the text in your organisation, but you must then do the updates, manage access and have somebody on call.
- **At work this week:** take one AI tool that your organisation uses, and fill in the four points. Write "not stated" where you do not know, and ask.

## References

Read on 26 December 2026.

- *The Open Source AI Definition 1.0*, Open Source Initiative: https://opensource.org/ai/open-source-ai-definition
- *Open Weights: not quite what you've been told*, Open Source Initiative: https://opensource.org/ai/open-weights
- *Open Source Software: Security Principles and Practices*, CISA, 30 July 2026: https://www.cisa.gov/sites/default/files/2026-08/open-source-software-security-principles-and-practices.pdf
- *Deploying AI Systems Securely*, NSA, CISA, FBI and partners, April 2024: https://www.ic3.gov/CSA/2024/240415.pdf
- *Introducing gpt-oss*, OpenAI: https://openai.com/index/introducing-gpt-oss/
- *Model deprecations*, Anthropic: https://platform.claude.com/docs/en/about-claude/model-deprecations
