# Ascent

A study app for the digital SAT: 800 practice questions, 60 lessons and full-length mock exams in one file that works
offline. Built with Claude Code.

![Ascent: home, the climb to 1600 and skill mastery, with example progress](images/ascent.png)

## Try it

Download `ascent.html` and open it in any browser. There is nothing to install, and progress stays on the device.

## What makes it different

| | |
|---|---|
| **Checked answers** | Code recomputes math answers independently. A wrong answer key fails the build. |
| **Lessons before drills** | A new skill opens with the idea behind it, then eases into questions. |
| **Two kinds of mistake** | The app tracks careless errors apart from gaps in knowledge. |
| **Realistic mock exams** | Seven forms adapt between modules, as the real test does. |
| **Honest scores** | Projections appear as ranges, and only after enough questions. |

## How AI was used

Claude Code wrote the software and drafted the questions. Automated checks then decide what ships: answer keys, style,
structure and the balance of topics.

Not everything can be verified by code. Thirteen math interpretation questions, and most Reading and Writing answers,
rely on human review.

## Run the checks

```bash
node verify-content.js --dist
node test-app.js
node build.js
```

[Engineering notes](docs/ENGINEERING.md) cover the design, known defects and open work.

## Rights

Shared for viewing only; see [LICENSE](LICENSE). Embedded fonts keep their own [open licenses](fonts/).

This project includes no College Board questions. SAT is a registered trademark of the College Board, which is not
affiliated with and does not endorse Ascent.
