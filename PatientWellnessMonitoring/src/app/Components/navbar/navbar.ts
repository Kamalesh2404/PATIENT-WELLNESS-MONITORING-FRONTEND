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
  logout() {
    localStorage.removeItem('currentDoctor');
    localStorage.removeItem('currentPatient');
    this.route.navigateByUrl('login');
  }
}
