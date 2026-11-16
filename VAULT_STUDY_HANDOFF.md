# Cathy's Ardent Mills Vault Study Handoff (For Remote Zed / Antigravity Session)

## 1. MANDATORY TEACHING RULES FOR CATHY (DO NOT VIOLATE!)
1. **GO SUPER SLOW (Strictly 1–2 Lines at a Time!):** Never explain 10 lines at once. Show only 1–2 lines, tell Cathy **the exact spot on the live `http://localhost:4200` screen** to look at, explain what each word/symbol does in plain English, and **WAIT** for Cathy to say "next".
2. **Respect Cathy's Six Sigma Eye:** Cathy is a Six Sigma Black Belt candidate with an M.S. in Computer Applications & Engineering, PMP, CSCP, and ASQ Green Belt. She questions every line and catches defects (she caught `signal(5)` being hardcoded and upgraded it to `signal(this.freightList.length)`, and replaced the cartoon flame emoji with the crisp Ardent orange diamond `&#9670;`).
3. **Health & Peace of Mind First:** Zero stress, zero rushing. Her 1-on-1 with Jason is Dec 1, 2026, and her 15-min call with Mentor Carl will be scheduled around Dec 4, 2026 only after she feels 100% thorough.

---

## 2. WHAT WE ALREADY COMPLETED (Lines 1 – 59 of `app.ts`)
- **Lines 1–6 (`import`):** Imported `Component`, `signal`, `FormsModule`, `MatToolbarModule`, `MatSidenavModule`, `MatButtonModule`, `MatCardModule`.
- **Lines 8–10 (`@Component`):** Invited the 5 HTML/Material modules into `imports: [...]` (`signal` stays out of `imports` because it is a TypeScript function in `export class App`).
- **Lines 11–36 (`styles: [...]`):** Understood that every `.dot-name` (`.top-bar`, `.sub-bar`, `.tab-bar`, `.tab-act`, `.drawer`, `.nav-item`, `.active`, `.main`, `.act-bar`, `.icon-cir`, `.btn-out`, `.btn-new`, `.backdrop`, `.modal-box`, `.fld-box`, `.tgl-on`, `.tgl-off`, `.rpt-grid`, `.rpt-card`, `.cache-row`) is a custom CSS paint bucket we declared for our horizontal strips and buttons across the 7 screens, and connected to HTML tags via `class="..."` (without the dot). `table`, `th`, `td` have no dot because they are pre-built HTML tags.
- **Lines 37–49 (`<mat-toolbar class="top-bar">`):**
  - `&#9665;|` = HTML code `&#9665;` for triangle `◁` + keyboard pipe `|`, calling `(click)="sidenav.toggle()"`.
  - `<span>` keeps words on the same single line (doesn't press `Enter` like `<p>` or `<div>`).
  - `&#9670;` = Ardent Orange Diamond (`◆`) next to `<strong>Ardent Mills</strong>`.
  - `{{ freightCount() }}` reads the live Angular 21 Signal (`freightCount = signal(this.freightList.length)` down in `export class App`).
  - `<button class="icon-cir">?</button>` draws the round `?` button at the top right.
- **Lines 51–58 (`<mat-sidenav-container>` + `<mat-sidenav #sidenav>`):**
  - `class="drawer"` connects `.drawer` (`200px` wide) to the Left Menu.
  - `@for (item of menuItems; track item.name)` loops over `menuItems = [...]` declared down in `export class App` to create all 7 Left Menu buttons (`Templates`, `Flat Pricing`, `Contracts`, `Agreements`, `Reports`, `Freight`, `Settings`).

---

## 3. EXACT BOOKMARK TO RESUME RIGHT NOW: **LINE 60 OF `app.ts` (`<mat-sidenav-content>`)**
Start right at **Line 60 of `app.ts`** (`<mat-sidenav-content>` and the Customer Sub-Bar `@if (activeMenu != 'Reports' && activeMenu != 'Settings')`), going **1–2 lines at a time**!
