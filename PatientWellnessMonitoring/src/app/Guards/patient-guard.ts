import { inject, Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { Authentication } from '../Services/authentication';

const isTokenExpired = (token: string): boolean => {
  try {
    const decodedToken: { exp: number } = jwtDecode(token);
    const expirationTime = decodedToken.exp * 1000;
    return expirationTime < Date.now();
  } catch (error) {
    return true;
  }
};

@Injectable({ providedIn: 'root' })
export class PatientGuard implements CanActivate {
  router = inject(Router);
  authService = inject(Authentication);

  doctor = localStorage.getItem('currentDoctor');
  patient = localStorage.getItem('currentPatient');
  token = this.authService.getToken();

  canActivate(): boolean {
    const patientToken = localStorage.getItem('currentPatient');

    if (patientToken && !isTokenExpired(this.token)) {
      return true;
    } else {
      this.router.navigate(['/login']);
      return false;
    }
  }
}
