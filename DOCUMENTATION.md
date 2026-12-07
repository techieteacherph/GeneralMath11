# Technical Documentation – MVTS@11 EXP^2

Version: 2026 (Student Code + multi-section rosters + installable app)
Audience: the teacher/administrator and anyone maintaining the site.

---

## 1. Overview

A single-page web app written in plain HTML, CSS and JavaScript. There is **no build step, no database and no server code of its own**. Everything is stored in the learner's browser, and optional teacher data comes from Google Sheets/Drive.

```
 Learner phone / tablet (browser or installed app)
   │  loads files
   ▼
 Cloudflare Pages  ◄── auto-deploys ──  GitHub repository
   (hosts index.html, icons, sw.js, roster.json …)

 Learner device ──read──►  Google Sheet   (lessons, questions, video links)
 Learner device ──read──►  Google Drive   (optional: lesson packs, links.json, leaderboard.json)
 Learner device ──POST──►  Google Apps Script web app ──writes──► Google Drive folder (results)
 Learner device ──embed─►  YouTube (youtube-nocookie.com), only when "Watch here" is tapped
```

## 2. Files

| File | Purpose |
|---|---|
| `index.html` | The entire app, including styles, scripts and the two header logos. |
| `manifest.webmanifest` | Makes the site installable: name, icons, colours, standalone display. |
| `sw.js` | Service worker: caches the app for offline use (network first, cache as fallback). |
| `logo.png` | Logo on the learner sign-in screen (falls back to `icons/logo.png`). |
| `icons/` | `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` (Android), `apple-touch-icon.png` (iOS/iPad), `favicon-32.png`, `logo.png`. |
| `roster.json` | Optional public roster export (section, number, last name, code). |
| `privacy.html`, `terms.html` | In-app versions of `PRIVACY.md` and `TERMS.md`. |
| `templates/` | CSV templates for the lessons sheet and class roster. |

Keep `index.html`, `manifest.webmanifest`, `sw.js` and `logo.png` in the **same folder** (the repository root).

## 3. Deployment (GitHub → Cloudflare Pages → your domain)

Cloudflare's menu names change occasionally; the steps below show the usual path.

1. **GitHub:** create a repository and upload all files from section 2 at the top level.
2. **Cloudflare:** *Workers & Pages → Create → Pages → Connect to Git*. Authorize GitHub and select the repository. Production branch `main`, **Build command: empty**, **Build output directory: `/`**. Save and deploy. A test address such as `yourproject.pages.dev` is created.
3. **Domain:** open the project → *Custom domains → Set up a custom domain*. A subdomain such as `math.<your-domain>` is recommended. Because the domain is on Cloudflare, DNS and the HTTPS certificate are set up for you. Wait until the status shows **Active**.
4. **Update:** edit or upload files on GitHub and commit. Cloudflare redeploys within about a minute.
5. **Roll back:** in Cloudflare open the project's *Deployments*, choose an earlier deployment and roll back. Or revert the commit on GitHub.

HTTPS is required for installing the app and for offline mode. It does not work when `index.html` is opened from a file or from Drive.

## 4. Configuration

Settings live in the `cfg` object near the top of the script in `index.html` and can be overridden per device in **Admin → Settings** (saved in that browser only).

| Key | Meaning | Default |
|---|---|---|
| `sheet` | Google Sheet ID for video links (first tab) and lessons | MVTS sheet |
| `lsheet` | Separate lessons sheet ID (blank = same as `sheet`) | blank |
| `ltab` | Name of the questions tab | `Lessons` |
| `sec` | Section label shown on the sign-in screen | `Grade 11 – ASSH` |
| `folder` | Drive folder where results are written | set in file |
| `lib` | Drive folder with course files | set in file |
| `key` | Google API key (only needed to list Drive files) | blank |
| `hook` | Apps Script web-app URL that receives results | deployed `/exec` URL |
| `btab` | Question bank tab name in the lessons sheet | `Bank` |

To change a default for **everyone**, edit the line starting `const cfg=Object.assign({…` in `index.html`, then commit.

## 5. Student Codes and rosters

**Format:** `NN` + `SECTION` + `LASTNAME`, for example `11ASSHLASTNAME`.

- `NN` is the class number from the roster (zero-padded to 2 digits).
- `SECTION` is typed by the teacher when uploading (uppercase letters/digits only).
- `LASTNAME` is uppercased with accents removed and everything except letters and digits dropped (*Peña* → `PENA`, *Dela Cruz* → `DELACRUZ`).
- When a learner types a code, the app uppercases it and removes spaces and symbols. A one-digit number (`1ASSH…`) is also accepted.

**CSV import** accepts:
- `No., Gender, Last Name, First Name` with or without a header (the first header may also read `Column1`),
- `No., Last Name, First Name`,
- the older `Gender, Last Name, First Name` (numbered by row order).

**Multiple sections:** each upload is tagged with the section typed on the screen and **replaces only that section**. Rosters are stored in the browser (`mvts11_roster`).

**Public roster (`roster.json`):** *Admin → Class rosters → Export roster.json*. Each entry is `{"no":1,"sec":"ASSH","ln":"Dela Cruz","code":"11ASSHLASTNAME"}`. First names and gender are never exported. The app loads this file when it starts and adds codes it does not already have. If no roster is available on a device at all, the typed code is accepted without checking.

## 6. Lessons, questions and files

### 6.1 Lesson list
The 29 lessons of the Budget of Work updated April 17, 2026 (three terms) are built into `index.html` in the array `L`. Each entry holds term, week, domain, title, a topic key for the practice generator and the learning competencies. Lessons are identified as `term-week` (for example `2-5`).

### 6.2 Google Sheet
- **First tab** (links): column A starts with a code matching `T[1-3]W<number>`; every `http(s)` link in the other columns is read. If the sheet has a **header row**, the column heading decides the type (a heading with *slide* = slides, *pdf* or *handout* = PDF, *video* or *youtube* = video); columns headed lesson, domain, teacher, status or notes are ignored. Without headings the app guesses by link (YouTube = video, `.pptx` or Google Slides = slides, `.pdf` = PDF, anything else = video). Template: `templates/Links_Slides_PDF_YouTube_TEMPLATE.csv`; see `templates/README_TEMPLATES.md`.
- **`Lessons` tab** (questions): `Code, Lesson title, Intro, Question, Answer, Unit (optional), Worked solution (optional)`. One row per question. Title and intro are read from the first row of each lesson. A number-looking answer (including `₱`, commas, `%`) is treated as numeric; other answers are compared as text (case-insensitive). `True`/`False` answers show a dropdown.
- A code matches the **latest lesson whose week is less than or equal** to the code's week.
- The sheet must be shared **Anyone with the link – Viewer**. It is read through Google's public CSV endpoint; no sign-in is used.

### 6.3 Drive files (optional)
Requires a Google API key with the Drive API enabled and the folders shared as *Anyone with the link – Viewer*.
- `T2W5.json` – extra lesson pack: `{"title":"…","intro":"…","items":[{"q":"…","a":42,"u":"m²","s":"worked solution"}],"video":"…","slides":"…","pdf":"…"}`
- `T2W5-slides.pptx`, `T2W5-handout.pdf` – appear under **View Notes**.
- `links.json` – exported from *Videos, slides and PDFs*.
- `leaderboard.json` – exported from *Settings → Export leaderboard.json* (nicknames and XP only).

### 6.5 Question bank (Bank tab) for multiple choice

Add a tab named **Bank** to the lessons sheet (same sheet as `Lessons`). One row per multiple-choice item. A ready sample for Term 2 is in `templates/Bank_Term2_Sample.csv` (140 items).

| Column | Content |
|---|---|
| Code | `T2W7` for a lesson, or `T2` for a whole-term item |
| Kind | `PR` practice pool, `CK` check-up pool, `DX` diagnostic test, `EX` term exam |
| Question | The question; new lines are kept |
| A, B, C, D | The four choices (no letters in front) |
| Answer | `A`, `B`, `C` or `D` |
| Solution (optional) | Shown after the learner answers; if blank the app shows the correct choice |
| Skill (optional) | Used for the "skills to review" report |
| Level (optional) | For your own use |

How the app uses it (Full type only):
- **Multiple-choice practice:** 5 items from the lesson's `PR` rows (then `CK` rows, then auto-generated items to fill 5).
- **Multiple-choice check-up:** 5 items from the lesson's `CK` rows (then `PR`, then auto-generated).
- **Diagnostic Test:** `DX` rows for the term. With 50 to 60 rows all are used (up to 60). With fewer, auto-generated items from the prerequisite lessons fill it to 50.
- **Term Exam:** 60 `EX` rows for the term (more than 60: a random 60 per learner; fewer: filled with auto-generated items).
- A week code matches the lesson that starts at or before that week (for example `T2W4` belongs to the *Weeks 3–4* lesson).
- Choices are shuffled for each learner, except items whose choices say "all of the above", "both A and B" and similar.
- Auto-generated prerequisite items: Term 1 uses Term 1 weeks 1 to 5; Term 2 uses all of Term 1; Term 3 uses Term 1 weeks 2 to 5 and Term 2 weeks 2, 7, 8, 9 and 10.

### 6.4a Content Collaborators page

A `Collaborators` tab in the lessons sheet (`templates/Collaborators_TEMPLATE.csv`) fills the acknowledgement page. Columns are matched by heading (*photo*, *name*, *school*, *position*, *contrib*). The tab needs a header with a name column and a contributions column; otherwise it is ignored. Up to 24 collaborators are shown; fewer than 5 are filled up with placeholder cards. Drive photo links are converted to thumbnails automatically. The page has a certification statement from the App Admin and a print button. It is reached from the footer link *Content Collaborators* and from the bottom of the Leaderboard, and it does not need a sign-in.

### 6.4 Answer checking
Numeric answers are accepted within ±0.2 % (minimum tolerance 0.02). Text answers must match ignoring case.

## 7. Lesson types: Packet and Full (Version 2)

| | Packet (A, default) | Full (B) |
|---|---|---|
| Planned time | about 20–30 minutes | about 50–60 minutes |
| Practice | typed problems, unlimited | typed problems + **5 multiple-choice** items per set (*New set of 5* for more) |
| Check-up | 5 typed items | 5 typed + 5 multiple-choice = **10 items** |
| Showing answers | *Show solution* available at any time | *Show solution* appears only after an attempt; multiple-choice answers and solutions appear only after the learner chooses (the choice is then locked) |

**Which type applies.** The type is chosen per section. The app looks up the learner's section (from the Student Code) in the published settings; if the section has no entry it uses the default; if nothing is published the default is Packet.

**Publishing the setting.** *Admin → Lesson type → Save and publish to learners* sends `{type:'modes', key, modes}` to the Apps Script web app, which keeps it in Script Properties. Learner devices read it with `GET <web-app-url>?action=modes` when the app starts and when the device comes back online, and keep a saved copy for offline use. After publishing, the app reads the setting back and shows **Published ✔** only if the stored value matches.

**Check-up rules.** A check-up uses the type that was active when the learner opened it. Each submission stores `mode` (A or B) and `total` (5 or 10); an old submission keeps its own type even if the setting changes later.

**Multiple-choice generation.** Each multiple-choice item is made from the same problem generators as the typed items. For numeric answers the app builds three plausible wrong choices (for example double, half, 10 % more or less, off by one or ten, wrong sign), removes duplicates, then shuffles the four choices. True/False items give two choices. Choices are generated from a seed, so the same check-up looks the same when it is reviewed.

**Answer-format instructions.** Every typed item (in both types) shows an *Answer format* note: whole number or **round off to 2 decimal places**, the **unit** in words (for example *pesos (₱)*, *square meters (m²)*), and *type the number only*. True/False items say *Choose True or False*. In the lessons sheet, an optional 8th column **Instructions** replaces the automatic note for that question.

## 7.2 Diagnostic Test and Term Exam (Full type)

- A **Tests** tab appears for learners whose section is set to **Full**. It follows the selected term.
- The teacher **opens** each test per section under *Admin → Lesson type* (checkboxes *T1 Diagnostic … T3 Exam*). A closed test shows "Not open yet".
- Tests are multiple choice, 10 items per page, one attempt. Answers are saved on the device as the learner goes, so a refresh does not lose them. Unanswered items count as wrong after a warning.
- Scoring: 1 point per item. XP: 2 per correct Diagnostic item, 3 per correct Term Exam item.
- After submitting, the **Diagnostic** shows a *Skills to review first* report and the full answer review. The **Term Exam** shows the score and a skills breakdown only; share the answer review yourself.
- A result file is sent to the results folder with `week` = `T2-DX` or `T2-EX` and `mode` = `B`.

## 7.1 Scoring and progress

| Item | Rule |
|---|---|
| Practice problems | Random each time. +10 XP per correct answer, +5 bonus at a streak of 3 or more. In Full, each correct multiple-choice practice item gives +10 XP and counts toward lesson progress. |
| Lesson progress | `min(100, correct practice answers × 20) %`. |
| Mastery % | Average lesson progress across all lessons. |
| Check-up | 5 items (Packet) or 10 items (Full), one submission per lesson per device. +20 XP per correct typed item, +10 XP per correct multiple-choice item. |
| Level | `floor(XP / 100) + 1`, titles Rookie, Solver, Analyst, Strategist, Master. |
| Nickname | 3–14 letters, numbers, spaces, `.` `-` `_`; unique on the device. |
| Leaderboard | Top 10 nicknames by XP, from this device plus `leaderboard.json`. |

## 7.3 Teacher accounts

**Built-in accounts (current).** `index.html` and the Apps Script each carry the same list `BUILTIN`: the SHA-256 hash of each teacher code, a display name and a role (`superadmin` or `teacher`). The superadmin sees everything (including *Teachers* and *Settings*); teachers get class rosters, results, lesson type, open tests and links, for all sections.

- **Sign-in** is checked inside the app, so it works offline. The typed code is hashed on the device and compared with `BUILTIN`.
- **Publishing** lesson types and open tests, and loading the teacher list, send only the hash to the Apps Script (`?action=login&h=…`, `POST {type:'modes',h,…}`), which checks it against its own copy of `BUILTIN`. The code itself is never sent.
- After 15 wrong attempts the script locks sign-in for 10 minutes.
- **Changing accounts** means editing `BUILTIN` in both files. Ask the owner; the hash of a code is its SHA-256 in lowercase hex.

**Optional Teachers sheet (planned for next school year).** Set `TEACHERS_SHEET_ID` in the script to a **private** spreadsheet (tab `Teachers`, header `name | code | role | sections | active`). The script reads it as the owner, so it must **never** be shared or published. Rows there are checked after the built-in list and can limit a teacher to certain sections. A header row is required and codes may be plain or hashed.

**Limits.** The hashes are readable in the page source; short or patterned codes can be guessed offline. Use long codes and change them each school year.

**Course files folder.** The Drive folder in `cfg.lib` is for teachers. The Course files panel and the Drive file lists inside *View Notes* show only while a teacher is signed in. Learners get content from the sheet (links in the first tab, the `Lessons` and `Bank` tabs).

## 8. Receiving results in Google Drive (Apps Script)

One-time setup:

1. Follow **`docs/SETUP_GUIDE.md`, Part 5** to create the project. The full script is in `apps-script/Code.gs` and is also shown in *Admin → Settings → Apps Script code*. Set `FOLDER_ID` (results folder). Leave `TEACHERS_SHEET_ID` blank until you add a private teachers sheet.
2. Deploy as **Web app**: *Execute as* **Me**, *Who has access* **Anyone**. Copy the `/exec` URL into the `hook:` value of `index.html`.
3. After any edit: **Deploy → Manage deployments → Edit → New version**.

What the script answers:

| Request | Who | Result |
|---|---|---|
| `GET ?action=modes` | anyone | Lesson types and open tests (not sensitive) |
| `GET ?action=status` | anyone | How many built-in teachers there are and whether the optional teachers sheet is in use (no names or codes). Used by the **Test connection** button |
| `GET ?action=login&h=HASH` | a teacher | name, role, sections |
| `GET ?action=teachers&h=HASH` | superadmin | list of teachers (names, roles, sections, status; no codes) |
| `POST {type:'modes',h,…}` | a teacher | updates lesson types and open tests for their sections |
| `POST {type:'teacher',h,…}` | superadmin | adds a teacher row to the optional teachers sheet (answers `no sheet` while none is set) |
| `POST` result record | learner device | saves a result file in the Drive folder |

Older scripts keep saving results but cannot publish lesson types or sign teachers in until replaced.

**Record sent for each check-up**

```json
{"nick":"MathWiz","xp":340,"key":"11ASSHLASTNAME","name":"Juan Dela Cruz","sec":"ASSH",
 "week":"2-5","title":"Second Term Week 5: Length, area and perimeter of residential spaces",
 "score":8,"total":10,"mode":"B","at":"2026-11-26T08:15:00.000Z","sent":0}
```

The learner's individual answers and multiple-choice picks are **not** sent. Results wait in a queue on the device when offline and are sent later.

## 9. Installable app and offline use

- `manifest.webmanifest` defines the name *MVTS@11 EXP^2* (short name *MVTS@11 EXP^2*), standalone display, any orientation and the icons. The maskable icon has extra margin so Android can crop it into a circle or rounded square.
- `index.html` contains the iOS tags (`apple-mobile-web-app-*`, `apple-touch-icon`) and `viewport-fit=cover` with safe-area padding for notches and landscape.
- `sw.js` caches the core files when installed. For every same-site request it **tries the network first and falls back to the cache**, so new deployments reach users on their next online visit. It never touches requests to Google or YouTube.
- **Intro install guide:** on touch devices (phones and tablets) that have not installed the app, a pop-up shows a 4-step illustrated guide with tabs for *iPhone / iPad* and *Android* (it opens on the tab for the device in use). Buttons: **Got it** (hides it for this visit), **Don't show again** (hides it for good on that device) and, on Android when the browser allows it, **Install now**. It never appears inside the installed app, and learners can reopen it from **How to install the app** in the footer. It also warns learners who opened the link inside Facebook or Messenger to open it in Safari or Chrome first. The code is the block `Install guide` at the end of the script in `index.html`.
- To force every device to refresh the cache after a big change, change the `V` value at the top of `sw.js` (for example `mvts-g11-v3`) and commit.

## 10. Data stored on the device

All keys are in the browser's `localStorage` and start with `mvts11_`:

| Key | Content |
|---|---|
| `prof` | Signed-in learner: name, section, Student Code |
| `prog` | Practice results per lesson |
| `locks` | Submitted check-ups (answers, score, time) |
| `recs` | Check-up result records and whether each was sent |
| `xp`, `nicks`, `board` | XP, nicknames, imported leaderboard |
| `modes` | Lesson types (default and per section) received from the web app, or set on the teacher's device |
| `bank`, `tlocks`, `tprog`, `term` | Question bank, submitted tests, test in progress, last teachers list, selected term |
| `roster` | Rosters uploaded or loaded on this device |
| `cfg` | Settings changed on this device |
| `sp`, `sv`, `packs`, `files`, `vids`, `rvids`, `assign`, `chk`, `sync` | Synced lessons, links and lists |

Clearing the site's data in the browser removes all of this.

## 11. Known limitations

1. **Test and exam answers can be found by a determined learner.** The question bank is read by the browser, so the answer column can be seen by anyone who opens the sheet or the browser tools. Use the Term Exam under supervision, keep the Bank tab unshared until the exam period if you can, and treat scores as a classroom tool. A server-graded exam is possible as an upgrade.
2. **Anyone can post to the Apps Script URL.** It is deployed with access "Anyone" and the URL is in the page, so a person could send fake results. Treat result files as records to review, not as tamper-proof grades.
3. **"Sent" is not confirmation.** Results are posted without reading a reply, so the app marks them sent when the request goes out. Check the Drive folder for the actual files.
4. **Check-up lock is per device.** Clearing site data or using another device allows another attempt.
5. **Progress and rosters are per device.** They do not follow a learner to another phone. Only check-up results (sent to Drive) are shared with the teacher.
6. **The leaderboard is local** plus whatever `leaderboard.json` you export.
7. **Lesson types are readable by anyone** who has the web-app URL (they are only a default and a list of sections). Only someone with the publish key can change them.
8. **A public `roster.json`** reveals section, class numbers and last names to anyone who knows the address.
9. **Browsers may delete stored data** on devices that are low on storage or unused for a long time (especially Safari).

Possible improvements: hash the codes in `roster.json`, protect the Apps Script with a shared secret, move results to a Google Sheet with duplicate detection, and add a server-side teacher login.

## 12. Troubleshooting

| Problem | Likely cause and fix |
|---|---|
| Logo shows only the alt text | `logo.png` is not in the repository root. Upload it there (or in `icons/`). Reload twice to refresh the cache. |
| Old version still appears | Reload twice, or change `V` in `sw.js` and commit. |
| No *Install now* button on Android | The page must be on https and not already installed. Use the browser menu → Install app. |
| iPhone has no Install button | Use Safari → Share → Add to Home Screen (Chrome on iOS cannot install). |
| "Code not found" | Roster not loaded on that device. Export `roster.json` to GitHub, or check the spelling and section. |
| Roster upload says "Type the section first" | Fill in the Section box before choosing the file. |
| "No students found" | Check the CSV columns (No., Gender, Last Name, First Name) and that it is saved as CSV. |
| Sync lessons: "not reachable" | Sheet not shared as *Anyone with the link – Viewer*, wrong Sheet ID, or the `Lessons` tab name differs. |
| Lesson type or teacher will not publish | Your code is not on the teachers list (or Active = N), the Apps Script is an older version, or it was edited without **New version**. *Saved on this device only* means the web app did not accept it. |
| Opening the `/exec` link shows *ReferenceError: self is not defined* | The app's `sw.js` was pasted into Apps Script. Use `apps-script/Code.gs`, then deploy a **New version**. |
| Teacher sign-in says it could not reach the web app | The `hook:` address in the app is old, or the script is not deployed for *Anyone*. |
| Teacher sign-in says the code is not recognized | Wrong code, `active` = N, or `TEACHERS_SHEET_ID` in the script is not the private teachers sheet with a header row. |
| Tests tab missing | The learner's section is not set to Full, or the app has not been online since you published. |
| Test says Not open yet | Tick it for that section under *Lesson type* and publish. |
| Results stay "queued" | Device offline, or the Results web-app URL is missing or wrong. |
| No files appear in Drive | Apps Script not deployed as *Web app / Anyone*, wrong folder ID in the script, or the script was edited without publishing a **New version**. |
| Videos do not play | Needs internet. The video must allow embedding. |

## 12.1 Before you go live (checklist)

- [ ] Create the **private** teachers sheet with your own row as superadmin, and put its ID in the script.
- [ ] Set your real section label and the Sheet/Drive IDs.
- [ ] Deploy the new Apps Script and test one check-up end to end.
- [ ] Upload the Bank tab (see `templates/Bank_Term2_Sample.csv`) and open the tests you want per section.
- [ ] Choose Packet or Full for each section and confirm **Published ✔**.
- [ ] Replace placeholders in `PRIVACY.md` and `TERMS.md`; have the school's Data Protection Officer review them; update `privacy.html` and `terms.html` to match.
- [ ] Get parent/guardian consent as required by your school.
- [ ] Decide whether to publish `roster.json`.
- [ ] Test installing on one iPhone/iPad and one Android device.

## 13. Maintenance

- **Each term:** review the Sheet, remove old result files from Drive, update the section label and rosters.
- **Each school year:** replace rosters, delete the previous year's results according to the retention period in the Privacy Notice, review the access code.
- **Backups:** keep the GitHub repository (it is your backup of the app) and the Drive results folder. Download *Class progress CSV* regularly.

## 14. Changelog

| Version | Notes |
|---|---|
| ver00 | Original single-file app with name selection and a long admin form. |
| Version 3.2 | Lessons updated to the **Budget of Work of April 17, 2026**: Term 1 Week 1 now covers wages **and** percentage change and Week 2 salaries, wages, benefits and deductions; Term 3 Weeks 6, 9 and 10 are now separate lessons (testing hypotheses on means; logical operations and conditional propositions; tautologies, contradictions and truth values). The school name was removed from the app and documents. |
| Version 3.1 | Header now shows the EXPLAINEXPLORE logo and the title *EXPLAINEXPLORE learning aid \| General Mathematics for Grade 11 SSHS*; the school and DepEd logos were removed; the Budget of Work statement is a small subheader; new **Content Collaborators** acknowledgement page (5 placeholders, `Collaborators` tab). |
| Version 3 | Renamed **MVTS@11 EXP^2** (owner shown as the techieTeacher name); sample code `11ASSHLASTNAME`; optional nickname on sign-in; animated rewards (Correct, Great, Try again, Incorrect, Top stars) and screen transitions; sticky progress bar with the lesson code (for example T3W1); learners see only their selected term in Lessons and My progress; question **Bank** tab; Full-type **Diagnostic Test** and **Term Exam**; teacher accounts from a Google Sheet with superadmin and teacher roles; Apps Script rewritten to verify teacher codes (no shared key). |
| Version 2 | **Lesson types:** Packet (default, 20–30 min) and Full (50–60 min, +5 multiple-choice practice items and +5 multiple-choice check-up items); type set per class and published through the Apps Script; answer-format instructions on typed items; answers revealed only after the learner chooses in Full practice; optional *Instructions* column in the lessons sheet. |
| 2026 update | Simplified Admin panel; Student Code sign-in; multiple section rosters and `roster.json`; Explain Explore logo; installable on iOS, iPad and Android with offline support; Privacy Notice and Terms. |
