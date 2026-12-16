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
