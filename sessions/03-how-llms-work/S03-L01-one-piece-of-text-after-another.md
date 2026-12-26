# S03-L01 — One piece of text after another

## Overview

An assistant writes a polite, useful answer in seconds. Where does the text come from? In this lesson you play the model yourself, with eight short sentences and a pencil. Then you see what the game shows, what it leaves out, and why an assistant can lose a rule that you gave it an hour ago.

## Learning objectives

- **AI101-S03-O1** Explain tokens, context and next-token prediction

## 1. What is on the other side?

Falaj Water is a fictional company that supplies water to a small city. Maha leads its customer support. The team has a new assistant, and on the first morning a colleague asks it:

> When was the pump station in the harbour built?

The assistant answers: "The harbour pump station was built in 1987." Maha has worked there for years. She knows the sign at the gate, and it says 1994. "Where did it look that up?" she asks.

It did not look it up. No search was running and no list of stations was open. The answer was produced, one piece of text after another. This is what you need to know about the technology before you use any answer from it.

The model behind such an assistant is an **LLM**, a large language model. It is a model, as in Session 1: the result of training on data. This one was trained on a very large amount of text, and it produces text. It is one part of the assistant. The other parts, such as the chat window and the search, come from normal programs around it. Session 6 takes such an application apart.

**Before you read on:** finish this sentence in your head: "Please close the door when you …" What did you put there? Write down two endings that would also be possible, and one that would be strange.

Most people take "leave" or "go out". "Enter" is possible. "Yellow" is strange. You did not open a book for this. You have met many sentences like it, and some endings are more likely than others. An LLM also continues a text with likely pieces. It gets there in a different way, but the task is similar.

## 2. Text in pieces: tokens

An LLM does not work with whole sentences, and not always with whole words. The text is first cut into pieces. One piece is called a **token**. It can be a word, a part of a word, a single character or a punctuation mark.

Here is one possible cut, with a line between the pieces:

```text
The | pump | station | is | un | reach | able | .
```

A different model may cut the same sentence in different places. Each maker decides this, and you normally do not see the cuts.

Why should you care? For three practical reasons.

- **Length is counted in tokens.** When a tool says that a text is too long, it means tokens. For English, makers give rough figures such as 100 tokens for about 75 words. It depends on the model.
- **Other languages can need more or fewer tokens** for the same content. A limit that is comfortable in English may be tight in Arabic. Try it with your own text, and do not trust a rule of thumb.
- **Cost is often counted in tokens too,** for the text that goes in and for the text that comes out.

The word has a second meaning in security. A token can be a sign-in pass that a program shows. That kind is a secret, and it has nothing to do with the pieces of text here.

## 3. Play the model

Now do by hand what "predicting the next token" means. To keep it simple, one token is one word. Here is your complete training text: eight lines from a maintenance notebook.

```text
1  The pump is running.
2  The pump is running.
3  The pump is running.
4  The pump is leaking.
5  The pump is off.
6  The valve is leaking.
7  The valve is leaking.
8  The valve is closed.
```

### Round 1: a short context

You see only the word "is". Which word comes next?

**Before you read on:** count what follows "is" in the eight lines, and write down the numbers.

| After "is" | How often |
|---|---|
| running | 3 |
| leaking | 3 |
| off | 1 |
| closed | 1 |

Two words are equally likely. With so little in front of you, you cannot do better.

### Round 2: more context

**Before you read on:** now you see "The valve is". Count again, only in the lines that begin like this. Which word is most likely now? Then do the same for "The pump is".

After "The valve is" comes "leaking" twice and "closed" once. "Running" has disappeared, although it was one of the two favourites a minute ago. After "The pump is" comes "running" three times, "leaking" once and "off" once.

Two more words in front changed the prediction. This is why what you give an assistant matters so much. **The text in front decides what is likely next.**

### Round 3: choose, add, repeat

A list of likely words is not yet a text. One of them must be chosen. You could always take the most frequent. You could also draw one of the likely words, a little by chance. Then the same start gives "running" today and "leaking" tomorrow. Many assistants work with some chance, so the same question can bring two different answers.

The chosen word is added to the text. Then the whole procedure starts again with the longer text in front. **Next-token prediction** is this loop: look at the text so far, work out which tokens are likely next, choose one, add it, repeat. A page of text needs many hundred rounds.

### Round 4: something new

What comes after "The tank is"? The notebook has no line about a tank. Your counting game stops here, because there is nothing to count.

An LLM does not stop at this place. From its training it holds patterns that go far beyond exact sentences: tanks are like pumps in some ways, and equipment is often running, empty or leaking. So it can continue "The tank is" with a sensible word. This ability makes it useful. It can write about your new situation, which stood in no training text.

It also explains the pump station. "Was built in" is very often followed by a year. A year is a likely continuation, whether or not anything in the model fits this one station.

### What the game shows about truth

Look at round 2 once more. "The pump is running" is the most likely sentence. Is the pump running now? You cannot say. You counted sentences in a notebook, and nobody looked at the pump.

**Likely text and true text are two different things.** They often agree, because people write down many true things. When they do not agree, the text looks the same.

## 4. What the game leaves out

The game shows the main idea correctly, but it leaves a lot out. Four differences matter.

1. **A model does not count in a list.** Training sets a very large number of internal values, the weights from Session 2. The training text itself is not kept like a notebook to search in. So a model normally cannot tell you from which text an answer comes. It can write a source, and that source is generated text too.
2. **It takes account of far more than three words.** The whole text in front can influence the next token, over many pages.
3. **It has been trained further.** After the first training come other steps, which turn a machine for continuing text into an assistant. Lesson S03-L02 is about them.
4. **"One token at a time" does not describe everything that happens inside.** Researchers at one maker examined a model that was writing a poem. They found signs that it had chosen a rhyme word before it began the line. So it would be wrong to say that a model "only guesses the next word", as if nothing more complicated were going on.

How much happens inside is still being studied. This course therefore says what can be observed: a model *produces* or *generates* text. It does not say that a model "thinks", "wants" or "understands". It also does not say that it is "just" a machine for the next word. For your work, you do not need to settle the question. You need to know that a model can produce a sentence that nobody has checked.

## 5. Context: everything in front of the answer

You saw in round 2 how two words changed the result. For a real assistant, the text in front is much longer. The **context** is all the text that the model receives for one answer. Many people imagine that it holds only their question. This is closer to the truth:

```text
1  Instructions from the company that runs the assistant
2  The earlier messages of this conversation, yours and the assistant's
3  Text that you pasted, or a file that you added
4  Passages that a search has found, if there is a search
5  Your new question
----------------------------------------------------------
6  The answer so far, token by token
```

With every new message, the application sends the pile again, now a little higher.

Two sources stand behind an answer, and it helps to keep them apart:

| | From the training | From the context |
|---|---|---|
| What it is | Patterns learned before you came | The text in front of the model now |
| Who decides it | The maker | You, and the application |
| How recent | Ends at some date | As recent as what you put in |
| Your own organisation | Usually only what was public | Only what you or the application put in |

### The context has a limit

The space is called the **context window**: the largest amount of text that a model can take into account for one answer, counted in tokens. The answer needs space in it as well. Windows differ a lot between models. Many hold a long report.

What happens when a conversation grows past the limit? That depends on the application. Some refuse to continue. Some replace the old part with a summary. Some drop the oldest messages, and the first thing to disappear may be the rule that you gave at the start.

A larger window helps, but it does not solve everything. Makers report that results can get worse when very much text stands in the context. So give what the task needs. Lesson S04-L01 shows how to choose it.

### A new conversation is empty

Usually, a new conversation starts without the old one. Some products can carry notes from earlier conversations into a new one. This is a function of the application: it saves text and puts it into the context again. Look in the settings of your tool to see whether it does this, and ask who can read the notes.

## Worked example

### Task

Karim is the IT analyst at Falaj Water. Maha's team writes 30 short notices about water works, one for each street. At ten o'clock Maha gives the assistant a rule: "Every notice names the street, the day and the hours without water. Never promise an exact end." At noon she calls Karim: "It has forgotten the rule. Is the tool broken?"

### Input

Karim looks at the conversation. It has 64 messages. Maha pasted three long documents into it and asked for many small changes. The notices hold only information that the company will publish. The help page of this product says: "In long conversations, the oldest messages are no longer sent."

### Answer

Notices 1 to 22 follow the rule. Notice 23 says: "The water will be back at 14:00 at the latest." This is a promise, and nobody at Falaj Water had made it.

### Check

Karim tests the explanation, because it would be easy to believe the first idea.

| Observation | What it shows |
|---|---|
| Notices 1 to 22 are right, but the change comes suddenly | The rule worked, and then it had no effect any more |
| The rule stands in message 1, and the help page says that old messages are dropped | The rule was probably no longer in the context |
| Karim opens a new conversation with the rule and the data for street 23. The notice is right, three times | The tool can still follow the rule when it is there |

Where did "14:00 at the latest" come from? Notices about water works often end with such a sentence. Without the rule, it is a likely continuation.

### Decision

The tool is not broken. Karim suggests a new way of working: a new conversation for every ten streets, with the rule and the data for these ten at the top. Maha compares the finished notices 23 to 30 with the work plan, corrects two of them and signs the list. One question stays open, and Karim writes it down: does the team need a tool that warns when old messages are dropped?

"Forgotten" sounds like a fault in the tool. "No longer in the context" tells you what to do.

## Knowledge check

1. In the notebook of section 3, a colleague adds three lines: "The pump is off." How does this change the prediction after "The pump is", and does it tell you whether the pump is off today?

Answer: "Off" now follows four times and "running" three times, so "off" becomes the most likely word. It says nothing about the pump today. The prediction describes the notebook. To know the state of the pump, somebody has to look at it.

2. You ask an assistant without a search for the opening hours of a small shop in your street. It gives exact hours. From which of the two sources can they come, and what do you do?

Answer: They can only come from patterns of the training, because neither you nor a search put the hours into the context. They may be old, or likely and wrong. Look at the shop's own page or call.

3. In a long conversation, an assistant suddenly ignores a format that you described at the beginning. Name a probable cause and a quick repair.

Answer: The first messages may no longer be in the context, or the format has lost its influence among a lot of other text. Start a new conversation with the format at the top, and compare the result with the earlier ones.

## Key terms

- **Context** — All the text that a model receives for one answer: instructions, earlier messages, added texts, passages from a search and the question.
- **Context window** — The largest amount of text, counted in tokens, that a model can take into account for one answer; the answer itself needs space in it.
- **LLM (large language model)** — A model that was trained on a very large amount of text and produces text, one token after another.
- **Next-token prediction** — The loop by which an LLM produces text: take the text so far, work out which tokens are likely next, choose one, add it and repeat.
- **Token** — A piece of text that a language model works with: a word, a part of a word, a character or a punctuation mark.

## Summary

- An LLM produces text token by token. By itself it does not look anything up.
- What is likely next depends on the training and on the context. More of the right context changes the prediction.
- Likely text and true text often agree. When they do not, they look the same.
- The context window has a limit, and an old rule can drop out of a long conversation.
- **At work this week:** take one answer that you received from an assistant. Mark what could come from your own text and what could only come from the training. Check the second part first.

## References

- *Introduction to large language models*, Google for Developers: https://developers.google.com/machine-learning/crash-course/llm
- *Understanding and counting tokens*, OpenAI: https://help.openai.com/en/articles/4936856-understanding-and-counting-tokens
- *Context windows*, Anthropic: https://platform.claude.com/docs/en/build-with-claude/context-windows
- *Tracing the thoughts of a large language model*, Anthropic: https://www.anthropic.com/research/tracing-thoughts-language-model
