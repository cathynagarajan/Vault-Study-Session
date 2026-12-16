// ============================================================================
// VAULT.SERVICE.TS -- SHARED DATA & COMPUTED CUSTOMER-FILTERED SIGNALS
// ============================================================================
import { Injectable, signal, computed } from '@angular/core';

@Injectable({ providedIn: 'root' }) // providedIn: 'root' = ONE shared pantry across the whole app!
export class VaultService {
  // Active Ship-To Customer Signal (drives customer filtering + top sub-bar + URL ?shipTo=...)
  activeCustomer = signal<string>('CUST020734 - CLIFTON BAKERY, CLIFTON, NJ');

  // Master Freight List across Customers (Clifton Bakery + Sysco Cincinnati + Continental Mills)
  freightList = signal<any[]>([
    { selected: false, shipTo: 'CUST020734 - CLIFTON BAKERY, CLIFTON, NJ', shipFrom: '1001 - ALBANY NY, ALBANY, NY',              stcc: '2041110', mode: 'Truck', pack: 'Bulk', c1: '3.29', c2: '3.29', c3: '3.23' },
    { selected: false, shipTo: 'CUST020734 - CLIFTON BAKERY, CLIFTON, NJ', shipFrom: '1001 - ALBANY NY, ALBANY, NY',              stcc: '2041111', mode: 'Truck', pack: 'Sack', c1: '2.66', c2: '2.66', c3: '2.61' },
    { selected: false, shipTo: 'CUST020734 - CLIFTON BAKERY, CLIFTON, NJ', shipFrom: '1022 - MARTINS CREEK PA, EASTON, PA',       stcc: '2041110', mode: 'Truck', pack: 'Bulk', c1: '2.45', c2: '2.45', c3: '2.40' },
    { selected: false, shipTo: 'CUST020734 - CLIFTON BAKERY, CLIFTON, NJ', shipFrom: '1022 - MARTINS CREEK PA, EASTON, PA',       stcc: '2041111', mode: 'Truck', pack: 'Sack', c1: '2.02', c2: '2.02', c3: '2.02' },
    { selected: false, shipTo: 'CUST020734 - CLIFTON BAKERY, CLIFTON, NJ', shipFrom: '1023 - MOUNT POCONO PA, POCONO SUMMIT, PA', stcc: '2041110', mode: 'Truck', pack: 'Bulk', c1: '2.20', c2: '2.20', c3: '2.14' },
    { selected: false, shipTo: 'CUST019200 - SYSCO CINCINNATI (Knight)',                  shipFrom: '1002 - ALTON IL, ALTON, IL',                stcc: '2041110', mode: 'Truck', pack: 'Bulk', c1: '2.85',  c2: '2.85', c3: '2.80', c4: '2.80', c5: '2.80' },
    { selected: false, shipTo: 'CUST019200 - SYSCO CINCINNATI (Knight)',                  shipFrom: '1002 - ALTON IL, ALTON, IL',                stcc: '2041111', mode: 'Rail',  pack: 'Sack', c1: '2.40',  c2: '2.40', c3: '2.35', c4: '2.35', c5: '2.35' },
    { selected: false, shipTo: 'CUST000551 - FLOWERS BAKERIES VILLA RICA GA, VILLA RICA, GA', shipFrom: '1016 - HASTINGS MN, HASTINGS, MN',      stcc: '2041111', mode: 'Truck', pack: 'Sack', c1: '10.23', c2: '9.76', c3: '9.76', c4: '9.76', c5: '9.62' },
    { selected: false, shipTo: 'CUST000551 - FLOWERS BAKERIES VILLA RICA GA, VILLA RICA, GA', shipFrom: '1039 - PORT REDWING FL, GIBSONTON, FL', stcc: '2041111', mode: 'Truck', pack: 'Sack', c1: '3.08',  c2: '2.83', c3: '2.83', c4: '2.83', c5: '2.76' }
  ]);

  // 5S Chained computed() Signals: Shows ONLY the active customer's freight records & lane count!
  filteredFreightList = computed(() => this.freightList().filter(r => r.shipTo === this.activeCustomer()));
  freightCount        = computed(() => this.filteredFreightList().length);

  // Shared Navigation, Search Modal & Dropdown State
  activeMenu       = 'Templates';
  showSearchModal  = true;
  location         = 'US01 - Ardent Mills, LLC';
  selectedCustomer = '';
  customerList     = [
    'CUST020734 - CLIFTON BAKERY, CLIFTON, NJ',
    'CUST019200 - SYSCO CINCINNATI (Knight)',
    'CUST000551 - FLOWERS BAKERIES VILLA RICA GA, VILLA RICA, GA'
  ];

  displayedTemplates: any[] = [];
  displayedContracts: any[] = [];
  searchResultBanner = '';

  // Switches active customer cleanly & clears any leftover row checkmarks from previous customer
  setCustomer(cust: string) {
    if (!cust) return;
    this.selectedCustomer = cust;
    this.activeCustomer.set(cust);
    this.freightList.update(rows => rows.map(r => ({ ...r, selected: false })));
  }
}
