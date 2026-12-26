# S05-L05 — Read what the supplier really promises

## Overview

The brochure says "enterprise-grade security". The contract says something else, in smaller letters. With most AI tools, a supplier runs the model, stores the data and can change the product without asking you. This lesson shows what to ask, which contract terms matter, and how to answer when one of them does not fit.

## Learning objectives

- **AI101-S05-O5** Assess an AI supplier and its contract terms

## 1. Three sentences from one supplier

Sadeem Couriers is a fictional delivery company with 700 staff. It gets 900 e-mails from customers a day. The supplier Tidewell, also fictional, offers a tool that reads each e-mail, puts it into a group such as "late parcel" or "damaged", and drafts an answer. In May 2027 Sadeem has three texts from Tidewell on the desk:

> **The brochure:** "Your data is always yours. Enterprise-grade security, trusted by leading brands."

> **The answer to a question by e-mail:** "We take privacy very seriously, and we do not share your data with anybody."

> **The contract, section 11:** "Tidewell may use Customer Content in de-identified form to improve its products, and may engage other companies to provide the service."

"De-identified" means that names and similar details have been taken out.

**Before you read on:** underline the words in each text that leave a door open for the supplier.

"Always yours" is a door: your data can be yours while Tidewell also uses it. "Share" and "anybody" are doors too. In the contract, "may" stands twice.

Tidewell need not have lied: the contract says "may", and Tidewell may not count its server companies as "anybody". But the e-mail and the contract do not fit together, and only one of them will carry your signature. The signed contract is the text to start from. Your legal team can say what else counts.

So there are two pieces of work. Find out what the supplier **does,** with precise questions. Then make sure that the contract **says** it.

## 2. What is special about an AI supplier

Your organisation may already check suppliers. The course [GRC 101](https://eslabs.academy/courses/grc-101) covers the general method in Session 8: how to sort suppliers by importance and how to examine them. Keep that method. For AI, five points come on top.

1. **Your data can become material.** What you type may be used to improve a model. After that, it can hardly be taken out again.
2. **There is often a chain.** The company that sells the tool may rent the model from a second company, which runs on the servers of a third. A company behind your supplier that also handles your data is called a **sub-supplier**.
3. **The product changes without a delivery.** The supplier exchanges the model on a Tuesday, and your well-tested use gives different answers on Wednesday.
4. **Nobody can promise that the output is right.** A serious supplier says this openly. The question is what they do about it, and what is left for you.
5. **Leaving can be hard.** After two years, your examples, settings and history are inside the tool.

NIST's profile for generative AI gives similar advice about suppliers. It mentions, for example, unauthorised data collection by suppliers ("secondary data use"), notice of serious incidents, and changes of the system over time.

## 3. Ask so that the answer can be checked

"Is your product secure?" is easy to answer with yes. Ask for a fact, a number, a place or a document.

| Weak question | Better question | What a good answer holds |
|---|---|---|
| Is our data safe? | Which of our data do you store, where, and for how long? | Kinds of data, countries, days |
| Do you share data? | Which other companies receive any part of it, and what for? | A list with names |
| Do you use our data for training? | Do you use our input, our output, or anything made from them, to train or improve anything? | "No", with the section of the contract |
| Is the AI accurate? | How did you test it, on which kind of text, and where was it weak? | A test that resembles your use, with weak points |
| Is it fair? | For which groups did you compare results? | Groups and numbers, or an honest "not tested" |
| What about updates? | How do we learn about a new model or a new function, and can we wait? | A notice period, and a switch |
| Are you certified? | For which standard, which scope, until when? | The certificate itself |

Look at the third row. The weak form lets the supplier say "no" while "only" statistics or anonymised texts are used. The better form closes this gap.

Give each answer a verdict, as you did with claims in Session 4:

- **Shown:** there is a document, a contract section or a test that you have opened.
- **Said:** somebody wrote it in an e-mail or a questionnaire.
- **Open:** no answer, or an answer to another question.

A "said" can be enough for the colour of the screen. For data, incidents and deletion you want "shown". An open point is not proof of a bad supplier. Small companies often answer slowly and honestly, and large ones quickly and vaguely. Keep an open point on the list until you have an answer.

## 4. The terms that matter

Sadeem's security team wants a second tool, which sorts the suspicious e-mails that staff report. Three clauses from the offer:

> **A.** "We may replace the model at any time in order to offer the best quality."
>
> **B.** "If the service stops for more than four hours on a working day, we telephone the customer's contact. The customer gets the cause in writing within five days."
>
> **C.** "Reported e-mails are made anonymous before we use them for research."

**Before you read on:** one clause is good, and two are not. Find the good one, and say what is wrong with the others.

B is the good one. A supplier that writes about its own failures may make a reader nervous. But the clause says when it starts, who does what, and by which day. You can hold the supplier to it. Whether four hours are short enough is a question for the analysts who read the reports.

A allows a change overnight. Your tests of last month then say nothing about today. Ask for notice, and for the right to test the new model first.

C uses your data for a purpose of the supplier. "Anonymous" sounds like protection. But you know from Session 4 how a rare detail can point to one person. An e-mail to "the only night driver in Al Ain" names nobody, and every colleague knows who it is. The people who wrote these e-mails also never heard of the research.

These were three of eight subjects. If a contract is silent on one of them, that is a finding. The table is there to look things up. You do not need to learn it.

| Subject | The question to the text | Weak wording | Useful wording |
|---|---|---|---|
| **Use of our data** | May they use it for anything except our service? | "may use content to improve our products" | "uses content only to provide the service" |
| **Place and access** | Where is it stored, and who can open it from where? | "in secure data centres worldwide" | names the countries, and says who may open it and when |
| **Sub-suppliers** | Who else handles it? | "may engage partners" | a list, and notice before a change |
| **Incidents** | When do they tell us? | "without unreasonable delay" | a number of hours after they learn of it |
| **Changes** | What happens with a new model or function? | "we constantly improve" | notice in days, and new functions stay off at first |
| **Quality** | What do they promise, and what must we check? | "industry-leading accuracy" | says what the tool can get wrong |
| **Proof** | How can we see that this is true? | "documents on request, if possible" | a yearly report, or the right to ask questions and get answers |
| **The end** | How do we get our data out, and what happens to every copy? | "in accordance with our policies" | a format, a number of days, and a written confirmation |

Three kinds of words need a second look:

- **Open words:** "reasonable", "where possible", "suitable". Each of them moves the decision to the supplier.
- **A promise about today.** "We do not currently sell customer data" says nothing about next month. A term should hold until the end of the contract.
- **A link.** "See our current policies at …" means that the page can change after your signature. Ask for the text of today as an attachment, or for a notice before each change.

## 5. Answer with new wording

You found a term that does not fit. What now? "We do not like section 11" gives the supplier nothing to work with. A useful answer has three parts:

1. **The clause,** with its number.
2. **The reason,** in one sentence, with your own rule behind it.
3. **The new wording,** ready to be copied.

For Sadeem it looks like this:

```text
Section 11, other companies. Our policy says that we must know who handles customers'
texts. Please replace "may engage other companies to provide the service" by:
"The companies in annex 3 handle Customer Content. Tidewell tells the Customer 30 days
before a company is added or changed."
```

Your legal team turns this into the final text. But you know the tool and the data, so the point must come from you.

Put your points in order before you talk. Which are conditions for a signature, and which are wishes? If you send 22 changes, the supplier may accept the 18 small ones and refuse the four that matter. Two or three points with good reasons are hard to ignore.

### When the supplier says no

"These are our standard terms for everybody." This happens often, above all with large suppliers and small customers. You still have choices:

- **Another plan.** The business version may have other terms than the free one. Compare the texts, because the name of a plan proves nothing.
- **Less data.** If only masked or public text goes in, several terms lose their weight.
- **Another supplier,** or no AI for this job.
- **Accept the risk,** if somebody with the right to do so signs for it, knows what it means, and sets a date for a new look.

What you should not do is sign, and hope that nobody ever uses the clause.

### A good contract approves nothing

A contract says what the supplier must do. It does not say that your use is a good idea. A perfect contract does not turn a harmful use into a harmless one, and a use with little risk may live with a simple contract. You need both: the assessment of the use from Lesson S05-L03, and terms that fit its result.

The work goes on after the signature. Put four dates into the calendar: the end of the contract with its notice period, the yearly look at the certificate and the reports, the next comparison of the list of sub-suppliers, and a small test of the output after each new model.

## Worked example

### Task

On Wednesday 19 May 2027 the head of customer service at Sadeem Couriers wants to sign with Tidewell before the summer. Samir Lahoud, who looks after suppliers, has two days to say what must be settled first.

### Input

Samir has the contract of 14 pages, the brochure and the e-mail from section 1, and a certificate. The use is already assessed. The risk will be medium, because a person reads each draft before it is sent. That holds only once a signed contract covers the customers' names and addresses. Samir sends no real customer e-mail to Tidewell for a test. A colleague writes 30 invented ones.

### Answer

Samir asks seven questions. Four answers from Tidewell matter most:

```text
1. Sub-suppliers: "We work only with first-class partners."
2. New models: "We inform customers 14 days before. You can stay on the old
   model for 60 days." (contract, section 9)
3. Incidents: "We would of course call you at once."
4. Certificate: ISO/IEC 42001, scope "development of the Tidewell shop
   software", valid until March 2028.
```

### Check

| Point | Evidence | Verdict |
|---|---|---|
| Sub-suppliers | No name is given | Open |
| New models | Section 9 says the same as the answer | Shown |
| Incidents | The contract is silent. The promise stands only in the e-mail | Said |
| Certificate | Samir checked it with the body that issued it. Its scope is another product of Tidewell | Shown, for something else |
| Use of content | Section 11, "in de-identified form to improve its products" | Shown, and against Sadeem's rule |

In the test with the 30 invented e-mails, the tool put 27 into the right group. All three errors were e-mails in a mix of Arabic and English. Tidewell had said nothing about this.

### Decision

Samir recommends: do not sign yet. Three points are conditions: in section 11, no use of customers' texts for Tidewell's own products; in the same section, the companies by name; and a number of hours for incidents. The certificate is no reason to refuse, and it proves nothing for this tool, so it leaves the list of arguments. The weak result for mixed e-mails goes to the head of customer service as a condition for the use: such e-mails go directly to a person.

The head of customer service owns the use, and so decides: no signature yet. Tidewell accepts both changes to section 11 on 25 May, and offers "48 hours" for incidents. Samir records the version of the contract, the open points with their answers, and a date in November for the next look.

## Knowledge check

1. A supplier writes: "Customer data is not used for training unless the customer has agreed. By using the service, the customer agrees." What is the problem?

Answer: The second sentence takes back the first. The agreement happens through normal use, so the data can be used without a decision by anybody. Ask for wording in which use for training needs a separate written agreement beforehand.

2. A contract says: "The companies that handle customer data are listed on our website." The list on the website is complete and gives names and countries. Is the point settled?

Answer: Only for today. The supplier can change the page after the signature, and nobody has to tell you. Ask for the list of today as an attachment, and for notice in days before a company is added.

3. You sent a questionnaire with 60 questions, and the supplier answered "yes" to all of them within an hour. How much do you know now?

Answer: Little. Sixty times "yes" is sixty times "said". Choose the five answers that matter most for your use, and ask for the section of the contract, the document or the test behind each of them.

## Key terms

- **Contract term (clause)** — One numbered rule in a contract that says what a party must do or may do.
- **Notice period** — The time between telling the other side about a change and the day when it happens.
- **Sub-supplier** — A company behind your supplier that also handles your data or provides a part of the service.

## Summary

- Find out what the supplier does, and make sure that the contract says it. A brochure does not count for either.
- Ask for facts: names, countries, days, tests. Mark each answer as shown, said or open.
- Look for eight subjects: data use, place, sub-suppliers, incidents, changes, quality, proof and the end.
- Answer a weak clause with the number, the reason and new wording.
- **At work this week:** take one AI tool that your team already uses. Open its terms and look for the sentence about "improving" the service. Note what it allows.

## References

- *Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile*, NIST AI 600-1, actions GV-6.1 and GV-6.2, National Institute of Standards and Technology, July 2024: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf
