# S01-L01 — Four words that people mix up

## Overview

At Al Noor Health, a fictional hospital group, the mail filter holds back a message and gives it 91 points out of 100. The security team trusts that number, but nobody on the team can say who decided it. In Lesson S01-L04 you will find out, and you will know what to ask about such a number. At the end of this session you will sort 15 product texts and see which ones really show AI.

We start with the word itself, because three colleagues can use it in three ways. This lesson gives you four words in place of one, and a simple question that tells them apart.

## Learning objectives

- **AI101-S01-O1** Separate AI, machine learning, deep learning and generative AI

## 1. One question, three answers

It is Monday 5 April 2027 in Abu Dhabi. Salma Idris has led the hospital's AI programme for five weeks. Her first job sounds small: write a list of everything at the hospital that is AI. She asks three colleagues.

> **Reception:** "We have no AI here. Well, the doors open by themselves in the morning. Does that count?"
>
> **Medical records:** "Our scanner reads the handwriting on old forms. But that is only a scanner."
>
> **Finance:** "Only AnhAssist, the chat assistant. Everything else is normal software."

**Before you read on:** which of the three has AI: the doors, the scanner, AnhAssist? Write down your guess and one reason.

To check your guess, you need to know how each thing works:

- **The doors.** Somebody typed two times into a program. At 07:00 the doors open, and at 21:00 they lock.
- **The scanner.** Its maker collected a very large number of handwritten words. People had typed next to each one what it says. A computer worked out from these examples how to read handwriting that it had never seen.
- **AnhAssist.** You type a question in normal language, and it writes an answer. Nobody wrote that answer in advance.

Who or what decided how each of them behaves? For the doors, it was a person. You could ask this person: "Why seven?" For the scanner, no person wrote down what a handwritten "a" looks like. The computer found that in the examples. AnhAssist also learned from examples: a very large amount of text. The difference is that it writes something new.

So the honest answer is that Medical records has AI and did not notice. Finance named AnhAssist, but missed the scanner. Reception has a timer.

## 2. AI: a wide word

**AI (artificial intelligence)** is the widest of the four words. The UK's National Cyber Security Centre, the NCSC, describes AI as any computer system that can do tasks "usually requiring human intelligence", and it gives examples such as recognising speech, producing text and translating.

This is a useful start, and it has a weakness. What needs human intelligence? Adding up a long column of numbers once did. Today nobody calls a calculator AI. The border moves, and people put it in different places. The NCSC itself wrote in 2019 that there are "many definitions of AI in use, and very little agreement".

So a better first question is this one: **where did the rules come from?** To ask it, you need one more word.

### Every program follows an algorithm

An **algorithm** is a list of exact steps that leads from an input to a result. A recipe is a good picture: take this, do that, stop when it is brown. Every computer program follows algorithms, and most of them have nothing to do with AI. "It uses an algorithm" tells you only that it is a program.

What matters is how the steps and rules came into the program. There are two ways.

**People wrote them.** The doors are the simplest case. A longer case is a program that checks a new password: at least 14 characters, not one of the last ten, not the name of the user. A system like this is called **rule-based**: people wrote the rules that decide the result, usually in the form "if this, then that". It can have five rules or five thousand.

**The computer found them in examples.** This is the scanner. The people chose the examples and the method. They did not write what makes an "a" an "a".

A rule-based system is not worse than AI. It does the same thing every time, and you can read why. For the hospital's doors, it is exactly right.

## 3. Machine learning: rules from examples

**Machine learning** is the part of AI in which a computer finds patterns in examples and uses them on new cases, without a person writing the rules. Most AI tools today are built in this way, says the NCSC.

Why would anybody want this? Because some rules are too hard to write. Try to explain, in "if this, then that", how you recognise your mother's handwriting. You recognise it at once, and you cannot write the rule. But you could collect a hundred of her letters.

The same problem appears in many jobs:

| Job | Can people write the rule? | So use |
|---|---|---|
| Lock the door at 21:00 | Yes, in one line | a rule |
| Refuse a password with fewer than 14 characters | Yes | a rule |
| Read a handwritten date | No. Every hand is different | machine learning |
| Notice that a message looks like phishing, although the sender is on no list | No | machine learning |

What the computer finds is stored in something called a **model**. The model is what works inside the product when a new form comes in. Lesson S01-L02 opens it up. For now, it is enough to know that "the scanner has a model" means that it learned from examples.

Notice what machine learning does not mean. The scanner does not understand the form, and it does not know what a patient is. It found patterns in ink that usually go with certain letters.

## 4. Deep learning: machine learning with many layers

Two more words are left. Deep learning is a smaller circle inside machine learning. Generative AI gets its name in a different way: from what comes out.

**Deep learning** is machine learning with a neural network of many layers. A **neural network** is a large set of small calculations that are connected with each other. The idea came from the nerve cells of the brain, and the likeness ends there. It is mathematics.

What do the layers do? Take a photograph of a face. The first layers find very simple things, for example edges. The next ones combine the edges into shapes, and later ones combine shapes into something that looks like an eye or a mouth. Nobody tells the network to look for eyes. It ends up with this way of working because it helps to get the examples right.

Deep learning is good at pictures, sound and language. The maker of the hospital's scanner used it too, because every hand is different. But it has a price. It usually needs more examples and more computing power than simpler machine learning, and it is often hard to say why it gave a certain result. For a small table with ten columns, a simpler method may do the job just as well.

Do you have to know whether a product uses deep learning? Often not. But when a supplier writes "neural network", you now know what this means: it learned from examples, it probably needed many of them, and you should not expect a neat explanation for each result.

## 5. Generative AI: it makes something new

The scanner and the assistant both learned from examples. What is different? Look at what comes out.

- The scanner gives out a **reading**: this word is "Tuesday". A transcript of a recording is a reading too, even when a generative model makes it. A program that looks at X-ray pictures gives out a **judgement**: probably broken, probably not broken.
- The assistant gives out a **new piece of content**: a letter, a summary, a picture, a piece of code.

**Generative AI** is AI that makes new content, such as text, images, sound or code, in the style of what it learned from. The chat assistants that everybody has talked about since late 2022 belong here. They are built on large neural networks, so they use deep learning too.

The difference matters at work, because the two kinds go wrong in different ways. When the scanner makes an error, it reads "Tuesday" as "Thursday". You can compare it with the form. When a generative tool makes an error, it writes a well-formed sentence that is not true, and often there is nothing beside it to compare with. Session 3 explains why, and Session 4 shows how to check.

"New" does not mean "correct", and it does not mean "creative" in the human sense. It means that the text was not stored somewhere and copied out.

### The four words in one picture

```text
AI, as this course uses the word: it learned from examples or data
|
+-- Machine learning: finds its rules in examples
    |                              (a forecast of how many lunches are needed)
    |
    +-- Deep learning: a neural network with many layers
        |                          (reads handwriting)
        |
        +-- Today's chat assistants: generative AI
                                   (AnhAssist)

Outside: rule-based systems, such as the doors.
Some official definitions count some of these as AI too (section 6).
```

Read it from the inside to the outside. AnhAssist is generative AI. It is built with deep learning, so it is machine learning, and so it is AI. All four words are true. In the other direction it does not work: "It is AI" does not tell you that it writes text.

## 6. Where people disagree, and what this course does

You will meet definitions that are wider than the ones in this lesson. The OECD, an international organisation, has a definition that its member countries have adopted. The explanation that belongs to it also counts certain systems that work with knowledge and logic written down by people. So a colleague can call a large rule-based system "AI" and have a serious source for it.

This course asks a narrower question, because it helps you more at work: **did the product learn from examples or data?** If yes, we call it AI. If people wrote all the rules, we call it rule-based and "not AI".

With this question, "AI" and "machine learning" cover the same products in this course. The wider word matters when a document uses it. So when you discuss a contract, a law or a policy, look up the definition in that document. There, its definition decides.

What should you do with the many products in between? Two habits help.

**Name the part, not the box.** One product can have both kinds inside. A car park can open its gate by a rule, "open if the number is on the list", and read the number plate with a learned model. "Is the car park AI?" is a bad question. "Which part of it learned from examples?" is a good one.

**Do not let the look decide.** A lift with a pleasant voice can have nothing behind it but a few recorded sentences. A plain product that never mentions AI can contain a learned model. Look at how it works.

## Worked example

### Task

On Tuesday 6 April 2027 Salma has to decide about the canteen. Its manager says: "We have an AI that plans our purchases." Does it belong on the hospital's list?

### Input

Salma does not ask "Is it really AI?", because the manager has already answered that. She asks: "How does it know how much rice to buy?" and looks at the supplier's description. No names of guests or staff are needed for this question.

### Answer

The manager shows two screens. On the first screen, the canteen itself has entered a rule: "If fewer than 20 kilograms of rice are left, order 50." On the second, the program says how many lunches it expects tomorrow. The description says: "The forecast has learned from the sales of the past two years, the day of the week and the public holidays."

### Check

Salma puts the question "where did the rules come from?" to each part.

| Part | Where did the rule come from? | The words that show it | Result |
|---|---|---|---|
| Order of rice | The canteen typed it in | "If fewer than 20 kilograms" | rule-based |
| Forecast of lunches | Sales of two years | "has learned from the sales" | machine learning |

Is the forecast generative? No. It gives out a number, and no new text or picture. Is it deep learning? The description does not say. She writes "not stated" and does not guess, because nothing at the hospital depends on it.

### Decision

The forecast goes on the list as machine learning. The order rule does not. She notes the date, the two sentences that decided it, and the open point. The canteen manager stays responsible for the purchases, as before.

The manager was right that there is AI in the program, but it does not do all the planning. If too much rice arrives next month, this will matter: the rule and the forecast are repaired in completely different ways. A rule can be changed on the screen. A forecast needs a look at the data that it learned from.

## Knowledge check

1. A lamp in a corridor goes on when a sensor notices movement, and off after three minutes. The box says "smart lighting with an intelligent algorithm". Is it AI in the sense of this course?

Answer: No. People wrote both rules: on with movement, off after three minutes. "Algorithm" only says that there are exact steps, and every program has them. "Smart" and "intelligent" say nothing about where the rules came from.

2. A program listens to a recording and says which bird is singing. Another one composes a new melody. Both learned from thousands of recordings. Which of the four words fit each program?

Answer: Both are AI and machine learning, because they learned from examples. The second one makes new content, so it is also generative AI. The first one gives a judgement about something that exists. Whether they use deep learning is not stated. It is likely for sound, but the text does not say so.

3. A colleague says: "It is AI, so it can surely write our monthly report." What is wrong with this step?

Answer: AI is the widest word. It also covers programs that read handwriting or forecast a number, and none of those can write a report. You need to know whether it is generative AI, and then you still have to check what it writes.

## Key terms

- **AI (artificial intelligence)** — Computer systems that do tasks which usually need human intelligence. In this course, the word is used for systems that learned from examples or data.
- **Algorithm** — A list of exact steps that leads from an input to a result. Every program follows one, with or without AI.
- **Deep learning** — Machine learning with a neural network of many layers, often used for pictures, sound and language.
- **Generative AI** — AI that makes new content, such as text, images, sound or code, in the style of what it learned from.
- **Machine learning** — The part of AI in which a computer finds patterns in examples and uses them on new cases, without a person writing the rules.
- **Neural network** — A large set of small, connected calculations whose settings are found from examples.
- **Rule-based** — Describes a system in which people wrote the rules that decide the result, usually as "if this, then that".

## Summary

- "AI" is a wide word, and people draw its border in different places. Ask what a colleague or a document means by it.
- The question that helps most is: where did the rules come from, from people or from examples?
- Machine learning found its rules in examples. Deep learning does this with many layers. Generative AI makes new content.
- One product can hold a written rule and a learned model side by side. Name the part.
- **At work this week:** choose one program that somebody calls "smart", and find out where its rules came from.

## References

- *AI and cyber security: what you need to know*, National Cyber Security Centre (UK): https://www.ncsc.gov.uk/guidance/ai-and-cyber-security-what-you-need-to-know
- *Intelligent security tools: defining artificial intelligence*, National Cyber Security Centre (UK), April 2019, under review: https://www.ncsc.gov.uk/collection/intelligent-security-tools/defining-artificial-intelligence
- *Artificial Intelligence Playbook for the UK Government*, Government Digital Service (UK), February 2025: https://www.gov.uk/government/publications/ai-playbook-for-the-uk-government/artificial-intelligence-playbook-for-the-uk-government-html
- *Explanatory memorandum on the updated OECD definition of an AI system*, OECD, March 2024: https://www.oecd.org/content/dam/oecd/en/publications/reports/2024/03/explanatory-memorandum-on-the-updated-oecd-definition-of-an-ai-system_3c815e51/623da898-en.pdf
