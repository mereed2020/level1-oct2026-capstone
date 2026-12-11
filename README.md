# Fictional-character capstone — preparation

**Week 7 Assignment 2: 5 points, due Sunday, December 13, 2026, at 10:59 p.m. CST (America/Tegucigalpa).**

Create this as your own public **`level1-capstone`** repository and keep the same repository for Week 8. Preparation is due now; the working capstone, final deadline/rubric, and defense arrangements come with Week 8. This starter deliberately has no working navigation, form, design, or application code.

## My project details — complete these

- My GitHub username: TODO
- Actual public repository root URL: TODO
- Character/site title: TODO
- Existing character with credits / original character: TODO
- Intended visitor and purpose: TODO
- Current status: preparation; implementation pending

## Keep the two assignments separate

| Week 7 entry | Repository root URL to submit | Work |
| --- | --- | --- |
| Assignment 1 — Week 6 daily reuse | My existing `https://github.com/USERNAME/level1-week6` | Original Days 26–30 daily tasks; completed work can be resubmitted unchanged |
| Assignment 2 — capstone preparation | My new `https://github.com/USERNAME/level1-capstone` | These specification/test/build plans and placeholders |

Replace `USERNAME` with your own username. The two URLs **differ**. Submit only the relevant root URL to each Moodle entry and complete both final submission actions. Do not upload a ZIP, screenshot, video, folder/file link, or only a live URL. Do not copy Week 6 exercises into this capstone repository, and do not create a replacement capstone repository in Week 8.

## 1. Open this starter as the working folder

Copy only these contents into a new local `level1-capstone` folder, or extract the standalone starter ZIP there. Open that folder in VS Code. Do not initialize the whole reading pack, copy an old `.git` folder, or add an extra starter-wrapper folder. Use your established Git identity/authentication and your own public repository.

The starter has exactly 11 files:

```text
README.md
PROJECT_SPEC.md
TEST_PLAN.md
BUILD_PLAN.md
.gitignore
index.html
story.html
interactive.html
css/style.css
js/script.js
assets/images/README.md
```

Read the full Assignment 2 and student guides in your Week 7 reading pack for setup instructions and the complete rubric. This portable starter's links stay within its own files.

## 2. Complete the plans

1. Open [PROJECT_SPEC.md](PROJECT_SPEC.md). Describe your character/user/purpose, three pages, content/credits, consistent fictional data, observable criteria, form behavior, and scope boundaries.
2. Open [TEST_PLAN.md](TEST_PLAN.md). Write exact planned actions/inputs and expected results for your data. These are future checks, not actual test results. Do not fabricate passes or run a new round of Week 6 tests.
3. Open [BUILD_PLAN.md](BUILD_PLAN.md). Write a small dependency order, normal/invalid-path traces, risk/fallback, Friday walkthrough takeaway, current file, and next step. No separate essay is needed.
4. Open each placeholder: [home/profile](index.html), [story/gallery](story.html), [interactive](interactive.html). A title/heading and pending text are enough now. Leave shared CSS/JS as comments. No navigation, form, design, working records, images, or deployment is required for this grade.
5. Use [image/source planning](assets/images/README.md) to identify credits and future meaningful alternatives/captions. Use an original character or credit the existing character and outside sources clearly. Keep private information and credentials out of the public repository.

## Common capstone contract to plan

The individual site will use **exactly three pages**: `index.html` home/profile, `story.html` story/gallery, and `interactive.html` one coherent form. Shared paths are `css/style.css`, `js/script.js`, and `assets/images/`. You can theme your own three-record Activity/Mission Finder around the chosen fictional character.

Plan a required fictional nickname and optional title query in a form with `novalidate`: this lets your JavaScript receive submission and handle blank/spaces input itself. Trim the nickname in JavaScript. An invalid empty/spaces nickname clears the old personalized greeting, gives helpful feedback, and restores all three records **without running query search**. A valid nickname gives a safe greeting and applies the current title query. Enter submits without navigation using `preventDefault()`.

Use three consistent objects with string `title`/`topic` and numeric `minutes`. Search lowercased titles with a trimmed/lowercased query using a parameterized explicit `for...of`/`push` function returning a **new array**, preserving the source. A valid nickname with empty/spaces query returns all three. A separate safe renderer clears old rows, creates/texts/appends fresh rows, updates count, and gives no-match feedback. Plan initial all-three and repeated submissions without stale rows. No explicit Clear button is required; it is optional and ungraded.

These are specifications for the future implementation, not instructions to code it now. Keep plans feasible with taught HTML/CSS/browser JavaScript; no API, storage, backend, account system, payment, framework, or new package is required.

## 3. Save, push, and submit preparation

Save the completed Markdown plans, inspect changes, stage intended files, inspect the staged diff, commit, push, and open the repository on GitHub. Confirm it is public and these plans/placeholders are present. No artificial commit count or Week 7 live URL is required. Submit only your actual **`level1-capstone` root URL to Assignment 2** by December 13, 10:59 p.m. CST.

If called for Badge 3, save a current-file/last-result/next-step note and resume afterward. The interview is separate from these grades. Ask a TA with the exact file, intended result, blocker, and one check you tried.
