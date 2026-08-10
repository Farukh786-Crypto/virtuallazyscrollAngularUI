import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', redirectTo: 'add-content', pathMatch: 'full' },
    { path: 'add-content', loadComponent: () => import('./pages/add-content/add-content').then(m => m.AddContent) },
    { path: 'display-feed', loadComponent: () => import('./pages/display-feed/display-feed').then(a => a.DisplayFeed) }
];
