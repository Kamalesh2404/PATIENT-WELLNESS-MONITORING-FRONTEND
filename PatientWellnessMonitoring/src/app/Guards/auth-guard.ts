import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const isDoctor = localStorage.getItem('currentDoctor');
  const isPatient = localStorage.getItem('currentPatient');
  if (isDoctor != null) {
    console.log('yeah i m triggered');

    return router.createUrlTree(['/doctor']);
  } else if (isPatient != null) {
    return router.createUrlTree(['/patient']);
  } else {
    return true;
  }
};
