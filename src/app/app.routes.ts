import { Routes } from '@angular/router';

export const routes: Routes = [

  { path: '', redirectTo: 'inicio', pathMatch: 'full' },

  // rutas lazy-loaded (ajusta las rutas de los módulos según tu proyecto)
  { path: 'inicio', loadChildren: () => import('./inicio/inicio').then(m => m.InicioModule) },
 

  
];
