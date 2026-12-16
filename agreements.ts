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
        <span>Parent Account: <strong>{{ vault.selectedCustomer || '&ndash;' }}</strong></span>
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
