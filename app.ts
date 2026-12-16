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
