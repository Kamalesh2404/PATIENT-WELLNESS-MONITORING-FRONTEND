import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { GeneralService } from '../../../Services/general-service';
import { Doctor } from '../../../Models/Doctor';
import { Patient } from '../../../Models/Patient';

@Component({
  selector: 'app-navbar',
  imports: [RouterModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {
  router = inject(Router);
  route = inject(ActivatedRoute);
  generalService = inject(GeneralService);
  new = 0;
  patientDetails = JSON.parse(localStorage.getItem('currentPatient')!) || '0';
  doctorDetails = JSON.parse(localStorage.getItem('currentDoctor')!) || '0';
  isLogged = localStorage.getItem('currentDoctor') || localStorage.getItem('currentPatient') || '0';

  checkNotifications(isDoctor: boolean) {
    if (!isDoctor) {
      this.generalService.getNotificationByPatientId(this.patientDetails.id).subscribe({
        next: (result) => {
          result = result.filter((notification) => notification.isSeen == false);
          this.new = result.length;
        },
      });
    } else {
      this.generalService.getNotificationByDoctorId(this.doctorDetails.id).subscribe({
        next: (result) => {
          result = result.filter((notification) => notification.isSeen == false);
          this.new = result.length;
        },
      });
    }
  }
  ngOnInit() {
    this.patientDetails = JSON.parse(localStorage.getItem('currentPatient')!) || '0';
    this.doctorDetails = JSON.parse(localStorage.getItem('currentDoctor')!) || '0';
    setInterval(() => {
      this.checkNotifications(this.doctorDetails != '0');
    }, 2000);
  }

  logout() {
    localStorage.removeItem('currentDoctor');
    localStorage.removeItem('currentPatient');
    this.isLogged = '0';
    this.router.navigateByUrl('auth/login');
  }
  editProfile() {
    this.router.navigate(['edit'], { relativeTo: this.route });
  }
  getNotifications() {
    this.router.navigate(['notifications'], { relativeTo: this.route });
  }
}
