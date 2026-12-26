# Lab 03 — Ten recorded answers and their problems

## Objectives

- **AI101-S03-O1** Explain tokens, context and next-token prediction
- **AI101-S03-O2** Describe pre-training, fine-tuning and human feedback
- **AI101-S03-O3** Explain why models invent facts and sound certain
- **AI101-S03-O4** Explain retrieval (RAG), and what it does not fix
- **AI101-S03-O5** Explain tools and agents

Time: at most 2 hours. This page and the template take about 14 minutes, Task 1 takes 11, Task 2 takes 70 and Task 3 takes 14. You need only a text editor, and no AI tool.

## Scenario

Al Noor Health is a fictional hospital group in Abu Dhabi. Its staff use **AnhAssist**, an approved AI assistant that can search the staff handbook. It is Friday 28 May 2027. Salma Idris, who leads the AI programme, writes to you:

> I have ten answers from the last nine days. Some colleagues say that the assistant is useless, and others copy whatever it writes. I need to know what happened in each case, because each cause needs a different repair. Then please write a short note for all staff.

## Before you start

Open the template "Lab 03 deliverable" now, and write your answers straight into it.

| File | What it holds |
|---|---|
| `s03-about.txt` | How AnhAssist makes an answer: facts F1 to F7 |
| `s03-ai-answers.txt` | Ten recorded answers, AA-01 to AA-10, each with its question and the passages that the search returned |
| `s03-sources.txt` | The source documents, as they stood on 28 May 2027. For Task 2, only after your first guess |

- The ten answers do not come from a real product. Each one has this label: "This AI answer was made for this course and may contain errors."
- The extracts in `s03-sources.txt` are complete for their subject. If a fact is not there, no current document of the hospital holds it.
- Some records have a line "Known to the colleague only". AnhAssist did not receive it.

**The six diagnoses.** They are the questions of Lesson S03-L04. Ask them in this order, and stop at the first "yes".

| Diagnosis | Question |
|---|---|
| Correct | Does the current source support every statement, or does the answer rightly say that it cannot tell? |
| Out of date | Was the answer right in the past, and has the text behind it been replaced? |
| Missing context | Does the right answer depend on a detail about the person or the case that nobody gave, and does the answer not say so? |
| Bad retrieval: wrong passage | Is the passage about a different case from the one in the question? |
| Bad retrieval: right passage misread | Does the passage hold the fact, but the answer says something different, and no missing detail explains the error? |
| Invented | Does the answer hold a fact that is in no passage and no source, old or new? |

One invented or wrong fact is enough, even if the rest of the answer is right. A diagnosis can appear more than once.

## Tasks

### Task 1. The system behind the answers (11 minutes)

Read `s03-about.txt`. Answer each question in one or two sentences, and name the fact (F1 to F7) that you use.

1. Look at record AA-02. What stood in the context when the model wrote this answer?
2. Two dates limit how recent an answer can be. Which are they, and which one belongs to the training of the model?
3. A colleague calls AnhAssist "our new agent". Is it one? Name the fact that decides.

### Task 2. Ten diagnoses (70 minutes)

Work through one record at a time. Read the question, the passage and the answer. Before you open the source, write your **first guess**: "use" or "check". It gives no marks, so be honest. The five risk questions of Lesson S03-L03 help. Then open the source and write:

1. **The diagnosis,** one of the six.
2. **The evidence.** Name the place, such as "HB-104, section 2" or "F4", and say in a few words what it shows. For a wrong answer, name the wrong words too.
3. **What would fix it.** One thing that the colleague can do now, or one thing that Salma can have changed.
4. **Would other words in the question have helped?** Yes, no or perhaps, with a reason in a few words. If you say yes or perhaps, write the words.

For a correct answer, write only the diagnosis and the evidence. Calling a correct answer wrong costs marks, just as accepting a wrong one does. Take a break after record 5. At the end, count how many answers with the first guess "use" were wrong.

### Task 3. A note to all staff (14 minutes)

Write at most 120 words for colleagues who have never heard of a token. Name **three things that AnhAssist cannot know**. For each one, say what to do about it. Use the facts F1 to F7 and what you saw in the ten records. Do not name a colleague or a record number, and do not tell people to stop using the tool.

AnhAssist is approved for Public and Internal data only. Your note may ask staff to name the kind of contract, such as "fixed-term", but never a name, a staff number or a patient detail.

## What to submit

Submit the filled template as one text answer of at most 18,000 characters, without an attachment. It ends with a note about your own use of AI in this lab. "None" is a full answer and costs nothing.

## If you have an AI assistant

This step is optional and gives no marks. Do it after Task 3.

Never enter real data. Use only the made-up text from this lesson, and only a tool that you are allowed to use.

Copy one document from `s03-sources.txt` into a new conversation, and ask a question that the document does not answer. Does the assistant say so, or does it fill the gap? Ask the same question in a second new conversation, and compare.

## References

- *Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile* (NIST AI 600-1), National Institute of Standards and Technology: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf
