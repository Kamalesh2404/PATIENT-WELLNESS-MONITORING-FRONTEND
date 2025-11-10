import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode'; 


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

  const doctorToken = localStorage.getItem('currentDoctor');
  const patientToken = localStorage.getItem('currentPatient');

  if (doctorToken && !isTokenExpired(doctorToken)) {
    return router.createUrlTree(['/doctor']);
  }

  if (patientToken && !isTokenExpired(patientToken)) {
    return router.createUrlTree(['/patient']);
  }
  return true;
};