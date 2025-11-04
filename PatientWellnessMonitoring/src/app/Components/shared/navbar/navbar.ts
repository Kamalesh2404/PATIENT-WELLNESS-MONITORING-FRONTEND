import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { GeneralService } from '../../../Services/general-service';
import { Doctor } from '../../../Models/Doctor';
import { Patient } from '../../../Models/Patient';
import { NotificationModel } from '../../../Models/NotificationModel';
import { Authentication } from '../../../Services/authentication';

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
  authService = inject(Authentication);
  new = 0;
  msg = '';
  patientDetails: Patient = JSON.parse(localStorage.getItem('currentPatient')!) || null;
  doctorDetails: Doctor = JSON.parse(localStorage.getItem('currentDoctor')!) || null;
  isLogged =
    localStorage.getItem('currentDoctor') || localStorage.getItem('currentPatient') || null;
  notifications: NotificationModel[] = [];

  checkNotifications(isDoctor: boolean) {
    if (!isDoctor) {
      this.generalService
        .getNotificationByPatientId(this.patientDetails.id)
        .subscribe((response) => {
          console.log(response.message);
          if (response.status) {
            this.notifications = response.data!.filter(
              (notification: NotificationModel) => notification.isSeen == false
            );
            this.new = this.notifications.length;
          }
        });
    } else {
      this.generalService.getNotificationByDoctorId(this.doctorDetails.id).subscribe((response) => {
        console.log(response.message);
        if (response.status) {
          this.notifications = response.data!.filter(
            (notification: NotificationModel) => notification.isSeen == false
          );
          this.new = this.notifications.length;
        }
      });
    }
  }
  ngOnInit() {
    this.patientDetails = JSON.parse(localStorage.getItem('currentPatient')!) || null;
    this.doctorDetails = JSON.parse(localStorage.getItem('currentDoctor')!) || null;
    setInterval(() => {
      if (!this.patientDetails == null || !this.doctorDetails == null ) {
        this.checkNotifications(this.doctorDetails != null);
      }
    }, 2000);
  }

  logout() {
    this.authService.setToken(' ');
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
