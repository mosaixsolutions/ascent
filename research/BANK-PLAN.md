# Item Bank Plan — 800 items

## Section split

800 items, split evenly between the two sections. The real test is 54 R&W / 44 Math
(≈55/45), but Math is where a 1500 becomes a 1600 and it is the half we can machine-verify,
so we build it out to parity.

| Section | Items |
|---|---|
| Reading and Writing | 400 |
| Math | 400 |

## Domain distribution — mirrors operational shares from SPEC.md

**Math (400)**

| Domain | Share | Items |
|---|---|---|
| Algebra (ALG) | 35% | 140 |
| Advanced Math (ADV) | 35% | 140 |
| Problem-Solving and Data Analysis (PSD) | 15% | 60 |
| Geometry and Trigonometry (GEO) | 15% | 60 |

**Reading and Writing (400)**

| Domain | Share | Items |
|---|---|---|
| Craft and Structure (CRF) | 28% | 112 |
| Information and Ideas (INF) | 26% | 104 |
| Standard English Conventions (SEC) | 26% | 104 |
| Expression of Ideas (EXP) | 20% | 80 |

## Difficulty skew — deliberately top-heavy

Per the goal (1600, not "pass"), the bank over-weights the hard band relative to a
real form. If items get cut for scope, **Foundation is cut first**.

| Band | Share | Items |
|---|---|---|
| 1 — Foundation | 20% | 160 |
| 2 — Core | 40% | 320 |
| 3 — 1600 Band | 40% | 320 |

## Format split (Math only)

≈25% student-produced response, per SPEC.md §5 → **100 of the 400 Math items are SPR**,
distributed across all four domains rather than clustered.

---

## Item schema

```js
{
  id:    'M-ALG-LE1-017',   // SECTION-DOMAIN-SKILL-NNN, unique, stable
  sec:   'M',               // 'M' | 'RW'
  dom:   'ALG',
  skill: 'LE1',
  band:  3,                 // 1 Foundation | 2 Core | 3 1600 Band
  fmt:   'MC',              // 'MC' | 'SPR'  (SPR is Math-only)

  passage: '...',           // RW only — 25–150 words, self-contained (SPEC.md §3)
  stem:  'If 3(x - 4) = 5x + 2, what is the value of x?',

  choices: ['-7', '-5', '5', '7'],   // MC only, exactly 4
  ans:     0,                        // MC: index 0–3 | SPR: canonical string

  alt:   ['-7.0'],          // SPR only — other accepted spellings of the same value
  verify: 'solve1(3,-12,5,2)',  // MATH ONLY — see below
  rule:  'A semicolon joins two independent clauses.',  // RW SEC/EXP — the tested rule

  why:   'Distribute, collect like terms, divide. x = -7.',
  trap:  'Choosing 7 means you dropped the sign when dividing by -2.'
}
```

### `verify` — the correctness harness

Every Math item carries a `verify` expression: an **independent** computation of the
answer that does not read `ans`. `verify-content.js` evaluates it in a sandbox with a
small helper library and asserts it equals the keyed answer.

This means a wrong answer key is a **build failure**, not something a student discovers.
An item without a passing `verify` never ships.

Rules:
- The expression must recompute from the numbers in the stem, not restate the key.
- For MC items it resolves to the *value*, which must match `choices[ans]` after
  numeric normalization.
- For SPR items it resolves to the value matching `ans` (or any entry in `alt`).

### `trap` — the careless-error engine

Every item names what its most attractive wrong answer actually tests. When a student
picks a distractor that has a `trap` note, Ascent logs it as a **process error** rather
than a knowledge gap, and surfaces the pattern ("you dropped a negative sign 6 times
this week") separately from topic mastery. This is the diagnostic that separates 1500
from 1600 and it is why `trap` is required, not optional.

## Authoring rules

1. **No College Board content.** Every item original. See SPEC.md §7.
2. Math items must pass `verify`.
3. R&W convention items (SEC) must name the rule in `rule` — the rules are deterministic
   and checkable by a human reviewer even though a machine can't solve them.
4. R&W passages are written for the item, 25–150 words, and factually accurate where they
   make factual claims. Science and history passages get their claims spot-checked.
5. Exactly one defensible answer. Distractors must be wrong for a *statable* reason,
   recorded in `trap` where the reason is a common process error.

---

# Addendum — decisions that must precede authoring

## Math notation

Items write math in a **minimal LaTeX subset between `$…$`**, rendered by our own
~80-line renderer. No CDN, no KaTeX — the app stays a single offline file.

Supported: `\frac{a}{b}`, `^{}` superscripts, `_{}` subscripts, `\sqrt{}`, `\pi`, `\le`,
`\ge`, `\ne`, `\pm`, `\cdot`, `\degree`, and plain text passthrough.

Rationale: unicode alone cannot render a real fraction or a nested radical, and SAT math is
full of both. Deciding this after 800 items were written would mean rewriting all of them.

## Visual explanations — `viz` and `steps`

Requirement: when an answer is wrong, explain the concept **in words and visually**, because
students do not all learn the same way.

Every math item ships `why` (prose) **plus at least one** of:

**`steps`** — an annotated derivation. Each step is a line of math with the part that
changed highlighted and a short note saying what was done and why. This is the default for
algebra: it turns a wall of symbols into a visible sequence of moves.

```js
steps:[
  { math:'3(x - 4) = 5x + 2',  note:'Start' },
  { math:'3x - 12 = 5x + 2',   note:'Distribute the 3', hi:'3x - 12' },
  { math:'-2x = 14',           note:'Subtract 5x, add 12', hi:'-2x' },
  { math:'x = -7',             note:'Divide by -2 — the sign flips', hi:'-7' }
]
```

**`viz`** — a diagram, drawn as inline SVG from a declarative spec:

| kind | Used for | Sections |
|---|---|---|
| `numberline` | inequality solution sets, open vs closed endpoints | Math |
| `xy` | lines, parabolas, intersections, intercepts | Math |
| `triangle` | right triangles, similar triangles, trig ratios | Math |
| `circle` | radii, chords, arcs, central angles | Math |
| `areamodel` | factoring, distribution, percentage-of-whole | Math |
| `bars` | ratios, proportions, part-to-whole | Math, R&W |
| `table` | data sets, two-way frequency | Math, R&W |
| `line` | trends over time | Math, R&W |
| `clauses` | sentence-boundary structure: independent vs dependent blocks | R&W |

`clauses` is the R&W equivalent of a diagram — a boundary error becomes obvious when the two
independent clauses are drawn as separate blocks with the punctuation between them.

**Framework constraint (enforced):** Reading and Writing may use only `table`, `bar`, and
`line` graphics (§2.3.11). `clauses` is an explanation aid, not a question stimulus, so it is
exempt — it never appears in a question, only in the answer review.

## Adaptivity — two different engines

The real SAT is **multistage adaptive**: module 1 is a fixed mix of difficulties, and only
the *routing between modules* responds to performance. Difficulty does not change
question-to-question within a module. (SPEC.md §1)

| Mode | Behavior | Why |
|---|---|---|
| **Mock exam** | Faithful: fixed-mix module 1 → routed module 2. No mid-module adaptation. | Rehearses the real rhythm and pacing |
| **Practice / drill** | Continuous ramp: difficulty rises after correct answers, eases after misses, with a floor so a bad streak cannot spiral | Keeps the student in flow and at the edge of their ability |

The UI labels which is which, so the student never mistakes practice behavior for how test
day will feel.

---

# Two teaching layers beyond the item bank

An item bank alone teaches answers. These two layers are what make it teach the *subject*
and the *test*.

## Concepts — the idea underneath a family of questions

`src/12-concepts.js`. A concept is not a worked solution and not a procedure.

| Field | Purpose |
|---|---|
| `idea` | The rule, in one sentence |
| `deep` | **Why the rule is true.** Required, and the verifier fails an item without it |
| `misread` | The wrong mental model students actually carry |
| `viz` | A diagram of the underlying structure |
| `skills` | Which taxonomy skills this concept sits under |

The bar for `deep`: a student who reads it should be able to *reconstruct the rule from
scratch* after forgetting it. "Flip the sign when you divide by a negative" is a rule.
"Multiplying by −1 reflects the number line across zero, and reflection reverses order" is
the concept — and a student who has the second never loses the first.

Every item must name at least one concept (`concepts: ['C-SIGNFLIP']`), and the verifier
rejects dangling references. Missing a question surfaces the concept, not just the solution.

## Tactics — how to take this specific test

`src/14-tactics.js`. Technique rather than content, and rigorously separated from folklore.

Every tactic carries a `sourced` field stating where its factual claims come from. Tactics
resting on documented Bluebook behavior cite the framework; tactics that are technique
advice say "Technique. Not a College Board claim." Where popular prep advice overstates
what is known, a `nuance` field says so explicitly.

Two examples of that discipline:

- **"There is no guessing penalty"** is true and sourced — but the framework also notes the
  IRT model estimates the likelihood a question was answered correctly by guessing. Not a
  penalty, but it means blind guessing is not a strategy. The tactic says both.
- **"Module 1 determines your score ceiling"** is repeated everywhere. The *routing* is
  documented; the *ceiling* is not published by College Board. The tactic presents the
  routing as fact and labels the ceiling as inference — while noting the practical advice is
  identical either way.

Current coverage: 20 tactics across Scoring, Tools, Pacing, Math, Reading and Writing, and
Test day. This layer is finite and essentially complete — it does not scale with item count.
