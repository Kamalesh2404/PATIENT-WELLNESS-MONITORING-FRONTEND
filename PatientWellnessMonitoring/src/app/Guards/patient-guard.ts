import { inject, Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class PatientGuard implements CanActivate {
  private router: Router = inject(Router);

  canActivate(): boolean {
    const patient = localStorage.getItem('currentPatient');
    if (patient) {
      return true;
    } else {
      this.router.navigate(['/login']);
      return false;
    }
  }
}
