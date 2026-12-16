$appDir = "$env:USERPROFILE\Documents\hello-cathy\src\app"
$portDir = "$env:USERPROFILE\Desktop\Cathy_Angular_Portfolio"
if ((Test-Path "$portDir\Class9_Vault_Final_Backup.txt") -and -not (Test-Path "$portDir\Class9_Vault_Phase1_Backup.txt")) {
  Copy-Item "$portDir\Class9_Vault_Final_Backup.txt" "$portDir\Class9_Vault_Phase1_Backup.txt"
}

Set-Content -Path "$appDir\vault.service.ts" -Encoding UTF8 -Value @'
// ============================================================================
// VAULT.SERVICE.TS -- SHARED DATA & COMPUTED CUSTOMER-FILTERED SIGNALS
// ============================================================================
import { Injectable, signal, computed } from '@angular/core';

@Injectable({ providedIn: 'root' }) // providedIn: 'root' = ONE shared pantry across the whole app!
export class VaultService {
  // Active Ship-To Customer Signal (drives customer filtering + top sub-bar + URL ?shipTo=...)
  activeCustomer = signal<string>('CUST020734 - CLIFTON BAKERY, CLIFTON, NJ');

  // Master Freight List across Customers (Clifton Bakery + Sysco Cincinnati + Continental Mills)
  freightList = signal<any[]>([
    { selected: false, shipTo: 'CUST020734 - CLIFTON BAKERY, CLIFTON, NJ', shipFrom: '1001 - ALBANY NY, ALBANY, NY',              stcc: '2041110', mode: 'Truck', pack: 'Bulk', c1: '3.29', c2: '3.29', c3: '3.23' },
    { selected: false, shipTo: 'CUST020734 - CLIFTON BAKERY, CLIFTON, NJ', shipFrom: '1001 - ALBANY NY, ALBANY, NY',              stcc: '2041111', mode: 'Truck', pack: 'Sack', c1: '2.66', c2: '2.66', c3: '2.61' },
    { selected: false, shipTo: 'CUST020734 - CLIFTON BAKERY, CLIFTON, NJ', shipFrom: '1022 - MARTINS CREEK PA, EASTON, PA',       stcc: '2041110', mode: 'Truck', pack: 'Bulk', c1: '2.45', c2: '2.45', c3: '2.40' },
    { selected: false, shipTo: 'CUST020734 - CLIFTON BAKERY, CLIFTON, NJ', shipFrom: '1022 - MARTINS CREEK PA, EASTON, PA',       stcc: '2041111', mode: 'Truck', pack: 'Sack', c1: '2.02', c2: '2.02', c3: '2.02' },
    { selected: false, shipTo: 'CUST020734 - CLIFTON BAKERY, CLIFTON, NJ', shipFrom: '1023 - MOUNT POCONO PA, POCONO SUMMIT, PA', stcc: '2041110', mode: 'Truck', pack: 'Bulk', c1: '2.20', c2: '2.20', c3: '2.14' },
    { selected: false, shipTo: 'CUST019200 - SYSCO CINCINNATI (Knight)',                  shipFrom: '1002 - ALTON IL, ALTON, IL',                stcc: '2041110', mode: 'Truck', pack: 'Bulk', c1: '2.85',  c2: '2.85', c3: '2.80', c4: '2.80', c5: '2.80' },
    { selected: false, shipTo: 'CUST019200 - SYSCO CINCINNATI (Knight)',                  shipFrom: '1002 - ALTON IL, ALTON, IL',                stcc: '2041111', mode: 'Rail',  pack: 'Sack', c1: '2.40',  c2: '2.40', c3: '2.35', c4: '2.35', c5: '2.35' },
    { selected: false, shipTo: 'CUST000551 - FLOWERS BAKERIES VILLA RICA GA, VILLA RICA, GA', shipFrom: '1016 - HASTINGS MN, HASTINGS, MN',      stcc: '2041111', mode: 'Truck', pack: 'Sack', c1: '10.23', c2: '9.76', c3: '9.76', c4: '9.76', c5: '9.62' },
    { selected: false, shipTo: 'CUST000551 - FLOWERS BAKERIES VILLA RICA GA, VILLA RICA, GA', shipFrom: '1039 - PORT REDWING FL, GIBSONTON, FL', stcc: '2041111', mode: 'Truck', pack: 'Sack', c1: '3.08',  c2: '2.83', c3: '2.83', c4: '2.83', c5: '2.76' }
  ]);

  // 5S Chained computed() Signals: Shows ONLY the active customer's freight records & lane count!
  filteredFreightList = computed(() => this.freightList().filter(r => r.shipTo === this.activeCustomer()));
  freightCount        = computed(() => this.filteredFreightList().length);

  // Shared Navigation, Search Modal & Dropdown State
  activeMenu       = 'Templates';
  showSearchModal  = true;
  location         = 'US01 - Ardent Mills, LLC';
  selectedCustomer = '';
  customerList     = [
    'CUST020734 - CLIFTON BAKERY, CLIFTON, NJ',
    'CUST019200 - SYSCO CINCINNATI (Knight)',
    'CUST000551 - FLOWERS BAKERIES VILLA RICA GA, VILLA RICA, GA'
  ];

  displayedTemplates: any[] = [];
  displayedContracts: any[] = [];
  searchResultBanner = '';

  // Switches active customer cleanly & clears any leftover row checkmarks from previous customer
  setCustomer(cust: string) {
    if (!cust) return;
    this.selectedCustomer = cust;
    this.activeCustomer.set(cust);
    this.freightList.update(rows => rows.map(r => ({ ...r, selected: false })));
  }
}
'@

Set-Content -Path "$appDir\templates.ts" -Encoding UTF8 -Value @'
// ============================================================================
// TEMPLATES.TS -- STANDALONE ROUTED COMPONENT FOR /templates
// ============================================================================
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { VaultService } from './vault.service';

@Component({
  selector: 'app-templates',
  imports: [MatButtonModule],
  styles: [`
    .tab-bar  { display: flex; gap: 24px; padding: 0 20px; border-bottom: 1px solid #e2e8f0; font-size: 13px; background: white; }
    .tab-act  { padding: 10px 4px; border: none; background: none; font-weight: bold; border-bottom: 3px solid #e04f16; }
    .main     { padding: 20px; min-height: 85vh; background: white; }
    .act-bar  { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
    .icon-cir { border: 1px solid #cbd5e1; background: white; border-radius: 50%; width: 30px; height: 30px; cursor: pointer; margin-right: 6px; }
    .btn-out  { background: white !important; color: #1e293b !important; border-color: #334155 !important; border-radius: 4px !important; font-size: 13px; margin-left: 8px; }
    .btn-new  { background: #e04f16 !important; color: white !important; border-radius: 4px !important; font-weight: bold; font-size: 13px; margin-left: 8px; }
    .btn-new:disabled { background: #f5b097 !important; color: white !important; cursor: not-allowed; }
    table     { width: 100%; border-collapse: collapse; font-size: 12px; white-space: nowrap; }
    th, td    { padding: 9px 8px; border-bottom: 1px solid #e2e8f0; text-align: left; color: #334155; }
    th        { background: #f8fafc; border-bottom: 1px solid #cbd5e1; }
  `],
  template: `
    <div class="tab-bar">
      <button class="tab-act">Active Templates</button>
      <button class="tab-act" style="border:none; font-weight:normal;">Manage Reports</button>
    </div>
    <div class="main">
      <div class="act-bar">
        <div>
          <button class="icon-cir">&#9776;</button>
          <button class="icon-cir" (click)="vault.showSearchModal = true">&#9047;</button>
          <button class="icon-cir">&#128100;</button>
          <button class="icon-cir">&#10227;</button>
        </div>
        <div>
          <button mat-stroked-button class="btn-out" [disabled]="true">Delete Template</button>
          <button mat-stroked-button class="btn-out">Mass Change</button>
          <button mat-flat-button class="btn-new">New Template</button>
        </div>
      </div>
      <table>
        <tr>
          <th><input type="checkbox"></th><th>Actions</th><th>Template Id</th><th>Export</th>
          <th>Last Date Contracted</th><th>Ship To</th><th>Ship From</th><th>Trans Type</th><th>Delivery Term</th>
        </tr>
        @for (t of vault.displayedTemplates; track t.id) {
          <tr>
            <td><input type="checkbox"></td><td>&#9998;</td><td><strong>{{ t.id }}</strong></td>
            <td>{{ t.export }}</td><td>{{ t.lastDate }}</td><td>{{ t.shipTo }}</td>
            <td>{{ t.shipFrom }}</td><td>Truck</td><td>Delivered</td>
          </tr>
        }
      </table>
    </div>
  `
})
export class Templates {
  vault = inject(VaultService);
}
'@

Set-Content -Path "$appDir\flat-pricing.ts" -Encoding UTF8 -Value @'
// ============================================================================
// FLAT-PRICING.TS -- STANDALONE ROUTED COMPONENT FOR /flat-pricing
// ============================================================================
import { Component, inject } from '@angular/core';
import { VaultService } from './vault.service';

@Component({
  selector: 'app-flat-pricing',
  styles: [`
    .tab-bar  { display: flex; gap: 24px; padding: 0 20px; border-bottom: 1px solid #e2e8f0; font-size: 13px; background: white; }
    .tab-act  { padding: 10px 4px; border: none; background: none; font-weight: bold; border-bottom: 3px solid #e04f16; }
    .main     { padding: 20px; min-height: 85vh; background: white; }
    .icon-cir { border: 1px solid #cbd5e1; background: white; border-radius: 50%; width: 30px; height: 30px; cursor: pointer; margin-right: 6px; }
  `],
  template: `
    <div class="tab-bar">
      <button class="tab-act">Flat Pricing</button>
      <button class="tab-act" style="border:none; font-weight:normal;">Unapplied Orders (0) &nbsp;|&nbsp; Communication History &nbsp;|&nbsp; SNI (0)</button>
    </div>
    <div class="main">
      <div style="border:1px solid #e2e8f0; padding:12px; border-radius:6px;">
        <button class="icon-cir" (click)="vault.showSearchModal = true">&#9047;</button>
        <span style="color:#e04f16;">{{ vault.searchResultBanner || 'There are no templates available - Please set up Customer Template first' }}</span>
      </div>
    </div>
  `
})
export class FlatPricing {
  vault = inject(VaultService);
}
'@

Set-Content -Path "$appDir\contracts.ts" -Encoding UTF8 -Value @'
// ============================================================================
// CONTRACTS.TS -- STANDALONE ROUTED COMPONENT FOR /contracts
// ============================================================================
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { VaultService } from './vault.service';

@Component({
  selector: 'app-contracts',
  imports: [MatButtonModule],
  styles: [`
    .main     { padding: 20px; min-height: 85vh; background: white; }
    .act-bar  { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
    .icon-cir { border: 1px solid #cbd5e1; background: white; border-radius: 50%; width: 30px; height: 30px; cursor: pointer; margin-right: 6px; }
    .fld-box  { padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 4px; box-sizing: border-box; font-size: 13px; }
    .btn-out  { background: white !important; color: #1e293b !important; border-color: #334155 !important; border-radius: 4px !important; font-size: 13px; margin-left: 8px; }
    .btn-new  { background: #e04f16 !important; color: white !important; border-radius: 4px !important; font-weight: bold; font-size: 13px; margin-left: 8px; }
    .btn-new:disabled { background: #f5b097 !important; color: white !important; cursor: not-allowed; }
    table     { width: 100%; border-collapse: collapse; font-size: 12px; white-space: nowrap; }
    th, td    { padding: 9px 8px; border-bottom: 1px solid #e2e8f0; text-align: left; color: #334155; }
    th        { background: #f8fafc; border-bottom: 1px solid #cbd5e1; }
  `],
  template: `
    <!-- SCREEN 3: CONTRACTS (Rendered inside <router-outlet /> when URL is /contracts) -->
    <div class="main">
      <h3 style="margin-top:0;">Open Contracts</h3>
      <div class="act-bar">
        <div>
          <button class="icon-cir">&#9776;</button>
          <button class="icon-cir" (click)="vault.showSearchModal = true">&#9047;</button>
          <select class="fld-box" style="width:110px; margin:0;"><option>Open</option></select>
        </div>
        <div>
          <button mat-stroked-button class="btn-out">Contract Balance Report</button>
          <button mat-flat-button class="btn-new" [disabled]="vault.displayedContracts.length == 0">Manage Contract</button>
        </div>
      </div>
      <table>
        <tr>
          <th><input type="checkbox"></th><th>Actions</th><th>ID</th><th>Date &darr;</th>
          <th>PO-Booking Number</th><th>Sold To</th><th>Ship To</th><th>Site</th>
          <th>Item Price</th><th>Available Balance</th><th>Delivery Term</th>
        </tr>
        @for (c of vault.displayedContracts; track c.id) {
          <tr>
            <td><input type="checkbox"></td><td>&#9998;</td><td><strong>{{ c.id }}</strong></td>
            <td>{{ c.date }}</td><td>{{ c.po }}</td><td>{{ c.soldTo }}</td><td>{{ c.shipTo }}</td>
            <td>{{ c.site }}</td><td>$ {{ c.price }}</td><td>{{ c.availBal }}</td><td>Delivered</td>
          </tr>
        }
      </table>
    </div>
  `
})
export class Contracts {
  // Connects Contracts to our shared VaultService (Search results + Search modal trigger)
  vault = inject(VaultService);
}
'@

Set-Content -Path "$appDir\agreements.ts" -Encoding UTF8 -Value @'
// ============================================================================
// AGREEMENTS.TS -- STANDALONE ROUTED COMPONENT FOR /agreements
// ============================================================================
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { VaultService } from './vault.service';

@Component({
  selector: 'app-agreements',
  imports: [MatButtonModule],
  styles: [`
    .main    { padding: 20px; min-height: 85vh; background: white; }
    .act-bar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
    .btn-out { background: white !important; color: #1e293b !important; border-color: #334155 !important; border-radius: 4px !important; font-size: 13px; margin-left: 8px; }
    .btn-new { background: #e04f16 !important; color: white !important; border-radius: 4px !important; font-weight: bold; font-size: 13px; margin-left: 8px; }
  `],
  template: `
    <div class="main">
      <div class="act-bar" style="border:1px solid #e2e8f0; padding:12px; background:#f8fafc;">
        <span>Parent Account: <strong>{{ vault.activeCustomer() }}</strong></span>
        <div>
          <label><input type="checkbox"> Show Pricing</label>
          <button mat-stroked-button class="btn-out">&#128196; Copy Agreement</button>
          <button mat-flat-button class="btn-new">+ New Agreement</button>
        </div>
      </div>
    </div>
  `
})
export class Agreements {
  vault = inject(VaultService);
}
'@

Set-Content -Path "$appDir\reports.ts" -Encoding UTF8 -Value @'
// ============================================================================
// REPORTS.TS -- STANDALONE ROUTED COMPONENT FOR /reports
// ============================================================================
import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-reports',
  imports: [MatCardModule],
  styles: [`
    .main     { padding: 20px; min-height: 85vh; background: white; }
    .rpt-grid { display: grid; grid-template-columns: repeat(4, 210px); gap: 20px; }
    .rpt-card { border: 1px solid #e2e8f0; border-radius: 6px; padding: 26px 14px; text-align: center; cursor: pointer; }
  `],
  template: `
    <div class="main">
      <div class="rpt-grid">
        @for (rpt of reportCards; track rpt.title) {
          <mat-card class="rpt-card" (click)="selectedReport = rpt.title">
            <div style="font-size:26px; margin-bottom:8px;" [innerHTML]="rpt.icon"></div>
            <strong>{{ rpt.title }}</strong>
          </mat-card>
        }
      </div>
      @if (selectedReport != '') {
        <p style="color:#e04f16; font-weight:bold;">&#128202; Viewing Report: {{ selectedReport }}</p>
      }
    </div>
  `
})
export class Reports {
  selectedReport = '';
  reportCards = [
    { icon: '&#128339;', title: 'Register History' },  { icon: '&#36;',     title: 'Market Details' },
    { icon: '&#128197;', title: 'Year over Year' },    { icon: '&#128202;', title: 'AR Aging Detail' },
    { icon: '&#128200;', title: 'AR Weekly Trending' },{ icon: '&#128269;', title: 'Current Millfeed Values' }
  ];
}
'@

Set-Content -Path "$appDir\freight.ts" -Encoding UTF8 -Value @'
// ============================================================================
// FREIGHT.TS -- STANDALONE ROUTED COMPONENT FOR /freight (+ ADD FREIGHT RATE MODAL)
// ============================================================================
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { VaultService } from './vault.service';

@Component({
  selector: 'app-freight',
  imports: [FormsModule, MatButtonModule],
  styles: [`
    .main     { padding: 20px; min-height: 85vh; background: white; }
    .act-bar  { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
    .icon-cir { border: 1px solid #cbd5e1; background: white; border-radius: 50%; width: 30px; height: 30px; cursor: pointer; margin-right: 6px; }
    .btn-out  { background: white !important; color: #1e293b !important; border-color: #334155 !important; border-radius: 4px !important; font-size: 13px; margin-left: 8px; }
    .btn-new  { background: #e04f16 !important; color: white !important; border-radius: 4px !important; font-weight: bold; font-size: 13px; margin-left: 8px; }
    .btn-new:disabled { background: #f5b097 !important; color: white !important; cursor: not-allowed; }
    table     { width: 100%; border-collapse: collapse; font-size: 12px; white-space: nowrap; }
    th, td    { padding: 9px 8px; border-bottom: 1px solid #e2e8f0; text-align: left; color: #334155; }
    th        { background: #f8fafc; border-bottom: 1px solid #cbd5e1; }
    .backdrop { position: fixed; top: 48px; left: 200px; width: calc(100% - 200px); height: calc(100% - 48px); background: rgba(15,23,42,0.35); display: flex; justify-content: center; align-items: center; z-index: 999; }
    .modal-lg { background: white; width: 92%; max-width: 960px; border-radius: 6px; box-shadow: 0 10px 25px rgba(0,0,0,0.25); padding: 20px 24px; }
    .grid-2   { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .grid-8   { display: grid; grid-template-columns: repeat(8, 1fr); gap: 8px; }
    .fld-box  { width: 100%; padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 4px; margin-bottom: 10px; box-sizing: border-box; font-size: 13px; }
    .fill-btn { background: #99d5cf; color: white; border: none; border-radius: 3px; width: 22px; height: 22px; cursor: pointer; margin: 4px 0 8px 0; font-size: 12px; }
  `],
  template: `
    <!-- SCREEN 6: FREIGHT (Rendered inside <router-outlet /> when URL is /freight) -->
    <div class="main">
      <div class="act-bar">
        <button class="icon-cir">&#9047;</button>
        <div>
          <button mat-stroked-button class="btn-out" [disabled]="!hasSelectedRows()" (click)="deleteSelected()">Delete Freight</button>
          <button mat-stroked-button class="btn-out">Export to Excel</button>
          <button mat-stroked-button class="btn-out">Upload Freight Excel</button>
          <button mat-flat-button class="btn-new" (click)="openAddFreightModal()">+ New Freight Rate</button>
        </div>
      </div>
      <table>
        <tr>
          <th>Select</th><th>Edit</th><th>Ship To</th><th>Ship From</th><th>STCC Code</th>
          <th>Mode</th><th>Pack Type</th><th>Cost 01</th><th>Cost 02</th><th>Cost 03</th><th>Cost 04</th><th>Cost 05</th>
        </tr>
        @for (row of vault.filteredFreightList(); track row) {
          <tr>
            <td><input type="checkbox" [(ngModel)]="row.selected"></td><td>&#9998;</td>
            <td>{{ row.shipTo }}</td><td>{{ row.shipFrom }}</td><td>{{ row.stcc }}</td><td>{{ row.mode }}</td><td>{{ row.pack }}</td>
            <td>{{ row.c1 }}</td><td>{{ row.c2 }}</td><td>{{ row.c3 }}</td><td>{{ row.c4 || row.c3 }}</td><td>{{ row.c5 || row.c3 }}</td>
          </tr>
        }
      </table>
      <div style="display:flex; justify-content:flex-end; align-items:center; gap:18px; padding:12px 10px 0 0; font-size:12px; color:#475569;">
        <span>Items per page: <select style="padding:3px 6px; border:1px solid #cbd5e1; border-radius:4px;"><option>20</option></select></span>
        <span>1 &ndash; {{ vault.freightCount() }} of {{ vault.freightCount() }}</span>
        <span style="color:#94a3b8;">&lsaquo; &nbsp;&nbsp; &rsaquo;</span>
      </div>
    </div>

    <!-- POPUP 2: REAL VAULT "ADD FREIGHT RATE" MODAL (Opened by "+ New Freight Rate") -->
    @if (showAddFreightModal) {
      <div class="backdrop" (click)="showAddFreightModal = false">
        <div class="modal-lg" (click)="$event.stopPropagation()">
          <div class="act-bar">
            <strong style="font-size:16px;">Add Freight Rate</strong>
            <button style="border:none; background:none; font-size:18px; cursor:pointer;" (click)="showAddFreightModal = false">&#10005;</button>
          </div>

          <!-- Top 6 Fields in a 2-Column Grid (Location + 5 Real Vault Dropdowns!) -->
          <div class="grid-2">
            <input class="fld-box" placeholder="Location" [(ngModel)]="vault.location">
            <select class="fld-box" [(ngModel)]="newFreight.shipFrom">
              <option value="">Ship From *</option>
              @for (sf of shipFromList; track sf) { <option [value]="sf">{{ sf }}</option> }
            </select>
            <select class="fld-box" [(ngModel)]="newFreight.shipTo">
              <option value="">Ship To *</option>
              @for (cust of vault.customerList; track cust) { <option [value]="cust">{{ cust }}</option> }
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
  `
})
export class Freight {
  vault  = inject(VaultService);
  router = inject(Router);

  showAddFreightModal = false;
  newFreight   = { shipFrom: '', shipTo: '', stcc: '', mode: '', pack: '' };
  shipFromList = [
    '1001 - ALBANY NY, ALBANY, NY',
    '1002 - ALTON IL, ALTON, IL',
    '1016 - HASTINGS MN, HASTINGS, MN',
    '1039 - PORT REDWING FL, GIBSONTON, FL'
  ];
  stccList     = ['2041110', '2041111', '2041112'];
  modeList     = ['Air', 'Ocean', 'Truck', 'Rail'];
  packList     = ['Bulk', 'Sack'];
  rateMonths   = [
    'Nov 26 *', 'Dec 26 *', 'Jan 27 *', 'Feb 27 *', 'Mar 27 *', 'Apr 27 *', 'May 27 *', 'Jun 27 *',
    'Jul 27 *', 'Aug 27 *', 'Sep 27 *', 'Oct 27 *', 'Nov 27 *', 'Dec 27 *', 'Jan 28 *', 'Feb 28 *',
    'Mar 28 *', 'Apr 28 *', 'May 28 *', 'Jun 28 *', 'Jul 28 *', 'Aug 28 *', 'Sep 28 *', 'Oct 28 *'
  ];
  monthRates: string[] = Array(24).fill('');

  // Pre-fills the active Ship-To customer when opening "+ New Freight Rate"
  openAddFreightModal() {
    this.newFreight.shipTo = this.vault.activeCustomer();
    this.showAddFreightModal = true;
  }

  // Copies the Nov 26 rate across all 24 monthly boxes when you click the teal down-arrow button!
  copyFirstRateToAll() { this.monthRates = this.monthRates.map(() => this.monthRates[0]); }

  // Saves the new Freight Rate, switches to that customer & updates ?shipTo= in URL!
  saveNewFreightRate() {
    const addedCustomer = this.newFreight.shipTo;
    this.vault.freightList.update(rows => [...rows, {
      selected: false, shipTo: addedCustomer, shipFrom: this.newFreight.shipFrom,
      stcc: this.newFreight.stcc, mode: this.newFreight.mode, pack: this.newFreight.pack,
      c1: this.monthRates[0], c2: this.monthRates[1] || this.monthRates[0], c3: this.monthRates[2] || this.monthRates[0],
      c4: this.monthRates[3] || this.monthRates[0], c5: this.monthRates[4] || this.monthRates[0]
    }]);
    this.vault.setCustomer(addedCustomer);
    const code = (this.vault.location.split(' ')[0] || 'US01').toLowerCase();
    this.router.navigate(['/freight-rate/freight-rate-main'], {
      queryParams: { companyCode: code, shipTo: addedCustomer.split(' ')[0] }
    });
    this.newFreight = { shipFrom: '', shipTo: '', stcc: '', mode: '', pack: '' };
    this.monthRates = Array(24).fill('');
    this.showAddFreightModal = false;
  }

  // Checks if at least 1 checkbox is ticked in the active customer's filtered rows
  hasSelectedRows(): boolean { return this.vault.filteredFreightList().some((r: any) => r.selected); }

  // Deletes checked rows via .update() -> Top ceiling Vault Lanes auto-updates!
  deleteSelected() {
    this.vault.freightList.update(rows => rows.filter((r: any) => !r.selected));
  }
}
'@

Set-Content -Path "$appDir\settings.ts" -Encoding UTF8 -Value @'
// ============================================================================
// SETTINGS.TS -- STANDALONE ROUTED COMPONENT FOR /settings
// ============================================================================
import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-settings',
  imports: [MatButtonModule],
  styles: [`
    .main      { padding: 20px; min-height: 85vh; background: white; }
    .act-bar   { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
    .cache-row { display: flex; justify-content: space-between; align-items: center; padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 13px; }
    .icon-cir  { border: 1px solid #cbd5e1; background: white; border-radius: 50%; width: 30px; height: 30px; cursor: pointer; margin-right: 6px; }
    .btn-out   { background: white !important; color: #1e293b !important; border-color: #334155 !important; border-radius: 4px !important; font-size: 13px; margin-left: 8px; }
  `],
  template: `
    <div class="main">
      <div class="act-bar">
        <strong>Settings &rarr; Cache Panel</strong>
        <button mat-stroked-button class="btn-out" (click)="flushAllCache()">Flush All</button>
      </div>
      @for (item of cacheList; track item.name) {
        <div class="cache-row">
          <span><strong>{{ item.name }}</strong> &ndash; {{ item.count }} cached entries</span>
          <button class="icon-cir" (click)="item.count = 0">&#10005;</button>
        </div>
      }
    </div>
  `
})
export class Settings {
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

  flushAllCache() { for (let item of this.cacheList) { item.count = 0; } }
}
'@

Set-Content -Path "$appDir\app.routes.ts" -Encoding UTF8 -Value @'
// ============================================================================
// APP.ROUTES.TS -- REAL VAULT NESTED URL PATHS FOR ALL 7 SCREENS
// ============================================================================
import { Routes } from '@angular/router';
import { Templates } from './templates';
import { FlatPricing } from './flat-pricing';
import { Contracts } from './contracts';
import { Agreements } from './agreements';
import { Reports } from './reports';
import { Freight } from './freight';
import { Settings } from './settings';

export const routes: Routes = [
  { path: '',                               redirectTo: 'templates/templates-main', pathMatch: 'full' },
  { path: 'templates/templates-main',       component: Templates },
  { path: 'flat-pricing/flat-pricing-main', component: FlatPricing },
  { path: 'contracts/contracts-main',       component: Contracts },
  { path: 'agreements/agreements-main',     component: Agreements },
  { path: 'reports/reports-main',           component: Reports },
  { path: 'freight-rate/freight-rate-main', component: Freight },
  { path: 'settings/cache-panel',           component: Settings },
  { path: '**',                             redirectTo: 'templates/templates-main' }
];
'@

Set-Content -Path "$appDir\app.ts" -Encoding UTF8 -Value @'
// ============================================================================
// APP.TS -- PURE VAULT SHELL (TOP CEILING + LEFT MENU + <router-outlet /> + SEARCH POPUP)
// ============================================================================
import { Component, inject } from '@angular/core';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatButtonModule } from '@angular/material/button';
import { VaultService } from './vault.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, MatToolbarModule, MatSidenavModule, MatButtonModule],
  styles: [`
    .top-bar, .sub-bar, .act-bar { display: flex; justify-content: space-between; align-items: center; }
    .top-bar   { background: white; color: #334155; border-bottom: 1px solid #e2e8f0; height: 48px; padding: 0 16px; }
    .sub-bar   { background: white; color: #1e293b; border-bottom: 1px solid #e2e8f0; padding: 10px 20px; font-size: 13px; }
    .drawer    { width: 200px; background: white; border-right: 1px solid #e2e8f0; padding: 10px 0; }
    .nav-item  { display: block; width: 100%; text-align: left; padding: 10px 18px; border: none; background: none; cursor: pointer; font-size: 14px; color: #334155; }
    .active    { background: #fff7ed; color: #e04f16; font-weight: bold; border-left: 4px solid #e04f16; }
    .icon-cir  { border: 1px solid #cbd5e1; background: white; border-radius: 50%; width: 30px; height: 30px; cursor: pointer; margin-right: 6px; }
    .btn-out   { background: white !important; color: #1e293b !important; border-color: #334155 !important; border-radius: 4px !important; font-size: 13px; margin-left: 8px; }
    .btn-new   { background: #e04f16 !important; color: white !important; border-radius: 4px !important; font-weight: bold; font-size: 13px; margin-left: 8px; }
    .btn-new:disabled { background: #f5b097 !important; color: white !important; cursor: not-allowed; }
    .backdrop  { position: fixed; top: 48px; left: 200px; width: calc(100% - 200px); height: calc(100% - 48px); background: rgba(15,23,42,0.35); display: flex; justify-content: center; align-items: center; z-index: 999; }
    .modal-box { background: white; width: 410px; border-radius: 6px; box-shadow: 0 10px 25px rgba(0,0,0,0.25); padding: 20px 24px; }
    .fld-box   { width: 100%; padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 4px; margin-bottom: 10px; box-sizing: border-box; font-size: 13px; }
    .tgl-on    { background: #e04f16; color: white; border: 1px solid #e04f16; padding: 6px 14px; cursor: pointer; font-weight: bold; }
    .tgl-off   { background: white; color: #334155; border: 1px solid #cbd5e1; padding: 6px 14px; cursor: pointer; }
  `],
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

      <!-- LEFT MENU: Every click routes to real Vault URLs + ?companyCode=us01&shipTo=CUST... -->
      <mat-sidenav #sidenav mode="side" opened class="drawer">
        @for (item of menuItems; track item.name) {
          <button class="nav-item" [class.active]="vault.activeMenu == item.name" (click)="selectMenu(item)">
            <span [innerHTML]="item.icon"></span> &nbsp; {{ item.name }}
          </button>
        }
      </mat-sidenav>

      <!-- RIGHT-HAND WORKSPACE -->
      <mat-sidenav-content>

        <!-- STRIP 2 (CUSTOMER SUB-BAR): Shows on every screen EXCEPT Reports and Settings -->
        @if (vault.activeMenu != 'Reports' && vault.activeMenu != 'Settings') {
          <div class="sub-bar">
            <span><strong>&#127760; {{ vault.location }}</strong> &nbsp;&nbsp; <strong>&#128506; Ship To:</strong> {{ vault.activeCustomer() }}</span>
            <button class="icon-cir" (click)="vault.showSearchModal = true">&#128269;</button>
          </div>
        }

        <!-- ROUTER OUTLET: Angular plugs whichever of the 7 screen components matches the URL right here! -->
        <router-outlet />

        <!-- POPUP 1: ONE REUSABLE DYNAMIC SEARCH POPUP MODAL -->
        @if (vault.showSearchModal) {
          <div class="backdrop" (click)="vault.showSearchModal = false">
            <div class="modal-box" (click)="$event.stopPropagation()">
              <div class="act-bar" style="margin-bottom:14px;">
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
export class App {
  vault  = inject(VaultService);
  router = inject(Router);

  searchByMode      = 'All';
  selectedTerritory = '';
  marketDate        = '11/13/2026';
  shipToHeader      = 'CUST020734 - CLIFTON BAKERY, CLIFTON, NJ';
  territoryList     = ['Northeast - NE01', 'Midwest - MW02', 'West - WE03'];

  // Real Ardent Mills Vault URL structure!
  menuItems = [
    { icon: '&#128196;', name: 'Templates',    route: '/templates/templates-main' },
    { icon: '&#128181;', name: 'Flat Pricing', route: '/flat-pricing/flat-pricing-main' },
    { icon: '&#128221;', name: 'Contracts',    route: '/contracts/contracts-main' },
    { icon: '&#127991;', name: 'Agreements',   route: '/agreements/agreements-main' },
    { icon: '&#128202;', name: 'Reports',      route: '/reports/reports-main' },
    { icon: '&#128666;', name: 'Freight',      route: '/freight-rate/freight-rate-main' },
    { icon: '&#9881;',   name: 'Settings',     route: '/settings/cache-panel' }
  ];

  // Builds ?companyCode=us01&shipTo=CUST020734 from the active customer Signal!
  getQueryParams(menuName: string) {
    if (menuName === 'Reports' || menuName === 'Settings') return {};
    const code = (this.vault.location.split(' ')[0] || 'US01').toLowerCase();
    const cust = this.vault.activeCustomer().split(' ')[0];
    return { companyCode: code, shipTo: cust };
  }

  // Syncs Left Menu & Ship-To customer filter even if you paste a URL with ?companyCode=us01&shipTo=CUST019200!
  constructor() {
    this.router.events.subscribe(ev => {
      if (ev instanceof NavigationEnd) {
        const [cleanPath, query] = ev.urlAfterRedirects.split('?');
        const found = this.menuItems.find(m => m.route === cleanPath);
        if (found && this.vault.activeMenu !== found.name) {
          this.vault.activeMenu = found.name;
          this.vault.showSearchModal = ['Templates', 'Flat Pricing', 'Contracts', 'Agreements'].includes(found.name);
        }
        const params = new URLSearchParams(query || '');
        const urlShipTo = params.get('shipTo');
        if (urlShipTo) {
          const matchCust = this.vault.customerList.find(c => c.startsWith(urlShipTo));
          if (matchCust && matchCust !== this.vault.activeCustomer()) {
            this.vault.setCustomer(matchCust);
          }
        }
      }
    });
  }

  // Navigates to e.g. /freight-rate/freight-rate-main?companyCode=us01&shipTo=CUST020734
  selectMenu(item: any) {
    this.vault.activeMenu = item.name;
    this.vault.showSearchModal = ['Templates', 'Flat Pricing', 'Contracts', 'Agreements'].includes(item.name);
    this.router.navigate([item.route], { queryParams: this.getQueryParams(item.name) });
  }

  // Runs Search -> filters records to ONLY the chosen customer & updates ?shipTo=CUST... in URL!
  runUnifiedSearch() {
    this.vault.setCustomer(this.vault.selectedCustomer);
    const custLabel = this.vault.selectedCustomer.split(' - ')[1] || this.vault.selectedCustomer;
    this.vault.displayedTemplates = [{ id: '48210', export: 'No', lastDate: '11/13/2026', shipTo: this.vault.selectedCustomer, shipFrom: '1001 - ALBANY NY' }];
    this.vault.displayedContracts = [{ id: 'CTR-90042', date: '11/13/2026', po: 'PO-77412', soldTo: this.vault.selectedCustomer, shipTo: custLabel, site: '1001 - ALBANY NY', price: '24.50', availBal: '2,200 CWT' }];
    this.vault.searchResultBanner = 'Loaded Flat Pricing for ' + this.vault.selectedCustomer + ' (' + this.marketDate + ')';
    this.vault.showSearchModal = false;
    const current = this.menuItems.find(m => m.name === this.vault.activeMenu);
    if (current) {
      this.router.navigate([current.route], { queryParams: this.getQueryParams(current.name) });
    }
  }
}
'@

$cfgPath = "$appDir\app.config.ts"
$cfg = Get-Content $cfgPath -Raw
if ($cfg -notmatch "provideRouter") {
  Copy-Item $cfgPath "$cfgPath.bak" -Force
  $cfg = "import { provideRouter } from '@angular/router';`r`nimport { routes } from './app.routes';`r`n" + $cfg
  $cfg = $cfg -replace "providers:\s*\[", "providers: [`r`n    provideRouter(routes),"
  Set-Content -Path $cfgPath -Encoding UTF8 -Value $cfg
}
if (Test-Path $portDir) {
  Copy-Item "$appDir\app.ts" "$portDir\Class9_Vault_Final_Backup.txt" -Force
}
Write-Host "`nEXACT CUST000551 FLOWERS BAKERIES + PAGINATION FOOTER INSTALLED! Check http://localhost:4200" -ForegroundColor Green
