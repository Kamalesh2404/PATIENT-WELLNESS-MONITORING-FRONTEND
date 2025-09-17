import { Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  route = inject(Router);
  isLogged = localStorage.getItem('currentDoctor') || localStorage.getItem('currentPatient') || '0';
  isPatient = localStorage.getItem('currentPatient');
  isDoctor = localStorage.getItem('currentDoctor');

  logout() {
    localStorage.removeItem('currentDoctor');
    localStorage.removeItem('currentPatient');
    this.isLogged = '0';
    this.route.navigateByUrl('login');
    
  }
  editProfile() {
    if (this.isDoctor != null) {
      this.route.navigateByUrl('doctor-edit');
    } else {
      this.route.navigateByUrl('patient-edit');
    }
  }
}
