#MATH@111 EXP^2

**Grade 11 General Mathematics Lab** · for any school whose teachers hold a teacher code
Sir Neljohn #techieTeacher explainexplore · *Explain Explore with Mr. John*

A free, installable web app for Grade 11 General Mathematics. Learners practise unlimited, freshly generated problems for every week of the DepEd Budget of Work, take a once-per-lesson check-up, earn XP and join a nickname-only leaderboard. Teachers manage rosters, lessons, videos and results from a simple Admin panel.

It runs in any modern browser, installs like an app on **iPhone, iPad and Android**, and works **offline** after the first visit.

Header title in the app: **EXPLAINEXPLORE learning aid | General Mathematics for Grade 11 SSHS**.

---

## Features

| For learners | For teachers |
|---|---|
| Sign in with a **Student Code** (e.g. `11ASSHLASTNAME`) | Upload **one roster CSV per section** |
| Unlimited practice problems, generated fresh each time | Sync lessons, questions and videos from a **Google Sheet** |
| Quick-reference formulas and worked solutions | Results are sent automatically to a **Google Drive** folder |
| Weekly check-up, one attempt per lesson: **Packet** (5 items, about 20–30 min) or **Full** (10 items incl. 5 multiple choice, about 50–60 min); Full also has a **Diagnostic Test** and a **Term Exam** | Choose **Packet or Full for each class** and publish it to learners |
| Clear **answer-format notes** (rounding, decimal places, units) on typed items | Download **results** and **class progress** as CSV |
| XP, levels and a nickname-only leaderboard with **Top stars**, animated rewards and a progress bar (for example T3W1) | Attach slides, PDFs and videos to each lesson |
| Slides, handouts and videos under *View Notes* | Everything stays under your control – no accounts or servers to maintain |
| Works offline; installs to the Home Screen, with an illustrated intro guide on phones and tablets | |

## Quick start

**Learners:** open the school link → type your Student Code → *Continue* → pick a lesson. See the [User Guide](docs/USER_GUIDE.md).

**Teachers:** open the app → **Admin ▾** → enter your teacher code → upload rosters → *Sync lessons*. The owner (superadmin) adds teachers in **Admin → Teachers**. See the [User Guide](docs/USER_GUIDE.md#part-2--teachers).

## Repository contents

```
index.html                  The whole app (HTML + CSS + JavaScript)
manifest.webmanifest        Install settings (name, icons, colours)
sw.js                       Offline support (service worker; NOT for Apps Script)
apps-script/Code.gs         The Google Apps Script (paste into script.google.com only)
logo.png                    Logo shown on the learner screen
icons/                      App icons for iOS, iPad and Android
privacy.html  terms.html    In-app Privacy Notice and Terms (from the .md files)
roster.json                 (optional) exported roster so learners' phones can check codes
templates/                  CSV templates for colleagues (links, lessons, bank), Term 2 samples, roster, and README_TEMPLATES.md
docs/SETUP_GUIDE.md         Step-by-step setup (start here)
docs/USER_GUIDE.md          Guide for learners and teachers
docs/DOCUMENTATION.md       Technical documentation and maintenance
docs/CONTENT_NOTES.md       Notes on the imported Term 2 materials (corrections to check)
PRIVACY.md  TERMS.md        Data Privacy Notice and Terms and Conditions
```

## Publishing in short

1. Put the files above in a GitHub repository (files at the top level, not inside a folder).
2. In Cloudflare: **Workers & Pages → Create → Pages → Connect to Git**, choose the repo, leave *Build command* empty, output directory `/`.
3. Add your domain under **Custom domains**.
4. Every commit to GitHub re-publishes the site automatically.

Full steps, configuration and troubleshooting are in [docs/DOCUMENTATION.md](docs/DOCUMENTATION.md).

## Documentation

- [Setup Guide](docs/SETUP_GUIDE.md) – step by step: GitHub, Cloudflare, Google Sheet, Apps Script, first sign-in
- [User Guide](docs/USER_GUIDE.md) – learners and teachers
- [Technical Documentation](docs/DOCUMENTATION.md) – architecture, setup, data formats, deployment, maintenance
- [Data Privacy Notice](PRIVACY.md)
- [Terms and Conditions](TERMS.md)

## Important notes

- Teacher accounts are built into the app as hashed codes (a private Teachers sheet is planned for next school year). Use long codes and change them each year. Course files are for teachers only. Test and exam answers sit in the question bank, so supervise the Term Exam (see *Known limitations* in the technical documentation).
- Learner data is minimal and kept mostly on the learner's own device. Read the [Privacy Notice](PRIVACY.md) before using the app with learners.
- Replace every `[bracketed placeholder]` in `PRIVACY.md` and `TERMS.md` (contacts, retention period), then regenerate `privacy.html` and `terms.html` or edit them to match.

## Credits and rights

Competencies follow the DepEd Grade 11 General Mathematics Budget of Work. DepEd and school marks belong to their owners.
© 2026 Sir Neljohn #techieTeacher explainexplore. All rights reserved unless stated otherwise.
