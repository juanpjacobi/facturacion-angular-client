import { Routes } from '@angular/router';
import { ClienteList } from './cliente-list/cliente-list';
import { ClienteForm } from './cliente-form/cliente-form';

export const CLIENTES_ROUTES: Routes = [
  { path: '', component: ClienteList },
  { path: 'nuevo', component: ClienteForm },
  { path: ':id/editar', component: ClienteForm },
];
