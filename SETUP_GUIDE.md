# Setup Guide: make MVTS@11 EXP^2 work, step by step

Owner: Sir Neljohn #techieTeacher explainexplore
Time needed: about 60–90 minutes the first time. Do the parts **in order**.

You need three free accounts: **GitHub** (stores the files), **Cloudflare** (publishes the website on your domain) and **Google** (Sheets, Drive and Apps Script). Everything runs from your browser. No software to install.

```
Learner phone ──► your domain (Cloudflare) ◄── files from GitHub
        │
        ├──► Google Sheet  (lessons, videos, Bank, teachers list)
        └──► Apps Script web app ──► Google Drive folder (results)
```

---

## Part 1. Put the files on GitHub

1. Go to github.com and sign in. Click **+ → New repository**. Name it, for example, `mvts11-exp2`. Choose **Private** (Cloudflare can still publish it). Click **Create repository**.
2. On the new repository page click **uploading an existing file** (or **Add file → Upload files**).
3. Drag in **everything** from the folder I gave you, keeping this layout. Files must be at the top level, **not** inside an extra folder:

```
index.html             manifest.webmanifest    sw.js          logo.png
privacy.html           terms.html              README.md      PRIVACY.md    TERMS.md
icons/      (6 image files)
docs/       (USER_GUIDE.md, DOCUMENTATION.md, SETUP_GUIDE.md, CONTENT_NOTES.md)
templates/  (the CSV files)
```

4. Wait until every file shows in the list, then click **Commit changes**.
5. Check: the repository's first page lists `index.html`, `sw.js`, `manifest.webmanifest`, `logo.png` and the folders `icons`, `docs`, `templates`.

> Later updates: open a file, click the pencil, or **Add file → Upload files** to replace it. Every commit republishes the site.

---

## Part 2. Publish on Cloudflare with your domain

1. Go to dash.cloudflare.com. Open **Workers & Pages → Create → Pages → Connect to Git**.
2. Click **Connect GitHub**, allow access, choose your repository, click **Begin setup**.
3. Settings:
   - **Project name:** `mvts11` (any name)
   - **Production branch:** `main`
   - **Framework preset:** None
   - **Build command:** leave **empty**
   - **Build output directory:** `/` (or leave empty)
4. Click **Save and Deploy**. After about a minute you get a test link such as `mvts11.pages.dev`. Open it. You should see the sign-in screen.
5. Add your domain: open the project → **Custom domains → Set up a custom domain**. Type the address, for example `math.explainexplore.<your ending>`. A subdomain is best. Click **Continue** and **Activate domain**.
6. Wait until the status is **Active** (usually a few minutes). Open the address. The padlock (https) must show.

---

## Part 3. Google Sheet for lessons, videos and the question bank

The app reads this sheet directly. It must be shared so the app can read it.

1. Open your lessons Google Sheet (the one whose ID is in the app) or create a new one.
2. Click **Share → General access → Anyone with the link → Viewer → Done**.
3. Prepare the tabs:

| Tab name (exact) | Content |
|---|---|
| First tab (any name) | Video, slide and PDF links. Column A = lesson code like `T2W7`; columns B onward = links. |
| `Lessons` | Typed questions. Columns: Code, Lesson title, Intro, Question, Answer, Unit (optional), Worked solution (optional), Instructions (optional). |
| `Bank` | Multiple-choice items. Columns: Code, Kind, Question, A, B, C, D, Answer, Solution, Skill, Level. |

4. **Load the Term 2 samples.**
   1. In the sheet click **File → Import → Upload**, drag in `Lessons_Term2_W7-W10_Sample.csv`.
   2. **Import location:** *Insert new sheet(s)*. **Separator type:** *Detect automatically*. Click **Import data**.
   3. Rename the new tab to exactly **`Lessons`** (capital L, no spaces).
   4. Repeat with `Bank_Term2_Sample.csv` and rename the tab to exactly **`Bank`**.
5. **Check it works.** Replace `SHEETID` with your Sheet ID (the long text between `/d/` and `/edit` in the address) and open these in a browser. Each should show plain comma-separated text, not a sign-in page:
   - `https://docs.google.com/spreadsheets/d/SHEETID/gviz/tq?tqx=out:csv&sheet=Lessons`
   - `https://docs.google.com/spreadsheets/d/SHEETID/gviz/tq?tqx=out:csv&sheet=Bank`
6. **Tell the app which sheet to use.** Learners' phones use the sheet written inside `index.html`, not the one typed in Admin on your device. If your Sheet ID is different from the one already in the file:
   - On GitHub open `index.html`, click the pencil, press Ctrl+F and search `const cfg=`. Change the text after `sheet:'` to your Sheet ID (and `folder`, `hook` later, see Part 5). Click **Commit changes**.
   - Easier: send me the IDs and I will give you a ready-made `index.html`.

---

## Part 4. Teachers sheet (you are the superadmin)

1. Use a tab named exactly **`Teachers`**. It can be a tab inside your lessons sheet (do **not** make it the first tab, because the first tab holds the video links) or a separate sheet. The app's `tsheet` is the sheet ID and `ttab` is the tab name (`Teachers`).
2. Row 1 **must** be headers, including a **Code** column, a **Name** column and at least one of **Role**, **Sections** or **Active**. Recommended: `Name | Code | Role | Sections | Active`. Without this header row the app refuses the list (this stops the video or lessons tab from being mistaken for the teachers list).
3. Row 2 is **you**: your name, a long personal code (10+ characters), Role `superadmin`, Sections blank, Active `Y`.
4. Add other teachers later from the app (Part 7). Role is `teacher`; Sections such as `ASSH, ASSH4` limit what they can manage; Active `N` switches someone off.
5. **Share → Anyone with the link → Viewer** (the app must read it).
6. **Security note:** while codes are typed in plain text, anyone who has this sheet's link can read them. Once the app works, add teachers through **Admin → Teachers**, which stores a **hash** instead of the code, and replace your plain code with a hash by adding yourself the same way (then delete the old row).
7. Check (replace the ID with yours): `https://docs.google.com/spreadsheets/d/SHEETID/gviz/tq?tqx=out:csv&sheet=Teachers` must show your header row and your rows as text. If it shows your video links instead, the tab name is wrong.

---

## Part 5. Apps Script (receives results, publishes lesson types, adds teachers)

1. In Google Drive create a folder, for example **MVTS results**. Open it and copy the **folder ID** (the text after `/folders/` in the address).
2. Open script.google.com. Open your existing project (the one with the `/exec` link), or click **New project**.
3. Delete **all** existing code in the file `Code.gs`. Paste the contents of **`apps-script/Code.gs`** (or Admin → Settings → Apps Script code). Paste **only** this script: do **not** paste `sw.js` or `index.html` here. Check the top of the file reads `// MVTS@11 EXP^2 | Google Apps Script web app`. At the top set:
   - `FOLDER_ID` = your folder ID
   - `TEACHERS_SHEET_ID` = your teachers sheet ID
4. Click **Save**. In the toolbar choose the function **doGet** and click **Run**. A permission window opens: **Review permissions → choose your account → Advanced → Go to (project) (unsafe) → Allow**. (It is your own script. It asks for Drive and Sheets access.)
5. **Deploy:**
   - **New project:** **Deploy → New deployment → gear icon → Web app**. *Execute as:* **Me**. *Who has access:* **Anyone**. Click **Deploy** and copy the **Web app URL** (ends in `/exec`).
   - **Existing project:** **Deploy → Manage deployments → pencil (Edit) → Version: New version → Deploy**. The URL stays the same.
6. **Test:** open `YOUR-EXEC-URL?action=modes` in a browser. You should see `{"default":"A","sections":{},"open":{}}`. If you see a Google sign-in page, the access is not set to **Anyone**.
7. **Tell the app the URL.** The Web app URL must be the `hook:` value in `index.html` (same place as Part 3, step 6), so that learners' phones send results to it. Your current URL is already in the file; only change it if you created a new deployment.

---

## Part 6. Fill in the legal pages

1. Open `PRIVACY.md` and `TERMS.md` on GitHub. Replace every `[bracketed placeholder]`: email, Data Protection Officer, school address, phone, retention period.
2. Do the same in `privacy.html` and `terms.html` (search for `[` in the file), because these are the pages learners see in the app. Or send me the details and I will regenerate all four.
3. Ask your school's Data Protection Officer to review them. Get parent or guardian consent as your school requires.

---

## Part 7. First sign-in as superadmin

1. Open your domain. Tap **Admin ▾** (top right). Enter your teacher code and tap **Open**. You should see **Teacher tools** with a badge showing your name and **superadmin**.
   - "Could not load the teachers list": the teachers sheet is not shared, or the sheet ID is wrong (Part 4).
   - "Code not recognized": check spelling, and that your row's Active is `Y`.
2. **Settings** (superadmin): check the Sheet ID, Results web-app URL and Drive folder ID. Tap **Sync lessons**; the message should report your lessons and files.
3. **Class rosters** (one per section):
   1. Make a CSV: `No., Gender, Last Name, First Name` (template: `templates/roster_template.csv`).
   2. Type the **Section** (for example `ASSH`), choose the CSV. The app says how many students were added. Repeat for every section.
   3. The table lists each **Student Code** (class number + section + last name, e.g. `11ASSHLASTNAME`).
   4. Tap **Export roster.json**, then upload that file to the **top level of your GitHub repository** (Add file → Upload files). **This step is required**: it lets learners' own phones recognise their codes. It contains only section, number and last name.
4. **Lesson type:** for each section choose **Packet** (default) or **Full**. For Full sections tick the tests you want open (for example *T2 Diagnostic*). Tap **Save and publish to learners**. Wait for **Published ✔**.
   - "Saved on this device only": your Apps Script is not updated or your code is not on the teachers list (Part 5, step 3–5).
5. **Teachers** (superadmin): type the teacher's name, role, sections, tap **Generate a code**, then **Add teacher**. When you see **Added ✔**, give the code to that teacher. It is shown once.
6. Tap **Lock** when you finish.

---

## Part 8. Test as a learner (do this before announcing)

1. On a phone, open your domain. A pop-up shows how to add it to the Home Screen: follow it (iPhone: Safari → Share → Add to Home Screen; Android: Chrome → Install).
2. Sign in with a test code from your roster, such as `11ASSHLASTNAME`. Optionally type a nickname.
3. Check, in this order:
   - Lessons show only the selected term; the bottom bar shows a code like **T2W7**.
   - Practice shows **Answer format** notes; a wrong answer shows **Try again**, then **Incorrect**.
   - For a **Full** section: the multiple-choice practice panel, a 10-item check-up, and the **Tests** tab.
   - Submit one check-up. Open the results Drive folder: a file named `result_…json` should appear within a minute.
   - **Leaderboard** shows only the nickname.
4. Delete the test result files from the Drive folder, and clear the test learner's data (browser site data) if needed.

---

## Part 9. Announce to learners

Give each learner: the web address, their **Student Code**, and these rules: install the app, **never share your code**, use a nickname (not your real name) for the leaderboard, one submission per check-up and test. Learners must open the app **online once** after you publish changes.

---

## Routine

| When | What |
|---|---|
| Each week | Sync lessons; download **Class progress CSV**; check the Drive folder |
| Each term | Update `Lessons` and `Bank`; open that term's Diagnostic and Exam per section; re-publish |
| Start of school year | New rosters (re-export `roster.json`), remove old result files, review the teachers list |
| Updating the app | Replace the file on GitHub; Cloudflare republishes in about a minute; reload the page twice on phones |

---

## Quick fixes

| Problem | Fix |
|---|---|
| Logo or icons missing | `logo.png` must be at the top level; `icons/` folder uploaded. Reload twice. |
| "Code not found" for a learner | `roster.json` not on GitHub, or wrong section/spelling. |
| Lessons or Bank do not update | Tabs must be named exactly `Lessons` and `Bank`; sheet shared as *Anyone with the link – Viewer*; test the two links in Part 3, step 5. |
| Tests tab missing | The learner's section is not **Full**, or the learner has not been online since you published. |
| "Not open yet" on a test | Tick it for that section and publish again. |
| Opening the `/exec` link shows **"ReferenceError: self is not defined"** | The wrong code was pasted into Apps Script (that is the app's `sw.js`). Replace everything in `Code.gs` with `apps-script/Code.gs`, then **Deploy → Manage deployments → Edit → New version**. |
| No result files in Drive | Wrong `hook` URL, script not deployed as *Anyone*, wrong `FOLDER_ID`, or script edited without **New version**. |
| Teacher cannot sign in | Row exists and Active is `Y`; sheet shared; code (or its hash) matches. |
| Old version still shows | Reload twice; or change the `mvts-g11-v5` text at the top of `sw.js` and commit. |

More detail: `docs/DOCUMENTATION.md` (technical), `docs/USER_GUIDE.md` (learners and teachers) and `docs/CONTENT_NOTES.md` (imported materials and corrections to check).
