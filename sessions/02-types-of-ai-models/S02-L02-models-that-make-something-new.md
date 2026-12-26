# S02-L02 — Models that make something new

## Overview

The models of the last lesson choose, group, compare or count. The models of this lesson produce something that did not exist before: a text, a picture, a voice, a piece of code. You will see what each kind is good for in security work, what you must check, and why a photo or a voice is weaker evidence than it used to be.

## Learning objectives

- **AI101-S02-O2** Describe generative models for text, images, sound and code

## 1. Choosing or making

Reem Saab manages patient services at Al Noor Health. On Wednesday 5 May 2027 she receives this message, with a photo of a broken glass door:

> The side door of the Al Ain clinic was damaged last night. See the photo. Our team can repair it today. Please confirm the order of 6,400 dirhams by noon.

The photo is sharp. It shows broken glass, a hospital sign and a wet floor.

**Before you read on:** what does the photo prove? Write down one thing that you would do before you confirm the order.

It proves very little. A model can produce such a picture from one sentence. Even a real photo could show another door, or the same door two years ago. The useful step has nothing to do with the picture: call the reception in Al Ain and ask somebody to look at the door. Reem does this. The door is fine.

This is the change that generative AI brings to security work. Making a convincing text, picture or voice used to take skill and time. Now it takes a sentence.

A **generative model** learns the patterns of many examples and produces new content that is like them. Compare the two families with one example each:

| | The models of Lesson S02-L01 | Generative models |
|---|---|---|
| Question | "Is this message phishing?" | "Write a warning about this message" |
| Answer | one of your groups, or a number | new content, often different each time |
| How you check | compare with the known answer and count the errors | read it against the facts; there is no single right answer |
| Typical mistake | the wrong group | something that looks right and is not |

The last row is the important one. A generative model produces what is **likely**, given its examples and your request. Likely and true are often the same. Sometimes they are not, and the result looks equally good in both cases.

### One model, many jobs

Many generative models start as a **foundation model**: a model trained on a very broad collection of data, which can then be used or adapted for many different jobs. The same foundation model can answer questions, translate and write code. This is new compared with a classifier for shared badges, which can do one thing only.

It also means that you probably share the model with thousands of other organisations. You did not choose its training data, and you may not be able to find out what was in it.

## 2. Text

The best-known kind is the **large language model** (LLM). It produces text piece by piece, and each piece is a likely continuation of what came before. Session 3 opens it up. For now, look at what it can do with text:

- **Write**: a notice, an e-mail, a first version of a procedure.
- **Change**: shorten, translate, use simpler words, turn a text into a table.
- **Pull out**: find the dates, names or amounts in a long text.
- **Sort**: put a comment into one of your groups, after you describe the groups in words.

The last two are interesting, because they look like the work of a classifier. A language model can often sort texts without labelled examples of your own. That is convenient for a small job. For a large and permanent one, a classifier that was trained on your own labels can be cheaper, faster and easier to measure. Lesson S02-L05 comes back to this choice.

**What to check:** facts, figures, sources and what was left out. Session 4 shows how.

## 3. Pictures

Image models work in both directions, and the difference matters.

**From words to a picture.** You describe a scene, and the model produces it. This is useful for a training poster or a slide. A security team can show an "unlocked screen in an empty office" without taking a photo of a real colleague's desk.

**From a picture to words.** The model can describe a diagram to a blind colleague. Then it creates a new text, the **description**, and this can be wrong like any other generated text. It can also read the words on a scanned form. That is a reading and nothing new: the right answer stands on the paper, and you compare the two.

Look at this example. Huda Rahman asks for a poster: "A visitor without a badge at the pharmacy door, a friendly nurse, a sign with the number of the security office, 4400." This is a description of what comes back:

```text
Picture:   a nurse and a visitor at a door, warm light, friendly faces
Sign 1:    "SECURITY OFFICE 4040"
Sign 2:    "PHARMACY"
Door:      held open with a fire extinguisher
Badge:     the nurse wears none
```

**Before you read on:** find the three problems for a security poster.

The number on the sign is wrong. The door is held open, which is exactly what the hospital forbids. And the nurse has no badge, so the poster shows the behaviour that it should prevent. The picture is pretty, and that makes the errors harder to see. So look at a generated picture in the way you read a text: go through every sign, number, hand and door.

**What to check:** words and numbers in the picture, details that break your own rules, and whether real people or logos appear. Nobody's face belongs on a poster without their permission.

## 4. Sound

There are three jobs here, and people often mix them up.

| Job | In | Out | Example |
|---|---|---|---|
| Speech to text | a recording | the same words, in writing | the text of a talk |
| Text to speech | words | a computer voice | an announcement in four languages |
| Voice copy | words, and a sample of a person's voice | words in **that person's** voice | the voice of somebody who gave their permission, or a fraud |

**Speech to text** gives you a transcript, which is the spoken words in writing. A transcript is a reading, even when a generative model makes it. There is one right answer, the words that were said, so you check it against the recording. It saves much typing. Its errors are small, but they can be serious. Compare what was said in a meeting with what was written:

```text
Said:     "We do not block the old address before Sunday."
Written:  "We do now block the old address before Sunday."
```

One letter turns the decision into its opposite, and the sentence still reads well. A spelling check finds nothing. Names, numbers, "not" and "now" are the places to look at first. If the text matters, somebody who was in the meeting must read it.

**A copied voice** is a real problem for security. In May 2025 the FBI warned about attackers who sent AI-generated voice messages and claimed to be senior US officials. Its advice includes listening closely, and adds that a real and a copied voice "can sound nearly identical". So it also tells people to find the person's number **independently** and to call back.

That is the general lesson. "I know this voice" was once a fair reason to believe a caller. Today it is not enough to act on.

## 5. Code

A language model can also write code: a script, a formula for a spreadsheet, a search for a log system. Code is text with strict rules, and there are many public examples to learn from.

For people who do not write programs, this opens a door. It also carries a special danger: **code can run without an error message and do the wrong thing.** A harmless-looking script can also delete files, open a connection or use a ready-made part that nobody has checked.

Here is a small example. The request was: "Delete log copies that are older than 90 days." The answer explains its rule in one line:

```text
Rule used by the script: delete a file if its age is 90 or more.
```

Read it against the request. A file that is exactly 90 days old is not older than 90 days, and the script deletes it. Whether one day matters is a question for the person who owns the logs. But nobody asks the question if nobody reads the line.

**What to check:** what the code reads, what it changes, and what it does with values exactly on the border. Try it on a copy, with examples whose answer you know. Never run code that you cannot explain, or that nobody on your team can explain.

### Mixed kinds

Many current models take several kinds of input and give several kinds of output. They are called **multimodal**. You can show such a model a photo of a cable cabinet and ask for a list of the labels. The checks do not change. Ask what went in, what came out, and which of the errors above can hide in it.

## 6. Can a detector tell what is real?

There are tools that try to recognise generated content. Some look for traces in the picture, sound or text. Others look for a **watermark**: a mark that the maker of the model puts, often hidden, in the content. A third way is to store with a file where it came from and how it was changed. This is called **provenance**.

All of these can help. None of them answers the question alone.

- A detector is a classifier. So it has false alarms and misses, as in Lesson S02-L01. A real photo can be called false.
- A detector learned from the models of its time. New models may leave other traces.
- A missing watermark proves nothing. Not every model adds one.
- "Generated" does not mean "false", and "real" does not mean "true". A real photo with a false sentence under it is still a lie.

NIST, the US standards institute, looked at these techniques in a report. It says that there is "no silver bullet" for trust in digital content.

So in security work, turn the question round. Do not ask only "Is this picture real?" Ask **"Can I confirm the claim in another way?"** A door can be looked at. An order can be found in the purchasing system.

### Where generative models do not belong

- **As a source of evidence.** Do not let a model "improve" a blurred camera picture and then recognise a person on it. The new details are likely details. They are not what the camera saw.
- **Where the same input must give the same output every time.** A calculation belongs in a program or a spreadsheet.
- **Where nobody will read the result.** Without a check, a likely error goes straight to the reader.

## Worked example

### Task

Salma Idris leads the AI programme at Al Noor Health. On Thursday 6 May 2027 she and two colleagues talked for 25 minutes about lost visitor badges. She recorded the talk with everybody's permission, and now she wants short minutes with the decisions.

### Input

There are two steps with two tools.

1. **A reading.** WardVoice, the hospital's dictation tool (ANH-AI-03), turns the speech into text. It was bought for clinical staff. So Salma first asked Lina Aziz, the privacy officer, who agreed to this use of the recording.
2. **A new text.** AnhAssist, the general assistant, turns the transcript into minutes.

The talk named no patients and no systems. Salma replaces the speakers' names with [SPEAKER-1] to [SPEAKER-3]. The transcript is now Internal: for staff, with only small harm if it leaks. AnhAssist is approved for this class. Her request: "List only decisions, each with the department responsible. If none was named, write 'not named'."

### Answer

```text
1. Lost visitor badges are reported within 50 days. Responsible: reception.
2. A list of lost badges goes to the security office every Friday. Responsible: not named.
3. New badges get a clip. Responsible: purchasing.
```

### Check

Salma listens to the three places in the recording again.

| Line | In the recording | Result |
|---|---|---|
| 1 | "within **fifteen** days" | wrong: 15 days, not 50 |
| 2 | "every Friday", and no department was named | right, and useful: somebody is missing |
| 3 | "Perhaps purchasing can ask about clips" | wrong: an idea, but no decision |

The errors come from different steps. In line 1, WardVoice misread the speech, and the transcript already had the wrong number. In line 3, the transcript was right, but AnhAssist turned a "perhaps" into a decision. If Salma had compared the minutes only with the transcript, she would have found line 3 and missed line 1.

### Decision

She corrects line 1, moves line 3 under "ideas", and asks the group who sends the list. The note under the minutes says: "Transcript by WardVoice, minutes by AnhAssist. Decisions checked against the recording. Responsible: Salma Idris." The recording is deleted after the group agrees with the minutes, because it holds three people's voices and nobody needs it any more.

## Knowledge check

1. A colleague says: "Our AI camera software improved the blurred picture, and now the number plate can be read." What do you answer?

Answer: The software added likely details. The camera did not see them, so the number may be invented. The picture can perhaps give an idea of where to look. It is no evidence, and the original picture must be kept.

2. A classifier and a language model can both put messages into groups. Name one difference in what they need, and one in how you check them.

Answer: The classifier needs labelled examples for training. The language model can often start from a description of the groups in words. In both cases you count errors on messages with a known answer. With the language model, you must also expect that it gives an answer outside your groups, or a different one the next time.

3. Why is "The detector found no trace of AI" a weak reason to pay an invoice with a photo?

Answer: The detector can miss a generated picture. Even a real photo does not prove that the work was ordered or done. Confirm the claim in another way, for example with the person at the place and with the order in your own system.

## Key terms

- **Foundation model** — A model trained on very broad data, which can be used or adapted for many different jobs.
- **Generative model** — A model that produces new content, such as text, images, sound or code, like the examples it learned from.
- **Multimodal model** — A model that works with more than one kind of content, such as text and images.
- **Provenance** — Information about where a file came from and how it was changed.
- **Voice copy** — Computer speech that sounds like a certain person, made from a sample of their voice.
- **Watermark** — A mark in generated content that shows, to a tool or to a person, that a model made it.

## Summary

- Generative models make new content. They produce what is likely, and an error looks as good as a right answer.
- Each kind has its own places to check: facts in text, signs and rules in pictures, borders and effects in code. In a transcript, look at "not", names and numbers.
- A photo or a voice alone is weak evidence. Confirm the claim in another way.
- A detector for AI content is a classifier, with false alarms and misses.
- **At work this week:** find one process in which a photo or a voice is enough to start a payment or a change. Write down a second way to confirm it.

## References

- *Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile* (NIST AI 600-1), National Institute of Standards and Technology: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf
- *Reducing Risks Posed by Synthetic Content* (NIST AI 100-4), National Institute of Standards and Technology: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-4.pdf
- *Senior US Officials Impersonated in Malicious Messaging Campaign*, Federal Bureau of Investigation, 15 May 2025: https://www.ic3.gov/PSA/2025/PSA250515
