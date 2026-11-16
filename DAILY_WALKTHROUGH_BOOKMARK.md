# Cathy's Ardent Mills Vault Study Bookmark (`Vault-Study-Session`)

## 1. MANDATORY TEACHING RULES FOR CATHY (DO NOT VIOLATE!)
1. **GO SUPER SLOW (Strictly 1–2 Lines at a Time!):** Never explain 10 lines at once. Show only 1–2 lines, tell Cathy **the exact spot on the live `http://localhost:4200` screen** to look at, explain what each word/symbol does in plain English (ZERO LaTeX `$...$`), and **WAIT** for Cathy to say "next".
2. **Respect Cathy's Six Sigma Eye:** Cathy is a Six Sigma Black Belt candidate with an M.S. in Computer Applications & Engineering, PMP, CSCP, and ASQ Green Belt. She questions every line and catches defects (she caught `signal(5)` being hardcoded and upgraded it to `signal(this.freightList.length)`, and replaced the cartoon flame emoji with the crisp Ardent orange diamond `&#9670;`).
3. **Health & Peace of Mind First:** Zero stress, zero rushing. Her 1-on-1 with Jason is Dec 1, 2026, and her 15-min call with Mentor Carl will be scheduled around Dec 4, 2026 only after she feels 100% thorough.

---

## 2. COMPLETED: Lines 1 – 59 of `app.ts`
- **Lines 1–6 (`import`):** `Component`, `signal`, `FormsModule`, `MatToolbarModule`, `MatSidenavModule`, `MatButtonModule`, `MatCardModule`.
- **Lines 8–10 (`@Component`):** Invited the 5 HTML/Material modules into `imports: [...]`.
- **Lines 11–36 (`styles: [...]`):** Custom `.dot-name` CSS classes + `table`, `th`, `td` tags.
- **Lines 37–49 (`<mat-toolbar class="top-bar">`):** `&#9665;|` toggle, `<span>` inline row, `&#9670;` orange diamond, `{{ freightCount() }}` live Signal, `?` button.
- **Lines 51–58 (`<mat-sidenav-container>` + `<mat-sidenav #sidenav>`):** `.drawer` (`200px` wide) + `@for (item of menuItems; track item.name)` for all 7 Left Menu items.

---

## 3. CURRENT ACTIVE BOOKMARK: **LINES 60 – 61 PRESENTED (Waiting for `"next"` -> Next Up: Lines 62 – 63)**
- **Lines 60–61 (Currently on screen for Cathy's review):**
  - `Line 60`: `<mat-sidenav-content>`
  - `Line 61`: `@if (activeMenu != 'Reports' && activeMenu != 'Settings') {`
- **Next Step when Cathy says `"next"`:** Teach **Lines 62–63 ONLY** (`<div class="sub-bar">` and the `location` / `Ship To:` line).
