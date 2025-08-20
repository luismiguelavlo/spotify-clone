import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth.guard';

export const HISTORY_ROUTES: Routes = [
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/history-list/history-list.component').then(
        (m) => m.HistoryListComponent
      ),
  },
];
