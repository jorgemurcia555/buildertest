import { Routes } from '@angular/router';

export const CAMPAIGNS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./campaign-list/campaign-list.component')
      .then(m => m.CampaignListComponent),
  },
  {
    path: 'create',
    loadComponent: () => import('./campaign-create/campaign-create.component')
      .then(m => m.CampaignCreateComponent),
  },
  {
    path: ':id',
    loadComponent: () => import('./campaign-detail/campaign-detail.component')
      .then(m => m.CampaignDetailComponent),
  },
];

