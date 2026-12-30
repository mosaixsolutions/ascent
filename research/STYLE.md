# Voice and Style Guide

A student should not be able to tell our items from the real thing by their *sound*.
Familiarity with the test's voice is itself a scored advantage: it removes the half-second
of "wait, what is this asking?" that costs points at the top of the scale.

Rules marked **[F]** are sourced to the Assessment Framework v3.01 and are enforced by
`verify-content.js`. Rules marked **[C]** are conventions observed across official digital
SAT practice material — followed for authenticity, checked by eye.

---

## 1. Hard rules from the framework

**[F] In-context math questions run 50 "words" or fewer.** A "word" is defined as six
characters of any kind — letters, digits, spaces, punctuation — so the count is
`characters ÷ 6`. (Framework §2.3.10, line 3105)

**[F] Reading and Writing passages run 25–150 "words"** by that same six-character
definition. (Framework §2.3.10, line 3099)

**[F] Every distractor represents a real error.** "Each distractor represents a common
error that students might reasonably make in answering the question or common
misconception that students might hold… no distractor is meant to compete with the key as
the best response." (Framework line 3641)
→ No filler choices. No absurd options. Every wrong answer is a specific mistake, and our
`trap` field names it.

**[F] Plain language where vocabulary is not the construct.** Question stems use the
simplest wording that still poses the task. Difficulty comes from the reasoning, never from
a needlessly ornate stem. (Framework line 2180, citing Thompson, Johnstone & Thurlow 2002)

**[F] No prior topic knowledge required.** A science passage must be answerable from the
passage alone. (Framework line 3095)

**[F] Graphics are restricted by section.** Reading and Writing may use only **tables, bar
graphs, and line graphs**. Math may additionally use scatterplots, geometric figures, and
xy-plane graphs. (Framework §2.3.11, line 3108)

---

## 2. Register — how the test sounds

**[C] Third person throughout. Never "you."** Not "If you solve for x…" but "What is the
value of x?"

**[C] No contractions.** "does not," never "doesn't."

**[C] No humor, slang, brand names, or pop culture.** Contexts are neutral and mildly
academic: a biologist, a manufacturer, a city planner, a shipment, a survey.

**[C] Precise, defined quantities with units.** "the total cost, in dollars," "the height,
in centimeters," "after t seconds." Units are named in the stem, not assumed.

**[C] Present tense for definitions.** "The function f is defined by f(x) = 2x − 7."

**[C] Formal but not stiff.** Passive constructions are common where the actor does not
matter: "a total of 240 tickets were sold."

**[C] Numbers formatted conventionally.** Thousands separators (2,320), currency with a
leading $, decimals not bare-pointed (0.12 not .12).

---

## 3. Stock stems

The digital SAT reuses a small set of question stems almost verbatim. Using them is the
single highest-value authenticity move — the student should recognize the task instantly and
spend all their thinking on the content.

### Math

| Situation | Stem |
|---|---|
| Solve for a variable | "What is the value of x?" |
| Evaluate a function | "What is the value of f(5)?" |
| Equivalent form | "Which expression is equivalent to …?" |
| Solution set | "Which inequality represents all possible values of x?" |
| Graph reference | "In the xy-plane, the graph of …" |
| Interpretation | "Which of the following is the best interpretation of 45 in this context?" |
| Word problem close | "…how many student tickets were sold that night?" |
| SPR close | "What is the value of k?" (no answer choices referenced) |

Avoid: "Solve for x." "Find x." "Calculate the answer." The test does not say these.

### Reading and Writing

| Skill | Stem |
|---|---|
| Words in Context (WIC) | "Which choice completes the text with the most logical and precise word or phrase?" |
| Text Structure and Purpose (TSP) | "Which choice best states the main purpose of the text?" |
| Central Ideas and Details (CID) | "Which choice best states the main idea of the text?" |
| Detail retrieval (CID) | "According to the text, …" |
| Inferences (INF) | "Which choice most logically completes the text?" |
| Command of Evidence, textual (CET) | "Which quotation from … most effectively illustrates the claim?" |
| Command of Evidence, quantitative (CEQ) | "Which choice most effectively uses data from the graph to complete the statement?" |
| Cross-Text Connections (CTC) | "Based on the texts, how would the author of Text 2 most likely respond to …?" |
| Transitions (TRA) | "Which choice completes the text with the most logical transition?" |
| Rhetorical Synthesis (RSY) | "The student wants to [goal]. Which choice most effectively uses relevant information from the notes to accomplish this goal?" |
| Boundaries / Form, Structure, Sense (BND/FSS) | "Which choice completes the text so that it conforms to the conventions of Standard English?" |

Rhetorical Synthesis items are always preceded by "While researching a topic, a student has
taken the following notes:" followed by a bulleted note list.

---

## 4. Passage conventions

**[C] Science and history passages are written for the test**, not excerpted, and must
contain accurate factual content. (Framework line 3618 — non-literature passages are
written for the test while "maintaining verisimilitude by including factual information.")
→ Any real scientist, date, or finding we name must be true. Fictional studies are fine when
attributed generically ("a 2019 study," "researchers at a marine institute") but must not be
attributed to a real named person or institution that did not do it.

**[C] Literature passages must be public domain** if excerpted. Prefer writing original
prose in period register instead.

**[C] Blank-completion items** end the passage with a blank rendered as `______`.

---

## 5. Anti-patterns — reject on sight

- "you" or "your" in any stem
- "Solve for x" / "Find the value" / "Calculate"
- A distractor that no reasonable student would pick
- A math context longer than 50 six-character words
- Humor, exclamation points, second-person address
- Real named people or institutions attached to invented findings
- "All of the above" / "None of the above" — the SAT does not use them
- Answer choices of wildly different lengths in R&W (a tell that gives away the key)
