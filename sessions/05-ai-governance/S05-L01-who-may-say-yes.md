# S05-L01 — Who may say yes?

## Overview

Something went wrong with an AI tool, and three people look at each other. Who had allowed it? This lesson shows how to give each decision to a person, how to turn a fine principle into a rule that somebody can check, and what belongs in an AI policy of one page.

## Learning objectives

- **AI101-S05-O1** Set roles, principles and an AI policy

## 1. Three questions without an answer

Copper Ladle Meals is a fictional catering company with 400 staff. It delivers meals to offices and schools. In March 2027 a colleague in marketing uses an AI assistant to write short descriptions of 60 dishes. The texts are friendly and well written. Under "Date cake" stands: "Soft, sweet and free from nuts."

The recipe contains almonds. A school notices it on the day before a delivery, because a teacher knows the cake. Nobody is hurt. Marketing takes all 60 texts off the website until the kitchen has compared them.

The director asks three questions:

1. Who allowed this tool?
2. Who had to check the text before it went to customers?
3. Who can stop the use today?

Marketing thought that IT had allowed the tool, because it opened without a warning. IT thought that marketing had asked the director. The kitchen did not know that the texts existed.

**Before you read on:** think of one AI tool at your own work. Write down a name or a role for each of the three questions. If you do not know, write "not known".

If you wrote "not known", you are not alone. Often the decision was never given to anybody. The error in the cake text came from a model that produced a false statement. That it reached a school came from a missing decision.

## 2. What governance means

**AI governance** is the way in which an organisation decides which AI it uses, for what and under which rules, and who answers for the result.

The word sounds like committees and long documents. For a company like Copper Ladle Meals, it can be one page and four names. What counts is that three things happen:

- **Decide.** Somebody with the right to do so says yes, no, or yes with conditions.
- **Do.** People know the rules and can follow them on a busy day.
- **Check.** Somebody looks at whether the rules are followed, and whether they still make sense.

If one of the three is missing, you can see it. Without "decide", every department has its own rules. Without "do", there is a good document that nobody has read. Without "check", nobody notices when the rules are out of date.

Governance is not the same as security. In Session 6 you will ask how to protect an AI application. Here the question comes earlier: should we use it for this, and who says so? It is also not only for large systems. The date cake needed no large system.

NIST, the US standards institute, asks in its framework for AI risk that roles and responsibilities "are documented and are clear to individuals and teams throughout the organization". Lesson S05-L04 explains what this framework is for.

## 3. Roles: one name for each decision

**Before you read on:** three departments touch the menu texts. IT runs the assistant, marketing wants the texts, and the kitchen knows the recipes. Who should answer for the texts? Write one name and one reason.

Marketing. IT can look after the contract and the sign-in, but it cannot see that a cake contains almonds. The kitchen can check, but it did not ask for the texts. Whoever wants the result owns the use, and must arrange the check. This person is called the **use owner**.

A role is a set of duties that one person holds. In a small company, one person can hold three roles. That works, as long as everybody knows it.

| Role | What this person does | Typical holder |
|---|---|---|
| **Top management** | Decides how much risk the organisation accepts. Gives time and money | Director, board |
| **AI lead** | Keeps the policy and the list of AI systems. Knows which question goes to whom | One named person |
| **Use owner** | Answers for one use of AI: its purpose, its checks, its errors | Head of the department that wants the use |
| **Privacy, security, legal** | Say what must be true before the use may start. Can say "not like this" | The people who already hold these duties |
| **User** | Follows the rules, checks the output, reports what goes wrong | Everybody |

In larger organisations a small group takes the difficult decisions. It is often called an **AI steering group**: a few people from management, the departments, security, privacy and legal who meet regularly. It helps with questions that one person should not answer alone. It is no help if every small use has to wait for its next meeting. So write down which decisions go to the group, and which do not:

| Decision | Who decides | Who is asked first |
|---|---|---|
| Use an approved tool for a harmless task | the user | nobody |
| Use an approved tool for a new purpose | the use owner | the AI lead |
| Approve a new tool | the AI lead | security, privacy |
| Approve a use that can harm a person | the steering group | everybody in the table above |
| Stop a use at once | the use owner or the AI lead | nobody: they tell the others afterwards |

This is one possible way to share the decisions, made for this course. Two points are worth keeping in every version. **For each row, everybody knows who decides.** And **stopping is easier than starting**: to stop a use, either of two people is enough. A person who sees harm should not need a meeting to end it.

## 4. From a principle to a rule

A **principle** is a short statement of what matters to an organisation, such as fairness or openness. Many lists of AI principles exist, and they resemble each other. Saudi Arabia's data and AI authority, SDAIA, names for example fairness, privacy and security, and accountability and responsibility.

Principles are useful. They tell you what to think about when no rule fits. But nobody can check a principle. Look at this one:

> We use AI responsibly.

Did the colleague in marketing break it? The colleague would say no: the tool was used carefully, during working hours, to help the company.

**Before you read on:** turn this sentence into a rule for the menu texts. Another person must be able to see, on any day, whether the rule was followed.

Here is one that works:

> Before a text about food goes to a customer, a person from the kitchen compares every statement about ingredients with the recipe, and signs the list of texts.

Compare it with yours. A rule that can be checked usually answers four questions: **who** does **what**, **when**, and **what remains to be seen** afterwards. If your sentence contains "careful", "appropriate" or "where possible", ask what a person would do differently on Monday because of it.

More examples of the same step:

| Principle | A rule that can be checked |
|---|---|
| Accountability | Every use on the list has one named owner. A line without an owner is closed after 14 days |
| Privacy | Only data of the classes Public and Internal goes into the assistant |
| Openness | A customer who writes to the chat is told in the first message that a program answers |
| Human control | A program may suggest closing a security alert. Only an analyst can close it, and the ticket shows the name |
| Fairness | Before the start, and then every six months, the use owner compares the results for the groups that the use affects |

One principle often needs two or three rules, and some rules serve several principles. Do not try to write a rule for everything. Begin with what could hurt somebody.

## 5. A policy on one page

An **acceptable-use policy** for AI tells staff which tools they may use, for what, with which data, and what they must do with the result. A good test: can a new colleague find the answer to "May I paste this?" in one minute?

This is what Copper Ladle Meals wrote in the end:

```text
COPPER LADLE MEALS: HOW WE USE AI                          Version 1, 8 April 2027
Owner of this page: Hala Said, AI lead. Next review: 8 October 2027

For everybody who works for us, on every device, for every task at work.

1. Tools.    Use the assistant in our office account. Other AI tools need a yes
             from Hala Said first. The list of approved tools is on the notice board.
2. Data.     Do not enter names or addresses of customers, contracts or prices
             of suppliers, or anything about a colleague.
3. Checking. You answer for what you send. Statements about ingredients are
             compared with the recipe by a person from the kitchen, who signs the list.
4. Limits.   AI does not order food. It may suggest a number. A person in the
             planning team makes every order.
5. New idea? Write to Hala Said: what you want to do, with which data. You get
             an answer within five working days.
6. Mistake?  Tell Hala Said on the same day. Nobody is punished for a report.
             Hala Said and every head of department can stop a use at once.
```

At the top stand the owner of the page, the date, the next review, and whom the page is for. Then come six rules. Look at what each one prevents.

- **Rule 1** names tools. "Use only suitable tools" would leave the choice to each reader.
- **Rule 2** speaks about data in words that the staff use: customers, contracts, prices.
- **Rule 3** puts the check before the sending, and names the person who answers for it.
- **Rule 4** says what AI may never decide.
- **Rule 5** opens a door. People whose need is not covered can ask, and they get an answer within a stated time.
- **Rule 6** makes reporting safe.

Rule 5 deserves a second look. A policy with a slow door, or with none, does not end the need. People then use a tool without asking. In the next lesson you will see what this looks like.

### Exceptions

Sometimes a rule does not fit a good reason. An **exception** is a written permission to depart from a rule, for one case, with a reason, a person who approved it, and an end date. Without an end date it is a new rule that nobody has discussed.

## 6. Keep it alive

A policy is right on the day of its signature. Then a tool changes, a new function appears, or a department finds a new use. Four habits keep the page true:

- **Tell people, with examples.** Ten minutes in a team meeting with three real situations achieve more than an e-mail with an attachment.
- **Collect the questions.** If five people ask the same thing, the page is unclear at this point.
- **Set a date for the review,** for example every six months, and look earlier when an incident happens or a tool changes in an important way.
- **Follow the rules from above.** If the director pastes a contract into a private assistant, nobody else will follow the rule.

How do you see whether the governance works? Count things that you can find: uses with a named owner, requests answered in time, checks that were done and signed, errors that people reported themselves. A rising number of reports in the first months is usually welcome. It shows that people dare to tell you.

## Worked example

### Task

On Sunday 4 April 2027 the director of Copper Ladle Meals wants a policy by Thursday. The first idea fits on a card: "The use of AI is forbidden." Hala Said, the office manager, is asked to write it down properly. She will also be the AI lead.

### Input

Before writing, Hala asks each department one question: "Where does AI help you today?" Three uses come up. Marketing writes menu texts. The office shortens long e-mails from suppliers. The planning team uses a forecast of how many meals will be ordered, a function in the ordering system that was bought two years ago.

Hala then gives these three uses, without any names of customers or suppliers, to the assistant in the office account and asks for a draft policy of one page.

### Answer

The draft has nine rules in good English. Three of them read:

```text
2. Staff must use AI in an ethical and transparent way at all times.
5. AI-generated content must be reviewed where appropriate.
8. The use of AI for forecasting is prohibited.
```

### Check

Hala takes the three uses, and the date cake, and holds each rule against them.

| Rule | What happens with it | Result |
|---|---|---|
| 2 | Marketing would have said "we did" | Cannot be checked |
| 5 | Marketing would have decided that a cake text does not need it | Leaves the decision open |
| 8 | The kitchen would have to guess the number of meals again. The forecast has worked for two years, and a person orders | Harms a good use |
| (missing) | Nobody may say yes, and nobody is named who can stop a use | A gap |

The director's own card fails too: it would have forbidden the forecast, and nobody would have known.

### Decision

Hala throws out rules 2 and 8 and rewrites rule 5: "A person from the kitchen compares every statement about ingredients with the recipe before the text goes out." She adds an owner for each use, a door for new requests, and the right to stop a use at once. The rest is shortened until it fits on one page. The director decides, because the director accepts the risk for the company. The record says: "Draft by the assistant, 4 April 2027; checked against our three uses and the case of 25 March; two rules removed, one rewritten, three added, the rest shortened and joined into six."

The policy that came out of it is the page in section 5.

## Knowledge check

1. A company's AI policy says: "The IT department is responsible for AI." A sales team uses the approved assistant to answer customers and promises a discount that does not exist. What is missing in the policy?

Answer: An owner for the use. IT can look after the tool, but it cannot know which discounts exist. The head of sales wanted this use, so the head of sales should own it, including the check before an answer goes out.

2. Turn "Our AI respects people's privacy" into a rule that can be checked.

Answer: For example: "Names, addresses and telephone numbers of customers are not entered into the assistant. The AI lead looks at 20 entries each month." It says what may not happen, and how somebody can see it. Other rules are possible if they answer who, what, when and what remains to be seen.

3. Why should a use owner be able to stop a use without asking the steering group?

Answer: Harm goes on while people wait for a meeting. Stopping costs little and can be undone. Starting again is the decision that needs the group.

## Key terms

- **Acceptable-use policy** — A short set of rules that tells staff which tools they may use, for what, with which data, and what they must do with the result.
- **AI governance** — The way in which an organisation decides which AI it uses, for what and under which rules, and who answers for the result.
- **AI steering group** — A small group from management, departments, security, privacy and legal that takes the AI decisions that one person should not take alone.
- **Exception** — A written permission to depart from a rule, for one case, with a reason, an approver and an end date.
- **Principle** — A short statement of what matters to an organisation, such as fairness; it guides people, but it cannot be checked by itself.
- **Use owner** — The person who answers for one use of AI: its purpose, its checks and its errors.

## Summary

- Governance means that decisions about AI have an owner, that people can follow the rules, and that somebody checks.
- Own the use as well as the tool. The department that wants the result answers for it.
- A principle becomes useful when a rule says who does what, when, and what can be seen afterwards.
- One page is enough if it names tools, data, checks, limits and a door for new requests.
- **At work this week:** find your organisation's AI policy. Look for the name of the person who can say yes, and the name of the person who can stop a use.

## References

- *Artificial Intelligence Risk Management Framework (AI RMF 1.0)*, NIST AI 100-1, National Institute of Standards and Technology, January 2023: https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf
- *AI Ethics Principles*, version 1, Saudi Data and AI Authority (SDAIA), May 2025: https://sdaia.gov.sa/en/SDAIA/about/Documents/ai-principles.pdf
