# Templates for lesson contents, links and question banks

Owner: Sir Neljohn #techieTeacher explainexplore

Four CSV templates go into **one Google Sheet** that the app reads. Your colleagues fill them in; you assign who does which lessons.

| File | Becomes this tab | What it holds |
|---|---|---|
| `Links_Slides_PDF_YouTube_TEMPLATE.csv` | **First tab** (name it `Links`) | One row per lesson with the Slides, PDF handout and YouTube links |
| `Lessons_TEMPLATE.csv` | **`Lessons`** (exact name) | Typed practice questions, lesson titles and intros |
| `Bank_TEMPLATE.csv` | **`Bank`** (exact name) | Multiple-choice items (practice, check-up, diagnostic, term exam) |
| `Collaborators_TEMPLATE.csv` | **`Collaborators`** (exact name) | Content Collaborators shown on the acknowledgement page |

## 1. Set up the sheet (once)

1. In Google Sheets create a spreadsheet, for example `MVTS@11 Lesson Contents`.
2. **File → Import → Upload** the Links template. *Import location:* **Replace spreadsheet** (this makes it the first tab). Rename the tab `Links`.
3. Import `Lessons_TEMPLATE.csv` with *Insert new sheet(s)*; rename the tab exactly **`Lessons`**.
4. Import `Bank_TEMPLATE.csv` with *Insert new sheet(s)*; rename the tab exactly **`Bank`**.
5. Share it: **Share → General access → Anyone with the link → Viewer** (learners' phones read it). Copy the sheet ID (between `/d/` and `/edit`) and put it in the app (`sheet:` in `index.html`).
6. Do not rename tabs or change the header row. The first tab must stay first.

## 2. Assign your colleagues

1. In the **Links** tab fill the **Assigned teacher** column (for example `Mr. Reyes` for `T2W7`). Use **Status** as `Todo`, `Draft`, `Done`. Add the same names in the `Lessons` and `Bank` planners (last column) if you want.
2. **Share → add each colleague's email as Editor.** Keep *Anyone with the link* as **Viewer** so learners can read but not change anything.
3. Optional protection: **Data → Protect sheets and ranges → Add a sheet or range → Set permissions → Restrict who can edit this range**, so a colleague can edit only the rows of their lessons.
4. Tell each colleague the rules in section 5.

## 3. Links tab (slides, PDF handouts, YouTube)

One row per lesson. The app reads the **Code** and every link in the **Slides**, **PDF handout** and **YouTube** columns. The *column heading* decides the type, so a Google Drive PDF link works even though it has no `.pdf` in it. The columns Lesson, Domain, Assigned teacher, Status and Notes are ignored (links typed there are not shown).

| Column | What to paste |
|---|---|
| Slides link | A Google Slides link, or a `.pptx` file link |
| PDF handout link | A PDF in Drive (share it *Anyone with the link*), or a link ending in `.pdf` |
| YouTube link | A `youtube.com/watch…`, `youtu.be/…` or playlist link (the video must allow embedding) |
| YouTube link 2 | Optional second video |

You can add more link columns (for example `Slides link 2`): keep the words *slides*, *pdf* or *youtube* in the heading.

## 4. Lessons tab (typed questions)

One row per question. Columns: Code, Lesson title, Intro, Question, Answer, Unit, Worked solution, Instructions. Only the first row of a lesson needs the title and the intro.

- **Code** is `T2W7` (Term 2, Week 7). The app matches the nearest lesson at or before that week, so Weeks 3–4 use `T2W3` and Weeks 5–6 of Term 3 use `T3W5` (Week 6 also has its own `T3W6`).
- **Answer**: a number (`1,250`, `₱500`, `12.5%` are fine) or a short text (`Discrete`, `True`). Text is not case-sensitive.
- **Instructions** (optional) replaces the automatic answer-format note, for example *Round off to the nearest tenth.*
- Rows whose code is `EXAMPLE` are ignored by the app: keep them as a guide or delete them.

## 5. Bank tab (multiple choice)

Columns: Code, Kind, Question, A, B, C, D, Answer (a letter), Solution, Skill, Level.
Kinds: `PR` practice, `CK` check-up, `DX` diagnostic test, `EX` term exam. Use `T2W7` for a lesson or `T2` for the whole term. Full details: `docs/DOCUMENTATION.md`, section 6.5.

## 6. Collaborators tab (acknowledgement page)

The app shows a **Content Collaborators** page (footer link and the bottom of the Leaderboard) with at least 5 cards. Until you fill this tab, 5 placeholder cards show "Full Name", "Position", "School" and "T#W#", marked *Name to be added · work acknowledged*.

| Column | What to enter |
|---|---|
| Photo link | A photo in Drive shared *Anyone with the link* (a normal Drive file link works), or any image link |
| Full Name | The collaborator's full name |
| School | School |
| Position | Position, for example *Teacher III* |
| Contributions (T#W# codes) | Lesson codes, separated by commas, for example `T2W7, T2W8` |
| Notes | Not shown |

A card with a name shows **Certified Content Collaborator**. Add a person's photo and name **only with their consent**.

## 7. Rules for colleagues

1. Work only on your assigned lesson codes. Do not change headers, tab names or the first tab's position.
2. One link per cell is easiest; several links in one cell also work.
3. Share every Drive file you link with **Anyone with the link** (viewer).
4. Check each answer yourself before setting Status to `Done`. Wrong keys are shown to learners.
5. Learners see changes the next time their device is online.

## 8. Lesson codes

Based on the Budget of Work updated April 17, 2026.

| Code | Lesson |
|---|---|
| `T1W1` | First Term Week 1: Wages and percentage change |
| `T1W2` | First Term Week 2: Salaries, wages, benefits and deductions |
| `T1W3` | First Term Week 3: Patterns and sequences |
| `T1W4` | First Term Week 4: Series and sigma notation |
| `T1W5` | First Term Week 5: Sequences and series in finance |
| `T1W6` | First Term Week 6: Metric units and conversion |
| `T1W7` | First Term Week 7: Surface area and volume |
| `T1W8` | First Term Week 8: Scale, currency and time conversion |
| `T1W9` | First Term Week 9: Temperature conversion; classifying functions |
| `T1W10` | First Term Week 10: Graphing functions and modelling |
| `T2W1` | Second Term Week 1: Piecewise functions |
| `T2W2` | Second Term Week 2: Types of data and descriptive statistics |
| `T2W3` | Second Term Weeks 3–4: Trigonometry in real life |
| `T2W5` | Second Term Week 5: Length, area and perimeter of residential spaces |
| `T2W6` | Second Term Week 6: Volume, capacity and cost estimation |
| `T2W7` | Second Term Week 7: Random variables |
| `T2W8` | Second Term Week 8: Normal random variable and z-scores |
| `T2W9` | Second Term Week 9: Standard normal probabilities |
| `T2W10` | Second Term Week 10: Sampling |
| `T3W1` | Third Term Week 1: Compound interest |
| `T3W2` | Third Term Week 2: Simple, general and deferred annuities |
| `T3W3` | Third Term Week 3: Fair market value of cash flows |
| `T3W4` | Third Term Week 4: Business and consumer loans |
| `T3W5` | Third Term Weeks 5–6: Hypotheses, errors and scatter plots |
| `T3W6` | Third Term Week 6: Testing hypotheses on means |
| `T3W7` | Third Term Week 7: Correlation and conclusions |
| `T3W8` | Third Term Week 8: Logical propositions |
| `T3W9` | Third Term Week 9: Logical operations and conditional propositions |
| `T3W10` | Third Term Week 10: Tautologies, contradictions and truth values |
