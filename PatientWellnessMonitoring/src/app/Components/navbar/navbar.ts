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
  logout() {
    localStorage.removeItem('currentDoctor');
    localStorage.removeItem('currentPatient');
    this.route.navigateByUrl('login');
  }
}
