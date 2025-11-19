import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full'
  },
  
  // Auth routes (public)
  {
    path: 'auth',
    loadComponent: () => import('./layouts/auth-layout/auth-layout.component')
      .then(m => m.AuthLayoutComponent),
    children: [
      {
        path: 'login',
        loadComponent: () => import('./features/auth/login/login.component')
          .then(m => m.LoginComponent),
        title: 'Login - MFlow'
      },
      {
        path: 'register',
        loadComponent: () => import('./features/auth/register/register.component')
          .then(m => m.RegisterComponent),
        title: 'Register - MFlow'
      },
      {
        path: 'forgot-password',
        loadComponent: () => import('./features/auth/forgot-password/forgot-password.component')
          .then(m => m.ForgotPasswordComponent),
        title: 'Forgot Password - MFlow'
      },
      {
        path: 'reset-password',
        loadComponent: () => import('./features/auth/reset-password/reset-password.component')
          .then(m => m.ResetPasswordComponent),
        title: 'Reset Password - MFlow'
      },
      {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
      }
    ]
  },
  
  // Protected routes (admin layout)
  {
    path: '',
    loadComponent: () => import('./layouts/admin-layout/admin-layout.component')
      .then(m => m.AdminLayoutComponent),
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard.component')
          .then(m => m.DashboardComponent),
        title: 'Dashboard - MFlow'
      },
      {
        path: 'messages',
        loadChildren: () => import('./features/messages/messages.routes')
          .then(m => m.MESSAGES_ROUTES),
        title: 'Messages - MFlow'
      },
      {
        path: 'campaigns',
        loadChildren: () => import('./features/campaigns/campaigns.routes')
          .then(m => m.CAMPAIGNS_ROUTES),
        title: 'Campaigns - MFlow'
      },
      {
        path: 'contacts',
        loadChildren: () => import('./features/contacts/contacts.routes')
          .then(m => m.CONTACTS_ROUTES),
        title: 'Contacts - MFlow'
      },
      {
        path: 'analytics',
        loadComponent: () => import('./features/analytics/analytics.component')
          .then(m => m.AnalyticsComponent),
        title: 'Analytics - MFlow'
      },
      {
        path: 'settings',
        loadChildren: () => import('./features/settings/settings.routes')
          .then(m => m.SETTINGS_ROUTES),
        title: 'Settings - MFlow'
      },
      
      // Admin only routes
      {
        path: 'admin',
        canActivate: [roleGuard(['admin', 'super_admin'])],
        loadChildren: () => import('./features/admin/admin.routes')
          .then(m => m.ADMIN_ROUTES),
        title: 'Admin - MFlow'
      }
    ]
  },
  
  // Error pages
  {
    path: '403',
    loadComponent: () => import('./features/errors/forbidden/forbidden.component')
      .then(m => m.ForbiddenComponent),
    title: '403 - Access Denied'
  },
  {
    path: '404',
    loadComponent: () => import('./features/errors/not-found/not-found.component')
      .then(m => m.NotFoundComponent),
    title: '404 - Page Not Found'
  },
  
  // Wildcard route
  {
    path: '**',
    redirectTo: '/404'
  }
];

