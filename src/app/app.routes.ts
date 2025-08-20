import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layout/app-layout.component').then((m) => m.AppLayoutComponent),
    children: [
      {
        path: '',
        redirectTo: 'songs/list',
        pathMatch: 'full',
      },
      {
        path: 'songs',
        loadChildren: () =>
          import('./features/songs/routes').then((m) => m.SONGS_ROUTES),
      },
      {
        path: 'playlists',
        loadChildren: () =>
          import('./features/playlists/routes').then((m) => m.PLAYLISTS_ROUTES),
      },
      {
        path: 'history',
        loadChildren: () =>
          import('./features/history/routes').then((m) => m.HISTORY_ROUTES),
      },
      {
        path: 'dashboard',
        loadChildren: () =>
          import('./features/dashboard/routes').then((m) => m.DASHBOARD_ROUTES),
      },
    ],
  },
  {
    path: 'auth',
    loadChildren: () =>
      import('./features/auth/routes').then((m) => m.AUTH_ROUTES),
  },
  {
    path: '**',
    redirectTo: 'songs/list',
  },
];
