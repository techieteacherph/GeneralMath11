# Content notes: Term 2 sample materials imported into MATH@11 EXP^2

Owner: Sir Neljohn #techieTeacher explainexplore

This note explains what was converted from the Term 2 files into the app's own format, and lists **points to check before learners use it**.

## What was converted

| Source file | Became | Where it goes |
|---|---|---|
| `GenMath_Term2_Final_Examination.docx` (60 items with key and solutions) | 60 rows, Kind `EX`, Code `T2` | **Bank** tab (Term Exam) |
| `GenMath_Term2_Review_Material_100_Items.docx` | 50 rows, Kind `PR`, Code `T2W1` … `T2W10` by competency | **Bank** tab (multiple-choice practice) |
| `GenMath_Term2_Summative_Test_2.docx` (30 items with solutions) | 30 rows, Kind `CK`, Codes `T2W3`, `T2W5`, `T2W6` | **Bank** tab (multiple-choice check-up) |
| `grade11-genmath-weeks7-9-step-by-step-fill-in-worksheet.pdf` (50 blanks) | Self-contained typed items with worked solutions | **Lessons** tab (`T2W7` to `T2W10`, `T3W1`) |
| Discrete and Continuous, Normal Distribution and Z-table slides | Lesson **Intro** text and typed items (classification, empirical rule, z-scores, z-table lookups) | **Lessons** tab |
| `General-Mathematics-_Curriculum_Guide.pdf` | Already built into the app's lesson list | no change |

Ready-to-paste files: `templates/Bank_Term2_Sample.csv` (140 rows) and `templates/Lessons_Term2_W7-W10_Sample.csv` (61 rows). In your Google Sheet, create a tab named **Bank** and paste the first file; paste the second into the **Lessons** tab. Learners get the items next time they are online.

The slide files are pictures, so their text could not be copied automatically. The Intro text was written from what the slides show. Your original slides and PDFs should still be linked in the first tab of the sheet (video/slides/PDF links).

## Points to check

1. **The "100 items" review file has 50 written questions.** Items 1–50 are in the file; items 51–100 appear only in the answer key. Only the 50 written items were imported.
2. **Worksheet answer key, Scenario 1 Part A (items 5–9).** The mean of the damaged-sack distribution is 0.30 + 0.30 + 0.30 = **0.90**, not 0.95. Corrected values used in the app: μ = 0.90, σ² = 0.99, σ = 0.995 (the printed key shows 0.95, 0.9475 and 0.9734).
3. **Worksheet answer key, Scenario 2 Part A (items 32–35).** The mean is 0.35 + 0.60 + 0.60 + 0.20 = **1.75**, not 1.70. Corrected values used: μ = 1.75, σ² = 1.0875, σ = 1.0428 (the printed key shows 1.70, 1.0900 and 1.0440; item 32 would be 0.1969, not 0.1715).
4. **Normal distribution slide.** The 3σ band is labelled 97.7% on one slide; the rule and the curve say **99.7%** (99.73%). The app uses 99.7%.
5. **Normal distribution, Activity 2, item 7** ("Exam scores from a very large group of examinees") is keyed *NN* on the slide. Large-group exam scores are usually modelled as normal, so this item was **left out**. Confirm the intended answer.
6. **Week labels.** The worksheet places simple interest in "Week 9" and sampling in "Week 9". In the Budget of Work, sampling is Term 2 Week 10 and compound interest is Term 3 Week 1, so sampling items are `T2W10` and simple interest is a prerequisite review under `T3W1`.
7. **The 140 multiple-choice answer keys were imported as written.** They were not re-solved one by one. Please review the keys (especially numeric items) before a graded exam.
8. **No prerequisite (diagnostic) bank was supplied.** The Diagnostic Test will use auto-generated items from earlier lessons until you add `DX` rows to the Bank tab.
9. **Answers are visible to a determined learner.** The Bank tab is read by the app, so anyone with the sheet link or browser tools can see the answer column. Supervise the Term Exam and consider keeping the Bank tab unshared outside exam periods.
