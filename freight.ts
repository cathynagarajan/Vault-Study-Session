// ============================================================================
// FREIGHT.TS -- STANDALONE ROUTED COMPONENT FOR /freight (+ ADD FREIGHT RATE MODAL)
// ============================================================================
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { VaultService } from './vault.service';

@Component({
  selector: 'app-freight',
  imports: [FormsModule, MatButtonModule],
  template: `
    <!-- SCREEN 6: FREIGHT (Rendered inside <router-outlet /> when URL is /freight) -->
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
        <tr>
          <th>Select</th><th>Edit</th><th>Ship To</th><th>Ship From</th><th>STCC Code</th>
          <th>Mode</th><th>Pack Type</th><th>Cost 01</th><th>Cost 02</th><th>Cost 03</th><th>Cost 04</th><th>Cost 05</th>
        </tr>
        @for (row of vault.freightList(); track row) {
          <tr>
            <td><input type="checkbox" [(ngModel)]="row.selected"></td><td>&#9998;</td>
            <td>{{ row.shipTo }}</td><td>{{ row.shipFrom }}</td><td>{{ row.stcc }}</td><td>{{ row.mode }}</td><td>{{ row.pack }}</td>
            <td>{{ row.c1 }}</td><td>{{ row.c2 }}</td><td>{{ row.c3 }}</td><td>{{ row.c4 || row.c3 }}</td><td>{{ row.c5 || row.c3 }}</td>
          </tr>
        }
      </table>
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
  vault = inject(VaultService);

  showAddFreightModal = false;
  newFreight   = { shipFrom: '', shipTo: '', stcc: '', mode: '', pack: '' };
  shipFromList = ['1002 - ALTON IL, ALTON, IL', '1001 - ALBANY NY, ALBANY, NY'];
  stccList     = ['2041110', '2041111', '2041112'];
  modeList     = ['Air', 'Ocean', 'Truck', 'Rail'];
  packList     = ['Bulk', 'Sack'];
  rateMonths   = [
    'Nov 26 *', 'Dec 26 *', 'Jan 27 *', 'Feb 27 *', 'Mar 27 *', 'Apr 27 *', 'May 27 *', 'Jun 27 *',
    'Jul 27 *', 'Aug 27 *', 'Sep 27 *', 'Oct 27 *', 'Nov 27 *', 'Dec 27 *', 'Jan 28 *', 'Feb 28 *',
    'Mar 28 *', 'Apr 28 *', 'May 28 *', 'Jun 28 *', 'Jul 28 *', 'Aug 28 *', 'Sep 28 *', 'Oct 28 *'
  ];
  monthRates: string[] = Array(24).fill('');

  // Copies the Nov 26 rate across all 24 monthly boxes when you click the teal down-arrow button!
  copyFirstRateToAll() { this.monthRates = this.monthRates.map(() => this.monthRates[0]); }

  // Saves the new Freight Rate into vault.freightList() Signal -> Top ceiling Vault Lanes auto-updates!
  saveNewFreightRate() {
    this.vault.freightList.update(rows => [...rows, {
      selected: false, shipTo: this.newFreight.shipTo, shipFrom: this.newFreight.shipFrom,
      stcc: this.newFreight.stcc, mode: this.newFreight.mode, pack: this.newFreight.pack,
      c1: this.monthRates[0], c2: this.monthRates[1] || this.monthRates[0], c3: this.monthRates[2] || this.monthRates[0],
      c4: this.monthRates[3] || this.monthRates[0], c5: this.monthRates[4] || this.monthRates[0]
    }]);
    this.newFreight = { shipFrom: '', shipTo: '', stcc: '', mode: '', pack: '' };
    this.monthRates = Array(24).fill('');
    this.showAddFreightModal = false;
  }

  // Checks if at least 1 checkbox is ticked in vault.freightList() (wakes up Delete Freight button)
  hasSelectedRows(): boolean { return this.vault.freightList().some((r: any) => r.selected); }

  // Deletes checked rows via .update() -> Top ceiling Vault Lanes auto-updates!
  deleteSelected() {
    this.vault.freightList.update(rows => rows.filter((r: any) => !r.selected));
  }
}
