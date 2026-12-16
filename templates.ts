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
