import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./pages/principal/principal').then(m => m.Principal)
    },
    {
        path: 'contact',
        loadComponent: () => import('./pages/contact/contact').then(m => m.Contact)
    },
    {
        path: 'proyect/:id', 
        loadComponent: () => import('./pages/proyect/proyect').then(m => m.Proyect)
    },
    {
        path: '**',
        redirectTo: ''
    }
];