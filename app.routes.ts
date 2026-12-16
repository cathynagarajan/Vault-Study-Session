// ============================================================================
// APP.ROUTES.TS -- COMPLETE 7-SCREEN URL ROUTING MAP FOR VAULT PORTAL
// ============================================================================
import { Routes } from '@angular/router';
import { Templates } from './templates';
import { FlatPricing } from './flat-pricing';
import { Contracts } from './contracts';
import { Agreements } from './agreements';
import { Reports } from './reports';
import { Freight } from './freight';
import { Settings } from './settings';

export const routes: Routes = [
  { path: '',             redirectTo: 'templates', pathMatch: 'full' },
  { path: 'templates',    component: Templates },
  { path: 'flat-pricing', component: FlatPricing },
  { path: 'contracts',    component: Contracts },
  { path: 'agreements',   component: Agreements },
  { path: 'reports',      component: Reports },
  { path: 'freight',      component: Freight },
  { path: 'settings',     component: Settings },
  { path: '**',           redirectTo: 'templates' }
];
