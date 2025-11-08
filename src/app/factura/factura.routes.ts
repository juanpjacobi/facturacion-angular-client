import { Routes } from '@angular/router';
import { FacturaList } from './factura-list/factura-list';
import { FacturaForm } from './factura-form/factura-form';


export const FACTURA_ROUTES: Routes = [
  { path: '', component: FacturaList },
  { path: 'nueva', component: FacturaForm },
  { path: ':id/editar', component: FacturaForm },
];
