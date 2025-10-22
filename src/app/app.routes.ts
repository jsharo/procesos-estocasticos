import { Routes } from '@angular/router';

export const routes: Routes = [

  { path: '', redirectTo: 'inicio', pathMatch: 'full' },

  // rutas para componentes standalone
  { path: 'inicio', loadComponent: () => import('./inicio/inicio').then(m => m.Inicio) },
  { path: 'permutacion', loadComponent: () => import('./permutacion/permutacion').then(m => m.Permutacion) },
  { path: 'variacion', loadComponent: () => import('./variacion/variacion').then(m => m.Variacion) },
];
