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

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const authService = inject(Authentication);

  const doctor = localStorage.getItem('currentDoctor');
  const patient = localStorage.getItem('currentPatient');
  const token = authService.getToken();

  if (doctor && !isTokenExpired(token)) {
    return router.createUrlTree(['/doctor']);
  }

  if (patient && !isTokenExpired(token)) {
    return router.createUrlTree(['/patient']);
  }
  authService.setToken(' ');
  localStorage.removeItem('currentDoctor');
  localStorage.removeItem('currentPatient');
  return true;
};
