# S08-L03 — It runs, but does it find?

## Overview

You run a new search, and the result is empty. No error, no hits. Is that good news? This lesson shows how to describe what you need, how to read a drafted search line by line, and how to test it with events whose answer you know.

## Learning objectives

- **AI101-S08-O3** Draft and check queries and detections

## 1. Twenty-five accounts, one address

It is Thursday 8 July 2027 at Gulf Meridian Bank. Rana Saleh, the detection engineer, has read a warning from another bank. Somebody there tried one common password on many accounts, once on each. This is called **password spraying**. No account gets locked, because each one sees a single failure.

Rana wants to see such attempts against the VPN, the protected way into the bank's network from outside. A **query** is a written question to a log system. In this course we also call it a search. She asks TriageAid, the bank's assistant:

> Write a Splunk search that finds password spraying against our VPN.

Splunk is the product that the bank uses to collect and search its logs. This comes back:

```text
index=gmb_vpn action=failure earliest=-24h
| bin _time span=10m
| stats count AS failures BY _time, user, src
| where failures >= 20
```

You do not need to write searches. You need to follow what each line does, and the next line works on its result:

| Line | In words |
|---|---|
| 1 | Take the failed sign-ins from the VPN log of the last 24 hours |
| 2 | Cut the time into boxes of ten minutes |
| 3 | Count the failures for each box, each account (`user`) and each address (`src`) |
| 4 | Show only the lines with 20 failures or more |

Here are three made-up mornings.

| Case | What happened between 10:00 and 10:09 |
|---|---|
| 1 | One address tried 25 accounts, once each |
| 2 | One employee mistyped the password 22 times |
| 3 | One address tried 6 accounts, twice each |

**Before you read on:** which cases does the search show? Which one does Rana want?

The search shows only case 2, a person with a sticky keyboard. In case 1 it counts 25 separate lines with one failure each, and none of them reaches 20. That is the attack that Rana is looking for.

The search is correct Splunk. It runs, and it answers a question: "Which account has failed very often from one address?" It is a good question. But it is not Rana's question.

## 2. Repair the question, then the search

What went wrong began with the request. "Password spraying" is a name, and the assistant filled in what is usual for failed sign-ins: count them. Rana's second request describes the behaviour:

```text
Task: a Splunk search for our VPN log, index gmb_vpn.
Fields: _time, user (the account), src (the address), action (success or failure).
What I look for: one address that fails on 20 or more DIFFERENT accounts within
ten minutes. The number of failures for one account does not matter.
Not wanted: one person who mistypes the password many times.
Also give me: each line in plain words, and what this search will miss.
```

This is the draft that comes back:

```text
index=gmb_vpn action=failure earliest=-24h
| bin _time span=10m
| stats dc(user) AS accounts, count AS failures BY _time, src
| where accounts >= 20
```

Two things have changed. `dc` stands for "distinct count": how many different values. And the account has left the end of line 3, so the counting is now done for each address and not for each account.

Case 1 gives one line with 25 accounts, and it is shown. Case 2 gives one account, and it is not shown. Case 3 gives six accounts, and it is not shown either. Is case 3 harmless? The search cannot say. Rana chose the number 20, and she must know what lies below it.

A good request for a search has five parts. They are the parts from Session 4, with other contents:

1. **The behaviour in words,** with numbers: who does what, how often, in what time.
2. **The log and its fields.** If you do not name them, the assistant takes names that are common elsewhere.
3. **What is not wanted.** One harmless example says more than "avoid false alarms".
4. **The product and its version,** because the languages change.
5. **An explanation in words, and the gaps.** You will check both.

What did Rana keep out? Real accounts, addresses and passwords. TriageAid is approved for them, but the task does not need them. The names of the fields are enough.

## 3. Test it with events that you know

An explanation from the assistant is useful for reading. It is no proof. If the model has misunderstood the task, the explanation may describe what you wanted, and not what the search does. In Session 4 you tested a spreadsheet formula with values whose result you knew. For a search you do the same with a few test events.

You need four kinds:

| Test event | Why |
|---|---|
| One that **must** be found | shows that the search can find anything at all |
| One that looks similar and must **not** be found | shows that it does not simply show everything |
| One exactly **on the limit** | 20 accounts: in or out? |
| One that **falls between two boxes** | shows a gap that is easy to forget |

The fourth kind needs an explanation. Line 2 cuts the time into boxes: 10:00 to 10:10, 10:10 to 10:20, and so on. **Before you read on:** one address tries 24 accounts, 12 of them from 10:05 to 10:09 and 12 from 10:10 to 10:14. What does the second search show?

Nothing. The first box holds 12 accounts, and the second box also holds 12. Together they are 24 in ten minutes, more than enough. But the search never puts them together.

Is the search useless, then? No. It has a gap, and now somebody knows it. Rana can lower the number, let the search run with boxes that overlap, or accept the gap and write it down. All three are honest.

### Write the test first

Decide which events must be found **before** you read the drafted search. If you write the test afterwards, you will test what the search does, and not what you need. An assistant can help you to invent test events. Ask for them in a separate step, and decide yourself what the right answer is for each.

## 4. Where errors like to hide

A search can go wrong in the grammar. That is the easy case, because the product complains. The dangerous errors are silent. Go through a draft with these questions:

| Question | What can be wrong |
|---|---|
| **Which log?** | It searches a log that does not hold the event, or that covers only some of the computers |
| **Which field?** | The name exists elsewhere, but not in your log |
| **What is counted, and for each what?** | Failures in place of accounts, as in section 1 |
| **Which time?** | The period, the clock of the log, the boxes |
| **Who is left out?** | A line that removes accounts or computers "to reduce noise" |
| **How are AND and OR joined?** | The groups are not the ones that you meant |

Three of them deserve a closer look.

### The clock of the log

Many logs write UTC, a common world time. The bank's time is four hours ahead. **Before you read on:** you want the sign-ins from 12:00 to 14:00 bank time. Which hours do you search in the log?

From 08:00 to 10:00. If you forget it, the search runs and shows other people's sign-ins. Always write the zone beside a time.

### The wrong field, and the empty result

Suppose that the draft says `outcome=failure`, but the bank's field is called `action`. Splunk does not know that you made a mistake. It looks for events with this field, finds none and shows zero results. Zero results can mean three things:

- nothing has happened;
- the search looks in the wrong place;
- the log has not arrived.

So **an empty result is not good news until the test event has been found.** When a new search finds nothing, change one thing: search for something that is surely there, for example all failed sign-ins of yesterday. If that is empty too, the problem is the search or the log.

### AND, OR and brackets

Rana wants failed sign-ins on the servers GMB-RDS01 or GMB-RDS02. The draft says:

```text
computer A OR computer B AND failure
```

Does "failure" belong to both computers, or only to B? In Splunk, the answer depends on the command. The `search` command joins OR first and AND afterwards. The `where` command does it the other way round. Splunk's own manual points out the difference (read in version 10.9, December 2026). An assistant may mix them up, and a person may too.

You need not remember which is which. Use brackets, and ask for them:

```text
(computer A OR computer B) AND failure
```

## 5. From a search to a detection

Rana's search answers a question once. A **detection** is a search that runs again and again and raises an alert when it finds something. This makes its errors more expensive. A bad search wastes an afternoon. A bad detection wakes people every night, or it stays silent for a year while everybody feels safe.

So a detection needs a page of text beside the search. An assistant can draft this page well, because the material is all there:

| Part | For the spraying detection |
|---|---|
| Goal | Show one address that fails on 20 or more accounts within ten minutes |
| Data | VPN log: account, address, result |
| What it misses | Slow attempts; many addresses; attempts across two boxes |
| Known harmless reasons | A new device of a partner company with one shared address |
| First steps for the analyst | Did one of the accounts sign in afterwards, from the same address? |
| Test events | The four kinds from section 3 |

Read the row "What it misses" twice. Assistants like to end with "This detection reliably identifies password spraying". Take out such words, and ask what an attacker would have to do to stay below the line. In the bank's log, 19 accounts in ten minutes are enough.

### Who switches it on?

Changing a detection changes a security system. By rule B5 of the bank's AI policy, AI may suggest such a step and never decide it. At the bank, a second analyst reads the search, the page and the tests. Then the detection runs for two weeks with its alerts on a separate list. Only after this does it reach the normal queue.

This way is older than AI. It becomes more important with AI, because drafts are now cheap. If a team can produce ten detections in a morning, the slow part is the testing. Do not measure the team by the number of drafts.

## Worked example

### Task

On Friday 9 July 2027 the bank's card department asks for a detection: tell us if one employee raises the spending limit of ten or more different cards within one hour. Rana has to deliver it, and the card department will act on the alerts.

### Input

Rana gives TriageAid the behaviour in words and the names of the five fields: time, account, card, old limit, new limit. The log itself stays out. It is about identifiable customers, and TriageAid is not approved for Customer data. She also asks for a form that belongs to no product, so that the card department can read it.

### Answer

```text
1  read   card log, last 24 hours
2  keep   new limit is not equal to old limit
3  count  rows for each account and each hour
4  show   accounts with a count of 10 or more
```

"This detection finds every employee who raises limits unusually often," says the text below it.

### Check

Rana wrote four test events before she asked. All are invented.

| Test event | Wanted? | Draft |
|---|---|---|
| T1: 11 different cards raised, 10:05 to 10:40 | yes | found |
| T2: 14 different cards **lowered** after a warning about fraud | no | found |
| T3: one card raised 10 times in small steps | no | found |
| T4: 10 different cards raised, 10:50 to 11:15 | yes | not found |

T2 shows that line 2 accepts every change, also a lower limit. T3 shows that line 3 counts rows and not cards. T4 is cut at 11:00, because line 3 counts for each clock hour.

### Decision

She corrects three lines:

```text
1  read   card log, last 60 minutes
2  keep   new limit is higher than old limit
3  count  different cards for each account
```

Line 4 stays as it is. There is no clock hour in the detection any more. The detection runs every ten minutes, each time over the last 60. T1 is still found, T2 and T3 are not. At 11:20 the search reads from 10:20 to 11:20, and T4 is found.

A gap remains. If somebody spreads ten cards over almost the whole hour, for example from 10:05 to 11:01, the run at 11:00 comes too early for the last card and the run at 11:10 no longer sees the first. Rana crosses out "every employee" and writes down what the detection misses: this case, nine cards in an hour, and two employees who share the work. A second analyst reads it, and for two weeks its alerts go to a separate list. The record says: "Draft by TriageAid, 9 July 2027. Checked with four test events. Changed: lines 1, 2 and 3, the schedule, the text about its limits."

## Knowledge check

1. A new detection has raised no alert for three months. The team is pleased. What do you ask?

Answer: Has it ever found a test event in the real system? If not, silence may mean that the log is missing, that a field name is wrong or that the limit is too high. Run a planned test, with the permission of the responsible person, and see whether the alert arrives.

2. An assistant explains its search line by line, and each explanation agrees with your request. Why do you still use test events?

Answer: The explanation is text from the same source as the search. It may describe what you asked for and not what the line does. A test event with a known answer shows what the search really finds.

3. The first draft ends with an error message. You paste the message back, and the second draft runs. A colleague says: "Solved." What is still open?

Answer: Only the grammar is solved. The product now understands the search, but nobody knows whether the search does what you need. The second draft may also have changed more than the error. Read each line again and run your test events.

## Key terms

- **Detection** — A search that runs regularly and raises an alert when it finds the described behaviour.
- **Password spraying** — Trying one or a few common passwords on many accounts, so that no single account shows many failures.
- **Query** — A written question to a log system or database; in this course also called a search.
- **Test event** — A made-up or planned event whose right result is known before the search runs.

## Summary

- Describe the behaviour, the log, the fields and what is not wanted. A name alone brings back the usual search.
- Read each line in words, and ask what is counted, for each what.
- Test with known events: one to find, one to leave out, one on the limit, one between two boxes.
- An empty result is not good news until a test event has been found.
- **At work this week:** take one detection that never fires, and find out when it last found a test event. In GRC: choose one detection that an audit relies on, and ask for its last test.

## References

- *stats*, *bin*, *search* and *where*, Splunk Enterprise 10.9 SPL Search Reference, Splunk: https://help.splunk.com/en/splunk-enterprise/spl-search-reference/10.9/search-commands/stats
- *LLM07:2026 Misinformation*, OWASP: https://genai.owasp.org/llm2026/llm072026-misinformation/
