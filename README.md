# Pharmacology Study

A study companion for fifteen pharmacology lectures: typeset notes, the original slides, spaced-repetition flashcards, practice questions and timed exams. Progress is saved in the browser (localStorage) and never leaves it.

**Live site:** https://medsprout.github.io/pharmacology-study/

## Lectures

Antidepressants, antipsychotics, anxiolytics and hypnotics, Parkinson's disease, Alzheimer's disease and multiple sclerosis, opioids, general and local anaesthetics, diuretics, heart failure, arrhythmias (part 1: physiology and mechanisms; part 2: antiarrhythmic drugs), hyperlipidaemia, anaemia, and antiplatelets, anticoagulants and fibrinolytics.

## How the notes are laid out

Lecture content lives as structured data in `src/data/lectures/`. Each block (table, list, flow, comparison, callout, paragraph) is given a layout by the rules in `src/components/content/select.js`, so the form follows what the content teaches: classifications become taxonomies, mechanisms become connected chains, pathophysiology becomes a cascade, warnings become quiet alerts. A block can force a layout with `as: "<layout>"`. The layouts themselves are in `src/components/content/`.

### Slides versus additions

The notes keep everything the original slides teach. Anything added beyond them (a mechanism explained more fully, a comparison table, a clinical case, a safety point) is marked so a student always knows which is which:

- a block with `src: "extra"` is shown under a **Beyond the slides** label;
- a section with `extra: true` (such as "Comparing…" and "Clinical cases and exam review") carries the same chip in its heading.

Where the slides and standard references disagree, the slide wording is kept and the difference is noted beside it rather than silently changed. `docs/CONTENT_AUDIT.md` records, lecture by lecture, what was checked against the slides, what was added and every such source flag.

### Practice

- **Cases** (`type: "case"` with `options`, `correct` and `why`) ask the student to commit to an answer before the reasoning and the reason each other option is wrong are shown. They appear in the notes and together in each lecture's Cases tab.
- **MCQs** show why every option is right or wrong once answered: from the question's own `why` array, or for older questions from the lecture's `mcqWhy` map (question index to reasons).
- Progress is keyed by `lectureId:index`, so new flashcards and MCQs are only ever appended; reordering would attach a student's history to the wrong item.

## Run it

```sh
npm install
npm run dev      # development server
npm run build    # production build into dist/
npm run test:responsive   # with the dev server running: layout audit at 13 screen sizes
npm run check:content     # validates lecture data and checks that no slide content was lost
```

`check:content` checks every lecture's blocks, cases, flashcards and MCQs (answer indexes, option counts, reason arrays, Arabic section keys) and compares against `scripts/content-baseline.json`, so it fails if a section, flashcard or MCQ that existed before has been removed.

`test:responsive` opens every page and the main overlays (search, menus, contents sheet, Arabic panels, flashcard back) in an installed Chrome or Edge, from a 320px phone to a 2560px display, and fails on sideways overflow, content poking out of the screen, clipped text, text under 11px, touch targets under 24px and overlapping controls. Pass `--shots <dir>` to save a screenshot of each check.

Built with Vite, React, Tailwind CSS and daisyUI. The live site is the contents of `dist/` served from the `gh-pages` branch; rebuild and push that branch to update it.

## Content

The lecture notes and slide images come from lecture material that belongs to its original authors and is shared here for study.
