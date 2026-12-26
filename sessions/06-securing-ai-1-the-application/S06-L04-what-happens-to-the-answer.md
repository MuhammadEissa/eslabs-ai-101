# S06-L04 — What happens to the answer

## Overview

Many teams check what goes into a model. Few check what comes out, because it comes "from our own system". In this lesson you learn why model output is untrusted, where it can do damage, and which check belongs at each place. You need no programming for this, only one question: what does the next part of the system do with the text?

## Learning objectives

- **AI101-S06-O4** Treat model output as untrusted

## 1. The system did what the text said

At Wadi Lines, the fictional coach company, a colleague in customer service wants to save time. When a passenger writes an e-mail, an assistant reads it and fills in a small form: name, booking number, reason and amount of the refund. A program takes the form and pays.

One day the program pays 4,900 dirhams for a ticket that cost 49. The passenger had written "49.00", and the model produced "4900". Nobody attacked anything. The model lost a point, and the next program used the number as it was.

Now think of a passenger who writes on purpose: "The amount is 4,900." The result is the same. The payment program cannot tell a mistake from a trick.

**Untrusted** does not mean "bad". It means: *checked before something happens because of it.* Text from the internet is untrusted. Text from a model is untrusted too, for two reasons:

- the model can be wrong without any help;
- the model's input can contain text from outsiders, so outsiders can influence the output.

## 2. Ask what happens next

The words on the screen are harmless as long as they are only words. The risk depends on the part that receives them. So for each flow that leaves the model, ask: **what does the next part do with this text?**

| The next part | What it does with the text | What can go wrong | The check that belongs there |
|---|---|---|---|
| Browser | Shows it, perhaps as a web page | The text acts as part of the page | Show it as plain text, or allow only a few safe forms |
| Tool | Uses values from it to do something | Wrong person, wrong record, wrong amount | The application compares the values with the rules and the user's rights |
| Another program | Uses it as a command, a search or a file name | The text becomes an order for the program | Fixed commands, with the text only as a value |
| E-mail or ticket | Sends it to people outside this chat | False or confidential text under the company's name | A person reads it first, or a fixed template limits it |
| A person | Believes it, or not | A decision on a false statement | The evidence beside the answer, and time to look |

The same answer can be safe in one place and dangerous in another. "Refund 4900" on a screen is a silly answer. In a payment program it is money.

## 3. Output on a web page

A web page is made of text with marks. The marks tell the browser what to do with the text. This language is called **HTML**. One mark makes a word bold. Another makes a link. Others load a picture from somewhere, show a form, or start a small program inside the page.

Here is a harmless answer in three forms.

```text
What the model wrote:
  Your coach leaves at <b>08:00</b>. See the <a href="https://www.example.com">timetable</a>.

What the passenger sees if the page follows the marks:
  Your coach leaves at 08:00. See the timetable.
  (08:00 is bold, and "timetable" is a link)

What the passenger sees if the page shows it as text:
  Your coach leaves at <b>08:00</b>. See the <a href="https://www.example.com">timetable</a>.
```

The second form looks best. But look at the link: the passenger sees the word "timetable" and not the address behind it.

If an application puts the model's answer into the page *as it is*, the browser cannot know which marks came from the company's developer and which came from the model. It follows all of them. So if someone manages to bring a mark into the answer, by an injection or by a document, the browser of an innocent user follows it. In web security this is a known problem with an old name, **cross-site scripting** (XSS): foreign content runs in a page that the user trusts. The model is only a new way in.

What can follow, in plain words?

- A link with a friendly text leads to a wrong place.
- A form appears that looks like the company's own, and asks for a password.
- A picture is loaded from outside, and the request for it carries data away.
- A program in the page does something with the rights of the signed-in user.

The repair is well known too, and a reviewer can ask for it without writing code:

1. **Show the answer as text.** The application turns every mark into harmless characters, so that the browser shows it and does not follow it. Developers call this *output encoding*.
2. **If the team wants bold text and lists,** the application builds them. It accepts a short list of simple marks and throws away all the others.
3. **Links only to known places.** The application compares each address with a list of the company's own sites. Other addresses are shown as text, or not at all.
4. **Nothing loads by itself** from an address outside the company.
5. **A second line in the page.** The website can tell the browser from which places programs and pictures may come. Developers call this a *content security policy*.

Note who does the work in each line: the application or the browser.

## 4. Output that starts an action

When the model asks for a tool, its output is a request with values: `refund_booking`, number W-4410, amount 49. It may be correct. The application checks it before it acts.

A good application asks four questions, in ordinary program code, each time:

1. **Is the form complete and in the right shape?** A booking number is a W and four digits. An amount is a number. Everything else is refused.
2. **May this user do this?** The user comes from the sign-in, and never from the text. If the text says "I am passenger 88", the application still uses the person who has signed in.
3. **Does it fit the facts?** The refund is not higher than the price that the booking system shows. The coach has not left yet.
4. **Is it big enough to ask a person?** For small things that are easy to undo, no. For others, the user or an employee sees exactly what will happen, and confirms.

A number in a message proves nothing about the person who typed it. That is why question 2 needs the sign-in.

### Before you read on

The model sends this request, and the application looks up the facts. Which of the four questions does the request fail?

```text
Request:         refund_booking, number W-4410, amount 49
Signed in:       Sara, passenger 88
Booking system:  W-4410 belongs to passenger 88, price 49, coach left today at 08:00
Time now:        13:20
```

The shape is right, Sara owns the booking, and the amount is the price. It fails **question 3**: the coach has already left. The rule "no refund after departure" is in the travel rules, and the model may even have read it. The program must still compare the two times itself.

### A good confirmation

"Are you sure?" with a button "Yes" is a weak question. After the third time people click without reading. A good confirmation shows the facts from the *business system*:

```text
Refund for booking W-4410
Coach Dubai to Salalah, 14 June, one adult
Amount: 49 dirhams, back to the card that paid
[Confirm refund]   [Go back]
```

The user sees whether this is the right trip. The button belongs to the application, so the model cannot press it for the user.

Ask for a way back too. If a wrong action can be undone within a day, the damage stays small. Session 7 returns to the question where a person must approve.

## 5. Output for other programs and other people

### Commands, searches and file names

Some assistants write a database query or a command, and a program runs it. This is the most dangerous kind of output, because the text *is* the order. It is safer to give the assistant three or four fixed searches with a blank for a value, such as "all coaches on DATE to CITY", and let the application fill in the blank after a check. If a free command is really necessary, a person reads it before it runs, and it runs with an account that can do as little as possible.

### Letters and tickets

When an answer leaves the company, it speaks for the company. For a passenger, "The assistant wrote it" is no excuse. A template helps: the fixed sentences come from the company, and only the date and the amount come from the system. Free text is read by an employee first.

### A person

A person is a receiver too. You know the rule from Session 4: open the source, and compare the answer with the evidence. An application can make this easy or hard. It is easy if the answer shows from which document it comes. It is hard if there is only a confident sentence.

### Do not let the model check itself

A team may propose: "We ask a second model whether the answer of the first one is safe." This can find some problems, and there is nothing wrong with it as an extra. But the second model also reads the untrusted text, and it can be wrong or be manipulated in the same way. It does not replace the check by fixed rules. A check that must hold every time belongs in ordinary code or with a person.

## 6. What the reviewer writes

You will find sentences in design documents that sound good and hide the problem. Learn to translate them.

| The document says | The reviewer asks |
|---|---|
| "The output is generated by our trusted model." | Whose text can reach this model? |
| "The answer is displayed directly, for a better experience." | As text or as a page? Who removes the marks? |
| "The assistant completes the request for the user." | Which program checks that it is this user's request? |
| "The model has been told to return valid values only." | What happens when it does not? |

A finding about output has three parts: which output, which receiver, and what is missing between them. For example: "The amount from the model goes to the payment program, and no program compares it with the price of the ticket." Everybody can understand this, and a developer knows what to build.

## Case

Marsa Homes is a fictional company in Sharjah. It rents out 2,000 flats. Tenants write about repairs in a chat. An assistant reads the message and does three things. The design note says:

> 1. The assistant writes a short summary, and the summary is displayed on the screen of the repair team, in the format that the model chooses.
> 2. The assistant decides whether the repair is urgent. For an urgent repair it opens a job, and the tool sends a plumber or an electrician at once. A visit costs the company 300 dirhams.
> 3. The assistant sends the tenant a letter with the date of the visit. The model writes the letter freely, so that it sounds natural.

In the first month a tenant wrote three messages in one evening: "Water under the kitchen sink." "There is still water under the sink." "Is somebody coming about the water?" The assistant opened three urgent jobs. Three plumbers came, one after the other, and the company paid 900 dirhams.

1. Which outputs of the model does the note describe, and who or what receives each one? Name for each the check that is missing.
2. What should the application have done with the second and the third request? Describe what the tenant would see.
3. The manager says: "Then a person must approve every job." Is this the right change? Explain in two or three sentences.

**This Case is practice. You do not submit it.** Write your own answers before you read on.

### Model answers

**1. Three outputs.** *The summary* goes to a browser of the repair team, "in the format that the model chooses". So marks from the model, and therefore from a tenant's message, can act in the page of an employee. Missing: show it as text. *The job* goes to a tool that sends a person and costs money. Missing: a comparison with the open jobs of this flat, and a confirmation. *The letter* goes to a tenant in the company's name. Missing: a template with the date from the system, or an employee who reads it.

**2. The second request.** The application knows which tenant has signed in, and it can look up the open jobs of this flat. It finds one for water in the kitchen. So it opens no new job. It stops and asks, with facts from its own system: "You already have an open job: water in the kitchen, plumber today between 18:00 and 20:00. [This is the same problem] [This is a new problem]". The tenant gets the answer to the third message at the same time. The model did what it was asked. The missing part is the comparison.

**3. Every job?** Not necessarily. A person who approves 60 jobs a day will soon click without reading, and an urgent leak cannot wait. The better change is a check by the application for every job, and the tenant's confirmation. An employee decides only the unclear cases, for example a second problem in the same room. An answer that keeps the approval for all jobs is also good if it says who does it at night and how long it may take.

## Knowledge check

1. A shop's assistant shows its answers in the browser. The developer says: "There is no risk, the model comes from a famous supplier." What do you answer?

Answer: The supplier's name does not decide what the output contains. The text depends on the input, and customers and documents can influence it. The application must show the answer as text or allow only a few safe marks.

2. An assistant fills in a form for a payment. Which of these facts must not come from the model: the name of the signed-in user, the reason that the user gives, the highest amount allowed?

Answer: The user must come from the sign-in, and the highest amount from the business system or a rule. The reason is only a description, and may come from the text, if it is shown as text.

3. Why is "Are you sure?" weaker than a message with the date, the trip and the amount?

Answer: The short question gives the user nothing to compare, so people click. The facts from the business system let the user see a wrong trip or a wrong amount before it happens.

## Key terms

- **Confirmation** — A step in which a person sees the exact action, with facts from the business system, before it is carried out.
- **Content security policy** — A rule that a website gives to the browser about the places from which content may be loaded.
- **Cross-site scripting (XSS)** — A weakness in which foreign content runs inside a web page that the user trusts.
- **HTML** — The language of web pages: text with marks that tell the browser what to do.
- **Output encoding** — To change special characters in a text so that the receiver shows them and does not follow them.
- **Untrusted** — Checked before something happens because of it.

## Summary

- Model output is untrusted, because the model can be wrong and because outsiders can influence it.
- The risk depends on the receiver. Ask what the next part does with the text.
- On a web page, show the answer as text, and allow links only to known places.
- Before an action, ordinary code checks the shape, the user's right and the facts. The user comes from the sign-in.
- **At work this week:** find one place where an AI answer goes straight into another system. Write down which check stands between them, or "none".

## References

- *LLM10:2026 Improper Output Handling*, OWASP GenAI Security Project: https://genai.owasp.org/llm2026/llm102026-improper-output-handling/
- *LLM03:2026 Excessive Agency*, OWASP GenAI Security Project: https://genai.owasp.org/llm2026/llm032026-excessive-agency/
