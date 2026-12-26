# S01-L03 — Good at this, bad at that

## Overview

The same tool can do one job brilliantly at nine and fail at an easier one at ten. That is confusing if you think of AI as a clever colleague. It makes sense if you look at the job. This lesson gives you four signs of a good job for AI, five signs of a bad one, and a way to decide who checks.

## Learning objectives

- **AI101-S01-O3** Describe what AI does well and badly

## 1. One morning, two results

Al Noor Health is a fictional hospital group. AnhAssist is its approved assistant: generative AI that writes text. On Thursday 8 April 2027 a colleague in the training department uses it twice.

At nine, the request is: "Turn these eleven notes into a friendly invitation to our fire safety course." The notes are pasted under it. Ten seconds later there is an invitation. It is warm and clear, and all eleven points are in it. It would have taken the colleague half an hour.

At ten, the request is: "How many of our staff missed the fire safety course last year?" This seems much easier, because the answer is one number. The assistant writes: "Last year, 214 members of staff did not attend the fire safety course." The colleague is pleased, until they open the attendance list. It says 87.

**Before you read on:** the second question is simpler than the first one, for a person. Why did it go wrong? Write down one reason.

For the invitation, everything that was needed lay on the table: eleven notes, and a very common kind of text. For the number, the assistant needed a list that it had never been given. It did not say so. It wrote a sentence that looks like an answer to such a question.

So "easy" and "difficult" for a person are not the same as "easy" and "difficult" for AI. **Judge the job. Do not judge how clever the tool sounds.** Lesson S01-L01 separated AI that judges or measures from AI that makes new content. The signs in this lesson work for both.

### Six jobs, a quick guess

Here are six jobs at the hospital. **Before you read on:** give each job a quick "good", "bad" or "only with a check". Do not think long. You will come back to your list after the signs.

1. Turn the recording of a public talk into text.
2. Say which of two nurses should get the permanent job.
3. Mark the unusual lines in 40,000 door records, for a guard to look at.
4. Translate a sign for the garden, "Please do not feed the cats", into Tagalog.
5. Translate the instructions for a strong medicine into Tagalog.
6. Tell us why more people were ill in the laundry in February.

## 2. Four signs of a good job for AI

### There are many examples of it

A model learns from examples. Handwriting, common languages, everyday photographs, business letters: there are huge numbers of them. The more often something has been done in the same way, the better the chance that a model has seen the pattern. The Canadian Centre for Cyber Security says it in one line: AI needs enough data to see the patterns.

### Everything needed is in front of it

The NCSC, the UK's National Cyber Security Centre, wrote in 2019 that AI is very good at "well bounded problems". A **well-bounded task** is one in which everything that you need for the answer is in the data. A game of chess is the perfect case: the whole world is on the board. "Which language is this letter written in?" is another. The letter is enough.

### The volume is too large for people

No person can look at three million lines a day, or listen to 9,000 recordings. A model does this without getting tired, at three in the morning as well as at noon. It treats the last line like the first. Even a model that is a little worse than a careful person can be useful here, because the careful person does not have the time.

### A wrong result is cheap, and somebody will see it

If a music program suggests a song that you hate, you skip it. The error costs two seconds, and you notice it at once. When errors are cheap and visible, you can use a tool that is right "most of the time". This sign has nothing to do with the technology. It is about your work, and it is the sign that people forget.

## 3. Five signs of a bad job for AI

### The answer depends on something outside the data

A visitor sits in the entrance hall at two in the morning. A camera program can say: "one person, sitting, for three hours". Is this a problem? The receptionist knows that the visitor's wife is in the operating theatre. The program does not know, and it does not know that something is missing.

In 2019 the NCSC gave an example from security: opening a sensitive document may be suspicious for one person and normal for another. Context of this kind is often exactly what decides a case.

### It is new or rare

A model has learned from what was usual. If something happens for the first time, there are no examples. The model still gives an answer, and the answer pulls the new thing towards something old. That is a weak point in security, where people on the other side try hard to do something new.

### The question is "why"

A model finds things that go together. In a hospital, more umbrellas and more broken wrists appear on the same days. A model could use umbrellas to predict wrists, and it would often be right. If you now take away the umbrellas, not one wrist is saved. It was the wet floor. When you need the cause, because you want to change something, the pattern is only a place to begin looking.

### Somebody must be able to explain the decision

"Why was my application refused?" is a fair question. With a written rule, you can point to the rule. With many learned models, especially deep ones, nobody can give a complete reason, not even the maker. If you must justify a decision to a patient, a colleague or an auditor, look for a tool that can show its reasons, or let a person decide in another way.

### It must be true, and nobody will check

Generative AI makes text that sounds right. Whether the text is true is another matter. The NCSC writes that it "can get things wrong and present incorrect statements as facts". The number 214 was a case of this. If nobody opens the list, the false number goes into the report, and it looks exactly like a true one.

This does not make generative AI useless. It means that the job must include a check, and the time for the check belongs in your calculation.

## 4. Back to your six jobs

Take your quick guesses from section 1. **Before you read on:** correct them with the signs, and note beside each job which sign decided it. Which guesses changed?

Here is one good set of answers.

| Job | Answer | The sign that decided it |
|---|---|---|
| 1. Recording to text | good; compare the important parts with the recording | Many examples of speech; everything is in the recording |
| 2. Permanent job | bad | It depends on things outside the data, and somebody must explain the decision |
| 3. Door records | good | Volume; a wrong mark costs the guard a minute. A missed line stays unseen, so ask how many it misses |
| 4. Garden sign | good | Common language, small text, a small error does little harm |
| 5. Medicine | only with a check, by a qualified translator | The same skill as job 4, but an error can harm a person, and the patient cannot see it |
| 6. Illness in the laundry | bad as an answer, useful for a first look | The question is "why" |

Compare jobs 4 and 5 again. The technology is the same, and the language is the same. The tool may be equally good at both. The answer changes only because of what happens after an error. This is why "Is the AI good enough?" cannot be answered without the second half of the sentence: good enough **for what**?

If you have other answers, look at your signs. For job 1, you may have thought of a talk with many names of medicines. Then "only with a check" is the better answer. Use the table to think. It does not give permission.

## 5. AI errors are not like human errors

People make errors too, often more than they believe. So "AI makes mistakes" is not an argument by itself. What matters is that these mistakes are of a different kind, and our habits do not fit them.

**There is no warning.** A tired colleague hesitates, says "I think", or asks you. A model gives the wrong answer in the same form as the right one. Some products add a number that is meant to show how certain they are. Such a number can help. But it comes from the same model, and it can be high for a wrong answer. Treat it as a hint about where to look first.

**The errors are strange.** A person who can write a perfect letter can also count the words in it. We expect one skill to come with the other. With AI, this does not hold. A tool can write the letter and get the count wrong. So a good result in one job tells you little about the next job.

**The errors repeat.** One nurse who misreads a form makes one mistake. A model that misreads this kind of form misreads it on every ward, every night, in the same way, until somebody notices. The good side is that you can look for a pattern in the errors. The bad side is the number.

**We stop looking.** When a tool has been right forty times, hardly anybody checks the forty-first time. The NCSC warned in 2019 that people can become used to following a tool's recommendations, so that the tool is really in control. The better the tool, the easier it is to stop checking.

### So who checks?

You do not need to check everything in the same way. Use two questions: what does an error cost, and will somebody notice it?

| | Somebody will notice | Nobody will notice |
|---|---|---|
| **An error is cheap** | Let it run. Example: a suggested song | Look at a few results from time to time. Example: key words for old photographs |
| **An error is costly** | A person approves before anything happens. Example: a suggested date for an operation | Do not leave it to AI. A qualified person does it or checks every result. Example: a dose in a translated instruction |

The lower right corner is the dangerous one: the error is costly, and nobody sees it. Before you use AI for a job, ask whether the job really belongs in this corner.

### Good at, bad at, and "not yet"

Is all this going to change? Some of it, yes. AI tools improve, and a job that failed last year may work today. So do not learn a list of things that "AI cannot do". Such lists get old quickly. The signs last longer, because they are about the job: Is everything needed in the data? Are there examples? Who notices an error, and what does it cost?

And one thing does not change with a better model. A tool does not carry the consequences. If the instruction for the medicine is wrong, a person has been harmed, and a person has to answer for it.

## 6. A sentence that helps in meetings

Discussions about AI often become a fight between "it is amazing" and "it is dangerous". Both sides have examples, and both examples are true. You can move the talk forward with one sentence:

> "It is good at ___, because ___. For ___ we need a person, because ___."

For the training department, it could be: "It is good at turning our notes into an invitation, because everything it needs is in the notes and we read the text before we send it. For attendance numbers we need a person with the list, because the assistant does not have it and would not tell us."

Try it with a job of your own. If you cannot say why AI is good at the job, you do not know the job well enough yet. If you cannot name a part that needs a person, look again.

## Knowledge check

1. A library wants AI to put its 200,000 old photographs into groups such as "ships", "streets" and "people". Another plan is to let AI decide which photographs are thrown away. Which signs separate the two jobs?

Answer: Both have a large volume, and there are many examples of ships and streets. In the first job an error is cheap and can be corrected later. In the second job an error cannot be taken back, and nobody will notice it, because the photograph is gone. The value of a picture also depends on knowledge outside the data. A person must decide there.

2. An assistant wrote three perfect summaries this morning. A colleague concludes: "Then it can also calculate our travel costs." What do you say?

Answer: Skill in one job says little about another one. Summaries are text about something that lies in front of the tool. Costs need exact calculation from the right receipts. Use a spreadsheet, or check each figure.

3. A model finds that patients with a private telephone number in their file miss fewer appointments. Should the hospital ask everybody for a private number, so that fewer appointments are missed?

Answer: Not for this reason alone. The model found that two things go together, and it did not find a cause. Perhaps people who plan to come also give more details. The hospital can try it with a small group and compare, before it believes the "why".

## Key terms

- **Well-bounded task** — A task in which everything that is needed for the answer is contained in the data that the system receives.

## Summary

- What is easy for a person can be hard for AI, and the other way round. Judge the job.
- Good signs: many examples, everything needed is in the data, a large volume, and errors that are cheap and visible.
- Bad signs: missing context, something new or rare, the question "why", a decision that must be explained, and text that must be true while nobody checks.
- AI errors come without a warning, repeat themselves, and are easy to overlook when the tool is usually right.
- **At work this week:** take one job that you would like to give to AI, and put it into the table with four fields. The field tells you who has to check.

## References

- *Intelligent security tools: defining artificial intelligence*, National Cyber Security Centre (UK), April 2019, under review: https://www.ncsc.gov.uk/collection/intelligent-security-tools/defining-artificial-intelligence
- *Intelligent security tools: establishing the need*, National Cyber Security Centre (UK), April 2019, under review: https://www.ncsc.gov.uk/collection/intelligent-security-tools/establishing-the-need
- *AI and cyber security: what you need to know*, National Cyber Security Centre (UK): https://www.ncsc.gov.uk/guidance/ai-and-cyber-security-what-you-need-to-know
- *Artificial intelligence, ITSAP.00.040*, Canadian Centre for Cyber Security: https://www.cyber.gc.ca/en/guidance/artificial-intelligence-itsap00040
