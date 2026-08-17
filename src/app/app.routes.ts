import { Routes } from '@angular/router';

/** One entry per page. Practice modes also need an item in layout/nav-items.ts. */
export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Math Practice',
    loadComponent: () => import('./home/home').then((m) => m.Home),
  },
  {
    path: 'squares',
    title: 'Squares practice',
    loadComponent: () => import('./squares/squares').then((m) => m.Squares),
  },
  {
    path: 'cubes',
    title: 'Cubes practice',
    loadComponent: () => import('./cubes/cubes').then((m) => m.Cubes),
  },
  {
    path: 'fractions',
    title: 'Fraction to percentage',
    loadComponent: () => import('./fractions/fractions').then((m) => m.Fractions),
  },
  { path: '**', redirectTo: '' },
];
