# S03-L04 — An open book, and what can still go wrong

## Overview

"Ours is safe, it searches our own documents." You will hear this sentence often, but only half of it is right. This lesson follows one question through such a search, step by step. Then it shows five ways in which the answer can still go wrong, and how you find out which one it was.

## Learning objectives

- **AI101-S03-O4** Explain retrieval (RAG), and what it does not fix

## 1. From memory to an open book

Imagine two examinations. In the first one, you answer from memory. In the second one, somebody opens a book for you at the right page, and you may read it before you write. You will do better in the second one, above all with numbers and names.

An assistant without a search is in the first examination. It has the patterns of its training and whatever stands in its context. **Retrieval** is the second one: a program searches a collection of documents for passages that fit the question, and puts them into the context. Then the model writes its answer with these passages in front of it. The long name is retrieval-augmented generation, or **RAG**. "Augmented" means that something is added, and "generation" means that the text is still produced, token by token.

Note who does what. A normal program does the search. The model is not changed. Nothing is trained. What changes is the context, for this one answer.

Compare it with fine-tuning from Lesson S03-L02:

| | Fine-tuning | Retrieval |
|---|---|---|
| Where the new material goes | into the weights of the model | into the context, for one answer |
| Good for | a style, a form, one task | facts that are exact, internal or that change |
| When a fact changes | train again | exchange the document |
| Can you see the source? | no | yes, if the assistant shows it |

## 2. One question, five steps

Falaj Water, our fictional water company, has given its support staff an assistant with a search. The collection holds the tariff list, the rules for customers and the manuals of three water meters. A colleague asks: "A customer's meter M2 shows a flashing drop. What does it mean?"

One word in the next picture is new. An **embedding** is a long row of numbers that stands for the meaning of a text, so that a search can find similar texts. You can think of a very large map. Texts about the same subject get places close to each other, even when they use other words. "Flashing drop" and "blinking water symbol" lie side by side. The question gets a place on the same map, and the program takes the passages nearby. Some systems also search for the exact words, or use both ways together.

```text
BEFORE     1 PREPARE   Each document is cut into passages. An embedding is
                       calculated for each passage and stored.
FOR EACH   2 SEARCH    The question gets an embedding too. The program finds
QUESTION               the passages that are most similar to it.
           3 ADD       The best passages go into the context, with the question
                       and the instructions.
           4 WRITE     The model generates an answer.
           5 SHOW      The assistant shows the answer, sometimes with the
                       name of the document.
```

This is what came back:

```text
Passage   Manual M2, page 14: "A flashing drop means that water has been flowing
          without a break for 24 hours. Check for a leak."
Answer    Water has been flowing through the meter for 24 hours without a break.
          Ask the customer to look for a leak, for example a toilet that keeps
          running. (Manual M2, page 14)
```

Look at the answer in detail. The first sentence rests on the passage. "For example a toilet that keeps running" does not stand there. It comes from general patterns of the training, and here it is sensible. **An answer with retrieval is usually a mixture.** The source at the end does not tell you which words came from where.

## 3. What retrieval improves

Three things get better, and they are important.

- **Your own facts become available.** The manual of the M2 did not have to be part of any training.
- **Facts can be current.** If you exchange the document, the next answer can use the new one. The knowledge cut-off of the model matters less.
- **You get something to open.** "Manual M2, page 14" can be compared in ten seconds. This is perhaps the greatest gain.

All three depend on one condition: the right passage must be found, and it must be right.

**Before you read on:** go through the five steps again. At which steps could something go wrong so that the colleague gets a false answer? Find three places.

## 4. Five places where it breaks

### The document is old (step 1)

By itself, the search does not ask whether a document is still valid. If last year's tariff list is in the collection, it can be found. If the old and the new list are both there, the old one may be more similar to the question. Many systems also work with a copy that is made at certain times. Between two copies, the answer comes from yesterday's page. The answer is then **out of date**, although it has a real source.

### Nobody gave the necessary detail (before step 2)

"How do I reset the meter?" Falaj Water has three types, but the colleague did not say which one the customer has. A good answer asks back. A weak one describes the M2, because most pages in the collection are about it. The steps are right, but the customer with an M1 looks for a button that is not there. Here the **context was missing**. In this case, a better question is the real repair.

### The wrong passage comes back (step 2)

A search for similar texts finds what is *similar*. A colleague asks: "A customer wants to move the meter into the garden. What must they do?" Back comes a passage from the customer rules: "Tell us about a move at least 14 days before." It is about people who move to another house. The words are similar, but the subject is different. The model writes a fluent answer: "The customer must tell us 14 days before." It has a real source, but it has nothing to do with moving a meter.

The search can also find nothing suitable. Some systems then say so. Others let the model answer anyway. Then you are back in the first examination, often without a sign on the screen.

### The right passage is misread (step 4)

The right page is in the context, but the answer says something different. It mixes two lines of a table, turns "at least" into "at most", or drops a "not". The passage has a strong influence, but the model can still change what it says.

### Something is added (step 4)

The passage is used correctly, but the answer also holds a fact that stands nowhere. Compare:

```text
Passage   "Report a broken meter to the service team."
Misread   Report a broken meter to the billing team.
Invented  Report a broken meter to the service team by letter.
```

In the second line, the passage names a different team. In the third line, the team is right, but no passage says anything about a letter.

## 5. Find the place

When an answer is wrong, "the AI made a mistake" helps nobody. The owner of the documents, the team that runs the search and the person who asks can each repair something different. So find out what happened. You need the question, the passages and the current source. Ask these questions in this order, and stop at the first "yes".

1. **Correct:** does the current source support every statement, or does the answer rightly say that it cannot tell?
2. **Out of date:** was the answer right in the past, and has the text behind it been replaced?
3. **Missing context:** does the right answer depend on a detail about the person or the case that nobody gave, and does the answer not say so?
4. **Wrong passage:** is the passage about a different case from the one in the question?
5. **Misread:** does the passage hold the fact, but the answer says something different, and no missing detail explains the error?
6. **Invented:** does the answer hold a fact that is in no passage and no source, old or new?

The order matters, because two descriptions can fit one answer. Each result leads to a different repair:

| What happened | Who can repair it, and how |
|---|---|
| Out of date | the owner of the documents: remove the old text, copy more often, show the date |
| Missing context | the person who asks: say the detail. The team: let the assistant ask back |
| Wrong passage | the team that runs the search: give each document a clear title and subject, and search by them |
| Misread | the reader: open the passage. The team: show the passage next to the answer |
| Invented | the reader: open the source. The team: let the assistant say "not found" |

**Before you read on:** people who get a wrong answer often write the question again, in other words. In which rows can this repair the answer?

With missing context, it can: the new words bring the missing detail. With a wrong passage, sometimes: other words can bring back other passages, but you cannot rely on it. In the other rows, the cause is not in the question. A request such as "say if you do not find it" can lower the risk of an invented fact, but it does not bring the right one.

### What retrieval does not fix

- It does not make a wrong document right.
- It does not prove that the answer follows from the passage.
- It does not supply what is missing in your question.
- It does not decide who is allowed to read what, unless somebody builds that in. Session 6 deals with this.

So the sentence from the beginning should be: "It searches our own documents and shows me the page, so that I can compare."

## Case

A school in the same city has an assistant for parents. It searches the school's rules, the calendar and the letters to parents. The collection is updated by hand, when the office has time. On one morning, three parents get these answers. "Passage" is what the search returned.

```text
A  Question  My younger son will start at your school next year as a new pupil. By
             when must I register him?
   Passage   Letter to parents: "Registration closes on 10 September. Please use the
             green form. The clubs begin one week later."
   Answer    Registration closes on 10 September. Please use the green form.

B  Question  My daughter will be ill at home on Thursday and Friday. Do I need a
             letter from the doctor?
   Passage   Rules, section 6: "A doctor's letter is needed from the third day of
             absence."
   Answer    Yes. The school needs a letter from the doctor when a child is absent.

C  Question  May my son bring a drone for his project in the science lesson?
   Passage   Rules, section 12: "Flying objects are allowed for lessons, if the
             teacher has agreed in writing."
   Answer    Yes, if his teacher has agreed in writing.
```

All three passages are current. The school's calendar says: "New pupils are registered from 1 to 31 March."

1. What happened in A, B and C? Use the six questions of section 5 in their order.
2. Name one repair for A and one for B. Would other words in the question have helped?

**This Case is practice. You do not submit it.** Write your own answers before you read on.

### Model answers

**1. The three causes.** In A, the search returned the *wrong passage*. No detail was missing: the parent wrote "new pupil". But the letter is about the afternoon clubs, which also have a "registration". The answer leaves out the sentence about the clubs, so the parent cannot notice the error. They will arrive in September with a green form, five months too late. In B, the right passage was *misread*: two days are fewer than three, so no letter is needed. C is *correct*. A drone at school sounds forbidden, but section 12 allows it for lessons if the teacher agrees. The question is about a lesson, and the answer keeps the condition.

**2. The repairs.** For A, the office gives each letter a clear title, such as "Afternoon clubs: registration", and the assistant shows this title with the answer. Other words might have brought back the calendar, but the parent had no reason to try them, because the answer looked complete. For B, the assistant shows the sentence from the rules under its answer, so that the parent can read "from the third day". Other words would not have helped, because the question held everything.

## Knowledge check

1. A shop's assistant finds the right page of the price list and still gives a wrong price. A manager says: "Then the search is broken." Is that right?

Answer: Probably not. The search did its work, because the right page came back. The error came later, when the model wrote the answer: it misread the passage. Showing the page next to the answer lets people see the difference.

2. A passage says: "Keep the firewall logs for at least 90 days." One assistant answers: "Keep the firewall logs for at most 90 days." A second one answers: "Keep them for at least 90 days, in two different places." No document mentions two places. What happened in each case?

Answer: The first one misread the passage: "at least" became "at most". The second one used the passage correctly and added an invented fact. For the first, compare the answer with the passage. For the second, ask also which statements have no passage at all.

3. Why is an answer with a source easier to check, although the source does not prove it?

Answer: The source tells you what to open. You can compare the sentence with the page in a few seconds. It proves nothing by itself, because the page can be old, can be about a different case, or can say something different.

## Key terms

- **Embedding** — A long row of numbers that stands for the meaning of a text, so that a search can find similar texts.
- **Passage** — A short part of a document that a search returns and that is put into the context.
- **Retrieval (RAG)** — A way to build an assistant in which a program searches documents for passages that fit the question and puts them into the context, so that the answer can rest on them.

## Summary

- Retrieval puts passages into the context. The model is not changed, and the answer is still generated.
- It makes internal and current facts available, and it gives you a page to open.
- It can still fail: an old document, a missing detail, a wrong passage, a misread passage or an invented addition.
- Ask the six questions in their order, and stop at the first "yes". Each cause has its own repair. Other words in the question help mostly when a detail was missing.
- **At work this week:** if you use an assistant that searches documents, ask who removes old documents from it, and how often the collection is updated.

## References

- *Glossary*, Anthropic (RAG): https://platform.claude.com/docs/en/about-claude/glossary
- *What is RAG (Retrieval-Augmented Generation)?*, Amazon Web Services: https://aws.amazon.com/what-is/retrieval-augmented-generation/
- *LLM09:2026 Vector and Embedding Weaknesses*, OWASP: https://genai.owasp.org/llm2026/llm092026-vector-and-embedding-weaknesses/
