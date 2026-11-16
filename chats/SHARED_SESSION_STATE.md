# Shared Antigravity <-> Qwen Live Session State (`Vault-Study-Session`)

> **Purpose**: Single source of truth shared between **Antigravity** and **Qwen** (`QWEN.md` + `rules.md` + `kg_vectors_vault_study_session`). Both agents MUST read this file first and update it whenever committing progress so mode switches (`use qwen` / `stop qwen`) never lose our exact `app.ts` line bookmark!

- **Student / Developer Preferred Name**: **Cathy**
- **Last Synced**: `2026-11-16`
- **Target File**: `/home/krithika/workspace/Vault-Study-Session/app.ts` (292 lines total)
- **Strict Pacing Rule**: **1–2 lines at a time ONLY**, point to the exact spot on `http://localhost:4200`, use plain English (ZERO LaTeX `$...$`), and **WAIT** for Cathy to ask questions or say `"next"`.

---

## 1. Completed Lines (`Lines 1 – 59` of `app.ts`)
- **Lines 1–6 (`import`)**: `Component`, `signal`, `FormsModule`, `MatToolbarModule`, `MatSidenavModule`, `MatButtonModule`, `MatCardModule`.
- **Lines 8–10 (`@Component`)**: `selector: 'app-root'` and the 5 HTML/Material modules in `imports: [...]` (`signal` stays out of `imports` because it is a TypeScript function used in `export class App`).
- **Lines 11–36 (`styles: [...]`)**: All custom `.dot-name` CSS classes (`.top-bar`, `.sub-bar`, `.tab-bar`, `.tab-act`, `.drawer`, `.nav-item`, `.active`, `.main`, `.act-bar`, `.icon-cir`, `.btn-out`, `.btn-new`, `.backdrop`, `.modal-box`, `.fld-box`, `.tgl-on`, `.tgl-off`, `.rpt-grid`, `.rpt-card`, `.cache-row`) plus built-in HTML tags `table`, `th`, `td` (no dot).
- **Lines 37–49 (`<mat-toolbar class="top-bar">`)**:
  - `&#9665;|` = triangle `◁` + pipe `|`, calling `(click)="sidenav.toggle()"`.
  - `<span>` keeps elements inline on the same horizontal row.
  - `&#9670;` = Ardent Mills orange diamond (`◆`).
  - `{{ freightCount() }}` reads the live Angular 21 Signal (`freightCount = signal(this.freightList.length)`).
  - `<button class="icon-cir">?</button>` draws the round top-right help button.
- **Lines 51–58 (`<mat-sidenav-container>` + `<mat-sidenav #sidenav>`)**:
  - `class="drawer"` (`200px` wide Left Menu).
  - `@for (item of menuItems; track item.name)` loops over the 7 Left Menu items (`Templates`, `Flat Pricing`, `Contracts`, `Agreements`, `Reports`, `Freight`, `Settings`).

---

## 2. Current Active Lesson (`Lines 60 – 61` Presented — Waiting for Cathy's Questions or `"next"`)
- **Lines 60–61** have just been presented to Cathy:
  - `Line 60`: `<mat-sidenav-content>` (the right-hand main stage beside `<mat-sidenav>`).
  - `Line 61`: `@if (activeMenu != 'Reports' && activeMenu != 'Settings') {` (shows the Customer Sub-Bar only on the 5 customer-specific screens, hiding it on system-wide `Reports` and `Settings`).
- **NEXT STEP WHEN CATHY SAYS `"next"`**:
  - Teach **STRICTLY Lines 62–63 ONLY** (`<div class="sub-bar">` and `<span><strong>&#127760; {{ location }}</strong> &nbsp;&nbsp; <strong>&#128506; Ship To:</strong> {{ selectedCustomer || shipToHeader }}</span>`), then pause and wait for Cathy!
