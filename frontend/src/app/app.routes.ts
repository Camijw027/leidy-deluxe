import { Routes } from '@angular/router';
import { ClientasComponent } from './components/clientas/clientas.component';

export const routes: Routes = [
  { path: 'registro', component: ClientasComponent },
  { path: '**', redirectTo: 'registro' } 
];