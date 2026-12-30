# Ascent engineering notes

A single-file, gamified study app for the **digital SAT**, built for students
aiming at 1600.

Built with Claude Code.

**The app is `ascent.html`.** One file, no build step needed to use it, no network calls, no
dependencies. Open it in any browser and it works. Progress is saved to `localStorage` and
never leaves the device.

---

## What makes it different

| | |
|---|---|
| **Built to the real spec** | Every structural number traces to College Board's *Assessment Framework for the Digital SAT Suite* v3.01. Citations in [research/SPEC.md](../research/SPEC.md) |
| **Machine-verified answers** | Every math item carries a `verify` expression that recomputes the answer independently. A wrong answer key **fails the build** |
| **Teaches the concept, not the answer** | Concept lessons explain *why* a rule is true. The build rejects a concept that only states the rule |
| **Teaches the test** | Tactics covering scoring, Bluebook's tools, pacing, and per-skill technique — each labeled as documented fact or technique advice |
| **Sounds like the SAT** | A sourced [voice guide](../research/STYLE.md) with the test's stock question stems. Contractions, second person, and "solve for x" fail the build |
| **Visual explanations** | Wrong answers get prose *and* a diagram — number lines, xy-planes, area models, function machines, clause blocks |
| **Careless vs. knowledge errors** | Every item names its distractor trap. Falling for one is logged as a *process* error, tracked separately from knowledge gaps |

## Summit — the visual and reward system

The app now runs one identity end to end: Barlow Condensed for headings, figures and labels,
Barlow for text, JetBrains Mono for data, on a slate-and-gold alpine palette. The faces are
**embedded as base64 woff2 subsets**, not linked — linking Google Fonts would have broken the
rule this app was built on, that it makes no network calls and works offline. Latin subsets
of six faces cost 129KB.

**Altitude** is the single readable number. Each item contributes its difficulty band's metres
scaled by how firmly it is held, so the total is bounded by the summit exactly — mastering all
800 items reaches 32,865 m and no further. Counting raw correct answers instead let altitude
pass the summit, so "metres to the summit" went negative and the climber walked off the ridge.
Reviewing an item you had slipped on genuinely regains height.

**Fourteen summit stamps**, each a real condition on the record — fifty questions answered,
all eight domains touched, every Reading and Writing skill mastered — with locked stamps
showing how close they are. Earning one during a session is announced in the recap rather than
banked silently.

**A daily expedition**: three goals reset each day, derived from counters rather than stored
separately so they cannot drift from what actually happened.

## Ways to climb

Eight, grouped as Study, Play and Learn. Three are genuinely new modes rather than filters
wearing a new name:

| Mode | What makes it different |
|---|---|
| **Sprint** | Forty-five seconds a question. Running the clock out costs the question; beating it pays double XP |
| **Gauntlet** | Three lives, and the difficulty band climbs with every streak — reach the 1600 band and stay there |
| **Due Today** | Only what spaced repetition says is about to be forgotten |

A run now ends on a recap worth reading: metres gained, accuracy, best streak, any stamp
earned, and the skills that cost the most, with a button straight into drilling them.

## Getting into the bank

800 items are worthless if a student cannot choose among them. There are now two
front doors on top of the fixed ones (daily run, review misses, weak-skill drill, one
domain from the Climb, full mock):

**Build** composes a session from any combination of section, domain, skill, difficulty
band, and format, with a live count of what matches as the selection narrows. Narrowing a
parent prunes its children, so a skill from a domain you just deselected cannot silently
keep filtering an empty set.

**Mastery** shows all 30 skills at once, grouped by domain. Each carries a bar for how much
of the skill has been worked through and a label for how well — Not started, Learning,
Solid, Mastered. Tapping one starts a session on exactly that skill. This is the surface
that answers "what is left."

`poolFor` now accepts an array anywhere it accepted a value, plus band and format. The
single-value form the Climb has always passed still works.

**Teaching moved to the front.** A session on a skill the student has never worked on opens
with that skill's concept and the tactic written for it, then eases into questions, instead
of waiting for a wrong answer to introduce them. Tactics are now linked to the skills they
apply to: rotating through a section's tactics instead had a Boundaries session opening with
advice about transitions.

## Honesty rules

The app will not invent numbers College Board does not publish:

- **Score projections are bands, not scores.** The raw-to-scaled conversion for adaptive
  forms is not published, and the app says so on screen. It refuses to project at all until
  12 questions in a section are answered.
- **Zero College Board questions.** Every item is original. The official Question Bank and
  Bluebook tests are free, excellent, and copyrighted — so the app links students *to* them
  rather than copying them.
- **Inference is labeled.** "Module 1 sets your score ceiling" is widely repeated but not
  published; the app presents the routing as fact and the ceiling as inference.

See [SPEC.md §8](../research/SPEC.md) for the full list of things the app must not claim.

## Adaptivity — two engines on purpose

The real SAT is **multistage** adaptive: module 1 is a fixed mix of difficulties and only the
*routing between modules* responds to performance. So:

- **Mock exams** reproduce that faithfully — rehearsing the real rhythm is the point.
- **Practice and drill** use a continuous ramp that rises on correct answers and eases faster
  on misses, with a floor so a bad streak cannot spiral.

The UI labels which is which.

---

## Working on it

```bash
node verify-content.js --dist   # content gate: answer keys, style, structure, distribution
node test-verifier.js           # tests the gate itself
node test-app.js                # logic + view tests
node build.js                   # concatenate src/ into ascent.html
```

`verify-content.js` and `test-app.js` both exit non-zero on failure. Run all three before
committing — `build.js` does not validate anything on its own.

### Layout

```
src/
  01-head.html      design system (CSS)
  02-body.html      shell + bottom nav
  10-taxonomy.js    domains, skills, weights — all sourced
  12-concepts.js    the teaching layer
  14-tactics.js     the strategy layer
  20-items-*.js     the item bank
  30-render.js      math notation + SVG diagrams
  40-engine.js      state, selection, grading, projection
  50-views.js       screens and the question player
  99-foot.html
research/
  SPEC.md           the authoritative spec, with citations
  STYLE.md          voice and tone, with citations
  BANK-PLAN.md      distribution, item schema, design decisions
```

Item files are pure data pushed into `ITEMS`. Adding questions means adding a file and one
line to the `order` array in `build.js`.

## Status

The engine, design system, teaching layers, and verification harness are done. Every one
of the 30 skills in the taxonomy now has items, so all eight camps on the Climb are live
and the score projection can unlock.

**Reading and Writing is complete at 400 items** — 104 Information and Ideas, 112 Craft and
Structure, 104 Standard English Conventions, 80 Expression of Ideas. **Math is complete at
400** — 140 Algebra, 140 Advanced Math, 60 Problem-Solving and Data Analysis, 60 Geometry
and Trigonometry. Every domain matches the operational shares in SPEC.md exactly.

| | Now | Target |
|---|---|---|
| Items | **800** | 800 ✅ |
| Concepts | 60 | one per skill family |
| Tactics | 20 | essentially complete |
| Diagrams | 466, swept for overflow every build | — |
| Tests | 6,360 logic and view tests, plus the verifier's own | — |
| Mock exams | 7 distinct non-overlapping forms | — |

**Per domain**

| Section | Domain | Items |
|---|---|---|
| Math | Algebra | 140 |
| Math | Advanced Math | 140 |
| Math | Problem-Solving and Data Analysis | 60 |
| Math | Geometry and Trigonometry | 60 |
| Reading and Writing | Information and Ideas | 104 |
| Reading and Writing | Craft and Structure | 112 |
| Reading and Writing | Expression of Ideas | 80 |
| Reading and Writing | Standard English Conventions | 104 |

Difficulty split: 125 Foundation, 338 Core, 337 at the 1600 band. The bank stays top-heavy for
a 1600 target, but carries enough Foundation items for the mock's easier route to be real.

Grid-ins sit at 24.8% of Math, on target.

Thirteen interpretation items cannot be machine-checked and are listed by the verifier on
every run for human review. That count is reported rather than hidden.

## Mock exams

Forms are **assembled from the bank** rather than hand-authored, so they improve
automatically as the bank grows. One form is 98 questions in 134 minutes: two Reading and
Writing modules of 27, a break, then two Math modules of 22, composed to the operational
domain shares in SPEC.md.

Routing is faithful. Module 1 is a fixed broad mix; only after the whole module is scored
does the app route to a harder or easier module 2. Difficulty never reacts to a single
answer mid-module. The routing cut is ours — College Board does not publish theirs — and
the intro screen says so.

No feedback until the whole form is finished. The clock can be hidden but reappears at five
minutes. Flags do not survive a module. Finishing hands every miss straight into a review
drill.

Both routing rails separate measurably. Module 1 draws its intended broad mix, and the two
module-2 variants pull apart in opposite directions:

| Section | Module 1 | Harder | Easier |
|---|---|---|---|
| Reading and Writing | 2.00 | 2.59 | 1.74 |
| Math | 2.00 | 2.64 | 1.59 |

(mean difficulty band, 1–3)

## Answer position

Items are authored with the correct choice written first, which is natural to write and
catastrophic to ship: the bank reached 208 items with **90% of its keys at position A**. A
student who always guessed A would have scored 90% without reading a word, learning the
habit instead of the material.

`src/39-balance.js` permutes every multiple-choice item by a hash of its own id, so the key
lands in a stable but unpredictable position. Deterministic, identical in the app and in
every test, and automatic for items added later. Distribution is now 25.4 / 24.9 / 24.9 /
24.9, and the verifier **fails the build** if any position exceeds 32%.

## Sources and trademarks

Every item, concept and tactic is written for this project; no College Board questions are included. SAT is a
registered trademark of the College Board, which is not affiliated with and does not endorse this project.

## Open defect: answer length leaks the key

"Pick the longest answer" is a heuristic real students are taught, and on this bank it
works. A guesser who always chose the single longest option would score **29.6%** on the 453 items
that have one, against 25% by chance.

Batch 6 exposed that this headline figure *understates* the problem. It counts items whose
longest choice wins by a single character, which no reader can see. Restricted to the 156
items where the margin is four characters or more — a gap a student can actually notice —
the longest choice is right **46.8%** of the time. The verifier now reports both, and the
visible figure is the one that governs.

The figure falls with each batch written against it:

| Batch | Longest-choice guesser scores |
|---|---|
| Before the defect was found | ~55% |
| Batch 4, as written | 43.2% |
| Batch 4, after review | 29.7% |
| Batch 5, as written | 27.0% |
| Batch 6, as written | 33.3% |
| Batch 6, after review | 17.9% (0% on visible margins) |
| Batch 7, as written | 12.1% (0% on visible margins) |
| Batch 8, as written | 16.2% (0% on visible margins) |
| Math batches 1–6, as written | **0–17%**, and 0% on visible margins in five of six |

Batch 5 needed no correction; batch 6 drifted back to 33.3% as written and needed seven
distractors lengthened. Batch 7 was drafted by choosing each key's length rank item by item
rather than trusting the habit, and came in at 12.1% with nothing to correct. The review
pass stays regardless. The remaining bank-wide gap is concentrated in roughly 200 older
items.

The cause is structural: keys get written as complete, qualified statements while distractors
stay terse. The fix that works is choosing each key's length rank deliberately while
authoring, then lengthening any distractor the key still beats by a visible margin.

The verifier reports the exact figure on every run so it cannot be quietly forgotten. It
measures what is actually exploitable — the hit rate on items with a *single* longest choice
— because counting ties overstated the problem at 60%.

## Three gates on a Math answer

A Math item's key passes three independent checks before it ships.

**1. The numbers are computed before the question exists.** Each batch starts as a plan
file under `plans/` — one row per item, giving the expected value and the expression that
produces it — and every row is evaluated before a word of prose is written. Batch 4's plan
had twelve wrong expected values in it. Catching them there cost a line edit each; catching
them after the questions were written would have meant rewriting the questions.

**2. The written file is checked back against that plan.** `check-batch.js` confirms the
expression in the file is the one that was validated, that it still evaluates to the same
value, and that the key actually written into the item is that value. The content gate
alone cannot catch a transcription error made consistently in two places.

**3. The keyed answer must satisfy the stem's own equation.** Items whose stem is an
equation declare it as `eq`, and the gate substitutes the key and requires the sides to
balance. This exists because an item reached the bank whose stem distributed to
6x + 21 = 3x + 43 while its verify encoded 6x + 7 = 3x + 43 — self-consistent, agreeing
with its own key, and disagreeing with the question the student reads. Neither of the
first two checks could see it.

All three are mutation-tested: breaking a key, a plan row, or a stem equation each fails
the build by name.

## A figure shown too early is a different bug from a figure shown too late

Batch 6 fixed items whose table appeared only *after* the student answered. The fix marked
every item whose stem named a graphic with `stimulus:true` — and swept up three Math items
whose stem says "the graph of $f$", meaning a graph the equation in the stem already
defines rather than one on screen.

On a Math item the figure usually plots the answer. One of the three carried the caption
"The graph crosses at −2 and 6; the question asks for the positive one" on an item asking
for that intercept. Marking it stimulus printed the answer above the question.

Two rules now hold the line, both hard failures:

- A stem counts as referring to a displayed figure only when it names a displayed object —
  a table, a chart, a figure, a diagram — or says "shown". "The graph of $f$" does not.
- A stimulus caption may not contain the keyed answer, and may not read like an
  explanation. It renders before the student answers, so it is part of the question.

Mutation-tested: re-marking the item that caused this fails the build by name on both counts.

## Defects this batch found

Batch 6's checkpoint turned up three bugs that had nothing to do with the new items:

**The verifier was checking a bank the app never shipped.** `verify-content.js` globbed
`src/` and sorted alphabetically, which put `39-balance.js` ahead of `41-items-rw-f.js`,
so 48 items were verified in their unbalanced, author-order form. Items are drafted with
the key written first, so the gate saw 34% of keys at position A and failed — correctly,
but for a reason that would have been invisible had the batch been numbered `38-`. Load
order now lives in `build-order.js`, shared by the build and both test scripts, and
`assertOrder()` throws if an item file is placed after the balancer.

**Figures rendered only after the student answered.** `q.viz` appeared solely in the
review card, so 17 items — every "which choice most effectively uses data from the table"
item in the bank — showed the table only once the question had been answered. Stimulus
graphics now render above the stem in both the drill player and the mock player, marked
`stimulus:true`, with a gate that fails any item whose stem names a table or figure it
does not display.

**The boundary checker failed correctly keyed items.** Its FANBOYS pattern required a
space after the conjunction, so a choice ending at its conjunction — `"load, so"`, with
the rest of the clause supplied by the passage — was read as a bare comma splice.

Each is covered by a test that fails if it comes back: an order assertion, 17 render
assertions plus a template check on both players, and six classifier cases.

## Known gaps

**Most Reading and Writing keys are still not machine-verified.** Comprehension cannot be
machine-solved, so the items outside Boundaries rest on authoring care alone. That is
the largest remaining untested surface.

Sentence boundaries *are* deterministic, and those 14 items are now genuinely checked. Each
declares the clause structure it rests on — two independent clauses, an independent clause
plus a fragment, or a supplement — and the verifier derives which punctuation is legal from
that structure **without consulting the answer key**, then checks the key against its own
derivation. It also fails an item where more than one choice is provably legal, which would
mean two right answers.

Supplement items are fully verified with no author judgment at all: the only legal choice is
one that opens and closes with the same mark.

Mutation-tested — keying a comma splice, an illegal semicolon before a fragment, and half a
supplement pair are each caught by name.

Every R&W item is also now required to name the rule it tests, and no item may carry two
answer choices that are identical once whitespace and case are ignored.

Thirteen Math interpretation items also cannot be machine-checked and are listed by the
verifier on every run.

### Next

1. Build what verification is possible for Reading and Writing: confirm each item's stated
   `rule` is uniquely consistent with the keyed choice and inconsistent with all three
   distractors, and that `trapAns` differs from the key on the property the rule names.
2. A Desmos trainer — the tactic exists, the practice mode does not.
3. A careless-error audit screen that finds patterns across misses.
