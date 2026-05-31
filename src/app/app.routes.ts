import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/merchant/merchant-dashboard/merchant-dashboard').then(
        (m) => m.MerchantDashboard,
      ),
  },
  {
    path: 'onboarding',
    loadComponent: () =>
      import('./features/merchant/merchant-onboarding/merchant-onboarding').then(
        (m) => m.MerchantOnboarding,
      ),
  },
  {
    path: 'merchant-detail',
    loadComponent: () =>
      import('./features/merchant/merchant-detail/merchant-detail').then((m) => m.MerchantDetail),
  },
  {
    path: 'kyc-history',
    loadComponent: () =>
      import('./features/merchant/kyc-history/kyc-history').then((m) => m.KycHistory),
  },
  {
    path: 'kyc-history',
    loadComponent: () =>
      import('./features/merchant/kyc-history/kyc-history').then((m) => m.KycHistory),
  },
  {
    path: 'operations-dashboard',
    loadComponent: () =>
      import('./features/admin/operations-dashboard/operations-dashboard').then(
        (m) => m.OperationsDashboard,
      ),
  },
  {
    path: 'kyc-progression',
    loadComponent: () =>
      import('./features/merchant/kyc-progression/kyc-progression').then((m) => m.KycProgression),
  },
  {
    path: 'activity-debug',
    loadComponent: () =>
      import('./features/admin/activity-debug/activity-debug').then((m) => m.ActivityDebug),
  },
  {
    path: 'observability-dashboard',
    loadComponent: () =>
      import('./features/admin/observability-dashboard/observability-dashboard').then(
        (m) => m.ObservabilityDashboard,
      ),
  },
];
