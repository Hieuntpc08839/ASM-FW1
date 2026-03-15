import { Routes } from '@angular/router';
import { AdminLayout } from './layouts/admin-layout/admin-layout';
import { ClientLayout } from './layouts/client-layout/client-layout';
import path from 'path';

export const routes: Routes = [
    {
        path: "",
        component: ClientLayout,
        children: [
            {
                path: '',
                loadComponent: () => import('./pages/client/home/home').then(m => m.Home)
            },
            
        ],
    },
    {
        path: "admin",
        component: AdminLayout,
        children: [
            {
                path: '',
                loadComponent: () => import('./pages/admin/dashboard/dashboard').then(m => m.Dashboard)
            },
                        {
                path: 'category',
                loadComponent: () => import('./pages/admin/category/category').then(m => m.Category)
            },
        ],
    },
    { path: '**', redirectTo: '', pathMatch: 'full' },
];