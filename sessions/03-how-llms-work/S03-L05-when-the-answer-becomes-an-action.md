# S03-L05 — When the answer becomes an action

## Overview

So far, the assistant has only written text. Now it is connected to a calendar, a ticket system or a form, and it can do something. This lesson shows who really carries out the action, what makes a system an agent, and which questions to ask before you call something "smart".

## Learning objectives

- **AI101-S03-O5** Explain tools and agents

## 1. "I have opened a repair job"

A customer writes to the chat of Falaj Water, our fictional water company:

> There is water coming out of the street in front of 12 Garden Road.

The assistant answers: "Thank you. I have opened a repair job, and a team will come today between 14:00 and 16:00."

**Before you read on:** Lesson S03-L01 says that a model produces text. How can a text open a repair job? Write down two possible explanations for this answer.

The first explanation is the good one. There is a program around the model that can open jobs, and it did. The second one is worrying. Nothing was opened at all. "I have opened a repair job" is simply a likely sentence at this place in such a conversation. From the chat window, you cannot see the difference. The proof is in the job system: is there a job for 12 Garden Road?

This lesson is about the first explanation. Keep the second one in mind.

## 2. A tool: the model asks, the application does

A **tool** is a function that the application runs when the model asks for it. Examples are "look up this address", "read the calendar", "calculate" or "open a job". The makers also call this "function calling". In everyday speech, "AI tool" means the whole assistant. In this lesson, a tool is one function that the assistant can ask for.

The developers describe each tool to the model in words. The description stands in the context, like everything else:

```text
Tool:  find_jobs     Finds open repair jobs. Needs: street, house number.
Tool:  open_job      Opens a repair job. Needs: street, house number, problem.
```

Here is what really happened in Garden Road, step by step:

| Step | Who | What |
|---|---|---|
| 1 | Customer | "There is water coming out of the street in front of 12 Garden Road." |
| 2 | Application | Sends the model the instructions, the two descriptions and the message |
| 3 | Model | Writes a request: `find_jobs`, Garden Road, 12 |
| 4 | Application | Runs the search in the job system, and puts the result into the context: "no open job" |
| 5 | Model | Writes a second request: `open_job`, Garden Road, 12, "water on the street" |
| 6 | Application | Opens job 8841, and puts the result into the context: "job 8841, today 14:00 to 16:00" |
| 7 | Model | Writes the answer for the customer |

Look at the column "Who". The model wrote three pieces of text. The two actions were carried out by the application, which is a normal program. The model cannot reach the job system. It can only write a request in a form that the application recognises.

Three things follow.

**The application decides what is possible.** If there is no tool `cancel_job`, no sentence in the world cancels a job. If there is one, the application can still refuse a request. This is good news, because the limits can be set in a normal program.

**The result comes back as context.** The job number in the last answer rests on step 6. It is as good as the result of the tool. With a tool for the current time or for a calculation, the assistant no longer has to produce such things from patterns alone.

**The choice of the tool is generated, too.** The model can ask for the wrong tool, or for the right tool with a wrong house number. It can also ask for no tool and write an answer anyway. A tool repairs many weaknesses of a language model. It does not repair this one.

### Is retrieval a tool?

It can be. In Lesson S03-L04, the program searched for *every* question, before the model wrote anything. The model did not ask for it. In other systems the search is one of the tools, and the model asks for it when a search seems to be the next step. Both exist. If you want to know which one you have, ask: "Who starts the search?"

## 3. From one step to a chain

A single tool request is easy to follow. Now think of a job with many steps: compare ten complaints, find the streets, look at the job list, write a summary for the engineers. Who decides about the order of the steps? There are two ways to build this.

**A workflow.** The developers write down the steps: first this, then that, and at this point the model writes a text. The order is fixed in the program. A **workflow** in this sense is a chain of steps that people have laid down in advance, in which a model does some of the steps.

**An agent.** The developers give a goal and some tools. The model chooses the next step, sees the result, chooses again, and continues until the goal is reached or a limit stops it. An **agent** is a system in which a model chooses its own next steps and uses tools, in a loop, to reach a goal.

| | Workflow | Agent |
|---|---|---|
| Who sets the order of the steps | people, in advance | the model, while it runs |
| Same task on two days | the same steps | the steps can differ |
| Good for | jobs that you can describe step by step | jobs in which the next step depends on what is found |
| Easy to test | rather yes | harder |
| When something surprising happens | it stops or takes the planned way | it may find a way, but it may be a wrong one |

The word "agent" is used in many ways in advertising. Some sellers use it for every chat window. One maker of models advises to look for the simplest solution, and to add such complexity only when it is needed. So do not ask whether something "is an agent". Ask **who chooses the next step, and what the system can do without a person.**

**Before you read on:** decide for each one: chat only, a tool, a workflow or an agent? (a) Every night, a program sends the new customer messages to a model, which gives each one a category. Another program sorts them into folders. (b) An assistant answers questions about water quality from what it has learned in training. (c) A system gets the goal "find out why the pressure falls in the north", reads sensor data, chooses the next measurement itself, and goes on until it has a report.

(a) is a workflow: the steps are fixed, and the model does one of them. (b) is chat only. (c) is an agent, because the model chooses the next step from what it has found.

## 4. An agent at work, line by line

This is the record of case (c), made shorter. "Model" lines are text from the model. "Tool" lines come from the application.

```text
GOAL   Find out why the water pressure falls in the north. Write a report. You may
       read sensors and jobs. At most 10 steps.

1  Model  I will look at the pressure of the last seven days.   -> read_sensor N1
   Tool   N1: normal until Tuesday 02:00, then 30 per cent lower
2  Model  Something changed on Tuesday. I will look at the jobs. -> find_jobs north
   Tool   Job 8790, Monday: "valve 14 replaced". Job 8802, Wednesday: "paint fence"
3  Model  The valve may be partly closed. I will compare the sensor behind it.
                                                                -> read_sensor N4
   Tool   N4: no data since Monday 18:00
4  Model  Report: The pressure has been 30 per cent lower since Tuesday 02:00.
          Cause: valve 14 was not fully opened after the work on Monday.
```

**Before you read on:** steps 1 to 3 look sensible. What is wrong with the report? Look at what the tools really returned.

The first sentence of the report rests on step 1. The second one does not rest on anything that was measured. In step 3 the model wrote that the valve *may* be partly closed. The sensor that could have shown it had no data. One line later, "may" has become "was". The engineers should look at the valve, but nobody has shown that it is the cause.

The report has the same problem as the three names in Lesson S03-L03: a missing fact was filled with a likely one. In a chain, one more thing is added: **an early error travels.** Each step rests on the ones before it. If step 1 had read the wrong sensor, the other three would have been built on it, and the report would look just as tidy.

The record also shows the good side. Because every request and every result was written down, you could find the weak place in one minute. An agent without such a record would have given you only the report.

## 5. Five questions before you connect anything

When someone proposes a tool or an agent, these five questions tell you what kind of thing it is.

1. **What can it read?** Which documents, systems and messages come into the context?
2. **What can it change?** Reading a calendar and deleting an entry are very different.
3. **Who chooses the next step?** A program with a fixed order, or the model?
4. **Where does a person come in?** Before an action, after it, or never?
5. **What is written down?** Can you see each request, each result and who approved it?

The answers let you put a system on a simple scale:

| Level | It can | If the text is wrong, then … |
|---|---|---|
| Writes | produce text for a person | somebody may believe it |
| Reads | fetch facts and use them | the same, with a source that can be opened |
| Prepares | fill in an action that a person confirms | the person can stop it, if they look |
| Acts | carry out an action itself | it has already happened |

With every level, a wrong text costs more. In the first row you correct a sentence. In the last row a team is on its way to the wrong street. That is why the choice of the level is a decision for people, and why more is not automatically better.

How to protect such a system is a subject of its own. Which rights should an agent have? Where must a person approve? What if somebody tries to steer it? Sessions 6 and 7 answer these questions. For today it is enough that you can describe the system exactly.

## Worked example

### Task

The head of operations at Falaj Water has seen a presentation: "Our agent handles leaks from the first message to the repair." Maha and Karim must say by Thursday which kind of system the company needs for messages about leaks. About 20 come in on a normal day, and up to 300 after a storm.

### Input

They look at one week of leak messages, 140 in total, without names or telephone numbers, and write down what the support staff did with each one. They do the counting by hand, without an assistant.

### Answer

In 131 of the 140 cases the steps were the same: read the message, find the address, look for an open job at this address, open a job if there is none, answer the customer. In the other 9, something unusual happened. The address was missing, two streets had the same name, or the "leak" was a fire hydrant that was being tested.

### Check

They go through the five questions for the system in the presentation.

| Question | The offered agent | What the company needs |
|---|---|---|
| What can it read? | messages, jobs, all customer data | messages and jobs |
| What can it change? | open, move and close jobs | open jobs |
| Who chooses the next step? | the model | the order is known: a program |
| Where does a person come in? | "not necessary" | for the unusual cases, and to confirm each job |
| What is written down? | "a summary" | each request and each result |

The steps are known in advance, and nearly all messages follow them. Nothing in the week shows that a model must choose the order. The model is useful at two places: it finds the address in a free text, and it drafts the answer.

### Decision

They recommend a workflow with two model steps. The program looks for the address in the official street list. If the address is not there or not clear, the message goes to a person. The job is opened only after a colleague from support has confirmed it. After three months they will look at the figures again. The head of operations decides. Karim files the table of the 140 messages with the recommendation, so that the next person can see on what it rests.

"Agent" would have sounded more modern in the annual report. The workflow can be tested with the 140 messages before the first customer sees it.

## Knowledge check

1. An assistant writes: "I have changed your appointment." How do you find out whether it is true, and why is the sentence not enough?

Answer: Look in the appointment system, or in the record of the tool requests. The sentence is generated text. It can appear although no tool ran, or although the request was refused.

2. A security team gives its assistant a tool that counts the failed sign-ins of an account. Which weakness does this reduce, and which one stays?

Answer: The number no longer has to be produced from patterns, because the tool counts in the real log. But the model still writes the request. It can ask for the wrong day, or write a number without asking the tool at all. So look at the request and the result in the record.

3. A program sends each new invoice to a model, which reads the amount. The program then writes the amount into a table. A seller calls this an agent. Do you agree?

Answer: No. The order of the steps is fixed, and the model does one of them. It is a workflow. In an agent, the model would choose the next step itself.

## Key terms

- **Agent** — A system in which a model chooses its own next steps and uses tools, in a loop, to reach a goal.
- **Tool** — A function that the application runs when the model asks for it, for example to look something up or to change an entry. In "AI tool", the word means a whole product.
- **Workflow** — A chain of steps that people have laid down in advance, in which a model does some of the steps.

## Summary

- The model writes a request, and the application carries it out. The result comes back as context.
- "I have done it" is a sentence. The record of the tool or the business system shows what was done.
- In a workflow, people fix the order. In an agent, the model chooses the next step.
- In a chain, an early error travels, and a "may" can turn into a "was".
- **At work this week:** take one product that is called "smart" or "agent", and answer the five questions for it. Write "not known" where you cannot find an answer.

## References

- *Tool use*, Anthropic: https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview
- *Function calling*, OpenAI: https://developers.openai.com/api/docs/guides/function-calling
- *Building effective agents*, Anthropic, December 2024: https://www.anthropic.com/research/building-effective-agents
