import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth.guard';

export const PLAYLISTS_ROUTES: Routes = [
  {
    path: '',
    redirectTo: 'list',
    pathMatch: 'full',
  },
  {
    path: 'list',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/playlist-list/playlist-list.component').then(
        (m) => m.PlaylistListComponent
      ),
  },
  {
    path: ':id',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/playlist-detail/playlist-detail.component').then(
        (m) => m.PlaylistDetailComponent
      ),
  },
];
