# User Guide – MVTS@11 EXP^2

This guide has two parts: **Part 1 – Learners** and **Part 2 – Teachers**.

---

## Part 1 – Learners

### 1. Install the app (recommended)

You can use the app in a browser, but installing it gives you an icon on your phone and lets it open offline. When you first open the link on a phone or tablet, a pop-up shows these steps with pictures. You can also reopen it any time with **How to install the app** at the bottom of the page.

**iPhone or iPad (use Safari)**
1. Open the school link.
2. Tap the **Share** button.
3. Tap **Add to Home Screen**, then **Add**.

**Android (Chrome)**
1. Open the school link.
2. Tap **Install now** in the pop-up if you see it, or the browser menu ⋮ → **Install app** (or **Add to Home screen**) → **Install**.

Open the app once while online so it can save itself for offline use.

### 2. Sign in with your Student Code

Your Student Code is made of three parts, written together with no spaces:

| Part | What it is | Example |
|---|---|---|
| Class number | Your number in the class list, 2 digits | `11` |
| Section | Your section code | `ASSH` |
| Last name | Your last name, letters only | `LASTNAME` |

Example: **`11ASSHLASTNAME`**

- Capital or small letters both work. Spaces and dashes are ignored.
- Last names with spaces or accents are written plainly: *Dela Cruz* → `DELACRUZ`, *Peña* → `PENA`.
- If the app says **"Code not found"**, check your class number, section and spelling, then ask your teacher.

Type the code and tap **Continue**. **Never share your Student Code** with classmates. If you want a name on the leaderboard, type a **nickname** (optional) instead. To let another learner use the same device, tap **Switch learner**.

### 3. Pick your term and a lesson

Tap **Lessons**, choose your **term** (First, Second or Third). Only that term's lessons are shown, and **My progress** follows the same term. Then tap a week. Each lesson page has:

- **Practice** – a new problem every time. Type your answer and tap **Check**. Tap the hint button to see the worked solution.
- **Quick reference** – the key formulas for the topic.
- **View Notes** – slides, PDF handouts and videos your teacher uploaded (needs internet).
- **Check-up** – a 5-question quiz for the lesson.

### 4. Packet or Full: which one is my class using?

Your teacher chooses a **lesson type** for your class. You will see it as a small tag (for example *Packet · about 20–30 min*) on each lesson.

| | **Packet** (default) | **Full** |
|---|---|---|
| Time | about 20–30 minutes | about 50–60 minutes |
| Practice | unlimited typed problems | typed problems **plus** a set of **5 multiple-choice** items |
| Check-up | 5 typed items | **10 items**: 5 typed + 5 multiple choice |

### 5. Practice

- A **progress bar** stays at the bottom of the screen with the lesson code (for example **T3W1**) and how far you have come.
- You get instant feedback with a small celebration: **Correct!**, **Great!** (3 in a row), **Try again** (first miss) or **Incorrect** (second miss, or a wrong multiple-choice answer). Reaching a new level or a high check-up score earns **Top stars!**

- Practice is **unlimited** and nothing is sent to your teacher.
- Every typed item has an **Answer format** note under the question. It tells you whether to give a whole number or round off to 2 decimal places, and which unit the answer is in. Type the **number only**; do not type the unit.
- **Full type:** the *Show solution* button appears only after you have tried an answer. In the **Multiple-choice practice** set, tap a choice to lock it in. The correct answer and the solution appear only after you choose. Tap **New set of 5** for more.
- Numbers are checked with a small tolerance, so rounding slightly differently is fine. For True/False items, pick from the list.
- Each correct answer earns **10 XP**, plus a bonus when you get 3 or more in a row.

### 6. The check-up

- Answer **all items** (5 in Packet, 10 in Full; for multiple choice, tap your choice), then tap **Submit**.
- You can submit **only once** per lesson on your device, so review first.
- Each correct typed item earns **20 XP** and each correct multiple-choice item earns **10 XP**.
- Your score is saved on your device and sent to your teacher when you are online. If you are offline, it waits and sends later.

### 7. Tests (Full type only)

If your class is on the **Full** type you will see a **Tests** tab. Your teacher opens the tests when it is time:

- **Diagnostic Test:** 50–60 multiple-choice items on the skills you need for the term. After you submit you see which skills to review first and the full answers.
- **Term Exam:** 60 multiple-choice items. After you submit you see your score and your results by skill.

Tap a choice for each item, use **Next page** and **Previous**, and **Save and exit** if you must stop (your answers are kept). You can submit each test **once**.

### 8. My progress, XP and the leaderboard

- **My progress** shows your percentage for each lesson and your check-up scores.
- Your **level** goes up every 100 XP: Rookie → Solver → Analyst → Strategist → Master.
- On **Home**, set a **nickname** (3–14 letters, numbers or spaces). Do **not** use your real name. The **Leaderboard** shows nicknames and XP only.

### 9. Learner FAQ

| Question | Answer |
|---|---|
| Does it need internet? | Practice and check-ups work offline. Videos, slides and syncing need internet. |
| I cleared my browser data. Is my progress gone? | Progress is stored on your device, so yes, clearing site data removes it. Ask your teacher about check-up scores that were already sent. |
| Can I submit the check-up again? | No. One submission per lesson, even if your teacher later changes the type. |
| Can I use a different phone? | Yes, sign in with your code, but progress does not move between devices. |
| Nickname is taken | Try another. Nicknames must be unique on the device. |

---

## Part 2 – Teachers

### 1. Open the Admin panel

1. Tap **Admin ▾** at the top right.
2. Enter **your own teacher code** and tap **Open**. Codes come from the teachers sheet kept by the owner. A wrong code, or a teacher marked inactive, is refused.
3. Tap **Lock** when you finish, especially on a shared device.

After unlocking you will see three tiles (**Students**, **Check-ups on this device**, **Waiting to send**) and four buttons:

| Button | What it does |
|---|---|
| **Sync lessons** | Downloads your questions, videos, slides and handouts from the Google Sheet (and Drive, if configured). |
| **Send results** | Uploads queued check-up results to your Drive folder. This also happens automatically when a learner submits online. |
| **Results CSV** | Downloads all check-up results found on this device. |
| **Class progress CSV** | Downloads every student with Student Code, section, mastery % and check-ups done. |

### 2. Upload class rosters (one per section)

**Prepare a CSV** with these columns (a header row is fine):

```
No.,Gender,Last Name,First Name
1,M,Dela Cruz,Juan
2,F,Santos,Maria Luz
```

A template is in `templates/roster_template.csv`.

- *No.* is the class number. If a file has no number column, rows are numbered in order.
- The old format `Gender, Last Name, First Name` also works.

**Upload**
1. Admin → **Class rosters**.
2. Type the **Section** (for example `ASSH`).
3. Choose the **Roster CSV**. The app confirms how many students were added.
4. Repeat for each section.

Uploading a section again **replaces only that section**. The **Remove** button next to a section deletes it from this device. The table lists every Student Code so you can give learners their codes.

**Make codes work on learners' phones**
The roster you upload lives in *your* browser. To let learners' own phones check their codes:
1. Click **Export roster.json**.
2. Upload `roster.json` to the main folder of your GitHub repository.
3. Learners' devices pick it up the next time they open the app online.

`roster.json` is public on your website. It contains only section, class number and last name (no first names or gender). Read the [Privacy Notice](../PRIVACY.md) before publishing it.

### 3. Choose Packet or Full for each class

Admin → **Lesson type**.

| Type | Meaning |
|---|---|
| **Packet** (default) | About 20–30 minutes. Typed practice and a 5-item check-up. |
| **Full** | About 50–60 minutes. Adds 5 multiple-choice practice items and 5 multiple-choice check-up items (10 in all). Practice answers appear only after the learner chooses. |

1. Set the **Default type for all classes**.
2. Under each section, pick **Packet**, **Full** or *Use the default*. (Sections come from the rosters you uploaded.)
3. Tick the **tests** you want open for each section (T1 to T3, Diagnostic or Exam).
4. Tap **Save and publish to learners**. The message *Published ✔* means learners will receive the change.

Learners get the new type the next time they open the app online. A check-up already submitted stays as it was submitted. One-time Apps Script setup is in the technical documentation.

### 4. Teacher accounts (superadmin only)

The owner opens **Admin → Teachers**. The list shows each teacher's name, role, sections and status (codes are never shown).

1. Type the teacher's **Name**, choose the **Role**, and optionally the **Sections** they may manage (for example `ASSH, ASSH`; empty means all).
2. Tap **Generate a code** (or type one of at least 8 characters) and tap **Add teacher**.
3. When you see *Added ✔*, give the code to the teacher. It is shown only once.

A teacher can manage rosters, lesson type and open tests for their own sections only. To switch a teacher off, set **Active** to `N` in the sheet, then tap **Refresh from the sheet**.

### 5. Add lessons and questions (Google Sheet)

1. Create a Google Sheet. Share it as **Anyone with the link – Viewer**.
2. **First tab – videos and files:** column A = lesson code (`T2W5` = Term 2, Week 5), columns B onward = YouTube, slide or PDF links.
3. **Tab named `Lessons` – questions:** one row per question, using the columns below (template: `templates/MVTS_Lessons_Sheet_Template.csv`).

| Column | Content |
|---|---|
| Code | `T2W5` |
| Lesson title | Only on the first row of a lesson |
| Intro | Short note, first row of a lesson |
| Question | The question text |
| Answer | A number or `True` / `False` / short text |
| Unit (optional) | `m²`, `₱`, … |
| Worked solution (optional) | Shown after the learner checks |
| Instructions (optional) | Your own answer-format note, for example *Round off to the nearest tenth. Unit: kg.* If blank, the app writes one automatically from the answer and unit. |

4. Admin → **Settings**, paste the **Sheet ID** (the long text between `/d/` and `/edit` in the sheet's address).
5. Tap **Sync lessons**. Learners receive the update automatically the next time they are online.

Tip: a code like `T2W4` is matched to the nearest lesson at or before that week (for example Weeks 3–4 share one lesson).

### 6. Multiple-choice question bank (for Full)

Add a tab named **Bank** to the same Google Sheet. One row per item with the columns *Code, Kind, Question, A, B, C, D, Answer, Solution, Skill, Level*. Kinds: `PR` practice, `CK` check-up, `DX` diagnostic, `EX` term exam. Use a code like `T2W7` for a lesson, or `T2` for whole-term items. The Term 2 sample is ready to paste: `templates/Bank_Term2_Sample.csv`. The typed lesson items from your worksheet are in `templates/Lessons_Term2_W7-W10_Sample.csv` (paste into the `Lessons` tab). Learners receive new items the next time they are online.

### 7. Attach slides, PDFs and videos

- Easiest: put the links in the first tab of the Google Sheet, then **Sync lessons**.
- Or use Admin → **Videos, slides and PDFs**: pick the lesson, the type, paste the link and tap **Add link**. Links added here stay on this device; use **Export links.json** and upload it to your Drive folder to share them.

### 8. Collect results

Check-up results go to the Google Drive folder you set up, one file per submission. See the technical documentation for the one-time Apps Script setup. In the app:

- **Check-up results** shows submissions on *this* device and whether each was sent.
- Results from learners' own phones arrive in the Drive folder. Each result shows the score, total (5 or 10) and the type (Packet or Full).

### 9. A simple weekly routine

1. Sync lessons on Monday.
2. Announce the week's lesson and check-up.
3. Download **Class progress CSV** on Friday and record it in your class record.
4. Keep the Drive folder tidy (move old result files into a subfolder each term).

### 10. Teacher FAQ

| Question | Answer |
|---|---|
| A learner forgot their code | Open **Class rosters** and read it from the table. |
| A learner is not in the roster | Add them to the CSV and re-upload that section, then re-export `roster.json`. |
| A learner needs to retake a check-up | The lock is on their device. Ask them to clear the site's data (they will also lose practice progress), then remove the old result file in Drive if needed. |
| "Sync lessons" says not reachable | Make sure the Sheet is shared as *Anyone with the link – Viewer* and the Sheet ID is correct. |
| A teacher cannot sign in | Check the teachers sheet is shared *Anyone with the link – Viewer*, their row is Active, and the code matches (or its hash). |
| I changed the lesson type but learners still see the old one | Check that you saw *Published ✔*. Learners must open the app online once. If it says *Saved on this device only*, check the Publish key and re-deploy the Apps Script as a **New version**. |
| I changed settings but another device did not update | Settings are saved per device. Change the defaults in `index.html` to change them for everyone. |
