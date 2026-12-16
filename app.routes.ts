// ============================================================================
// APP.ROUTES.TS -- REAL VAULT NESTED URL PATHS FOR ALL 7 SCREENS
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
  { path: '',                               redirectTo: 'templates/templates-main', pathMatch: 'full' },
  { path: 'templates/templates-main',       component: Templates },
  { path: 'flat-pricing/flat-pricing-main', component: FlatPricing },
  { path: 'contracts/contracts-main',       component: Contracts },
  { path: 'agreements/agreements-main',     component: Agreements },
  { path: 'reports/reports-main',           component: Reports },
  { path: 'freight-rate/freight-rate-main', component: Freight },
  { path: 'settings/cache-panel',           component: Settings },
  { path: '**',                             redirectTo: 'templates/templates-main' }
];
