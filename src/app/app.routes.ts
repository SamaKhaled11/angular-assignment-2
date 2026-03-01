import { Routes } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { About } from './navbar/about/about';
import { Portfolio } from './navbar/portfolio/portfolio';
import { Contact } from './navbar/contact/contact';
import { Home } from './navbar/home/home';
import { NotFound } from './navbar/not-found/not-found';

export const routes: Routes = [
  {
    path: '',
    component: Navbar,
    children: [
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
      },
      {
        path: 'home',
        component: Home,
      },
      {
        path: 'about',
        component: About,
      },
      {
        path: 'portfolio',
        component: Portfolio,
      },
      {
        path: 'contact',
        component: Contact,
      },
      {
        path: '**',
        component: NotFound,
      },
    ],
  },
];
