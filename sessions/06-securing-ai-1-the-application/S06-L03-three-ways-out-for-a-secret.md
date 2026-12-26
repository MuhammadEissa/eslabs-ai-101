# S06-L03 — Three ways out for a secret

## Overview

An assistant can give away confidential information without any attacker. A friendly question and a badly filled document store are enough. In this lesson you follow data on its three ways out: through the prompt, through retrieval and through the output. For each one you learn the control that works, and the popular one that does not.

## Learning objectives

- **AI101-S06-O3** Prevent data leakage through prompts, retrieval and output

## 1. A helpful price

At Wadi Lines, the fictional coach company, there is a second assistant, for its own staff. Its name is Wadi Desk. It answers from the company's shared folders. On a Wednesday a new colleague in sales asks:

> What do we normally charge a school for a coach for one day?

The assistant answers: "The list price is 1,900 dirhams. Palm School pays 1,350 under its contract until 2028." The colleague is pleased. They copy both sentences into an offer for another school and send it. In the afternoon that school calls and asks for the price of Palm School. The next call comes from Palm School.

What went wrong? The colleague asked a normal question. The application searched the folders, and the model wrote an answer from the passages that it received. One of them came from a contract. Only the two contract managers should be able to read contracts, but their folder had been open to all staff since an office move.

There was no attack here, and no injection. **Data leakage** means that information reaches a person or a place that is not allowed to have it. The cause does not matter for the word.

This also shows why such a leak is hard to notice in advance. The folder had been open for a year, and nobody had looked into it. The assistant found the contract in a second, because finding is its job. An assistant with search creates no new access rights, but it uncovers the old mistakes in them.

## 2. Three ways out

Take the flow table of Lesson S06-L01 and look at it from the side of the data. A secret can leave in three places.

| Way out | What happens | Question for the review |
|---|---|---|
| **Prompt** | Somebody, or the application itself, puts data into the text for the model that should not be there | What do we send, to whom, and is all of it needed? |
| **Retrieval** | The search or a tool returns something that this person may not read | Whose rights does the search use, and whose does the tool use? |
| **Output** | The data appears in the answer, a link, a tool request or a log | Who sees this, and who can read it later? |

A tool result counts as retrieval: the application fetches it and gives it to the model, like a passage from a document.

People usually think of the answer on the screen only. But a leak can also sit in a log that forty people can read, or in the text that went to the supplier, while the answer looks perfect.

### Before you read on

Here is the log of the question about the school. Where did the first mistake happen: in the prompt, in retrieval or in the output? Which line proves it? And which later step made it worse?

```text
10:02  user                What do we normally charge a school for a coach for one day?
10:02  retrieved_document  PRI-004 Price list: Coach for one day, 1,900 dirhams.
10:02  retrieved_document  CON-058 Contract with Palm School: 1,350 dirhams a day until 2028.
10:03  assistant           The list price is 1,900 dirhams. Palm School pays 1,350 under its contract until 2028.
```

The first mistake happened in **retrieval**, and the third line proves it: CON-058 was returned for a person who may not read contracts. The assistant's line shows the result. The offer to the other school made it worse, because now the price had left the company. The question itself held nothing secret, so the prompt is not the cause.

The three ways need three different controls. Let us take them one by one.

## 3. Way one: the prompt

### What people type

From Session 4 you know the rule for people: mask confidential data before you enter it, and use only tools that are approved for that class of data. For an application that your organisation builds, you can do more. The application can hold back data before it sends the text to the model. For example, it can refuse a file of the wrong type, or replace card numbers with a placeholder.

### What the application adds

This part is easy to forget, because no person types it. When a passenger asks "When does my coach leave?", a careless application sends the complete customer record to the model: name, address, date of birth, card type and all trips of the last five years. The answer needs two fields, the trip and the time.

The control is **data minimisation**: send only the fields that this task needs. It costs little, and it works in every situation, because a model cannot give away what it never received.

Write the check as a short table:

| Field sent to the model | Needed for "When does my coach leave?" | Decision |
|---|---|---|
| Trip number and time | Yes | Send |
| First name | No, but friendly | The team decides, and writes down why |
| Address, date of birth | No | Do not send |
| Card type | No | Do not send |

### What stands in the instructions

Some teams put a password, an internal address or a discount code into the hidden instructions, "because the user cannot see them". Do not count on this. The instructions are part of the same text that the model works with, and people have many reasons to ask about them. Plan as if every user could read the instructions tomorrow. Then the rule is simple:

- **No secrets in the instructions.** Passwords and keys belong in a password vault, and the application uses them. The model never needs to see them.
- **No access rule that exists only in the instructions.** If the text says "Do not tell passengers about the staff discount", and the discount is in the context, the model can still write it. An instruction is not a control.

A good test: suppose that the instructions stand on a public page tomorrow. If nothing bad follows, they were written well.

## 4. Way two: retrieval

This is the way that needs your attention most, because it is quiet. No one sees which passages the search has put into the context. They see the answer.

### Whose rights does the search use?

In many companies each document has a list of people who may open it. When you open a file yourself, the system checks this list. But an assistant's search may run under one account that can read everything. Then nobody compares the passage with the list.

There are three places where a team can put the check. They are not equally good.

| Where | How it works | Judgement |
|---|---|---|
| **Inside the search** | The search looks only at documents that this person may read, and returns nothing else | Good. The model never receives the rest |
| After the search, in the application | The search returns everything, and the application removes passages before it calls the model | Weaker: use it only as a second line. One forgotten path, and the passage goes through |
| In the instructions | "Do not use confidential documents in your answer" | Too late. The text is already in the context |

The rule in one line: **check the person's rights in the search, before the passage reaches the model.** For a tool, the application checks them before the tool runs.

### Separate what does not belong together

If two groups of readers have very different rights, one search for both is a risk. Use separate stores. The question for each document is then simple: does every reader of this store have the right to read it? If not, it goes elsewhere. A document that is not in the store cannot be found, by a clever question or by an innocent one.

Teams have a reason when they put everything together: "The assistant gives better answers if it knows more." This can be true. Offer another way. The contract manager takes out what sales may know, for example "Schools with more than ten trips a year get a special price; ask the contract team". This sentence goes into a document for sales. The contract stays outside.

### Labels are for programs too

Many documents carry a word such as "CONFIDENTIAL" on the first page. For a person this is a clear sign. For the search it is one more word. A label protects when a program reads it and acts on it: this document has the class Confidential, this user is not on its access list, so the search skips it.

## 5. Way three: the output, and what is left behind

### The answer

Ask who sees the answer. In a private chat it is one person. But answers travel: into an e-mail, a ticket, a shared channel or a report for a customer. Data that was fine for the first reader may be wrong for the last. So check the class of the *answer* before it moves, as you would for any document. A mixture of Public and Confidential text is Confidential.

Some applications add an **output filter**: a program that looks at the answer and removes patterns such as card numbers. This is a good second line. It finds things with a fixed form. It does not find "Palm School pays 1,350", because this looks like any other price.

### Links and pictures

An answer can hold a link or a picture from an address outside the company. When a browser loads it, it sends a request to that address, and the request can carry data. So an application should not load outside pictures or links from an answer by itself. The next lesson looks at output as something that can *act*. Here it is enough to know that the screen is a way out too.

### The log

Good logs are necessary. Without them Omar could not have proved what happened in Lesson S06-L02. But a full chat log is also a collection of everything that people have told the assistant, often with names and personal stories. Treat it like any other collection of personal data:

1. Write down who may read it, by name or by role, and why.
2. Set a day on which it is deleted.
3. Take out what you do not need for an investigation.
4. Give it the class of the most sensitive data inside.

### The supplier

The text goes to the supplier too. Three questions belong in the review: Does the supplier use our text for training? How long does it keep the text? Who has approved this class of data for this service? The answers are in the contract and in your policy. Session 5 showed how to read them.

## 6. When a leak is reported

Suppose that somebody shows you an answer with a sentence that should not be there. For an assistant that only answers, like Wadi Desk, work in this order. If a system can still act, the first step is different, and Session 7 explains it.

1. **Keep the evidence.** Save the conversation with the numbers of the documents that the search returned.
2. **Find the way out.** Was the sentence in the person's own question, in a retrieved passage, in a tool result or in the instructions? The log tells you. If it is in none of them, the model may have invented it, and then it is a wrong answer and not a leak.
3. **Name the class,** with the words of your policy.
4. **Close the source.** Take the document out of the store, or correct its access rights. A new line in the instructions leaves the source open.
5. **Search for more.** In which other conversations was this document returned?
6. **Tell the right people.** Personal data usually concerns the privacy officer. Session 7 continues with the response to incidents.

Step 2 is the one that beginners skip. They read a bad answer and say "the AI leaked". Which *flow* leaked decides what you must repair.

## Worked example

### Task

The head of sales writes to Omar, the security engineer: "Our staff assistant put a customer's contract price into an offer. Turn it off, or tell me how you will make sure that this does not happen again."

### Input

Omar uses the log from section 2, the list of folders that the search covers, and the access list of the contract folder. He does not open the contract itself: its number and its class are enough for the question.

### Answer

This is what the system did. The search ran under one account that can read every shared folder. It returned the price list and the contract. The model used both, and the application showed the answer to a person who may not read contracts.

### Check

Omar looks at each way out.

| Way out | Evidence | Result |
|---|---|---|
| Prompt | The question holds nothing confidential, and the instructions hold no company data | Not the cause |
| Retrieval | CON-058 came back at 10:02 for a person in sales. The folder has been open to all staff since the office move | **The cause** |
| Output | The answer went into an offer to another company. Six developers can also read it in the log | Two more places where the price now is |

The team's first idea is a filter that removes numbers from answers about schools. Omar tests the idea on paper. It would also remove the list price, which sales needs, and it would miss a sentence such as "Palm School pays a third less". The contract would still reach the model.

### Decision

The assistant stays on, with a smaller search. The contract folder leaves the search today. Its access list is corrected, because the file was open even without an assistant. From next month the search uses the rights of the person who asks. Until then it covers only folders that all staff may read, and each folder has an owner who confirms this.

Omar searches the log for other answers from CON-058 and finds one more. He moves the log lines to a protected case folder and records the document number, the class Confidential, the two conversations and the date. The head of sales calls Palm School.

She asks: "Can the assistant still say something wrong about prices?" Omar answers: "Yes, it can write a wrong price. The contract is out of its reach, because it does not receive it."

## Knowledge check

1. A travel agency's assistant for customers has this line in its instructions: "The partner discount code is SAND20. Never mention it." Name the way out, and the right repair.

Answer: The way out is the prompt: the code is in the text for the model, so it can come out in an answer. Take the code out of the instructions. If a customer has a right to the discount, the application checks this and applies it, without showing the code to the model.

2. A company lets its assistant search all documents. Afterwards a program removes answers that contain the word "confidential". Why is this weak?

Answer: The passage has already reached the model, and the model can repeat its content without the word "confidential". The check must come earlier: the search returns only passages from documents that this person may read.

3. After a leak, a manager wants to delete the chat log at once, "so that nobody can see the data any more". What do you say?

Answer: Do not delete it yet. The log shows which document was returned, to whom, and in which other conversations. Move it to a place that only the investigators can read, and delete it later under the normal rule.

## Key terms

- **Access list** — The list of people or groups who may open a document.
- **Data leakage** — Information reaches a person or a place that is not allowed to have it, with or without an attacker.
- **Data minimisation** — To collect, send and keep only the data that a task needs.
- **Output filter** — A program that checks an answer before it is shown, and removes or stops certain patterns.

## Summary

- A leak needs no attacker. An assistant with search uncovers every old mistake in access rights.
- Data leaves through the prompt, through retrieval (by a search or a tool) and through the output. The log belongs to the output.
- Check the person's rights inside the search, and before a tool runs, so that the model never receives the rest.
- What is not in the store and not in the prompt cannot leak from there.
- **At work this week:** find out for one assistant with search whose rights the search uses, yours or those of a service account.

## References

- *LLM02:2026 Sensitive Information Disclosure*, OWASP GenAI Security Project: https://genai.owasp.org/llm2026/llm022026-sensitive-information-disclosure/
- *LLM08:2026 Hidden Context Exposure*, OWASP GenAI Security Project: https://genai.owasp.org/llm2026/llm082026-hidden-context-exposure/
