// ============================================================================
// CONTRACTS.TS -- STANDALONE ROUTED COMPONENT FOR /contracts
// ============================================================================
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { VaultService } from './vault.service';

@Component({
  selector: 'app-contracts',
  imports: [MatButtonModule],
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
