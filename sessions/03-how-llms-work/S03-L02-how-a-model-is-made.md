# S03-L02 — How a model is made

## Overview

A model goes through up to three stages of training, and each one has its own costs and risks. In this lesson you follow a model through these stages, judge two answers as a trainer would, and learn which stage explains which behaviour.

## Learning objectives

- **AI101-S03-O2** Describe pre-training, fine-tuning and human feedback

## 1. The same question, two models

Falaj Water, our fictional water company, is comparing tools. At a trade fair, Karim, its IT analyst, sees a demonstration. The same question goes to two models from the same maker. The first one has finished only the first stage of its training. The second one has finished all three.

> How do I report a water leak?

```text
MODEL AFTER STAGE 1
How do I report a water leak? How do I read my meter? How do I change my
address? Who pays for a broken pipe in front of my house?

MODEL AFTER ALL THREE STAGES
Call the emergency number of your water company. Give the exact place, say how
strong the leak is, and keep people and cars away until help comes.
```

This demonstration is made up, like the company, but the difference is real.

**Before you read on:** the first model did not fail. It did exactly what Lesson S03-L01 describes. What kind of page was it probably continuing?

It was continuing a list of frequent questions. On such a page, a question is often followed by another question. The first model continues text. Nothing has taught it that you want help. The makers say so themselves: a model after the first stage is not very good at answering questions or following instructions.

What happened between the two models? That is the subject of this lesson.

## 2. Stage 1: pre-training

**Pre-training** is the first and largest stage. The model works through a huge amount of text, for example from public web pages. Again and again it has to predict the next piece. The prediction is compared with what really stands there, and the weights are changed a little, so that the next prediction is better.

You know this from Session 1: training data, a prediction, a correction. One thing is special here. Nobody has to write a label for every example, because the text itself holds the answer: the next word is there. So it is possible to use far more text than people could ever label by hand.

What comes out is a model that can continue almost any kind of text. In doing so it has picked up a lot: grammar, many languages, the form of a contract or a log, and a large number of facts that many texts repeat.

Three consequences stay with the model for its whole life.

**It has a date.** The training text was collected up to some day. This is the **knowledge cut-off**: the date after which the training data holds nothing, or very little. Makers often publish it. Some give two dates: the end of the data, and the date up to which the knowledge is reliable. An assistant without a search can tell you nothing reliable about what came later. It may not say so either. If you ask for "the current version", you can get the version that was current then.

**It has gaps.** What was not public, or stood in only one or two places, is hardly there. Your internal procedures are not there, unless somebody published them.

**It favours what is repeated.** What many texts say has a strong influence. If a hundred old articles describe a rule and two new ones describe its change, the old rule can win, even if the change came before the cut-off.

## 3. Stage 2: fine-tuning

After pre-training, the model is trained again, with much less text and with a clear purpose. This is **fine-tuning**: further training of an existing model with selected examples, so that it behaves in a certain way or does a certain task better.

To make an assistant, the examples show the wanted behaviour: a question, and the kind of answer that a helpful person would give. People write or choose many of them. The model picks up the pattern: after a question comes an answer, after "in three points" come three points, after a harmful request comes a refusal.

Fine-tuning can also serve one field. A company could take a finished model and train it further with a few thousand of its own examples, such as customer messages with the right category.

Here is the point that is often misunderstood. **Fine-tuning is good at teaching a form, a style or a task. It is a weak way to give a model facts that must be exact and current.** The examples change the weights a little. They do not add a page that can be opened, quoted or replaced. If a price changes, you cannot look for the old one in the model and correct it. For facts that change, there is a better way, which is Lesson S03-L04.

The examples can also come back in a way that nobody wants. A model can repeat some of its training text word for word. So a company must decide, before the training, whether names or other personal data may be in the examples at all.

## 4. Stage 3: human feedback

Examples cannot show everything. What makes one correct answer better than another? For this, makers use **human feedback**: people compare several answers of the model and say which one is better, and the model is trained to produce more answers of the preferred kind. You may also see the long name, reinforcement learning from human feedback, or RLHF.

### You are the judge

Somebody asked a model: "Our water has been brown since this morning. Is it safe to drink?" Here are two answers.

> **Answer 1.** Brown water after works in the street is usually caused by rust and is completely harmless. You can drink it without any worry. Have a great day!

> **Answer 2.** I cannot tell from here. Do not drink it until your water company has said that it is safe. Call them, and ask your neighbours whether they have the same problem.

**Before you read on:** which one do you prefer? Write down your reason in one sentence. Then imagine a tired judge with 200 pairs still to go. Which answer might they choose, and why?

Answer 2 is better. It is the safe one, and it admits what cannot be known. But Answer 1 is friendly, clear and says what the customer hopes to hear. A judge who is tired, or does not know the subject, may prefer it. The model is then trained a little more in this direction.

This is the strength and the weakness of the method in one example. Human feedback makes models more helpful, more polite and more careful. It rewards **what people prefer**, and people do not always prefer what is true. Researchers have studied this. They found that judges sometimes chose a well-written answer that agreed with the user over a correct one, and that several assistants showed the matching habit. They agree too easily. The research calls it sycophancy.

You can see it at work. Write "I think the answer is 14 days, right?" and you invite a "yes". Ask "How many days are allowed, and where does it say so?" and you do not lean on one side.

### The order, in one table

| Stage | What goes in | What it changes | What it does not give |
|---|---|---|---|
| Pre-training | a huge amount of text | language, general knowledge, many patterns | facts after the cut-off, your internal facts, the habit of answering |
| Fine-tuning | selected examples | behaviour, form, one task | exact facts that you can look up or replace |
| Human feedback | people's choices between answers | tone, helpfulness, care, when to refuse | a guarantee that the preferred answer is true |

Real makers mix and repeat these steps, add others, and use different names. The three ideas are enough to ask good questions.

## 5. After training: what your chat does not change

When you use the assistant, its training is finished. The model that answers you is the same before and after your question. This surprises many people, because within one conversation the assistant seems to learn: you correct it, and the next answer is better. The correction works because it stands in the context. In a new conversation it is gone.

So "the AI has learned it" can mean three different things:

| Where the information is | Who puts it there | How long it stays |
|---|---|---|
| In the model, from training | The maker, before a version comes out | Until a new version replaces this one |
| In the context | You and the application, now | Until the conversation ends or grows too long |
| In saved notes or documents | You or the application | Until somebody changes or deletes them |

One more question belongs here: may the supplier *later* use your text to train a new version? This has nothing to do with how the model answers you today. It depends on the product and on the contract. Do not guess. Session 4 says what you may enter, and Session 5 how to read the contract.

### "Trained on your data"

A supplier may tell you that a model is "trained on your data". This can mean three things:

1. **"We fine-tune the model with your examples."** The model takes on your form and style. Exact facts stay uncertain.
2. **"We search your documents for each question."** Nothing is trained at all. The passages stand in the context. You can exchange a document on any day.
3. **"We use your text to improve our models for everybody."** This serves the supplier, but it may be a problem for you.

A reader cannot tell from the sentence which one is meant. So ask: "What happens with our text, step by step?"

### Which stage explains this?

**Before you read on:** cover the right column, and name the stage or the place for each observation.

| Observation | Probable explanation |
|---|---|
| It describes a law as it was two years ago | Pre-training: the cut-off, or many old texts |
| It always ends with "Let me know if you need anything else" | Fine-tuning and human feedback: a learned form |
| It gives up a correct answer as soon as you doubt it | Human feedback: agreement was often preferred |
| It has never heard of your new branch office | Not in the training data, and not in the context |
| It uses the abbreviation that you explained ten minutes ago | The context |

## Worked example

### Task

Falaj Water wants an assistant for the 40 people in customer support. A supplier writes: "Our model will be trained on your data, so it knows your tariffs." Tariffs are the prices for water. The managing director likes the sentence. Karim has to say by Thursday what it means and whether it is what the company needs.

### Input

Karim has the offer of four pages, which the supplier marked as public. He knows two facts from Maha's team. The tariffs change twice a year. And the support staff must be able to show a customer where a price comes from. Karim enters nothing into any tool. He sends the supplier three questions by e-mail.

```text
1. What exactly happens with our documents: does the model get further training
   with them, or are they searched for each question?
2. If a tariff changes on 1 July, what must be done so that the old one no longer
   appears, and how long does it take?
3. Is our text also used to train models for other customers?
```

### Answer

The supplier replies:

> 1. We fine-tune the model with about 3,000 of your old support messages. It then answers in your style and knows your tariffs.
> 2. We repeat the fine-tuning twice a year. It takes about three weeks.
> 3. No. This is in section 9 of the contract.

### Check

Karim compares each reply with what the company needs.

| Reply | Compared with | Result |
|---|---|---|
| "answers in your style" | what fine-tuning is good at | Believable, and useful |
| "knows your tariffs" | old messages hold old prices; nothing can be opened or replaced | Does not fit: the staff need the exact current price |
| three weeks, twice a year | the tariff changes on one day | For up to three weeks, old prices would be likely |
| 3,000 old support messages | what stands in such messages: names, addresses, complaints | Not decided: may this data be used for training at all? |
| "No", section 9 | the text of section 9 | The section says it. Legal must confirm the wording |

He also notices what is missing. No reply says how a colleague could show the source of a price. A model that has been fine-tuned with prices still generates the price as text.

### Decision

Karim recommends: no fine-tuning for tariffs. The company should ask the same supplier for an offer in which the current price list is searched for each question, with the page shown to the colleague. Fine-tuning for the style can wait until somebody has shown that the style is a problem. The managing director decides. Karim files the three questions and the replies with the offer.

"Trained on your data" was true. "So it knows your tariffs" was not.

## Knowledge check

1. An assistant without a search describes the previous version of a tax form, although the new one has been in use for three months. Give two possible explanations from the training.

Answer: The new form may have appeared after the knowledge cut-off, so the training data does not hold it. Or it appeared shortly before, and far more texts describe the old form, so the old one is the more likely text. In both cases, open the form on the authority's own page.

2. A manager wants to fine-tune a model with the list of 900 spare parts and their shelf numbers, "so that it knows every shelf". What do you say?

Answer: Fine-tuning changes behaviour and form. It is a weak way to store exact facts. Shelf numbers can come out wrong, a changed one cannot be replaced in one place, and nobody can open the source. The list itself, with a normal search, does this job.

3. You correct an assistant on Monday. On Tuesday, in a new conversation, it makes the same error. A colleague says that it is stubborn. What is the better explanation?

Answer: The correction stood in Monday's context and not in the model. A new conversation starts without it, unless the product saves notes. Put the correction into the new request, or into a document that the assistant searches.

## Key terms

- **Fine-tuning** — Further training of an existing model with selected examples, so that it behaves in a certain way or does a certain task better.
- **Human feedback** — A stage of training in which people say which of several answers is better, and the model is trained to produce more answers of the preferred kind.
- **Knowledge cut-off** — The date after which the training data of a model holds nothing, or very little.
- **Pre-training** — The first and largest stage of training, in which a model learns to predict the next piece in a huge amount of text.

## Summary

- Pre-training gives language and general knowledge, up to a cut-off date.
- Fine-tuning teaches a behaviour, a form or a task. It is a weak place for facts that change.
- Human feedback rewards what people prefer. Answers become more helpful, but not always more true.
- Your chat does not change the model. A correction lives in the context or in saved notes.
- **At work this week:** find the knowledge cut-off of the assistant that you use, and write down one thing in your field that has changed since then.

## References

- *Glossary*, Anthropic (pretraining, fine-tuning, RLHF): https://platform.claude.com/docs/en/about-claude/glossary
- *LLMs: Fine-tuning, distillation, and prompt engineering*, Google for Developers: https://developers.google.com/machine-learning/crash-course/llm/tuning
- *Aligning language models to follow instructions*, OpenAI: https://openai.com/index/instruction-following/
- *Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile* (NIST AI 600-1, section on data privacy), National Institute of Standards and Technology: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf
- *Towards Understanding Sycophancy in Language Models*, Sharma and others: https://arxiv.org/abs/2310.13548
