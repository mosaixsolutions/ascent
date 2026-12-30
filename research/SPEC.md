# Digital SAT — Authoritative Specification

Every structural number in Ascent traces to this file. Nothing here is inferred or
remembered; each line cites where it came from. When a fact could not be sourced to
College Board directly, it is marked **UNSOURCED** and must not be stated as fact in
the app UI.

**Primary source:** *Assessment Framework for the Digital SAT Suite*, version 3.01,
August 2024 — https://satsuite.collegeboard.org/media/pdf/assessment-framework-for-digital-sat-suite.pdf
(not included here; line numbers come from text extracted with `pdftotext -layout`;
line numbers below refer to that file)

**Secondary source (College Board web):** https://satsuite.collegeboard.org/sat/whats-on-the-test/structure

---

## 1. Test structure

| Fact | Value | Source |
|---|---|---|
| Sections | 2 — Reading and Writing, Math | structure page |
| Modules per section | 2 equal-length | structure page |
| R&W questions | 54 total (27 per module) | structure page |
| R&W time | 64 min (two 32-min modules) | structure page |
| Math questions | 44 total (22 per module) | structure page |
| Math time | 70 min (two 35-min modules) | structure page |
| Total | 98 questions, 2 h 14 min | structure page |

**Adaptive design.** "The first module of each section contains a broad mix of easy,
medium, and hard questions. Based on how you perform on the first module, the second
module of questions will either be more difficult or less difficult." (structure page)

**Discrete questions.** All questions are standalone — no shared passage across
questions. This is an explicit departure from the paper SAT. (framework §2.2.5, line 1735)
→ *Design consequence: every R&W item in our bank carries its own passage.*

**Embedded pretesting.** A small number of unscored pretest questions are embedded among
the scored operational questions and are indistinguishable to the student. The framework
does not publish the exact count. (framework §2.2.4, line 1719)
→ *Design consequence: domain question counts below are of OPERATIONAL questions, which is
why they sum to fewer than the section totals above.*

---

## 2. Scoring

| Fact | Value | Source |
|---|---|---|
| Total score scale | 400–1600, in 10-point intervals | framework Table 2, line 2461 |
| Section score scales | 200–800 each, in 10-point intervals | framework Table 2, line 2461 |

**Not published:** the raw-to-scaled conversion for adaptive forms. Scaling is IRT-based
and form-specific.
→ *Design consequence: Ascent must present a projected score **band**, never a precise
number presented as a real score. The UI must say it is an estimate.*

---

## 3. Reading and Writing — domains and skills

Framework Table 10 (line 3578). Distribution is of operational questions.

| Domain | Share | Questions | Skill/knowledge testing points |
|---|---|---|---|
| Information and Ideas | ≈26% | 12–14 | Central Ideas and Details; Command of Evidence (Textual); Command of Evidence (Quantitative); Inferences |
| Craft and Structure | ≈28% | 13–15 | Words in Context; Text Structure and Purpose; Cross-Text Connections |
| Expression of Ideas | ≈20% | 8–12 | Rhetorical Synthesis; Transitions |
| Standard English Conventions | ≈26% | 11–15 | Boundaries; Form, Structure, and Sense |

**Passages.** 25–150 words, drawn from literature, history/social studies, humanities, and
science. Non-literature passages are written for the test rather than excerpted.
(structure/R&W page; framework §3.4, line 3620)

**Ordering.** Questions are grouped by skill area and arranged easiest to hardest within
the module. (R&W page)
→ *Design consequence: our mock modules must order items this way, not shuffle randomly.*

---

## 4. Math — domains and skills

Framework Table 16 (line 4894). Distribution is of operational questions.

| Domain | Share | Questions | Skill/knowledge testing points |
|---|---|---|---|
| Algebra | ≈35% | 13–15 | Linear equations in one variable; Linear equations in two variables; Linear functions; Systems of two linear equations in two variables; Linear inequalities in one or two variables |
| Advanced Math | ≈35% | 13–15 | Equivalent expressions; Nonlinear equations in one variable and systems of equations in two variables; Nonlinear functions |
| Problem-Solving and Data Analysis | ≈15% | 5–7 | Ratios, rates, proportional relationships, and units; Percentages; One-variable data: distributions and measures of center and spread; Two-variable data: models and scatterplots; Probability and conditional probability; Inference from sample statistics and margin of error; Evaluating statistical claims: observational studies and experiments |
| Geometry and Trigonometry | ≈15% | 5–7 | Area and volume; Lines, angles, and triangles; Right triangles and trigonometry; Circles |

**30 skills across 8 domains** (11 Reading and Writing, 19 Math). This is the tagging taxonomy for the entire item bank.

---

## 5. Answer formats

**Multiple choice.** Four options, single select. Used for all R&W questions and roughly
75% of Math. (framework line 4707, line 2469)

**Student-produced response (SPR).** Math only, ≈25% of Math questions / 8–12 per form.
(framework Table, line 5078)

Entry rules (framework line 7053):
- Answers of **up to six characters**, the first of which may be a negative sign.
- Answers exceeding the limit must be **rounded or truncated**; the test gives examples of both.
- Fractional, decimal, and integer entry are all permitted and students are given
  instructions on entering each.
- Bluebook uses a **single entry field** (not per-character boxes), previews the entered
  answer back to the student, and shows an error for clear entry mistakes such as a
  negative sign in a non-leading position.

→ *Design consequence: our SPR input must enforce the 6-character limit, accept fraction
and decimal forms as equivalent, preview the parsed value, and reject a misplaced minus.*

---

## 6. Tools available during the test

- **Calculator allowed throughout the entire Math section.** The separate
  no-calculator / calculator-allowed portions of the paper SAT are gone.
  (framework §5.3.2, line 9249; line 1033)
- **Desmos Graphing Calculator is built into Bluebook.** Students may alternatively bring
  their own approved calculator. (framework line 1050, line 2240)
- **Reference sheet** of common math formulas is provided during testing.
  (framework line 129, line 11561)
- Annotation tool and question flagging are available. (framework line 731, line 2240)

→ *Design consequence: the "Desmos dojo" mode is legitimate and valuable — the graphing
calculator is available on every single math question and most students underuse it.*

---

## 7. Official practice material (what we link to, not copy)

All official, free, and copyrighted by College Board:

- **Bluebook full-length practice tests** — 6 adaptive tests in the real testing app.
  https://satsuite.collegeboard.org/practice
- **Student Question Bank** — thousands of released official questions, filterable by
  assessment, section, domain, skill, and difficulty. Requires a College Board account.
  https://satsuite.collegeboard.org/practice/student-question-bank
- **Educator Question Bank** — https://satsuitequestionbank.collegeboard.org/
- **Question of the Day** — https://qotd.collegeboard.org/
- **Khan Academy Official Digital SAT Prep** — free, built with College Board.

**Policy for this project:** Ascent contains **zero** College Board questions. Every item is
original, written to the taxonomy in §3 and §4. The app deep-links students into the
official bank filtered to their weakest skill, and tells them plainly that the 6 official
Bluebook tests are the better score predictor and should be spaced out rather than burned.

---

## 8. Facts deliberately NOT claimed in the app

These are commonly repeated online but could not be confirmed from College Board:

- Exact number of embedded pretest questions per form. (framework says only "a small number")
- Raw-score-to-scaled-score conversion tables for adaptive forms. (not published)
- The precise difficulty mix of module 1, or the cut point that routes a student to the
  harder module 2. (framework describes the mechanism, not the thresholds)

The app must not invent numbers for any of the above.
