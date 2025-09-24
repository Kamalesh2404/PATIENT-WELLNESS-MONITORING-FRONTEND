import { inject, Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class DoctorGuard implements CanActivate {
  router=inject(Router) 

  canActivate(): boolean {
    const doctor = localStorage.getItem('currentDoctor');
    console.log(doctor);
    
    if (doctor) {
      console.log("request accepted");
      
      return true;
    } else {
      this.router.navigate(['/login']);
      return false;
    }
  }
}
