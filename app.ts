import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-root',
  imports: [FormsModule, MatToolbarModule, MatSidenavModule, MatButtonModule, MatCardModule],
  styles: [`
    .top-bar   { background: white; color: #334155; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #e2e8f0; height: 48px; padding: 0 16px; }
    .sub-bar   { background: white; color: #1e293b; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #e2e8f0; padding: 10px 20px; font-size: 13px; }
    .tab-bar   { display: flex; gap: 24px; padding: 0 20px; border-bottom: 1px solid #e2e8f0; font-size: 13px; background: white; }
    .tab-act   { padding: 10px 4px; border: none; background: none; font-weight: bold; border-bottom: 3px solid #e04f16; }
    .drawer    { width: 200px; background: white; border-right: 1px solid #e2e8f0; padding: 10px 0; }
    .nav-item  { display: block; width: 100%; text-align: left; padding: 10px 18px; border: none; background: none; cursor: pointer; font-size: 14px; color: #334155; }
    .active    { background: #fff7ed; color: #e04f16; font-weight: bold; border-left: 4px solid #e04f16; }
    .main      { padding: 20px; min-height: 85vh; background: white; }
    .act-bar   { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
    .icon-cir  { border: 1px solid #cbd5e1; background: white; border-radius: 50%; width: 30px; height: 30px; cursor: pointer; margin-right: 6px; }
    .btn-out   { background: white; color: #1e293b; border: 1px solid #334155; padding: 7px 14px; border-radius: 4px; cursor: pointer; font-size: 13px; margin-left: 8px; }
    .btn-new   { background: #e04f16; color: white; border: none; padding: 8px 16px; border-radius: 4px; font-weight: bold; cursor: pointer; font-size: 13px; margin-left: 8px; }
    .btn-new:disabled { background: #f5b097; cursor: not-allowed; }
    table      { width: 100%; border-collapse: collapse; font-size: 12px; white-space: nowrap; }
    th, td     { padding: 9px 8px; border-bottom: 1px solid #e2e8f0; text-align: left; color: #334155; }
    th         { background: #f8fafc; border-bottom: 1px solid #cbd5e1; }
    .backdrop  { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(15,23,42,0.35); display: flex; justify-content: center; align-items: center; z-index: 999; }
    .modal-box { background: white; width: 410px; border-radius: 6px; box-shadow: 0 10px 25px rgba(0,0,0,0.25); padding: 20px 24px; }
    .fld-box   { width: 100%; padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 4px; margin-bottom: 10px; box-sizing: border-box; font-size: 13px; }
    .tgl-on    { background: #e04f16; color: white; border: 1px solid #e04f16; padding: 6px 14px; cursor: pointer; font-weight: bold; }
    .tgl-off   { background: white; color: #334155; border: 1px solid #cbd5e1; padding: 6px 14px; cursor: pointer; }
    .rpt-grid  { display: grid; grid-template-columns: repeat(4, 210px); gap: 20px; }
    .rpt-card  { border: 1px solid #e2e8f0; border-radius: 6px; padding: 26px 14px; text-align: center; cursor: pointer; }
    .cache-row { display: flex; justify-content: space-between; align-items: center; padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 13px; }
  `],
  template: `
    <mat-toolbar class="top-bar">
      <div>
        <button mat-button (click)="sidenav.toggle()" style="color:#e04f16; font-weight:bold;">&#9665;|</button>
        <span style="font-size:17px; color:#64748b;"><span style="color:#e04f16;">&#9670;</span> <strong>Ardent Mills</strong></span>
      </div>
      <div>
        <span style="font-size:12.5px; background:#fff7ed; color:#e04f16; padding:4px 10px; border-radius:12px; margin-right:10px;">
          &#128666; Vault Lanes: <strong>{{ freightCount() }}</strong>
        </span>
        <button class="icon-cir">?</button>
      </div>
    </mat-toolbar>

    <mat-sidenav-container>
      <mat-sidenav #sidenav mode="side" opened class="drawer">
        @for (item of menuItems; track item.name) {
          <button class="nav-item" [class.active]="activeMenu == item.name" (click)="selectMenu(item.name)">
            <span [innerHTML]="item.icon"></span> &nbsp; {{ item.name }}
          </button>
        }
      </mat-sidenav>

      <mat-sidenav-content>
        @if (activeMenu != 'Reports' && activeMenu != 'Settings') {
          <div class="sub-bar">
            <span><strong>&#127760; {{ location }}</strong> &nbsp;&nbsp; <strong>&#128506; Ship To:</strong> {{ selectedCustomer || shipToHeader }}</span>
            <button class="icon-cir" (click)="showSearchModal = true">&#128269;</button>
          </div>
        }

        @if (activeMenu == 'Templates') {
          <div class="tab-bar"><button class="tab-act">Active Templates</button><button class="tab-act" style="border:none; font-weight:normal;">Manage Reports</button></div>
          <div class="main">
            <div class="act-bar">
              <div><button class="icon-cir">&#9776;</button><button class="icon-cir" (click)="showSearchModal = true">&#9047;</button><button class="icon-cir">&#128100;</button><button class="icon-cir">&#10227;</button></div>
              <div><button class="btn-out" [disabled]="true">Delete Template</button><button class="btn-out">Mass Change</button><button class="btn-new">New Template</button></div>
            </div>
            <table>
              <tr><th><input type="checkbox"></th><th>Actions</th><th>Template Id</th><th>Export</th><th>Last Date Contracted</th><th>Ship To</th><th>Ship From</th><th>Trans Type</th><th>Delivery Term</th></tr>
              @for (t of displayedTemplates; track t.id) {
                <tr><td><input type="checkbox"></td><td>&#9998;</td><td><strong>{{ t.id }}</strong></td><td>{{ t.export }}</td><td>{{ t.lastDate }}</td><td>{{ t.shipTo }}</td><td>{{ t.shipFrom }}</td><td>Truck</td><td>Delivered</td></tr>
              }
            </table>
          </div>
        }

        @if (activeMenu == 'Flat Pricing') {
          <div class="tab-bar"><button class="tab-act">Flat Pricing</button><button class="tab-act" style="border:none; font-weight:normal;">Unapplied Orders (0) &nbsp;|&nbsp; Communication History &nbsp;|&nbsp; SNI (0)</button></div>
          <div class="main">
            <div style="border:1px solid #e2e8f0; padding:12px; border-radius:6px;">
              <button class="icon-cir" (click)="showSearchModal = true">&#9047;</button>
              <span style="color:#e04f16;">{{ searchResultBanner || 'There are no templates available - Please set up Customer Template first' }}</span>
            </div>
          </div>
        }

        @if (activeMenu == 'Contracts') {
          <div class="main">
            <h3 style="margin-top:0;">Open Contracts</h3>
            <div class="act-bar">
              <div><button class="icon-cir">&#9776;</button><button class="icon-cir" (click)="showSearchModal = true">&#9047;</button><select class="fld-box" style="width:110px; margin:0;"><option>Open</option></select></div>
              <div><button class="btn-out">Contract Balance Report</button><button class="btn-new" [disabled]="displayedContracts.length == 0">Manage Contract</button></div>
            </div>
            <table>
              <tr><th><input type="checkbox"></th><th>Actions</th><th>ID</th><th>Date &darr;</th><th>PO-Booking Number</th><th>Sold To</th><th>Ship To</th><th>Site</th><th>Item Price</th><th>Available Balance</th><th>Delivery Term</th></tr>
              @for (c of displayedContracts; track c.id) {
                <tr><td><input type="checkbox"></td><td>&#9998;</td><td><strong>{{ c.id }}</strong></td><td>{{ c.date }}</td><td>{{ c.po }}</td><td>{{ c.soldTo }}</td><td>{{ c.shipTo }}</td><td>{{ c.site }}</td><td>$ {{ c.price }}</td><td>{{ c.availBal }}</td><td>Delivered</td></tr>
              }
            </table>
          </div>
        }

        @if (activeMenu == 'Agreements') {
          <div class="main">
            <div class="act-bar" style="border:1px solid #e2e8f0; padding:12px; background:#f8fafc;">
              <span>Parent Account: <strong>{{ selectedCustomer || '&ndash;' }}</strong></span>
              <div><label><input type="checkbox"> Show Pricing</label><button class="btn-out">&#128196; Copy Agreement</button><button class="btn-new">+ New Agreement</button></div>
            </div>
          </div>
        }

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

        @if (activeMenu == 'Freight') {
          <div class="main">
            <div class="act-bar">
              <button class="icon-cir">&#9047;</button>
              <div>
                <button class="btn-out" [disabled]="!hasSelectedRows()" (click)="deleteSelected()">Delete Freight</button>
                <button class="btn-out">Export to Excel</button>
                <button class="btn-out">Upload Freight Excel</button>
                <button class="btn-new" (click)="addQuickFreightRow()">+ New Freight Rate</button>
              </div>
            </div>
            <table>
              <tr><th>Select</th><th>Edit</th><th>Ship To</th><th>Ship From</th><th>STCC Code</th><th>Mode</th><th>Pack Type</th><th>Cost 01</th><th>Cost 02</th><th>Cost 03</th><th>Cost 04</th><th>Cost 05</th></tr>
              @for (row of freightList; track row) {
                <tr>
                  <td><input type="checkbox" [(ngModel)]="row.selected"></td><td>&#9998;</td><td>{{ row.shipTo }}</td><td>{{ row.shipFrom }}</td><td>{{ row.stcc }}</td><td>{{ row.mode }}</td><td>{{ row.pack }}</td>
                  <td>{{ row.c1 }}</td><td>{{ row.c2 }}</td><td>{{ row.c3 }}</td><td>{{ row.c3 }}</td><td>{{ row.c3 }}</td>
                </tr>
              }
            </table>
          </div>
        }

        @if (activeMenu == 'Settings') {
          <div class="main">
            <div class="act-bar"><strong>Settings &rarr; Cache Panel</strong><button class="btn-out" (click)="flushAllCache()">Flush All</button></div>
            @for (item of cacheList; track item.name) {
              <div class="cache-row">
                <span><strong>{{ item.name }}</strong> &ndash; {{ item.count }} cached entries</span>
                <button class="icon-cir" (click)="item.count = 0">&#10005;</button>
              </div>
            }
          </div>
        }

        @if (showSearchModal) {
          <div class="backdrop">
            <div class="modal-box">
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
                <button class="btn-out" style="margin-left:0;" (click)="showSearchModal = false">Cancel</button>
                <button class="btn-new" [disabled]="selectedTerritory == '' || selectedCustomer == ''" (click)="runUnifiedSearch()">Search</button>
              </div>
            </div>
          </div>
        }

      </mat-sidenav-content>
    </mat-sidenav-container>
  `
})
export class App {
  freightList: any = [
    { selected: false, shipTo: 'CUST020734 - CLIFTON BAKERY, CLIFTON, NJ', shipFrom: '1001 - ALBANY NY, ALBANY, NY',              stcc: '2041110', mode: 'Truck', pack: 'Bulk', c1: '3.29', c2: '3.29', c3: '3.23' },
    { selected: false, shipTo: 'CUST020734 - CLIFTON BAKERY, CLIFTON, NJ', shipFrom: '1001 - ALBANY NY, ALBANY, NY',              stcc: '2041111', mode: 'Truck', pack: 'Sack', c1: '2.66', c2: '2.66', c3: '2.61' },
    { selected: false, shipTo: 'CUST020734 - CLIFTON BAKERY, CLIFTON, NJ', shipFrom: '1022 - MARTINS CREEK PA, EASTON, PA',       stcc: '2041110', mode: 'Truck', pack: 'Bulk', c1: '2.45', c2: '2.45', c3: '2.40' },
    { selected: false, shipTo: 'CUST020734 - CLIFTON BAKERY, CLIFTON, NJ', shipFrom: '1022 - MARTINS CREEK PA, EASTON, PA',       stcc: '2041111', mode: 'Truck', pack: 'Sack', c1: '2.02', c2: '2.02', c3: '2.02' },
    { selected: false, shipTo: 'CUST020734 - CLIFTON BAKERY, CLIFTON, NJ', shipFrom: '1023 - MOUNT POCONO PA, POCONO SUMMIT, PA', stcc: '2041110', mode: 'Truck', pack: 'Bulk', c1: '2.20', c2: '2.20', c3: '2.14' }
  ];

  freightCount       = signal(this.freightList.length);
  activeMenu         = 'Templates';
  showSearchModal    = true;
  searchByMode       = 'All';
  location           = 'US01 - Ardent Mills, LLC';
  selectedTerritory  = '';
  selectedCustomer   = '';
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
  customerList  = ['CUST020734 - CLIFTON BAKERY, CLIFTON, NJ', 'CUST019200 - SYSCO CINCINNATI (Knight)'];

  displayedTemplates: any = [];
  displayedContracts: any = [];

  selectMenu(name: string) {
    this.activeMenu = name;
    this.showSearchModal = (name == 'Templates' || name == 'Flat Pricing' || name == 'Contracts' || name == 'Agreements');
  }

  runUnifiedSearch() {
    this.displayedTemplates = [{ id: '48210', export: 'No', lastDate: '11/13/2026', shipTo: this.selectedCustomer, shipFrom: '1001 - ALBANY NY' }];
    this.displayedContracts = [{ id: 'CTR-90042', date: '11/13/2026', po: 'PO-77412', soldTo: this.selectedCustomer, shipTo: 'CLIFTON, NJ', site: '1001 - ALBANY NY', price: '24.50', availBal: '2,200 CWT' }];
    this.searchResultBanner = 'Loaded Flat Pricing for ' + this.selectedCustomer + ' (' + this.marketDate + ')';
    this.showSearchModal = false;
  }

  addQuickFreightRow() {
    this.freightList.push({ selected: false, shipTo: 'SYSCO CINCINNATI, OH', shipFrom: '1002 - ALTON IL (Knight Drop)', stcc: '2041111', mode: 'Truck', pack: 'Sack', c1: '2.80', c2: '2.80', c3: '2.80' });
    this.freightCount.set(this.freightList.length);
  }

  hasSelectedRows(): boolean { return this.freightList.some((r: any) => r.selected); }

  deleteSelected() {
    this.freightList = this.freightList.filter((r: any) => !r.selected);
    this.freightCount.set(this.freightList.length);
  }

  flushAllCache() { for (let item of this.cacheList) { item.count = 0; } }
}
