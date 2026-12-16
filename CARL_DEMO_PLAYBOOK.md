# Mentor Carl Demo Playbook — Monday, December 7, 2026
**App:** Cathy's Ardent Mills Vault Portal (`Vault-Study-Session/app.ts` — `419` lines, **CODE FREEZE**)

---

## 1. What Carl Is ACTUALLY Expecting (Reality Check)
Carl is your **mentor**, not a trick interviewer. He knows your day job is Transportation Operations and that you are learning Angular from scratch. He is looking for **3 simple things**:
1. **Real business application:** Did you build a working Angular app around a real Ardent Mills domain you know well (Vault)? **YES (`7` screens + `2` modals + `24`-month freight rate grid)!**
2. **Honest comprehension:** Can you explain in plain English what your template, CSS, Signals, and button functions actually do — and honestly separate what is live vs. mockup? **YES!**
3. **Growth mindset for Phase 2:** Can you name 2–3 clean next architectural steps (splitting into child components, strict TypeScript interfaces, connecting a real backend API)? **YES!**

---

## 2. Your 60-Second Opening Pitch
> *"Hi Carl! I built a standalone Angular 19 + Angular Material prototype modeled on Ardent Mills' Vault portal so I could learn modern Angular on a workflow I know inside-out. It covers all 7 Vault screens in a single Material `<mat-sidenav>` shell, uses one reusable dynamic Search modal across 4 screens, and focuses deep interactivity on the Freight screen using Angular Signals (`signal()` and `computed()`), a 24-month Add Freight Rate modal driven by a single `@for` loop, live row creation/deletion, and a Settings Cache Panel."*

---

## 3. Exact 3-Minute Live Click-Through Order
1. **Startup (Templates + POPUP 1):** Show how Search opens automatically on load (`showSearchModal = true`). Pick Territory + Customer -> notice `Search` button unlocks -> click `Search` -> **Templates** row appears!
2. **Contracts:** Click **Contracts** -> click `Search` -> show row rendered via `@for (c of displayedContracts; track c.id)` and orange `Manage Contract` button unlocking!
3. **Flat Pricing:** Click **Flat Pricing** -> point out how the **exact same Search popup** hides the `✓ All / ID` toggles and adds **`Market Date`** using `@if (activeMenu == 'Flat Pricing')`!
4. **Reports:** Click **Reports** -> show the 4-column `<mat-card>` grid -> click **Market Details** -> show `Viewing Report: Market Details` appear below!
5. **Freight (THE CROWN JEWEL!):**
   - Point to **`Vault Lanes: 5`** in the top ceiling (`computed()` Signal!).
   - Click **`+ New Freight Rate`** -> opens **POPUP 2 (`Add Freight Rate`)**.
   - Show the `Add` button stays disabled until all 5 dropdowns + `Nov 26 *` are filled.
   - Type `3.50` in `Nov 26 *` -> click the **teal `↓` button** -> watch all **24 monthly boxes** auto-fill in 1 click!
   - Click **`Add`** -> watch the new row appear in the table AND **`Vault Lanes: 5` jump to `6` automatically**!
   - Tick 1 checkbox -> watch `Delete Freight` wake up -> click **`Delete Freight`** -> watch **`Vault Lanes` drop back to `5`**!
6. **Settings:** Click **Settings** -> click one **`✕`** (`item.count = 0`) -> click **`Flush All`** (`flushAllCache()`) to zero all 17 rows!

---

## 4. The Final 4 Functions Completed (`Lines 390–419`)
| Lines | Function | Plain-English Job |
| :--- | :--- | :--- |
| `390–392` | `runUnifiedSearch()` (end) | Sets the Flat Pricing banner text + closes Popup 1 (`showSearchModal = false`). |
| `395` | `copyFirstRateToAll()` | Uses `.map()` to copy `monthRates[0]` (`Nov 26 *`) into all 24 monthly boxes in 1 click. |
| `398–407` | `saveNewFreightRate()` | Immutably appends the new lane into `freightList.update(rows => [...rows, newRow])`, resets the form + `Array(24).fill('')`, and closes Popup 2 (`freightCount` auto-updates!). |
| `410, 413–415` | `hasSelectedRows()` & `deleteSelected()` | `.some(r => r.selected)` checks if any box is ticked (wakes up `Delete Freight`); `.update(rows => rows.filter(r => !r.selected))` keeps only unchecked rows (`freightCount` auto-updates!). |
| `418` | `flushAllCache()` | Loops through all 17 `cacheList` rows and sets every `item.count = 0`. |

---

## 5. Top 8 Questions Carl Might Ask (+ Exact 1-Sentence Answers)
1. **Why CSS instead of Angular code for the top strips?**
   > *"Angular handles logic and Material structure (`<mat-toolbar>`, `<mat-sidenav>`, Signals), while CSS inside `@Component({ styles })` handles flexbox layout and Ardent Mills branding (`#e04f16`) with Angular's built-in component style encapsulation."*
2. **Why Angular Signals (`signal()` & `computed()`) on Freight?**
   > *"Signals give clean reactive updates—`freightCount = computed(() => this.freightList().length)` works like an Excel `=COUNTA()` formula so the top `Vault Lanes` badge recalculates automatically on every Add or Delete with zero manual bookkeeping."*
3. **Why `track` inside `@for`?**
   > *"It gives each row a unique key so Angular only updates the exact row that changed instead of re-rendering the entire table, and it's required by modern Angular's `@for` syntax."*
4. **Why is everything in one file (`app.ts`) instead of multiple components?**
   > *"For my first end-to-end learning milestone, keeping it in one standalone 419-line component made it much easier to trace CSS -> HTML -> Signals together; splitting each screen/modal into child components plus a shared `FreightService` is my Phase 2 goal."*
5. **Why `any` (`signal<any[]>`) instead of strict TypeScript interfaces?**
   > *"I used `any` while learning the template and Signal mechanics first; defining strict `interface FreightRate` and `interface ContractRow` types is right at the top of my Phase 2 cleanup list."*
6. **What is live vs. mockup right now?**
   > *"Seed arrays are local mock data since there's no backend API yet. Live interactive flows are: all 7-screen navigation, dynamic Search modal loading Templates/Contracts/Flat Pricing, Reports tile selection, full Freight Create/Delete with Signals and 24-month autofill, and Settings single/full cache flush. Excel import/export and Agreements copy/new are UI placeholders for Phase 2."*
7. **How did you avoid writing 24 separate `<input>` tags for the monthly freight rates?**
   > *"One `@for (m of rateMonths; track m; let i = $index)` loop inside a CSS 8-column grid (`.grid-8`), 2-way bound to `monthRates[i]` initialized with `Array(24).fill('')`."*
8. **What were your biggest pain points / learning moments?**
   > - Separating the **3 layers** clearly in my head: CSS = visual design, HTML `@for` = blank mail-merge template, TypeScript = actual data & logic.
   > - Remembering when Angular needs **`()`** (`freightList()` / `freightCount()` for Signals) vs. plain variables (`activeMenu`), and **`[square]`** (property) vs. **`(round)`** (click event) vs. **`[(banana-in-a-box)]`** (2-way `ngModel`).
   > - Wiring reactive **`[disabled]`** validation guards so users can't submit empty Freight rows or click Delete when nothing is checked.
   > - Designing **one reusable dynamic modal** (Popup 1) instead of duplicating 4 separate Search popups!
9. **What are "Angular APIs" (if Carl mentions APIs)?**
   - **Meaning A — Built-in Angular Framework APIs (tools you ALREADY used!):** `signal()`, `computed()`, `.update()`, `@if` / `@for`, `FormsModule` (`[(ngModel)]`), and Angular Material (`<mat-toolbar>`, `<mat-sidenav>`, `<mat-card>`, Material buttons).
   - **Meaning B — Backend REST APIs via Angular's `HttpClient` (Phase 2!):** Think of an API like a **waiter** between the Dining Room (your Angular screen) and the Kitchen (Ardent Mills' database). Right now we use local mock arrays; in Phase 2, an Angular Service uses `HttpClient` (`GET` to load rows, `POST` to save a new freight rate, `DELETE` to remove checked rows) to talk to the real server!
   - **1-Sentence Line for Carl:** *"In Phase 1 I used modern built-in Angular APIs—Signals, `@if`/`@for`, `FormsModule`, and Angular Material—on local mock data; in Phase 2 I'd move those lists into a Service using `HttpClient` to call real `GET`/`POST`/`DELETE` backend APIs."*
