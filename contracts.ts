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
