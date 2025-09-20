import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GeneralService } from '../../../Services/general-service';
import { NotificationModel } from '../../../Models/NotificationModel';
import { HttpErrorResponse } from '@angular/common/http';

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
  msg = '';
  new: number = 0;

  constructor(private generalService: GeneralService) {}

  ngOnInit(): void {
      console.log("here");
          
    this.getData();
  }

  getData() {
    if (this.patientDetails != '0') {
      this.generalService.getNotificationByPatientId(this.patientDetails.id).subscribe({
        next: (value) => {
          this.notification = value.reverse();
        
          value.forEach((notification) =>
            this.generalService.markNotificationAsSeen(notification.id!).subscribe({
              next:(result => {})
            })
          );
          this.msg = value.length === 0 ? 'You have no notifications.' : '';
        },
        error: (err: HttpErrorResponse) => {
          this.msg = 'Failed to load notifications. Please try again later.';
          console.error('API Error:', err);
        },
      });
    } else {
      this.generalService.getNotificationByDoctorId(this.doctorDetails.id).subscribe({
        next: (value) => {
          this.notification = value.reverse();
          this.msg = value.length === 0 ? 'You have no notifications.' : '';
        },
        error: (err: HttpErrorResponse) => {
          this.msg = 'Failed to load notifications. Please try again later.';
          console.error('API Error:', err);
        },
      });
    }
  }
}
