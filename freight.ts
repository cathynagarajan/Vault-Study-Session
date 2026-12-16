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
