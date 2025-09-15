import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  let isDoctor = localStorage.getItem('currentDoctor');
  let isPatient = localStorage.getItem('currentPatient');
  if (isDoctor != null) {
    return router.createUrlTree(['/doctor']);
  }else if(isPatient!=null){
    return router.createUrlTree(['/patient']);
  }else{
    return true;
  }
};
