import { Routes } from '@angular/router';

export const SETTINGS_ROUTES: Routes = [
  {
    path: '',
    redirectTo: 'profile',
    pathMatch: 'full'
  },
  {
    path: 'profile',
    loadComponent: () => import('./profile/profile.component')
      .then(m => m.ProfileComponent),
  },
  {
    path: 'security',
    loadComponent: () => import('./security/security.component')
      .then(m => m.SecurityComponent),
  },
  {
    path: 'preferences',
    loadComponent: () => import('./preferences/preferences.component')
      .then(m => m.PreferencesComponent),
  },
];

