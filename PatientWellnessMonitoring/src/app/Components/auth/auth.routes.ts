import { Routes } from '@angular/router';
import { Login } from '../auth/login/login';
import { Signup } from '../auth/signup/signup';
import { Auth } from '../auth/auth';

export const AUTH_ROUTES: Routes = [
  {
    path: '',
    component: Auth, 
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      { path: 'login', component: Login },
      { path: 'signup', component: Signup },
    ],
  },
];