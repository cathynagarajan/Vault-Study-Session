// ============================================================================
// CATHY'S ARDENT MILLS VAULT PORTAL (PHASE 2: CHILD COMPONENTS + ROUTING EDITION)
// ============================================================================

// 1. IMPORTS: Delivering Angular, Router, Material & our shared VaultService
import { Component, ViewEncapsulation, inject } from '@angular/core';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router'; // Router = changes URL; RouterOutlet = <router-outlet /> slot!
import { FormsModule } from '@angular/forms';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { VaultService } from './vault.service';

// 2. @COMPONENT: ViewEncapsulation.None shares our 1 clean CSS block with routed child components (contracts.ts & freight.ts)!
@Component({
  selector: 'app-root',
  encapsulation: ViewEncapsulation.None,
  imports: [RouterOutlet, FormsModule, MatToolbarModule, MatSidenavModule, MatButtonModule, MatCardModule],
  styles: [`
    /* GROUP 1: SHARED FLEXBOX + OUTER FRAME, STRIPS & LEFT MENU */
    .top-bar, .sub-bar, .act-bar, .cache-row { display: flex; justify-content: space-between; align-items: center; }
    .top-bar   { background: white; color: #334155; border-bottom: 1px solid #e2e8f0; height: 48px; padding: 0 16px; }
    .sub-bar   { background: white; color: #1e293b; border-bottom: 1px solid #e2e8f0; padding: 10px 20px; font-size: 13px; }
    .tab-bar   { display: flex; gap: 24px; padding: 0 20px; border-bottom: 1px solid #e2e8f0; font-size: 13px; background: white; }
    .tab-act   { padding: 10px 4px; border: none; background: none; font-weight: bold; border-bottom: 3px solid #e04f16; }
    .drawer    { width: 200px; background: white; border-right: 1px solid #e2e8f0; padding: 10px 0; }
    .nav-item  { display: block; width: 100%; text-align: left; padding: 10px 18px; border: none; background: none; cursor: pointer; font-size: 14px; color: #334155; }
    .active    { background: #fff7ed; color: #e04f16; font-weight: bold; border-left: 4px solid #e04f16; }
    .main      { padding: 20px; min-height: 85vh; background: white; }

    /* GROUP 2: ACTION BUTTON BAR & DATA TABLES */
    .act-bar   { margin-bottom: 14px; }
    .icon-cir  { border: 1px solid #cbd5e1; background: white; border-radius: 50%; width: 30px; height: 30px; cursor: pointer; margin-right: 6px; }
    .btn-out   { background: white !important; color: #1e293b !important; border-color: #334155 !important; border-radius: 4px !important; font-size: 13px; margin-left: 8px; }
    .btn-new   { background: #e04f16 !important; color: white !important; border-radius: 4px !important; font-weight: bold; font-size: 13px; margin-left: 8px; }
    .btn-new:disabled { background: #f5b097 !important; color: white !important; cursor: not-allowed; }
    table      { width: 100%; border-collapse: collapse; font-size: 12px; white-space: nowrap; }
    th, td     { padding: 9px 8px; border-bottom: 1px solid #e2e8f0; text-align: left; color: #334155; }
    th         { background: #f8fafc; border-bottom: 1px solid #cbd5e1; }

    /* GROUP 3: CENTERED POPUP MODALS, REPORTS GRID & SETTINGS CACHE ROWS */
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

  // 3. TEMPLATE: Outer Vault Shell + <router-outlet /> for /contracts & /freight!
  template: `
    <!-- STRIP 1: TOP ROOF CEILING (<mat-toolbar>) -->
    <mat-toolbar class="top-bar">
      <div>
        <button mat-button (click)="sidenav.toggle()" style="color:#e04f16; font-weight:bold;">&#9665;|</button>
        <span style="font-size:17px; color:#64748b;"><span style="color:#e04f16;">&#9670;</span> <strong>Ardent Mills</strong></span>
      </div>
      <div>
        <span style="font-size:12.5px; background:#fff7ed; color:#e04f16; padding:4px 10px; border-radius:12px; margin-right:10px;">
          &#128666; Vault Lanes: <strong>{{ vault.freightCount() }}</strong>
        </span>
        <button class="icon-cir">?</button>
      </div>
    </mat-toolbar>

    <!-- MAIN FRAME BELOW CEILING: Left Menu (<mat-sidenav>) + Right Workspace (<mat-sidenav-content>) -->
    <mat-sidenav-container>

      <!-- LEFT MENU: Clicking Contracts routes to /contracts; clicking Freight routes to /freight! -->
      <mat-sidenav #sidenav mode="side" opened class="drawer">
        @for (item of menuItems; track item.name) {
          <button class="nav-item" [class.active]="vault.activeMenu == item.name" (click)="selectMenu(item.name)">
            <span [innerHTML]="item.icon"></span> &nbsp; {{ item.name }}
          </button>
        }
      </mat-sidenav>

      <!-- RIGHT-HAND WORKSPACE -->
      <mat-sidenav-content>

        <!-- STRIP 2 (CUSTOMER SUB-BAR): Shows on every screen EXCEPT Reports and Settings -->
        @if (vault.activeMenu != 'Reports' && vault.activeMenu != 'Settings') {
          <div class="sub-bar">
            <span><strong>&#127760; {{ vault.location }}</strong> &nbsp;&nbsp; <strong>&#128506; Ship To:</strong> {{ vault.selectedCustomer || shipToHeader }}</span>
            <button class="icon-cir" (click)="vault.showSearchModal = true">&#128269;</button>
          </div>
        }

        <!-- ROUTER OUTLET: Angular plugs Contracts (/contracts) or Freight (/freight) right into this slot! -->
        <router-outlet />

        <!-- SCREEN 1: TEMPLATES -->
        @if (vault.activeMenu == 'Templates') {
          <div class="tab-bar"><button class="tab-act">Active Templates</button><button class="tab-act" style="border:none; font-weight:normal;">Manage Reports</button></div>
          <div class="main">
            <div class="act-bar">
              <div><button class="icon-cir">&#9776;</button><button class="icon-cir" (click)="vault.showSearchModal = true">&#9047;</button><button class="icon-cir">&#128100;</button><button class="icon-cir">&#10227;</button></div>
              <div><button mat-stroked-button class="btn-out" [disabled]="true">Delete Template</button><button mat-stroked-button class="btn-out">Mass Change</button><button mat-flat-button class="btn-new">New Template</button></div>
            </div>
            <table>
              <tr><th><input type="checkbox"></th><th>Actions</th><th>Template Id</th><th>Export</th><th>Last Date Contracted</th><th>Ship To</th><th>Ship From</th><th>Trans Type</th><th>Delivery Term</th></tr>
              @for (t of displayedTemplates; track t.id) {
                <tr><td><input type="checkbox"></td><td>&#9998;</td><td><strong>{{ t.id }}</strong></td><td>{{ t.export }}</td><td>{{ t.lastDate }}</td><td>{{ t.shipTo }}</td><td>{{ t.shipFrom }}</td><td>Truck</td><td>Delivered</td></tr>
              }
            </table>
          </div>
        }

        <!-- SCREEN 2: FLAT PRICING -->
        @if (vault.activeMenu == 'Flat Pricing') {
          <div class="tab-bar"><button class="tab-act">Flat Pricing</button><button class="tab-act" style="border:none; font-weight:normal;">Unapplied Orders (0) &nbsp;|&nbsp; Communication History &nbsp;|&nbsp; SNI (0)</button></div>
          <div class="main">
            <div style="border:1px solid #e2e8f0; padding:12px; border-radius:6px;">
              <button class="icon-cir" (click)="vault.showSearchModal = true">&#9047;</button>
              <span style="color:#e04f16;">{{ searchResultBanner || 'There are no templates available - Please set up Customer Template first' }}</span>
            </div>
          </div>
        }

        <!-- SCREEN 4: AGREEMENTS -->
        @if (vault.activeMenu == 'Agreements') {
          <div class="main">
            <div class="act-bar" style="border:1px solid #e2e8f0; padding:12px; background:#f8fafc;">
              <span>Parent Account: <strong>{{ vault.selectedCustomer || '&ndash;' }}</strong></span>
              <div><label><input type="checkbox"> Show Pricing</label><button mat-stroked-button class="btn-out">&#128196; Copy Agreement</button><button mat-flat-button class="btn-new">+ New Agreement</button></div>
            </div>
          </div>
        }

        <!-- SCREEN 5: REPORTS -->
        @if (vault.activeMenu == 'Reports') {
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

        <!-- SCREEN 7: SETTINGS -> CACHE PANEL -->
        @if (vault.activeMenu == 'Settings') {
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
        @if (vault.showSearchModal) {
          <div class="backdrop" (click)="vault.showSearchModal = false">
            <div class="modal-box" (click)="$event.stopPropagation()">
              <div class="act-bar">
                <strong>Search {{ vault.activeMenu }}</strong>
                <button style="border:none; background:none; font-size:18px; cursor:pointer;" (click)="vault.showSearchModal = false">&#10005;</button>
              </div>

              @if (vault.activeMenu != 'Flat Pricing') {
                <div style="margin-bottom:12px;">
                  <button [class]="searchByMode == 'All' ? 'tgl-on' : 'tgl-off'" (click)="searchByMode = 'All'">&#10003; All</button>
                  <button [class]="searchByMode != 'All' ? 'tgl-on' : 'tgl-off'" (click)="searchByMode = 'Specific'">{{ vault.activeMenu }} ID</button>
                </div>
              }

              <div style="font-size:11px; color:#64748b;">Location *</div>
              <input class="fld-box" [(ngModel)]="vault.location">

              <div style="font-size:11px; color:#64748b;">Select a territory *</div>
              <select class="fld-box" [(ngModel)]="selectedTerritory">
                <option value="">Select a territory *</option>
                @for (ter of territoryList; track ter) { <option [value]="ter">{{ ter }}</option> }
              </select>

              <div style="font-size:11px; color:#64748b;">Select Customer / Parent *</div>
              <select class="fld-box" [(ngModel)]="vault.selectedCustomer">
                <option value="">Select Customer / Parent *</option>
                @for (cust of vault.customerList; track cust) { <option [value]="cust">{{ cust }}</option> }
              </select>

              @if (vault.activeMenu == 'Flat Pricing') {
                <div style="font-size:11px; color:#64748b;">Market Date * (MM/DD/YYYY)</div>
                <input class="fld-box" [(ngModel)]="marketDate">
              }

              <div class="act-bar" style="margin-top:10px; margin-bottom:0;">
                <button mat-stroked-button class="btn-out" style="margin-left:0;" (click)="vault.showSearchModal = false">Cancel</button>
                <button mat-flat-button class="btn-new" [disabled]="selectedTerritory == '' || vault.selectedCustomer == ''" (click)="runUnifiedSearch()">Search</button>
              </div>
            </div>
          </div>
        }

      </mat-sidenav-content>
    </mat-sidenav-container>
  `
})
// 4. THE SHELL BRAIN (export class App)
export class App {
  vault  = inject(VaultService);
  router = inject(Router);

  searchByMode       = 'All';
  selectedTerritory  = '';
  marketDate         = '11/13/2026';
  searchResultBanner = '';
  selectedReport     = '';
  shipToHeader       = 'CUST020734 - CLIFTON BAKERY, CLIFTON, NJ';

  menuItems = [
    { icon: '&#128196;', name: 'Templates' },    { icon: '&#128181;', name: 'Flat Pricing' },
    { icon: '&#128221;', name: 'Contracts' },    { icon: '&#127991;', name: 'Agreements' },
    { icon: '&#128202;', name: 'Reports' },      { icon: '&#128666;', name: 'Freight' },
    { icon: '&#9881;',   name: 'Settings' }
  ];

  reportCards = [
    { icon: '&#128339;', title: 'Register History' },  { icon: '&#36;',     title: 'Market Details' },
    { icon: '&#128197;', title: 'Year over Year' },    { icon: '&#128202;', title: 'AR Aging Detail' },
    { icon: '&#128200;', title: 'AR Weekly Trending' },{ icon: '&#128269;', title: 'Current Millfeed Values' }
  ];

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
  displayedTemplates: any = [];

  // Keeps Left Menu highlight synced if you type /contracts or /freight directly in URL bar or click Browser Back!
  constructor() {
    this.router.events.subscribe(ev => {
      if (ev instanceof NavigationEnd) {
        if (ev.urlAfterRedirects === '/contracts') {
          this.vault.activeMenu = 'Contracts';
        } else if (ev.urlAfterRedirects === '/freight') {
          this.vault.activeMenu = 'Freight';
          this.vault.showSearchModal = false;
        } else if (['Contracts', 'Freight'].includes(this.vault.activeMenu)) {
          this.vault.activeMenu = 'Templates';
        }
      }
    });
  }

  // Runs when you click any of the 7 Left Menu items -> routes /contracts & /freight via Angular Router!
  selectMenu(name: string) {
    this.vault.activeMenu = name;
    this.vault.showSearchModal = ['Templates', 'Flat Pricing', 'Contracts', 'Agreements'].includes(name);
    if (name === 'Contracts') {
      this.router.navigate(['/contracts']);
    } else if (name === 'Freight') {
      this.router.navigate(['/freight']);
    } else {
      this.router.navigate(['/']);
    }
  }

  // Runs when you click "Search" inside the Search Popup Modal
  runUnifiedSearch() {
    this.displayedTemplates = [{ id: '48210', export: 'No', lastDate: '11/13/2026', shipTo: this.vault.selectedCustomer, shipFrom: '1001 - ALBANY NY' }];
    this.vault.displayedContracts = [{ id: 'CTR-90042', date: '11/13/2026', po: 'PO-77412', soldTo: this.vault.selectedCustomer, shipTo: 'CLIFTON, NJ', site: '1001 - ALBANY NY', price: '24.50', availBal: '2,200 CWT' }];
    this.searchResultBanner = 'Loaded Flat Pricing for ' + this.vault.selectedCustomer + ' (' + this.marketDate + ')';
    this.vault.showSearchModal = false;
  }

  // Zeroes out all 17 cache counts when you click "Flush All" on Settings
  flushAllCache() { for (let item of this.cacheList) { item.count = 0; } }
}
