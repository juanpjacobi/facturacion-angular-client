import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'clientes',
    loadChildren: () => import('./clientes/clientes.routes').then(m => m.CLIENTES_ROUTES),
  },
  {
    path: 'facturas',
    loadChildren: () => import('./factura/factura.routes').then(m => m.FACTURA_ROUTES),
  },
  { path: '', redirectTo: '/clientes', pathMatch: 'full' },
];
