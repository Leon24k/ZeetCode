<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/logo-dark.svg">
  <img src="docs/logo-light.svg" alt="ZeetCode" width="300">
</picture>

### Learn to code from zero, all the way to interview-ready. In Bahasa Indonesia.

A free, beginner-first Python practice platform. Every concept starts with an everyday Indonesian analogy,
then the code. Solutions run instantly in your browser, with no install, no sign-up, and no server.

[![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)](https://astro.build)
[![Python in the browser](https://img.shields.io/badge/Python-Pyodide-3776AB?logo=python&logoColor=white)](https://pyodide.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Static hosting](https://img.shields.io/badge/deploy-100%25%20static-0b8a67)](#deploy)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

[Features](#features) · [How it works](#how-it-works) · [Curriculum](#curriculum) · [Quick start](#quick-start) · [Writing content](#writing-content) · [Roadmap](#roadmap)

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/landing-dark.jpg">
  <img src="docs/landing-light.jpg" alt="ZeetCode landing page" width="900">
</picture>

</div>

---

## Why ZeetCode?

The best algorithm-practice material is mostly in English and assumes you're already comfortable with programming. Indonesian beginners often hit a wall on their very first "easy" problem, not because they can't think, but because nobody explained what a hash map *is* first.

ZeetCode makes the staircase gentle:

| The usual experience | ZeetCode |
| --- | --- |
| 😵 "What even is a hash map?" | A hash map is the **price list at a warung**. Concept first, code second. |
| 😩 Thrown straight into interview problems | **4 levels**, from your very first `print()` to two pointers, with no sudden jumps. |
| 🫠 Read the solution, forget it tomorrow | **Progressive hints**, with the full solution last. Every problem is tagged with its pattern. |
| 🤯 Cryptic tracebacks | **Friendly error messages** in plain Indonesian, pointing to the exact line. |
| ⚙️ Install Python, set up an IDE… | Open the page and start coding. **Python runs in your browser.** |

## See it in action

<div align="center">
  <img src="docs/demo.gif" alt="Writing code, hitting a KeyError with a friendly explanation, fixing it, and passing all tests" width="520">
</div>

## Features

- **🧠 Analogy-first lessons.** Dict = *daftar harga warung*, stack = *tumpukan piring*, queue = *antre order ojol*. Explanations are casual, clear, and written in everyday Indonesian.
- **🐍 Real Python in the browser.** CPython compiled to WebAssembly ([Pyodide](https://pyodide.org)) runs in a Web Worker, so the UI never freezes. Infinite loops are killed after 5 seconds and the interpreter restarts automatically.
- **✅ Instant test feedback.** Each test case shows pass/fail, the call, the expected value, and your output. You also get hints for common beginner mistakes, like returning the wrong type or using `print` instead of `return`.
- **💬 Errors that talk like a human.** `KeyError`, `IndentationError`, `NameError`, and more come with a plain-language explanation and a *jump to line* button. There's even a "did you mean `harga_menu`?" suggestion for typos.
- **💡 Progressive hints.** Hint 1 → Hint 2 → Hint 3 → full solution with explanation. You still do the thinking.
- **🏷️ "What pattern is this?"** Every problem is tagged (frequency counting, grouping, seen-set…) to build pattern-recognition early.
- **📈 Progress and drafts saved locally.** Solved problems and your in-progress code persist in `localStorage`, with a dashboard that takes you to the next unsolved problem.
- **🌗 Light and dark mode**, **mobile-friendly**, keyboard accessible (`Ctrl/⌘ + Enter` to run, `Esc` then `Tab` to leave the editor).
- **📝 Content is just Markdown + YAML.** Adding a lesson or problem doesn't require touching code, and the build **fails if an official solution doesn't pass its own tests**.

## How it works

<table>
  <tr>
    <td width="50%" valign="top">
      <b>1. Read the lesson, in plain language</b><br>
      Every topic opens with an everyday analogy before any code.<br><br>
      <img src="public/screenshots/materi-light.jpg" alt="Lesson page explaining dict with a warung price list">
    </td>
    <td width="50%" valign="top">
      <b>2. Code and run, right in the browser</b><br>
      Tests run instantly. Errors are explained, not just thrown.<br><br>
      <img src="public/screenshots/error-light.jpg" alt="Editor with failing test and a friendly KeyError explanation">
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <b>3. Stuck? Open hints one by one</b><br>
      The full solution comes last, so you keep thinking on your own.<br><br>
      <img src="public/screenshots/hint-light.jpg" alt="Progressive hints with pattern tag">
    </td>
    <td width="50%" valign="top">
      <b>4. All green, saved, next</b><br>
      Progress is recorded automatically. No account needed.<br><br>
      <img src="public/screenshots/lulus-light.jpg" alt="All tests passing">
    </td>
  </tr>
</table>

<div align="center">
  <br>
  <img src="public/screenshots/dashboard-light.jpg" alt="Learning dashboard with progress per level" width="860">
  <br><sub>The learning dashboard: overall progress, per-level progress, and a "continue learning" button.</sub>
</div>

## Curriculum

| Level | Theme | Topics |
| --- | --- | --- |
| **1** | Python basics | Getting started · Variables & types · Operators · Conditions · Loops · Functions · Lists · Dict · Sets · Strings ✅ |
| **2** | Core concepts | Breaking down problems · Big-O basics · Reading errors · Debugging |
| **3** | Basic data structures | Arrays/lists in depth · Hash maps · Stacks · Queues |
| **4** | Interview patterns | Hashing · Two pointers · Sliding window · Binary search |

✅ = available now. **Level 1 is complete: 10 lessons and 50 problems**, each with progressive hints, a full solution, and an explanation. Lessons follow a consistent structure (learning goals → everyday analogy → concepts with code → common mistakes → summary) and serve as the style template for future levels. Topics without a lesson file yet show up as *"Segera hadir"* (coming soon).

> All problems, explanations, and analogies are original, written from scratch with local context. They're inspired by common patterns, never copied from other platforms.

## Quick start

Requires **Node.js ≥ 22.12**.

```bash
git clone https://github.com/Leon24k/ZeetCode.git
cd ZeetCode
npm install
npm run dev        # http://localhost:4321
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Validate all content, then build static files to `dist/` |
| `npm run validate` | Run every official solution against its tests (and check starters *fail*) |
| `npm run check` | TypeScript / Astro type-check |
| `npm run preview` | Serve the production build locally |

## Deploy

The build output is **100% static**, so it can be hosted anywhere for free.

- **Vercel**: import the repo. Astro is auto-detected; build command `npm run build`, output `dist`. No adapter needed.
- **Netlify / Cloudflare Pages / GitHub Pages**: same settings.

Python does **not** run on the server. Pyodide (~10 MB, served from the jsDelivr CDN) is downloaded once by the learner's browser and cached. That means no execution servers to pay for, and no risk of user code touching your infrastructure.

## Project structure

```
public/
  py/harness.py          # Test runner (shared by the browser AND the build-time validator)
  py/worker.js           # Web Worker that loads Pyodide + the harness
  screenshots/           # Real app screenshots used on the landing page
scripts/
  validate-content.mjs   # Build gate: solutions must pass, starters must fail
  capture-screenshots.mjs
src/
  content.config.ts      # Content schema (zod)
  content/
    levels.json          # Curriculum outline: level → ordered topics
    topics/<level>/<topic>.md                 # Lessons
    problems/<level>/<topic>/<NN-slug>.md     # Problems (NN = order)
  lib/content.ts         # Joins levels, topics, and problems into one curriculum
  scripts/               # editor (CodeMirror 6), runner, progress, problem page, landing
  pages/                 # /  (landing) · /belajar/ (dashboard) · /belajar/<level>/<topic>/<problem>/
docs/                    # README assets (logo, demo GIF, screenshots)
```

## Writing content

Content is Markdown with YAML frontmatter, so no code changes are needed.

**New lesson:** make sure the topic slug exists in `src/content/levels.json`, then create `src/content/topics/<level>/<slug>.md`:

```md
---
title: Stack
summary: One-sentence summary.
analogy: Tumpukan piring
---
Lesson body in Markdown…
```

**New problem:** `src/content/problems/<level>/<topic>/NN-slug.md`. The `NN-` prefix only controls ordering; URLs and saved progress use the slug, so reordering is safe. See `src/content/problems/level-1/dict/` for complete examples.

```yaml
---
title: Problem title
difficulty: gampang          # gampang | sedang | menantang
patterns: [Hitung frekuensi]
function: function_name      # the function under test
compare: exact               # optional; "unordered" ignores list order
starter: |
  def function_name(x):
      pass
tests:
  - call: "function_name([1, 2])"   # a Python expression
    expected: "{'a': 1}"            # a Python literal as a string, or a plain number/bool
    label: empty input              # optional
hints:                       # 1–4 hints, revealed one at a time
  - "Hint 1 (Markdown)"
solution: |
  def function_name(x):
      ...
explanation: |
  Why the solution works (Markdown).
---
Problem description (Markdown).
```

Then run `npm run validate`. If the official solution doesn't pass its own tests, the build fails.

## Technical notes

- **Strict comparison:** `True ≠ 1`, `None ≠ -1`, and types are checked recursively inside lists and dicts. Floats use a small tolerance, and `10 == 10.0` counts as equal.
- **`input()` is disabled.** Data comes in through function parameters.
- **Resilient runner:** if user code tampers with Python internals (builtins, the harness module) or hits a `MemoryError`, the result is discarded and a fresh interpreter is spun up automatically.
- **Not a security sandbox.** Test cases are visible in the browser, so a determined learner could "cheat". That's fine for a practice platform without scores. A future leaderboard would need server-side verification.
- The Pyodide version in `public/py/worker.js` must match the `pyodide` devDependency in `package.json`.

## Roadmap

- [x] MVP: curriculum, lessons, in-browser editor and tests, hints, local progress
- [x] Landing page and learning dashboard
- [x] Complete Level 1 (first program → strings): 10 lessons, 50 problems
- [ ] Level 2: reading errors, debugging, Big-O basics
- [ ] "Try it" runnable code blocks inside lessons
- [ ] Levels 3 & 4
- [ ] Optional login with cloud-synced progress
- [ ] Daily streaks and spaced repetition

## Contributing

Contributions are welcome, especially **new lessons and problems**. Please:

1. Write in clear, friendly, standard Bahasa Indonesia (address the reader as *kamu*, avoid heavy slang) with local, everyday examples. Use the Level 1 lessons as a style reference.
2. Keep problems original: inspired by general patterns, never copied from other platforms.
3. Run `npm run build` before opening a PR. It validates every solution.

## License

[MIT](LICENSE) © 2026 Rivo Rumadi
