import { inject, Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';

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
  private router: Router = inject(Router);

  canActivate(): boolean {
    const patientToken = localStorage.getItem('currentPatient');
    
    if (patientToken && !isTokenExpired(patientToken)) {
      return true;
    } else {
      this.router.navigate(['/login']);
      return false;
    }
  }
}

