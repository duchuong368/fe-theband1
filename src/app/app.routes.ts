import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';
import { loginAuthGuard } from './guards/login-auth-guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => {
      return import('./components/home/home').then((m) => m.Home);
    },
  },
  {
    path: 'todos',
    loadComponent: () => {
      return import('./components/todos/todos').then((m) => m.Todos);
    },
  },
  {
    path: 'admin',
    loadComponent: () => {
      return import('./components/admin/admin').then((m) => m.Admin);
    },
    canActivate: [authGuard],
  },
  {
    path: 'sidebar',
    loadComponent: () => {
      return import('./components/sidebar/sidebar').then((m) => m.Sidebar);
    },
  },
  {
    path: 'product',
    loadComponent: () => {
      return import('./components/product/product').then((m) => m.Product);
    },
    canActivate: [authGuard],
  },
  {
    path: 'login',
    loadComponent: () => {
      return import('./components/login/login').then((m) => m.Login);
    },
    canActivate: [loginAuthGuard],
  },
  {
    path: 'register',
    loadComponent: () => {
      return import('./components/register/register').then((m) => m.Register);
    },
  },
  {
    path: 'couter',
    loadComponent: () => {
      return import('./components/couter/couter').then((m) => m.Couter);
    },
  },

  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full',
  },
];
