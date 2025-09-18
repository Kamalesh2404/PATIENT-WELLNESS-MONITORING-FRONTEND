import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  router = inject(Router);
  route = inject(ActivatedRoute);
  isLogged = localStorage.getItem('currentDoctor') || localStorage.getItem('currentPatient') || '0';
  isPatient = localStorage.getItem('currentPatient');
  isDoctor = localStorage.getItem('currentDoctor');

  logout() {
    localStorage.removeItem('currentDoctor');
    localStorage.removeItem('currentPatient');
    this.isLogged = '0';
    this.router.navigateByUrl('auth/login');
  }
  editProfile() {
    this.router.navigate(['edit'], { relativeTo: this.route });
  }
  getNotifications(){
    this.router.navigate(['notifications'], { relativeTo: this.route });
  }
}
