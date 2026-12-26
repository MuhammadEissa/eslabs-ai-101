# S09-L02 — The same words are not the same control

## Overview

A mapping table says that 40 of 42 requirements are covered. Management is pleased, and nobody asks what "covered" means. In this lesson you learn to read one line of such a table with care, to find matches that only sound right, and to ask an assistant for lines that you can check.

## Learning objectives

- **AI101-S09-O2** Map controls and find false matches

## 1. Two sentences about backups

NIST, the US standards institute, publishes the Cybersecurity Framework, short CSF. Its version 2.0 of February 2024 is a list of results that an organisation can aim for. Each result has a number, and is called a Subcategory. One of them is:

> **PR.DS-11:** "Backups of data are created, protected, maintained, and tested"

In this example, Gulf Meridian Bank has the following **control**, a measure that makes harm less likely or smaller:

> Every night, a program copies the customer files to a second site. If a copy fails, the team on duty gets a message.

An assistant was asked whether the control covers PR.DS-11. It answers: "Full. The control creates backups every night and reports failures."

**Before you read on:** PR.DS-11 has four verbs. Which of them does the control show?

It shows **created**. The message about a failed copy is a part of **maintained**, if you are generous. Nothing is said about who may open or delete the copies, so **protected** is open. And nobody ever tries to restore a file, so **tested** is missing. The answer "Full" was given because both texts speak about backups.

The bank may do all these things. Perhaps there is another control for the restore test. Then the table needs a second line. What this line may say is "Partial: creation only".

## 2. What one line claims

A **mapping** is a table that connects the statements of one document with those of another. In GRC work, one side is often a list of requirements, and the other is your **control library**: the organisation's own list of its controls, each with a number, a description and usually an owner. One line makes four claims at once:

1. This requirement exists, and it says this.
2. This control exists, and it does this.
3. The two belong together.
4. The control covers the requirement fully, or in part.

If one of the four is false, the line is false. An assistant can be right on three and wrong on the fourth, and the line looks the same.

How do two statements relate to each other? NIST describes several ways to write this down, and says that the person who maps should "document the rationale for each relationship": why do I think so?

For daily work, three results and a reason are enough. In this course we use:

| Coverage | Meaning |
|---|---|
| **Full** | The control does everything that the requirement asks for |
| **Partial** | It does a part of it. The line says which part is missing |
| **None** | The control does nothing that the requirement asks for |

The direction matters. A control that records **all** sign-ins covers a requirement to record the sign-ins of administrators. The other way round, it does not work. So always read the line as a question: "If this control runs perfectly, is the requirement met?" If it needs two controls, write one line for each. Then judge them together.

## 3. Where false matches come from

A **false match** is a line that connects a requirement with a control that does not do what the requirement asks for. In Session 3 you met embeddings, the lists of numbers with which a program finds texts of similar meaning. Similar is not the same. Two texts about backups lie close together, also when one speaks of copying and the other of restoring.

Here are pairs that sound alike. All of the controls are invented; the CSF texts are real.

| CSF 2.0 says | The control says | Why it does not match |
|---|---|---|
| DE.CM-01: "Networks and network services are monitored to find potentially adverse events" (events that may do harm) | Firewall logs are stored for one year | Storing is not looking |
| RS.MA-02: "Incident reports are triaged and validated" | Staff report suspicious e-mails with a button | The report comes in. Who reads and judges it? |
| ID.RA-01: "Vulnerabilities in assets are identified, validated, and recorded" | Servers get updates every month | Repairing does not show what was found and what is still open |

In each pair, the control is useful. It stands one step before or after the thing that is asked for. People make the same mistake. An assistant makes it faster, for 200 lines, and with a good sentence as a reason.

There is also the opposite: a **missed match**. The words are different, and the control still does what is asked for, or a part of it. An example is DE.CM-02: "The physical environment is monitored to find potentially adverse events". Somebody at the bank has written: "A guard watches the pictures from the doors day and night." No important word is the same, but the control does a part of what is asked for. If you check only the lines that the assistant found, you never see such cases. Look at each requirement with the answer "None" and ask the people who do the work.

## 4. Five questions for each line

Take them in this order. If one fails, you can stop and correct.

1. **Does the number exist, and does it carry this text?** Open the source and search for the number. An assistant can invent a number that fits the pattern perfectly. It can also give a real number with the text of its neighbour. Do this on both sides, also for your own library.
2. **Is it the version that is valid now?** In the CSF, version 1.1 had a PR.AC-1 on identities and credentials. In version 2.0, you find this subject under PR.AA-01. An assistant that learned from many older texts may give you the old number, and it was once correct.
3. **Is it about the same thing?** The same systems, the same people, the same data. "All laptops" is not "laptops of managers".
4. **Is it the same action?** Compare the verbs: write, store, look, decide, repair, test.
5. **Is it strong enough?** How often, how fast, how long. A check every three years does not do the work of a check every month.

Then write the result with its reason, in words that quote both sides: "Partial. The requirement asks for backups that are tested; the control only creates them."

NIST gives another useful tip: look at a pair in the opposite direction too. Start once from the requirement and once from the control. A control that fits nowhere may be a missed match, or a control that nobody needs any more.

### Gaps are results

A line with "None" is not a failure of the mapping. It is one of the reasons for making it. If an assistant gives you a table without any gap, be more careful and not more pleased. A request that says "Find the control for each requirement" almost orders this result. The assistant was asked to find one, so it finds one.

## 5. A request that allows "no match"

```text
Task: For each requirement in list A, look for controls in list B that do what it
asks for.
Limits: Use only the numbers and texts in the two lists. If no control fits, write
"none". Do not change a number or a quotation. If a control does only a part, write
"partial" and name the part that is missing.
Format: one row for each requirement and control. Columns: requirement number; exact words of the
requirement; control number; exact words of the control; full, partial or none; the
reason in at most 20 words.
```

Two parts of this request make checking cheap. The exact words of both sides stand in the row, so questions 3 to 5 need no search. And "none" is an acceptable answer.

You can let a spreadsheet help with question 1. Put the official list of numbers into one sheet and the assistant's table into another, and mark every number that is not in the official list. A comparison like this is exact, quick, and needs no AI. It finds invented numbers. It does not find a real number in the wrong place.

### Your turn

An assistant returned these three rows. The controls stand as the bank wrote them.

| | Requirement (CSF 2.0) | Control | Coverage |
|---|---|---|---|
| A | PR.AT-01: "Personnel are provided with awareness and training so that they possess the knowledge and skills to perform general tasks with cybersecurity risks in mind" | All staff complete a course on phishing and safe passwords each year, with a short test | Full |
| B | RC.RP-03: "The integrity of backups and other restoration assets is verified before using them for restoration" (restoration assets: what you need to bring systems back) | Backups are copied to a second site every night | Full |
| C | PR.AA-03: "Users, services, and hardware are authenticated" | Staff sign in with a password and their phone | Full |

**Before you read on:** give your own result for each row, with a reason of one sentence.

**A** can stay, with a note. It covers the wish for training of all staff. Whether phishing and passwords are enough for "general tasks" is a judgement, so write down who made it. **B** is a false match. The copy comes before, and the check that a backup is undamaged comes at the moment when somebody wants to use it. Nothing in the control does this. **C** is partial: it speaks about users, and the requirement also names services and hardware.

Did you hesitate on A? That is normal. Not every line has one right answer, and two experts can differ. This is why the reason belongs in the table. A colleague can disagree with a reason. The word "Full" alone gives them nothing to answer.

## 6. Numbers that travel

After the check, somebody will count. "95 per cent covered" goes into a slide and lives longer than the table. Three habits keep the number honest:

- **Count the kinds separately.** "26 full, 9 partial, 7 none" says more than one percentage. A partial line is not half a point.
- **Say what was counted.** The CSF describes results and "does not prescribe how outcomes should be achieved". So a full line means: we have a control that is meant for this. It does not mean that the control works. For that you need evidence, and Lesson S09-L04 is about it.
- **Give the versions and the date.** "Mapping of our control library of 2 August 2027 to CSF 2.0." When one side changes, the number is old.

And never write "compliant with the CSF" under such a table. For most organisations the framework is voluntary. A law, a contract or an authority can change that, so ask Compliance. A mapping only shows how your own work relates to it.

## Worked example

### Task

The board's risk committee has asked how the bank's security operations relate to the CSF. By Friday 6 August 2027, Sana Qasim, the bank's GRC lead, wants a first table for five Subcategories. The controls come from the library, from the part for the security operations centre (SOC).

### Input

Sana enters five short control descriptions without any names of systems, which are Internal, and the request from section 5. The CSF is published, so its text may go in. She copies the five Subcategories from the official document, with their numbers. Without them, the assistant would have to write them from memory.

### Answer

```text
1  DE.CM-01  SOC-03  Alerts from the sensors on the network and its services    full
                     are read day and night.
2  DE.AE-06  SOC-07  The shift lead sends a list of open alerts to the next      full
                     shift.
3  DE.AE-08  SOC-09  The shift lead declares an incident when two criteria from  full
                     the incident plan are met.
4  RS.CO-02  SOC-07  The shift lead sends a list of open alerts to the next      full
                     shift.
5  RC.RP-06  SOC-12  An incident is closed after the report is written.          full
```

### Check

Sana compares all numbers with the two lists: every one exists. Then she reads each line as a question.

| Line | Requirement in its own words | Result |
|---|---|---|
| 1 | "Networks and network services are monitored to find potentially adverse events" | Full: read day and night, for the network and its services |
| 2 | Information on adverse events "is provided to authorized staff and tools" | SOC-07 alone is **partial**: the list reaches the staff, but not the tools. SOC-04 is missing in the answer |
| 3 | Incidents "are declared when adverse events meet the defined incident criteria" | Full |
| 4 | "Internal and external stakeholders are notified of incidents" (stakeholders: people who are affected or must know) | **False match.** The next shift are colleagues, and a list of alerts is no notice of an incident. Nobody outside the SOC hears of it |
| 5 | The end of recovery "is declared based on criteria, and incident-related documentation is completed" | Partial: the report is there, the criteria for the end are not |

For line 2 she adds a second line, and judges the two together:

```text
2a  DE.AE-06  SOC-07  The shift lead sends a list of open alerts to    partial: staff
                      the next shift.
2b  DE.AE-06  SOC-04  Every alert goes to the ticket system and the    partial: tools
                      search tool at once.
    Together: full
```

For line 4 she calls Ziad Harb, who leads a shift in the SOC. The bank does inform its management and its customers. The rule stands in the communication plan, and this plan is not in the control library. So there is a control, and the library has a gap.

### Decision

The table goes to the committee with 3 requirements full, one of them through two controls, 1 partial and 1 open, the versions of both documents, and a reason in each row. The SOC writes the missing control, with an owner, and decides on criteria for the end of recovery. Until then, line 4 says: "Not in the library. Described in the communication plan, not yet checked." Sana records the request, the first answer, and the three lines that she changed.

## Knowledge check

1. A requirement says: "Visitors are accompanied in the computer room." The control says: "Visitors sign the book at the entrance and get a badge." The assistant writes "Full". What is your result, and why?

Answer: None. The book and the badge show who is in the building. Nobody walks with the visitor in the computer room. If the bank has a control for this, it needs its own line.

2. An assistant maps your control to "PR.AC-1" of the CSF. The text beside it is about identities and credentials and fits your control very well. What do you check?

Answer: The version. PR.AC-1 is a number of version 1.1. In version 2.0 the subject stands under PR.AA-01. Open the official document, take the number and the wording that are valid now, and compare them with the control again.

3. A mapping of 60 requirements comes back without a single "none" or "partial". Is this good news?

Answer: Not yet. Perhaps the request asked for a control for each requirement and did not allow "none". Send a request that allows it, and read the lines yourself, above all those in which the words of the two sides are very similar.

## Key terms

- **Control library** — The organisation's own list of its controls, each with a number, a description and usually an owner.
- **Coverage** — How much of a requirement a control does: full, partial or none.
- **False match** — A line of a mapping that connects a requirement with a control that does not do what the requirement asks for.
- **Mapping** — A table that connects the statements of one document with those of another, with a reason for each connection.

## Summary

- One line of a mapping makes four claims: about the requirement, the control, the connection and the coverage.
- Similar words are the most common trap. Compare the thing, the action and the strength.
- Ask five questions: number and text, version, same thing, same action, strong enough.
- Allow "none" in the request, and treat a gap as a result.
- **At work this week:** take three lines marked "full" from a mapping that you know. Read each as a question: if this control runs perfectly, is the requirement met?

## References

- *The NIST Cybersecurity Framework (CSF) 2.0* (NIST CSWP 29), National Institute of Standards and Technology, February 2024: https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf
- *Mapping Relationships Between Documentary Standards, Regulations, Frameworks, and Guidelines* (NIST IR 8477), National Institute of Standards and Technology, February 2024: https://nvlpubs.nist.gov/nistpubs/ir/2024/NIST.IR.8477.pdf
