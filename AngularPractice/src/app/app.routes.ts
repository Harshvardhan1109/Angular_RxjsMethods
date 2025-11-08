import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'rxjs',
    loadChildren: () => import('./rxjs/rxjs-module').then(m => m.RxjsModule)
  },
  {
    path: '',
    redirectTo: '/rxjs',
    pathMatch: 'full'
  }
];
