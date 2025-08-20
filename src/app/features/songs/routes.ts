import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth.guard';

export const SONGS_ROUTES: Routes = [
  {
    path: '',
    redirectTo: 'list',
    pathMatch: 'full',
  },
  {
    path: 'list',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/song-list/song-list.component').then(
        (m) => m.SongListComponent
      ),
  },
  {
    path: ':id',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/song-detail/song-detail.component').then(
        (m) => m.SongDetailComponent
      ),
  },
];
