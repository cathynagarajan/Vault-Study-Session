// ============================================================================
// APP.ROUTES.TS -- URL ROUTING MAP FOR /contracts AND /freight
// ============================================================================
import { Routes } from '@angular/router';
import { Contracts } from './contracts';
import { Freight } from './freight';

export const routes: Routes = [
  { path: 'contracts', component: Contracts }, // http://localhost:4200/contracts -> loads Contracts
  { path: 'freight',   component: Freight },   // http://localhost:4200/freight   -> loads Freight
  { path: '',          children: [] },         // http://localhost:4200/          -> shell screens in app.ts
  { path: '**',        redirectTo: '' }        // Safety net: unknown URLs return cleanly to /
];
