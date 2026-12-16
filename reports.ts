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
