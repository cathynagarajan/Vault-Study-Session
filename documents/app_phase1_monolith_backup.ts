// ============================================================================
// CATHY'S ARDENT MILLS VAULT PORTAL (5S CLEAN + ADD FREIGHT RATE MODAL EDITION)
// ============================================================================

// 1. IMPORTS: Delivering the Angular & Material toolboxes to our file
import { Component, signal, computed } from '@angular/core';      // Component = builds screen; signal = reactive box; computed = auto-calculated Signal!
import { FormsModule } from '@angular/forms';                     // Turns on [(ngModel)] 2-way binding for textboxes/checkboxes
import { MatToolbarModule } from '@angular/material/toolbar';     // Turns on <mat-toolbar> (Strip 1: Top Ardent Mills ceiling)
import { MatSidenavModule } from '@angular/material/sidenav';     // Turns on <mat-sidenav> (Left 7-item Menu + Right Workspace)
import { MatButtonModule } from '@angular/material/button';       // Turns on Material buttons: mat-button (plain), mat-stroked-button (outlined), mat-flat-button (solid filled)
import { MatCardModule } from '@angular/material/card';           // Turns on <mat-card> (White clickable tiles on Reports screen) used in reports screen

// 2. @COMPONENT: Inviting the HTML toolboxes into our template & declaring our CSS styles
@Component({
  selector: 'app-root',
  imports: [FormsModule, MatToolbarModule, MatSidenavModule, MatButtonModule, MatCardModule],
  styles: [`
    /* GROUP 1: SHARED FLEXBOX + OUTER FRAME, STRIPS & LEFT MENU (Starts with a dot . = nickname invented by us!) user defined css class names */
    .top-bar, .sub-bar, .act-bar, .cache-row { display: flex; justify-content: space-between; align-items: center; }
    .top-bar   { background: white; color: #334155; border-bottom: 1px solid #e2e8f0; height: 48px; padding: 0 16px; }
    .sub-bar   { background: white; color: #1e293b; border-bottom: 1px solid #e2e8f0; padding: 10px 20px; font-size: 13px; }
    .tab-bar   { display: flex; gap: 24px; padding: 0 20px; border-bottom: 1px solid #e2e8f0; font-size: 13px; background: white; }
    .tab-act   { padding: 10px 4px; border: none; background: none; font-weight: bold; border-bottom: 3px solid #e04f16; }
    .drawer    { width: 200px; background: white; border-right: 1px solid #e2e8f0; padding: 10px 0; }
    .nav-item  { display: block; width: 100%; text-align: left; padding: 10px 18px; border: none; background: none; cursor: pointer; font-size: 14px; color: #334155; }
    .active    { background: #fff7ed; color: #e04f16; font-weight: bold; border-left: 4px solid #e04f16; }
    .main      { padding: 20px; min-height: 85vh; background: white; }

    /* GROUP 2: ACTION BUTTON BAR & DATA TABLES (table, th, td have NO dot because they are built-in HTML tags!) */
    /* .btn-out & .btn-new style our Angular Material mat-stroked-button and mat-flat-button with Ardent Mills orange & crisp corners! */
    .act-bar   { margin-bottom: 14px; }
    .icon-cir  { border: 1px solid #cbd5e1; background: white; border-radius: 50%; width: 30px; height: 30px; cursor: pointer; margin-right: 6px; }
    .btn-out   { background: white !important; color: #1e293b !important; border-color: #334155 !important; border-radius: 4px !important; font-size: 13px; margin-left: 8px; }
    .btn-new   { background: #e04f16 !important; color: white !important; border-radius: 4px !important; font-weight: bold; font-size: 13px; margin-left: 8px; }
    .btn-new:disabled { background: #f5b097 !important; color: white !important; cursor: not-allowed; }
    table      { width: 100%; border-collapse: collapse; font-size: 12px; white-space: nowrap; }
    th, td     { padding: 9px 8px; border-bottom: 1px solid #e2e8f0; text-align: left; color: #334155; }
    th         { background: #f8fafc; border-bottom: 1px solid #cbd5e1; }

    /* GROUP 3: CENTERED POPUP MODALS (Search + Add Freight Rate), REPORTS GRID & SETTINGS CACHE ROWS */
    .backdrop  { position: fixed; top: 48px; left: 200px; width: calc(100% - 200px); height: calc(100% - 48px); background: rgba(15,23,42,0.35); display: flex; justify-content: center; align-items: center; z-index: 999; }
    .modal-box { background: white; width: 410px; border-radius: 6px; box-shadow: 0 10px 25px rgba(0,0,0,0.25); padding: 20px 24px; }
    .modal-lg  { background: white; width: 92%; max-width: 960px; border-radius: 6px; box-shadow: 0 10px 25px rgba(0,0,0,0.25); padding: 20px 24px; }
    .grid-2    { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .grid-8    { display: grid; grid-template-columns: repeat(8, 1fr); gap: 8px; }
    .fld-box   { width: 100%; padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 4px; margin-bottom: 10px; box-sizing: border-box; font-size: 13px; }
    .fill-btn  { background: #99d5cf; color: white; border: none; border-radius: 3px; width: 22px; height: 22px; cursor: pointer; margin: 4px 0 8px 0; font-size: 12px; }
    .tgl-on    { background: #e04f16; color: white; border: 1px solid #e04f16; padding: 6px 14px; cursor: pointer; font-weight: bold; }
    .tgl-off   { background: white; color: #334155; border: 1px solid #cbd5e1; padding: 6px 14px; cursor: pointer; }
    .rpt-grid  { display: grid; grid-template-columns: repeat(4, 210px); gap: 20px; }
    .rpt-card  { border: 1px solid #e2e8f0; border-radius: 6px; padding: 26px 14px; text-align: center; cursor: pointer; }
    .cache-row { padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 13px; }
  `],

  // 3. TEMPLATE: Everything inside these backticks (` ... `) is the visible HTML screen!
  template: `
    <!-- STRIP 1: TOP ROOF CEILING (<mat-toolbar>) -->
    <mat-toolbar class="top-bar">
      <!-- Left side of ceiling: &#9665;| = Triangle + keyboard pipe | using Material mat-button that toggles #sidenav open/closed, plus Orange Diamond Ardent Mills -->
      <div>
        <button mat-button (click)="sidenav.toggle()" style="color:#e04f16; font-weight:bold;">&#9665;|</button>
        <span style="font-size:17px; color:#64748b;"><span style="color:#e04f16;">&#9670;</span> <strong>Ardent Mills</strong></span>
      </div>
      <!-- Right side of ceiling: Live computed() Signal {{ freightCount() }} + round ? help button -->
      <div>
        <span style="font-size:12.5px; background:#fff7ed; color:#e04f16; padding:4px 10px; border-radius:12px; margin-right:10px;">
          &#128666; Vault Lanes: <strong>{{ freightCount() }}</strong>
        </span>
        <button class="icon-cir">?</button>
      </div>
    </mat-toolbar>

    <!-- MAIN FRAME BELOW CEILING: Holds Left Menu (<mat-sidenav>) + Right Workspace (<mat-sidenav-content>) -->
    <mat-sidenav-container>

      <!-- LEFT MENU (200px wide from class="drawer"): Loops over menuItems[] in export class App to create all 7 menu buttons -->
      <mat-sidenav #sidenav mode="side" opened class="drawer">
        @for (item of menuItems; track item.name) {
          <button class="nav-item" [class.active]="activeMenu == item.name" (click)="selectMenu(item.name)">
            <span [innerHTML]="item.icon"></span> &nbsp; {{ item.name }}
          </button>
        }
      </mat-sidenav>

      <!-- RIGHT-HAND WORKSPACE: Holds Strip 2 (Customer Bar) + the 7 @if screens -->
      <mat-sidenav-content>

        <!-- STRIP 2 (CUSTOMER SUB-BAR): Shows US01 + Ship To on every screen EXCEPT Reports and Settings (!= means NOT equal) -->
        @if (activeMenu != 'Reports' && activeMenu != 'Settings') {
          <div class="sub-bar">
            <span><strong>&#127760; {{ location }}</strong> &nbsp;&nbsp; <strong>&#128506; Ship To:</strong> {{ selectedCustomer || shipToHeader }}</span>
            <!-- Round magnifying glass &#128269; button: clicking it sets showSearchModal = true to open the Search popup -->
            <button class="icon-cir" (click)="showSearchModal = true">&#128269;</button>
          </div>
        }

        <!-- SCREEN 1: TEMPLATES (Only appears when activeMenu == 'Templates') -->
        @if (activeMenu == 'Templates') {
          <!-- Sub-Tab Strip: "Active Templates" (bold + orange underline from .tab-act) | "Manage Reports" (no underline) -->
          <div class="tab-bar"><button class="tab-act">Active Templates</button><button class="tab-act" style="border:none; font-weight:normal;">Manage Reports</button></div>
          <div class="main">
            <!-- Strip 3 (Action Bar): 4 round icon buttons on Left | 3 Angular Material buttons (mat-stroked-button & mat-flat-button) on Right -->
            <div class="act-bar">
              <div><button class="icon-cir">&#9776;</button><button class="icon-cir" (click)="showSearchModal = true">&#9047;</button><button class="icon-cir">&#128100;</button><button class="icon-cir">&#10227;</button></div>
              <div><button mat-stroked-button class="btn-out" [disabled]="true">Delete Template</button><button mat-stroked-button class="btn-out">Mass Change</button><button mat-flat-button class="btn-new">New Template</button></div>
            </div>
            <!-- Templates Data Table: <th> = header row, @for loops over displayedTemplates[] to draw rows after Search -->
            <table>
              <tr><th><input type="checkbox"></th><th>Actions</th><th>Template Id</th><th>Export</th><th>Last Date Contracted</th><th>Ship To</th><th>Ship From</th><th>Trans Type</th><th>Delivery Term</th></tr>
              @for (t of displayedTemplates; track t.id) {
                <tr><td><input type="checkbox"></td><td>&#9998;</td><td><strong>{{ t.id }}</strong></td><td>{{ t.export }}</td><td>{{ t.lastDate }}</td><td>{{ t.shipTo }}</td><td>{{ t.shipFrom }}</td><td>Truck</td><td>Delivered</td></tr>
              }
            </table>
          </div>
        }

        <!-- SCREEN 2: FLAT PRICING (Sub-tabs + orange status banner) -->
        @if (activeMenu == 'Flat Pricing') {
          <div class="tab-bar"><button class="tab-act">Flat Pricing</button><button class="tab-act" style="border:none; font-weight:normal;">Unapplied Orders (0) &nbsp;|&nbsp; Communication History &nbsp;|&nbsp; SNI (0)</button></div>
          <div class="main">
            <div style="border:1px solid #e2e8f0; padding:12px; border-radius:6px;">
              <button class="icon-cir" (click)="showSearchModal = true">&#9047;</button>
              <span style="color:#e04f16;">{{ searchResultBanner || 'There are no templates available - Please set up Customer Template first' }}</span>
            </div>
          </div>
        }

        <!-- SCREEN 3: CONTRACTS (Open Contracts heading + Action Bar + Contracts Table) -->
        @if (activeMenu == 'Contracts') {
          <div class="main">
            <h3 style="margin-top:0;">Open Contracts</h3>
            <div class="act-bar">
              <div><button class="icon-cir">&#9776;</button><button class="icon-cir" (click)="showSearchModal = true">&#9047;</button><select class="fld-box" style="width:110px; margin:0;"><option>Open</option></select></div>
              <div><button mat-stroked-button class="btn-out">Contract Balance Report</button><button mat-flat-button class="btn-new" [disabled]="displayedContracts.length == 0">Manage Contract</button></div>
            </div>
            <table>
              <tr><th><input type="checkbox"></th><th>Actions</th><th>ID</th><th>Date &darr;</th><th>PO-Booking Number</th><th>Sold To</th><th>Ship To</th><th>Site</th><th>Item Price</th><th>Available Balance</th><th>Delivery Term</th></tr>
              @for (c of displayedContracts; track c.id) {
                <tr><td><input type="checkbox"></td><td>&#9998;</td><td><strong>{{ c.id }}</strong></td><td>{{ c.date }}</td><td>{{ c.po }}</td><td>{{ c.soldTo }}</td><td>{{ c.shipTo }}</td><td>{{ c.site }}</td><td>$ {{ c.price }}</td><td>{{ c.availBal }}</td><td>Delivered</td></tr>
              }
            </table>
          </div>
        }

        <!-- SCREEN 4: AGREEMENTS (Parent Account bar + Show Pricing checkbox + Copy/New Agreement Material buttons) -->
        @if (activeMenu == 'Agreements') {
          <div class="main">
            <div class="act-bar" style="border:1px solid #e2e8f0; padding:12px; background:#f8fafc;">
              <span>Parent Account: <strong>{{ selectedCustomer || '&ndash;' }}</strong></span>
              <div><label><input type="checkbox"> Show Pricing</label><button mat-stroked-button class="btn-out">&#128196; Copy Agreement</button><button mat-flat-button class="btn-new">+ New Agreement</button></div>
            </div>
          </div>
        }

        <!-- SCREEN 5: REPORTS (Loops over reportCards[] to draw 6 clickable <mat-card> tiles in a 4-column grid) -->
        @if (activeMenu == 'Reports') {
          <div class="main">
            <div class="rpt-grid">
              @for (rpt of reportCards; track rpt.title) {
                <mat-card class="rpt-card" (click)="selectedReport = rpt.title">
                  <div style="font-size:26px; margin-bottom:8px;" [innerHTML]="rpt.icon"></div>
                  <strong>{{ rpt.title }}</strong>
                </mat-card>
              }
            </div>
            @if (selectedReport != '') { <p style="color:#e04f16; font-weight:bold;">&#128202; Viewing Report: {{ selectedReport }}</p> }
          </div>
        }

        <!-- SCREEN 6: FREIGHT (Angular Material buttons + live Signal freightList() table; + New Freight Rate opens Add Freight Rate Modal!) -->
        @if (activeMenu == 'Freight') {
          <div class="main">
            <div class="act-bar">
              <button class="icon-cir">&#9047;</button>
              <div>
                <button mat-stroked-button class="btn-out" [disabled]="!hasSelectedRows()" (click)="deleteSelected()">Delete Freight</button>
                <button mat-stroked-button class="btn-out">Export to Excel</button>
                <button mat-stroked-button class="btn-out">Upload Freight Excel</button>
                <button mat-flat-button class="btn-new" (click)="showAddFreightModal = true">+ New Freight Rate</button>
              </div>
            </div>
            <table>
              <tr><th>Select</th><th>Edit</th><th>Ship To</th><th>Ship From</th><th>STCC Code</th><th>Mode</th><th>Pack Type</th><th>Cost 01</th><th>Cost 02</th><th>Cost 03</th><th>Cost 04</th><th>Cost 05</th></tr>
              @for (row of freightList(); track row) {
                <tr>
                  <td><input type="checkbox" [(ngModel)]="row.selected"></td><td>&#9998;</td><td>{{ row.shipTo }}</td><td>{{ row.shipFrom }}</td><td>{{ row.stcc }}</td><td>{{ row.mode }}</td><td>{{ row.pack }}</td>
                  <td>{{ row.c1 }}</td><td>{{ row.c2 }}</td><td>{{ row.c3 }}</td><td>{{ row.c4 || row.c3 }}</td><td>{{ row.c5 || row.c3 }}</td>
                </tr>
              }
            </table>
          </div>
        }

        <!-- SCREEN 7: SETTINGS -> CACHE PANEL (Loops over 17 cacheList[] items; click X to zero 1 row, or Flush All to zero all 17) -->
        @if (activeMenu == 'Settings') {
          <div class="main">
            <div class="act-bar"><strong>Settings &rarr; Cache Panel</strong><button mat-stroked-button class="btn-out" (click)="flushAllCache()">Flush All</button></div>
            @for (item of cacheList; track item.name) {
              <div class="cache-row">
                <span><strong>{{ item.name }}</strong> &ndash; {{ item.count }} cached entries</span>
                <button class="icon-cir" (click)="item.count = 0">&#10005;</button>
              </div>
            }
          </div>
        }

        <!-- POPUP 1: ONE REUSABLE DYNAMIC SEARCH POPUP MODAL (Shared by Templates, Flat Pricing, Contracts & Agreements!) -->
        @if (showSearchModal) {
          <div class="backdrop" (click)="showSearchModal = false">
            <div class="modal-box" (click)="$event.stopPropagation()">
              <div class="act-bar">
                <strong>Search {{ activeMenu }}</strong>
                <button style="border:none; background:none; font-size:18px; cursor:pointer;" (click)="showSearchModal = false">&#10005;</button>
              </div>

              @if (activeMenu != 'Flat Pricing') {
                <div style="margin-bottom:12px;">
                  <button [class]="searchByMode == 'All' ? 'tgl-on' : 'tgl-off'" (click)="searchByMode = 'All'">&#10003; All</button>
                  <button [class]="searchByMode != 'All' ? 'tgl-on' : 'tgl-off'" (click)="searchByMode = 'Specific'">{{ activeMenu }} ID</button>
                </div>
              }

              <div style="font-size:11px; color:#64748b;">Location *</div>
              <input class="fld-box" [(ngModel)]="location">

              <div style="font-size:11px; color:#64748b;">Select a territory *</div>
              <select class="fld-box" [(ngModel)]="selectedTerritory">
                <option value="">Select a territory *</option>
                @for (ter of territoryList; track ter) { <option [value]="ter">{{ ter }}</option> }
              </select>

              <div style="font-size:11px; color:#64748b;">Select Customer / Parent *</div>
              <select class="fld-box" [(ngModel)]="selectedCustomer">
                <option value="">Select Customer / Parent *</option>
                @for (cust of customerList; track cust) { <option [value]="cust">{{ cust }}</option> }
              </select>

              @if (activeMenu == 'Flat Pricing') {
                <div style="font-size:11px; color:#64748b;">Market Date * (MM/DD/YYYY)</div>
                <input class="fld-box" [(ngModel)]="marketDate">
              }

              <div class="act-bar" style="margin-top:10px; margin-bottom:0;">
                <button mat-stroked-button class="btn-out" style="margin-left:0;" (click)="showSearchModal = false">Cancel</button>
                <button mat-flat-button class="btn-new" [disabled]="selectedTerritory == '' || selectedCustomer == ''" (click)="runUnifiedSearch()">Search</button>
              </div>
            </div>
          </div>
        }

        <!-- POPUP 2: REAL VAULT "ADD FREIGHT RATE" MODAL (Opened by "+ New Freight Rate" on FREIGHT screen!) -->
        @if (showAddFreightModal) {
          <div class="backdrop" (click)="showAddFreightModal = false">
            <div class="modal-lg" (click)="$event.stopPropagation()">
              <div class="act-bar">
                <strong style="font-size:16px;">Add Freight Rate</strong>
                <button style="border:none; background:none; font-size:18px; cursor:pointer;" (click)="showAddFreightModal = false">&#10005;</button>
              </div>

              <!-- Top 6 Fields in a 2-Column Grid (Location + 5 Real Vault Dropdowns!) -->
              <div class="grid-2">
                <input class="fld-box" placeholder="Location" [(ngModel)]="location">
                <select class="fld-box" [(ngModel)]="newFreight.shipFrom">
                  <option value="">Ship From *</option>
                  @for (sf of shipFromList; track sf) { <option [value]="sf">{{ sf }}</option> }
                </select>
                <select class="fld-box" [(ngModel)]="newFreight.shipTo">
                  <option value="">Ship To *</option>
                  @for (cust of customerList; track cust) { <option [value]="cust">{{ cust }}</option> }
                </select>
                <select class="fld-box" [(ngModel)]="newFreight.stcc">
                  <option value="">Stcc Code *</option>
                  @for (sc of stccList; track sc) { <option [value]="sc">{{ sc }}</option> }
                </select>
                <select class="fld-box" [(ngModel)]="newFreight.mode">
                  <option value="">Mode *</option>
                  @for (md of modeList; track md) { <option [value]="md">{{ md }}</option> }
                </select>
                <select class="fld-box" [(ngModel)]="newFreight.pack">
                  <option value="">Pack Type *</option>
                  @for (pk of packList; track pk) { <option [value]="pk">{{ pk }}</option> }
                </select>
              </div>

              <!-- Teal Copy-All-Months Button: Copies Nov 26 rate into all 24 monthly boxes in 1 click! -->
              <button class="fill-btn" title="Copy Nov 26 rate to all 24 months" (click)="copyFirstRateToAll()">&#8595;</button>

              <!-- 24 Monthly Rate Boxes (3 rows x 8 cols) built with ONE @for loop (Nov 26 * to Oct 28 *) -->
              <div class="grid-8">
                @for (m of rateMonths; track m; let i = $index) {
                  <input class="fld-box" [placeholder]="m" [(ngModel)]="monthRates[i]">
                }
              </div>

              <!-- Bottom Bar: Cancel (Left) | Add (Right, wakes up once required fields + Nov 26 are filled!) -->
              <div class="act-bar" style="margin-top:8px; margin-bottom:0;">
                <button mat-stroked-button class="btn-out" style="margin-left:0;" (click)="showAddFreightModal = false">Cancel</button>
                <button mat-flat-button class="btn-new" [disabled]="!newFreight.shipFrom || !newFreight.shipTo || !newFreight.stcc || !newFreight.mode || !newFreight.pack || !monthRates[0]" (click)="saveNewFreightRate()">Add</button>
              </div>
            </div>
          </div>
        }

      </mat-sidenav-content>
    </mat-sidenav-container>
  `
})
// 4. THE BRAIN (export class App): Holds all our data lists, variables, Signals, and button-click functions!
export class App {
  // Clifton Bakery 5-Row Freight List stored as a reactive Angular Signal!
  freightList = signal<any[]>([
    { selected: false, shipTo: 'CUST020734 - CLIFTON BAKERY, CLIFTON, NJ', shipFrom: '1001 - ALBANY NY, ALBANY, NY',              stcc: '2041110', mode: 'Truck', pack: 'Bulk', c1: '3.29', c2: '3.29', c3: '3.23' },
    { selected: false, shipTo: 'CUST020734 - CLIFTON BAKERY, CLIFTON, NJ', shipFrom: '1001 - ALBANY NY, ALBANY, NY',              stcc: '2041111', mode: 'Truck', pack: 'Sack', c1: '2.66', c2: '2.66', c3: '2.61' },
    { selected: false, shipTo: 'CUST020734 - CLIFTON BAKERY, CLIFTON, NJ', shipFrom: '1022 - MARTINS CREEK PA, EASTON, PA',       stcc: '2041110', mode: 'Truck', pack: 'Bulk', c1: '2.45', c2: '2.45', c3: '2.40' },
    { selected: false, shipTo: 'CUST020734 - CLIFTON BAKERY, CLIFTON, NJ', shipFrom: '1022 - MARTINS CREEK PA, EASTON, PA',       stcc: '2041111', mode: 'Truck', pack: 'Sack', c1: '2.02', c2: '2.02', c3: '2.02' },
    { selected: false, shipTo: 'CUST020734 - CLIFTON BAKERY, CLIFTON, NJ', shipFrom: '1023 - MOUNT POCONO PA, POCONO SUMMIT, PA', stcc: '2041110', mode: 'Truck', pack: 'Bulk', c1: '2.20', c2: '2.20', c3: '2.14' }
  ]);

  // 5S computed() Signal: Automatically recalculates whenever freightList() changes -- ZERO manual .set() calls needed!
  freightCount        = computed(() => this.freightList().length);
  activeMenu          = 'Templates';
  showSearchModal     = true;
  showAddFreightModal = false;
  searchByMode        = 'All';
  location            = 'US01 - Ardent Mills, LLC';
  selectedTerritory   = '';
  selectedCustomer    = '';
  marketDate          = '11/13/2026';
  searchResultBanner  = '';
  selectedReport      = '';
  shipToHeader        = 'CUST020734 - CLIFTON BAKERY, CLIFTON, NJ';

  // Form fields, Dropdown Lists & 24 Monthly Rate boxes for the Add Freight Rate Popup Modal (Nov 26 * to Oct 28 *)
  newFreight   = { shipFrom: '', shipTo: '', stcc: '', mode: '', pack: '' };
  shipFromList = ['1002 - ALTON IL, ALTON, IL', '1001 - ALBANY NY, ALBANY, NY'];
  stccList     = ['2041110', '2041111', '2041112'];
  modeList     = ['Air', 'Ocean', 'Truck', 'Rail'];
  packList     = ['Bulk', 'Sack'];
  rateMonths = [
    'Nov 26 *', 'Dec 26 *', 'Jan 27 *', 'Feb 27 *', 'Mar 27 *', 'Apr 27 *', 'May 27 *', 'Jun 27 *',
    'Jul 27 *', 'Aug 27 *', 'Sep 27 *', 'Oct 27 *', 'Nov 27 *', 'Dec 27 *', 'Jan 28 *', 'Feb 28 *',
    'Mar 28 *', 'Apr 28 *', 'May 28 *', 'Jun 28 *', 'Jul 28 *', 'Aug 28 *', 'Sep 28 *', 'Oct 28 *'
  ];
  monthRates: string[] = Array(24).fill('');

  // The 7 Left Menu items (used by @for in <mat-sidenav>)
  menuItems = [
    { icon: '&#128196;', name: 'Templates' },    { icon: '&#128181;', name: 'Flat Pricing' },
    { icon: '&#128221;', name: 'Contracts' },    { icon: '&#127991;', name: 'Agreements' },
    { icon: '&#128202;', name: 'Reports' },      { icon: '&#128666;', name: 'Freight' },
    { icon: '&#9881;',   name: 'Settings' }
  ];

  // The 6 Reports tiles (used by @for on the Reports screen)
  reportCards = [
    { icon: '&#128339;', title: 'Register History' },  { icon: '&#36;',     title: 'Market Details' },
    { icon: '&#128197;', title: 'Year over Year' },    { icon: '&#128202;', title: 'AR Aging Detail' },
    { icon: '&#128200;', title: 'AR Weekly Trending' },{ icon: '&#128269;', title: 'Current Millfeed Values' }
  ];

  // The 17 Settings Cache rows (used by @for on the Settings screen)
  cacheList: any = [
    { name: 'U O F M Conversion', count: 30377 }, { name: 'Template',           count: 26057 },
    { name: 'Freight Rate',       count: 15789 }, { name: 'Sold To',            count: 14314 },
    { name: 'Ship To',            count: 13377 }, { name: 'Product',            count: 10889 },
    { name: 'Contract',           count: 9474 },  { name: 'Producing Cost',     count: 6266 },
    { name: 'Component',          count: 2711 },  { name: 'Template Site',      count: 2176 },
    { name: 'Warehouse Item',     count: 1267 },  { name: 'Agreement',          count: 568 },
    { name: 'Site',               count: 309 },   { name: 'Employee',           count: 277 },
    { name: 'Csr',                count: 163 },   { name: 'Transport Class',    count: 55 },
    { name: 'Margin Reason Code', count: 41 }
  ];

  territoryList = ['Northeast - NE01', 'Midwest - MW02', 'West - WE03'];
  customerList  = ['CUST020734 - CLIFTON BAKERY, CLIFTON, NJ', 'CUST019200 - SYSCO CINCINNATI (Knight)'];

  displayedTemplates: any = [];
  displayedContracts: any = [];

  // Runs when you click any of the 7 Left Menu items (5S .includes() removes repeated name == checks!)
  selectMenu(name: string) {
    this.activeMenu = name;
    this.showSearchModal = ['Templates', 'Flat Pricing', 'Contracts', 'Agreements'].includes(name);
    this.showAddFreightModal = false;
  }

  // Runs when you click "Search" inside the Search Popup Modal
  runUnifiedSearch() {
    this.displayedTemplates = [{ id: '48210', export: 'No', lastDate: '11/13/2026', shipTo: this.selectedCustomer, shipFrom: '1001 - ALBANY NY' }];
    this.displayedContracts = [{ id: 'CTR-90042', date: '11/13/2026', po: 'PO-77412', soldTo: this.selectedCustomer, shipTo: 'CLIFTON, NJ', site: '1001 - ALBANY NY', price: '24.50', availBal: '2,200 CWT' }];
    this.searchResultBanner = 'Loaded Flat Pricing for ' + this.selectedCustomer + ' (' + this.marketDate + ')';
    this.showSearchModal = false;
  }

  // Copies the Nov 26 rate across all 24 monthly boxes when you click the teal down-arrow button!
  copyFirstRateToAll() { this.monthRates = this.monthRates.map(() => this.monthRates[0]); }

  // Saves the new Freight Rate from the modal into freightList() Signal -> computed() auto-updates Vault Lanes!
  saveNewFreightRate() {
    this.freightList.update(rows => [...rows, {
      selected: false, shipTo: this.newFreight.shipTo, shipFrom: this.newFreight.shipFrom,
      stcc: this.newFreight.stcc, mode: this.newFreight.mode, pack: this.newFreight.pack,
      c1: this.monthRates[0], c2: this.monthRates[1] || this.monthRates[0], c3: this.monthRates[2] || this.monthRates[0],
      c4: this.monthRates[3] || this.monthRates[0], c5: this.monthRates[4] || this.monthRates[0]
    }]);
    this.newFreight = { shipFrom: '', shipTo: '', stcc: '', mode: '', pack: '' };
    this.monthRates = Array(24).fill('');
    this.showAddFreightModal = false;
  }

  // Checks if at least 1 checkbox is ticked in freightList() (wakes up Delete Freight button)
  hasSelectedRows(): boolean { return this.freightList().some((r: any) => r.selected); }

  // Deletes checked rows via .update() & computed() auto-updates Vault Lanes!
  deleteSelected() {
    this.freightList.update(rows => rows.filter((r: any) => !r.selected));
  }

  // Zeroes out all 17 cache counts when you click "Flush All" on Settings
  flushAllCache() { for (let item of this.cacheList) { item.count = 0; } }
}
