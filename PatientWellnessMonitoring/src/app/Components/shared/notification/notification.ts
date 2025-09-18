import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GeneralService } from '../../../Services/general-service';
import { NotificationModel } from '../../../Models/NotificationModel';
@Component({
  selector: 'app-notification',
  imports: [CommonModule],
  templateUrl: './notification.html',
  styleUrl: './notification.css',
})
export class Notification implements OnInit {
  notification: NotificationModel[] = [];
  patientDetails = JSON.parse(localStorage.getItem('currentPatient')!) || '0';
  doctorDetails = JSON.parse(localStorage.getItem('currentDoctor')!) || '0';

  constructor(private generalService: GeneralService) {}
  ngOnInit(): void {
    this.getData();
  }
  getData() {
    if (this.patientDetails != '0') {
      this.generalService.getNotificationByPatientId(this.patientDetails.id).subscribe({
        next: (value) => {
          this.notification = value;
        },
        error: (err) => {
          console.log(err);
        },
      });
    } else {
      this.generalService.getNotificationByDoctorId(this.doctorDetails.id).subscribe({
        next: (value) => {
          this.notification = value;
        },
        error: (err) => {
          console.log(err);
        },
      });
    }
  }
}
