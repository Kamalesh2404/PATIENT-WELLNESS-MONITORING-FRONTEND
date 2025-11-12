import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { Authentication } from '../Services/authentication';

const isTokenExpired = (token: string | null): boolean => {
  if (!token) {
    return true;
  }
  try {
    const decodedToken: { exp: number } = jwtDecode(token);
    const expirationTime = decodedToken.exp * 1000;
    return expirationTime < Date.now();
  } catch (error) {
    return true;
  }
};

export const patientGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const authService = inject(Authentication);

  const token = authService.getToken();
  const patientToken = localStorage.getItem('currentPatient');

  if (patientToken && !isTokenExpired(token)) {
    return true;
  } else {
    authService.setToken(' ');
    localStorage.removeItem('currentDoctor');
    localStorage.removeItem('currentPatient');
    return router.createUrlTree(['/login']);
  }
};
