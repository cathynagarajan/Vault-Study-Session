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
