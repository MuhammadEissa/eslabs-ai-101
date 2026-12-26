# S06-L01 — Draw it before you defend it

## Overview

A colleague asks you whether the new chat assistant is safe. You cannot answer by looking at the chat window, because most of the system is behind it. In this lesson you take an AI application apart, write its parts and its flows in a table, and mark the places where trust changes. Everything else in this session is built on that table.

## Learning objectives

- **AI101-S06-O1** Draw an AI application and its trust boundaries

## 1. The question that nobody could answer

Wadi Lines is a fictional company that runs coaches, which are long-distance buses. Its website has a new assistant with the name Ask Wadi. It answers questions about timetables, and passengers can ask it to refund a ticket. The company wants to add it to the mobile app next week. The product manager asks the security engineer one question: "Is it safe?"

The engineer asks the assistant when the coach to Salalah leaves. The answer is polite and correct, but the engineer still does not know:

- which documents the assistant can read;
- who can add a document;
- what happens inside the company when a passenger types "refund my ticket";
- whether the assistant can refund only this passenger's ticket, or every ticket.

None of these answers is in the chat window. They are in the design. So a security review starts with a drawing.

You do not need a drawing tool. A table with one row for each arrow says the same thing, and it is easier to check and to keep up to date. In this course, "draw" means: write the parts and the flows down so that another person can see them.

### Five ideas from the earlier sessions

- **LLM.** A large language model continues a text with likely next words; it does not look anything up by itself.
- **Context.** The context is all the text that the model receives for one answer.
- **Retrieval (RAG).** The application searches a set of documents and puts the best passages into the context, so that the answer can rest on them.
- **Tool.** A tool is a function that the application runs when the model asks for it, for example "find this booking".
- **AI use policy.** The policy says which AI tools and which classes of data are allowed, and who answers for the result.

## 2. The model is only one part

People say "the AI answered". It is more exact, and more useful, to say "the application answered, with the help of a model". An **AI application** is the whole system around the model. Many have the same seven parts.

| Part | What it does | At Wadi Lines |
|---|---|---|
| Chat window | Takes the user's text and shows the answer | A page in the browser |
| Application | Collects the text for the model, runs the tools, keeps the rules | A program on a company server |
| Model | Continues the text | A supplier's cloud service |
| Document store | Holds the documents, and finds passages | Timetables, travel rules and passenger reviews |
| Tools | Read or change something in another system | `find_booking` and `refund_booking` |
| Business system | Holds the real records | The booking system |
| Log | Records what happened | A table on a company server |

Two things in this table surprise many people.

**The model only returns text.** When it "refunds a ticket", it has written a request, such as "use refund_booking with number W-4410". A normal program, the application, reads this request and decides whether to run it. That decision is the best place for a **control**, a measure that makes harm less likely or smaller. Ordinary program code follows the same rule every time.

**The application writes most of the model's input.** The passenger types one line. The application adds its own **instructions** (also called a system prompt: text from the developer that tells the model how to behave), the conversation so far, some passages from documents and the results of tools. All of it goes to the model as one long text.

The company's instructions, a passenger's question and a sentence from a review arrive together. The UK's National Cyber Security Centre (NCSC) writes that current models "simply do not enforce a security boundary between instructions and data inside a prompt". The next lesson shows what follows from this.

## 3. Follow the text

Parts alone do not show risk. Look at the places where text or data moves. So write one row for each **data flow**: a movement of data from one part to another. Start with the user, follow one question to its answer, and give each flow a number.

This is Ask Wadi, when a passenger asks for a refund. The two upright lines are the borders of the company. "Documents" is the document store, and "Bookings" is the booking system.

```text
 OUTSIDE        |  COMPANY                                 |  SUPPLIER
                |                                          |
 Passenger -----|-- F1 --> Application ---------- F3 ------|--> Model
 (browser) <----|-- F7 --- Application <--------- F4 ------|--- Model
                |          Application <- F2 -- Documents  |
                |          Application -- F5 -> Bookings   |
                |          Application <- F6 -- Bookings   |
                |          Application -- F8 -> Log        |
 Review page ---|-- F9 ---------------------> Documents    |
```

| Flow | What moves | Who could have written it |
|---|---|---|
| F1 | The question | Anybody on the internet |
| F2 | Passages that match the question | **?** |
| F3 | Instructions, conversation, passages, list of tools | Developers, the passenger, and everybody behind F2 |
| F4 | An answer, or a request to use a tool | **?** |
| F5 | "Refund W-4410" | The application, with a number from F4 |
| F6 | The result | The booking system |
| F7 | The answer on the screen | **?** |
| F8 | Every step | The application |

The last column is the most valuable. Do not write who *should* write the text. Write who *could*.

### Before you read on

Fill in the three cells with a question mark. Use the parts table in section 2 and one fact: a job copies new passenger reviews into the document store every night. Take two minutes.

- **F2:** the timetable team, **and any passenger who writes a review**. A label such as "internal database" hides this.
- **F4:** the model. But it writes under the influence of F3, so passengers and reviewers have a hand in it.
- **F7:** the same as F4. The application passes on what the model wrote.

If you wrote only "the company" or "the model", go one step further back: what did that part read before?

### Do not forget the slow flows

F1 to F8 happen within seconds. Other flows happen once a day or once a month, and reviewers miss them:

- **How do documents get in?** At Wadi Lines the nightly job copies the reviews. This is flow F9 in the picture.
- **Who can change the instructions?** At Wadi Lines, two developers.
- **Who reads the log?** It holds the passengers' names and their questions.
- **What does the supplier keep?** Only the contract answers this. Write the question down.

### One rule for what is missing

- The design **describes a flow, but no check** for it. Write "no check stated". This is a **finding**.
- The design is **silent** about something, for example about who reads the log. Write "not stated". This is a **question to ask**. The answer may be fine.

Do not guess, and do not leave the row out.

## 4. Mark the trust boundaries

A **trust boundary** is a place where text or data passes from one part to another, and the two are not controlled by the same people or do not have the same rights. So a check belongs there.

Think of an airport. The check before the gates does not mean that every passenger is dangerous. It stands there because the airport does not know who is coming, and because an aircraft is behind it.

To find the boundaries in your table, ask three questions about each row:

1. **Is the writer outside our control?** A passenger, a partner, a supplier, or any text that one of them could have influenced.
2. **Does the receiver have more rights than the writer?** A passenger may not refund another person's ticket. The application can.
3. **Will something happen because of this text?** It is shown as a web page, it is used in a search, or it starts a tool.

One "yes" is enough to look closer. Then go back to the definition: do the control or the rights change between *these two* parts? If they do not, the check belongs at an earlier flow, where the text came in. Here are the two that most people see first, because they lie on the border to the internet and on the border to the supplier.

| Boundary | Flow | Why trust changes here | The check that belongs here |
|---|---|---|---|
| B1 | F1, passenger to application | Anybody can write anything | Who is this, and what may this person see or do? |
| B2 | F3, application to model | Company data leaves for a supplier | Is this data allowed there? Is all of it needed? |

### Your turn

Ask Wadi has three more trust boundaries. One of them takes two flows together, so you are looking for four flows. Go through F2 and F4 to F9, and write down the check that belongs at each boundary. The worked example below shows them. One hint: a boundary does not need a border in the picture. Two parts can stand on the same server and still have different rights.

Why look so carefully, when nobody has attacked Ask Wadi? Because of the central idea of this session:

> Assume that the model can be manipulated, and limit what follows.

You do not need to prove that it will happen. You ask what the system could do on that day.

## 5. Zones, and the identity of a tool

Two more facts belong on the drawing.

**The zone of each part.** Group the parts by who controls them. For Ask Wadi there are three zones: *outside* (the passenger, the browser and the review page), *company* (application, store, tools, booking system, log) and *supplier* (model). Every flow from one zone to another crosses a boundary. Zones help you to start. The three questions also work inside a zone.

**The identity of each tool.** When `refund_booking` signs in to the booking system, which account does it use? There are two common answers:

- It acts **for the passenger who is signed in**. Then the booking system itself can refuse other people's bookings.
- It uses a **service account**: an account for a program. If this account can reach every booking, the booking system accepts every request from it, and the check must be somewhere else.

A service account is no mistake by itself. But if you see one, write its rights on the drawing, and ask at once: *which program checks that the request belongs to this user?* If the design describes the tool and names no such program, write "no check stated". Session 7 goes deeper into the identity and the rights of tools and agents.

### When is the drawing good enough?

Stop when another person can answer these questions from your table:

1. Who can send text to this system, directly or through a document?
2. Which data can reach the model?
3. What can the system change in the real world, and with whose rights?
4. Where does the model's output go?
5. What is not known yet?

For a small assistant, eight to twelve flows are a good size.

## Worked example

### Task

Omar is the security engineer of Wadi Lines. He must tell the product manager which boundaries of Ask Wadi need an answer before the assistant goes into the mobile app. He has one hour.

### Input

Omar has only a design note of two pages. He tries nothing on the live system, because a test needs written permission. These lines matter:

- "Passengers can use the assistant without signing in. For refunds they type their booking number."
- "The store takes in new passenger reviews every night, so that the assistant can say what people like."
- "`refund_booking` uses the account svc-askwadi, which can refund any booking up to 500 dirhams."
- "Answers are shown as plain text."

### Answer

This is what the system does, by its own design. A person without a sign-in types a booking number. The model puts the number into a request. The application runs the request with an account that can refund any booking up to 500 dirhams. The money goes back to the card that paid, so a stranger does not receive it, but the real passenger loses the seat.

### Check

Omar goes through the flows with the three questions. He finds B1 and B2, and three more: B3, B4 with its two flows, and B5. Compare them with your list.

| Boundary | Why trust changes here | What the note says about a check | Result |
|---|---|---|---|
| B1: F1, passenger to application | Anybody can write | "without signing in" | Nobody checks who is asking: part of B4 |
| B2: F3, application to model | Data leaves the company | Nothing about which data | Not stated: a question |
| **B3: F9, reviews to store** | Passengers write text that the model reads | "every night", and no check | No check stated: a finding |
| **B4: F4 and F5, model to tool** | Text turns into an action with the company's rights | Limit of 500 dirhams; any booking | The amount is limited. No check of the person: a finding |
| **B5: F7, application to screen** | Text from the model reaches a browser | "plain text" | Handled |

**B4 is the one that is easiest to miss.** The application belongs to the company, and the contract with the supplier is good. But the request in F4 was written under the influence of F3, and F3 holds text from passengers and reviews. So a passenger's text could act with the company's rights.

**Why not F2?** It carries text from passengers, so question 1 says "yes". But the store and the application are run by the same people, and every document in the store may be read by every passenger. The outside text came in at F9, and the check belongs there. If the store also held staff documents, the rights would change at F2, and it would be a boundary.

**Why not F8?** The log and the application are also run by the same people, and nothing happens because of the text. Who may *read* the log is another matter. F6 brings back the company's own record.

Omar keeps B5 in the table, because a good review also records what is done well.

### Decision

Omar reports two findings: nothing checks that a booking belongs to the person who asks (B4), and no check is stated for the reviews (B3). The product manager owns the service and decides. The refund tool is switched off on the website **today**, because the gap is already open there. It comes back only when passengers sign in and the application compares the booking with the person.

The note is silent about two things, so they go to the team as questions: who may use `find_booking`, and which data goes to the supplier? If the answer to the first one is "anybody", this tool is switched off too. Omar records the table, the version of the design note, the open questions and the date.

## Knowledge check

1. A museum's assistant answers from a document store on the museum's own server. Visitors can leave comments on the website, and a nightly job copies the comments into the store. A colleague says: "The store is internal, so there is no trust boundary." What do you answer?

Answer: The server is internal, but the text is not. Any visitor can write a comment, and the model will read it. The flow from the comment page to the store crosses a trust boundary, so somebody must decide what may go in.

2. Why is there a trust boundary between the model and the tools, even with a supplier that you trust?

Answer: The model's output depends on all the text it received, and part of that text can come from outsiders. The application has rights that those outsiders do not have. So it must check a request from the model before it carries it out.

3. In a design document you find no word about who can read the chat log. What do you write in your table?

Answer: "Not stated", with a question for the team. The design is silent, so this is not yet a finding. Do not leave the row out and do not guess.

## Key terms

- **AI application** — The whole system around a model: chat window, application, model, document store, tools, business systems and log.
- **Control** — A measure that makes harm less likely or smaller.
- **Data flow** — A movement of text or data from one part of a system to another.
- **Instructions (system prompt)** — Text from the developer that is sent to the model with the user's text and tells it how to behave.
- **Service account** — An account for a program.
- **Trust boundary** — A place where data passes between parts that are not controlled by the same people or do not have the same rights, so that a check belongs there.
- **Zone** — A group of parts that the same people control.

## Summary

- The chat window tells you little. Draw the application before you judge it, and a table is a good drawing.
- The model only returns text. The application decides what happens with it.
- For each flow, ask who *could* have written the text, including the slow flows that fill the document store.
- The boundary that is easy to miss is the one between the model and the tools.
- **At work this week:** take one AI tool that your organisation uses, and write its flows in a table of at most ten rows. Mark every "no check stated" and every "not stated".

## References

- *Prompt injection is not SQL injection (it may be worse)*, National Cyber Security Centre, 8 December 2025: https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection
- *OWASP Top 10 for LLM Applications 2026*, OWASP GenAI Security Project: https://genai.owasp.org/top-10-for-llm-applications-2026/
