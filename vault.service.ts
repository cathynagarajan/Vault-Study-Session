// ============================================================================
// VAULT.SERVICE.TS -- SHARED DATA & SIGNALS ACROSS SHELL + ROUTED SCREENS
// ============================================================================
import { Injectable, signal, computed } from '@angular/core';

@Injectable({ providedIn: 'root' }) // providedIn: 'root' = ONE shared pantry across the whole app!
export class VaultService {
  // Clifton Bakery 5-Row Freight List stored as a reactive Angular Signal!
  freightList = signal<any[]>([
    { selected: false, shipTo: 'CUST020734 - CLIFTON BAKERY, CLIFTON, NJ', shipFrom: '1001 - ALBANY NY, ALBANY, NY',              stcc: '2041110', mode: 'Truck', pack: 'Bulk', c1: '3.29', c2: '3.29', c3: '3.23' },
    { selected: false, shipTo: 'CUST020734 - CLIFTON BAKERY, CLIFTON, NJ', shipFrom: '1001 - ALBANY NY, ALBANY, NY',              stcc: '2041111', mode: 'Truck', pack: 'Sack', c1: '2.66', c2: '2.66', c3: '2.61' },
    { selected: false, shipTo: 'CUST020734 - CLIFTON BAKERY, CLIFTON, NJ', shipFrom: '1022 - MARTINS CREEK PA, EASTON, PA',       stcc: '2041110', mode: 'Truck', pack: 'Bulk', c1: '2.45', c2: '2.45', c3: '2.40' },
    { selected: false, shipTo: 'CUST020734 - CLIFTON BAKERY, CLIFTON, NJ', shipFrom: '1022 - MARTINS CREEK PA, EASTON, PA',       stcc: '2041111', mode: 'Truck', pack: 'Sack', c1: '2.02', c2: '2.02', c3: '2.02' },
    { selected: false, shipTo: 'CUST020734 - CLIFTON BAKERY, CLIFTON, NJ', shipFrom: '1023 - MOUNT POCONO PA, POCONO SUMMIT, PA', stcc: '2041110', mode: 'Truck', pack: 'Bulk', c1: '2.20', c2: '2.20', c3: '2.14' }
  ]);

  // 5S computed() Signal: Top ceiling {{ vault.freightCount() }} auto-updates when freight.ts adds/deletes rows!
  freightCount = computed(() => this.freightList().length);

  // Shared Navigation, Customer Header & Search Modal State
  activeMenu         = 'Templates';
  showSearchModal    = true;
  location           = 'US01 - Ardent Mills, LLC';
  selectedCustomer   = '';
  customerList       = [
    'CUST020734 - CLIFTON BAKERY, CLIFTON, NJ',
    'CUST019200 - SYSCO CINCINNATI (Knight)',
    'CUST000551 - CONTINENTAL MILLS BAKERY'
  ];

  // Populated by Search Modal in app.ts -> displayed by templates.ts, flat-pricing.ts & contracts.ts!
  displayedTemplates: any[] = [];
  displayedContracts: any[] = [];
  searchResultBanner = '';
}
