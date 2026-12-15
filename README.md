# Pharmacology Study

A study companion for twelve pharmacology lectures: typeset notes, the original slides, spaced-repetition flashcards, practice questions and timed exams. Progress is saved in the browser (localStorage) and never leaves it.

**Live site:** https://medsprout.github.io/pharmacology-study/

## Lectures

Antidepressants, antipsychotics, anxiolytics and hypnotics, Parkinson's disease, Alzheimer's disease and multiple sclerosis, opioids, general and local anaesthetics, diuretics, heart failure, arrhythmias and anaemia.

## How the notes are laid out

Lecture content lives as structured data in `src/data/lectures/`. Each block (table, list, flow, comparison, callout, paragraph) is given a layout by the rules in `src/components/content/select.js`, so the form follows what the content teaches: classifications become taxonomies, mechanisms become connected chains, pathophysiology becomes a cascade, warnings become quiet alerts. A block can force a layout with `as: "<layout>"`. The layouts themselves are in `src/components/content/`.

## Run it

```sh
npm install
npm run dev      # development server
npm run build    # production build into dist/
npm run test:responsive   # with the dev server running: layout audit at 13 screen sizes
```

`test:responsive` opens every page and the main overlays (search, menus, contents sheet, Arabic panels, flashcard back) in an installed Chrome or Edge, from a 320px phone to a 2560px display, and fails on sideways overflow, content poking out of the screen, clipped text, text under 11px, touch targets under 24px and overlapping controls. Pass `--shots <dir>` to save a screenshot of each check.

Built with Vite, React, Tailwind CSS and daisyUI. The live site is the contents of `dist/` served from the `gh-pages` branch; rebuild and push that branch to update it.

## Content

The lecture notes and slide images come from lecture material that belongs to its original authors and is shared here for study.
