# S03-L03 — Wrong, and perfectly calm

## Overview

An assistant gives you a name, a date and a page number, and none of them exists. The text looks like every correct answer that you have seen from it. This lesson explains how that happens, why the tone gives you no warning, and how to see in advance which questions are risky.

## Learning objectives

- **AI101-S03-O3** Explain why models invent facts and sound certain

## 1. Three architects

The old water tower of Falaj Water, our fictional water company, will be 60 years old. Maha, who leads customer support, writes a short text for the website. She asks the assistant, which has no search:

> Who designed the water tower at Palm Square?

She gets a name and copies it. In the afternoon she has lost her note, so she asks again, in a new conversation. Then she becomes curious and asks a third time.

```text
11:05   The water tower at Palm Square was designed by the engineer Samir Haddad.
14:20   The tower was designed by Peter Lindqvist, an architect from Sweden.
14:22   The water tower at Palm Square is the work of the architect Leila Mansouri.
```

**Before you read on:** what can you say for certain about these three answers? And what could you have said if all three had given the same name?

A tower can have two designers, but these three sentences each name one person for the whole work. So at least two of them are wrong. Perhaps all three are. If the name had been the same three times, you would still have no evidence. A model can produce the same wrong name again and again, because that name is the most likely text.

None of the answers says "perhaps". None is shorter or more careful than the others. Without the second question, Maha would have published the first name.

A false statement that a model produces as if it were a fact is called an **invented fact** in this course. The common word is **hallucination**. NIST, the US standards institute, uses "confabulation". You will meet all three. We prefer "invented", because it says what matters to you: there is nothing behind it. One more point about words: the model did not lie. A lie needs somebody who knows the truth and hides it. Say "the model produced a false statement", and look for the cause.

## 2. The first reason: likely text has gaps in its facts

Remember the notebook of Lesson S03-L01. Prediction works well where the training holds a strong pattern.

Spelling is a strong pattern. The same words are written in the same way millions of times. So a modern model rarely makes a spelling mistake. The capital of a large country is a strong pattern too, because very many texts repeat it.

The designer of one water tower is something else. Perhaps one old newspaper gives the name. Perhaps no text on the internet does. There is no rule from which the name follows. Nobody can work it out from the names of other towers, just as nobody can work out the birthday of your neighbour's cat.

But the *form* of the answer is a very strong pattern. After "The tower was designed by" comes a person's name, then perhaps a profession and a country. The model has met this form countless times. So the form comes out perfectly, and the place for the name is filled with something that fits the form.

**An invented fact is usually a good form with nothing behind it.** That is why it looks so right.

During pre-training there is a second difficulty. The model sees text, but nobody has marked the sentences as true or false. It learns what sentences look like. Whether one of them fits the world is not part of the exercise.

## 3. The second reason: a guess often pays

Why does the model not write "I do not know"? Sometimes it does. Makers train their models to say so. But something pulls in the other direction.

Think of an examination with 100 questions. A right answer gives one point. A wrong answer gives none, and an empty line gives none.

**Before you read on:** you do not know the answer to question 57. Do you leave it empty or do you guess? What would change your behaviour?

You guess, of course. It can only help. You would stop if a wrong answer cost a point, or if an honest "I do not know" earned a small part of one.

Many of the tests by which models are compared work like this examination. Researchers at one maker argue that this is an important reason why invented facts continue: training and tests reward a guess more than an honest "I do not know". They propose to change the scoring. You do not need to follow the debate. Take one thing from it: **an answer that comes at once tells you nothing about whether there was a basis for it.**

The question itself can push too. "Who designed the tower?" assumes that the assistant can know it. "Why did the tower close in 1998?" assumes that it closed. If it never closed, a model may still produce a reason, because a reason is what usually follows such a question. A careful question leaves a door open: "Do you have information about who designed the tower? If not, say so." This lowers the risk. It is no guarantee.

## 4. The third reason: no step checks the facts

When you tell a colleague a date, you sometimes stop: "Wait, I have to look that up." In the basic loop of a language model there is no such step. The next token follows from the text in front. No list of water towers is opened and nobody calls the archive.

Assistants can be built with more around the model: a search, a calculator, a program that compares numbers. Some models also write a longer draft for themselves before they answer. All this can help, and the next two lessons describe the most important parts. But you usually cannot see whether such a step took place, whether it found something, or whether the answer follows from it.

### Why it sounds certain

The tone and the facts come from different places.

- **The tone comes from the form.** Reference books, manuals and news reports state things without "perhaps". A model that continues such texts writes in the same way.
- **The tone was also trained.** Clear and friendly answers are often preferred by the people who give feedback (Lesson S03-L02).
- **The tone does not follow the facts reliably.** A colleague who is not sure makes a pause or says "well, I think". Here, the sentence with a strong basis and the sentence without any basis can look exactly alike.

With people, a confident tone can tell you something. Here it does not, so check the source.

### Can you ask it why?

Maha could ask: "How do you know that Samir Haddad designed the tower?" She will probably get a fluent explanation, such as this one, which is made up:

> His name appears in the city's building records, and the tower is described in *Water Towers of the Region*, chapter 4.

This explanation is generated in the same way as the answer. Researchers at one maker looked inside its model and found cases in which the steps that it described were not the steps that had led to the result.

Use such an explanation as a list of places to look. If it names a book, open the book. If there is no such book, you have learned something as well.

## 5. Which questions are risky?

You cannot see from an answer whether it is invented. But you can often say **before** you ask how high the risk is. Five questions help. They are this course's own list.

| Ask yourself | No: low risk | Yes: high risk |
|---|---|---|
| Do few texts say this? | what a firewall does | which rule your firewall applied last night |
| Must it be exact? | a general idea | a number, a date, a name, a section, a link |
| Does it change? | a metre has 100 centimetres | a price, a version, a law, a person in office |
| Is it local? | hospitals in general | your hospital |
| Is the material missing from the context? | you pasted the text | you only hope that it was in the training |

The last row is the one that you can change. When you put the right text into the context, the answer can rest on it. The risk becomes smaller, but some risk stays: an assistant can also state something that is not in the text you gave it.

**Before you read on:** sort these four requests from low risk to high risk, and name the row that decides: (a) "Explain what a water meter does." (b) "Which section of our contract covers late payment?" without the contract. (c) "Which section covers late payment?" with the contract pasted in. (d) "Give me three ideas for the title of a safety poster."

One good order is d, a, c, b. Ideas for a title cannot be false. What a water meter does stands in many texts. With the contract in the context, the assistant can point to a section, and you can open it in a second. Without the contract, the question asks for an exact and local detail that is nowhere in front of the model. A section number will probably come all the same.

### What this means, and what it does not

It does not mean that every answer is suspect in the same way. On common subjects an assistant can be right many times in a row, and a surprising sentence may be true. It means that the *source of your trust* must change. Trust an answer because you compared it with something, or because an error would not matter.

And do not wait for the day when the problem is gone. Publishers describe it differently. NIST calls these errors a natural result of how such models are designed. One maker writes that they are not inevitable, because a model can also decline to answer. At the time of writing (December 2026), makers of current models still say that theirs produce false statements at times. For your work, the advice is the same in each case: reduce the risk, and check what matters.

## Worked example

### Task

Maha still needs her text about the tower: 80 words for the website, by Wednesday. The communications manager will publish it under the company's name.

### Input

This time she sorts first. She writes down what the text needs, and where each fact can come from.

| Needed | Risk without a source | Source |
|---|---|---|
| what a water tower does | low: many texts | general knowledge, read by an engineer |
| year of construction | high: exact and local | company archive |
| designer | high: exact and local | company archive |
| height | high: exact and local | the technical data sheet |

The archive sends her a public newspaper page:

```text
CITY NEWSPAPER, October 1967
The new water tower at Palm Square was opened this week. It was designed by the
engineers of the city's own building office.
```

She pastes this page and asks for 80 words. She adds: "Use only this page for names, dates and numbers. If something is missing, write MISSING."

### Answer

```text
For 60 years, the water tower at Palm Square has kept the pressure in our pipes
steady. It was opened in October 1967 and designed by the engineers of the city's
own building office. The tower stores water at a height, so that it flows to the
houses even when the pumps stand still. Height: MISSING.
```

**Before you read on:** which statements in this text does the page support, and which ones need a different source?

### Check

Maha puts the text next to the page. "October 1967" is there. "The engineers of the city's own building office" is there too: the page names no single person. So nothing supports any of the three names from the first day.

The page says nothing about steady pressure or about pumps that stand still. These sentences came from general patterns. An engineer reads them and agrees. Maha gets the height, 42 metres, from the data sheet.

### Decision

The manager publishes the text with the height. Maha keeps the page from the archive with the draft, and notes which sentence rests on which source. She also tells her team what happened with the three names. Nobody is blamed. The rule that the team takes from it is short: names, dates and numbers about our own company come from our own papers.

The page made the biggest difference. It gave the model the facts, and it gave Maha something to compare with.

## Knowledge check

1. You ask an assistant without a search about a weakness in a product. It names a CVE number (the public number of a known weakness), the product and a severity score. The product exists. Why is this not yet a sign that the entry exists?

Answer: The form of such an entry is a strong pattern, so a model can produce a perfect one with nothing behind it. A real product appears in many texts, so its name is easy to produce. Open the entry in the official CVE list, and compare the product and the description.

2. A colleague says: "I asked twice, in two conversations, and both times it said that the council's office closes at 15:30. So it must be right." What do you answer?

Answer: The same answer twice shows that this text is likely. It does not show that the time is right. If the two times had been different, at least one would be wrong. Look at the council's own page, or call.

3. Why can an assistant write without a single spelling mistake and still give a wrong date in the same sentence?

Answer: Spelling follows patterns that appear in almost every text. One particular date may appear in very few texts or in none, and it follows from no rule. The form of the sentence can be perfect while the date has no basis.

## Key terms

- **Invented fact (hallucination)** — A false statement that a model produces as if it were a fact, with nothing behind it.

## Summary

- A strong pattern gives a good form. A rare, exact or local fact may have no pattern, but the empty place is filled all the same.
- Training and tests have often rewarded a guess more than an honest "I do not know".
- The tone comes from the form and from training. It does not tell you whether there is a basis.
- The same answer twice is no evidence, and neither is the model's own explanation.
- **At work this week:** before your next question to an assistant, go through the five rows of the risk table. If the answer is "yes" in two of them, get the source first.

## References

- *Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile* (NIST AI 600-1), National Institute of Standards and Technology: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf
- *Why language models hallucinate*, OpenAI, 5 September 2025: https://openai.com/index/why-language-models-hallucinate/
- *Tracing the thoughts of a large language model*, Anthropic: https://www.anthropic.com/research/tracing-thoughts-language-model
- *Reduce hallucinations*, Anthropic: https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations
