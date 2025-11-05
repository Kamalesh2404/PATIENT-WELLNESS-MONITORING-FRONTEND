import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GeneralService } from '../../../Services/general-service';
import { NotificationModel } from '../../../Models/NotificationModel';
import { HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Patient } from '../../../Models/Patient';
import { Doctor } from '../../../Models/Doctor';

@Component({
  selector: 'app-notification',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './notification.html',
  styleUrl: './notification.css',
})
export class Notification implements OnInit {
  notification: NotificationModel[] = [];
  patientDetails: Patient | null = null;
  doctorDetails: Doctor | null = null;
  msg = '';
  newCount = 0;

  constructor(private generalService: GeneralService) {
    // 1. Safely parse data from localStorage in the constructor
    try {
      this.patientDetails = JSON.parse(localStorage.getItem('currentPatient')!) as Patient | null;
    } catch (e) {
      console.error('Failed to parse patient details from localStorage', e);
    }

    try {
      this.doctorDetails = JSON.parse(localStorage.getItem('currentDoctor')!) as Doctor | null;
    } catch (e) {
      console.error('Failed to parse doctor details from localStorage', e);
    }
  }

  ngOnInit(): void {
    this.getData();
  }

  getData() {
    let id: number | null = null;
    let apiCall: Observable<any> | null = null;

    // 2. Corrected logic: Check if a valid patient exists first.
    if (this.patientDetails && this.patientDetails.id) {
      id = this.patientDetails.id;
      apiCall = this.generalService.getNotificationByPatientId(id);
    }
    // 3. If no patient, check for a valid doctor.
    else if (this.doctorDetails && this.doctorDetails.id) {
      id = this.doctorDetails.id;
      apiCall = this.generalService.getNotificationByDoctorId(id);
    }
    // 4. If neither, set message and exit.
    else {
      this.msg = 'User not logged in or ID missing.';
      return;
    }

    // 5. Only subscribe if apiCall was successfully set.
    if (apiCall) {
      this.msg = 'Loading notifications...';

      apiCall.subscribe({
        next: (response) => {
          // 6. Changed to 'response.status' for consistency
          if (response.status && response.data) {
            this.notification = response.data || [];
            this.newCount = this.notification.filter((n) => !n.isSeen).length;
            this.msg = this.notification.length === 0 ? 'You have no notifications.' : '';
          } else {
            this.msg = response.message || 'Failed to fetch notifications.';
          }
        },
        error: (err: HttpErrorResponse) => {
          this.msg = 'Failed to load notifications. Please try again later.';
          console.error('API Error:', err);
        },
      });
    }
  }

  markAsSeen(notificationId: number): void {
    const index = this.notification.findIndex((n) => n.id === notificationId);
    if (index !== -1 && !this.notification[index].isSeen) {
      this.notification[index].isSeen = true;
      this.newCount--;
    } else if (index === -1) {
      console.warn('Notification not found locally.');
      return;
    } else {
      return;
    }

    if (this.patientDetails && this.patientDetails.id) {
      this.generalService.markNotificationAsSeen(notificationId, 'patient').subscribe({
        next: (response) => {
          console.log(`Notification ${notificationId} marked as seen successfully.`);
        },
        error: (err: HttpErrorResponse) => {
          console.error(
            `Failed to mark notification ID ${notificationId} as seen on backend:`,
            err
          );

          // Rollback on error
          if (index !== -1) {
            this.notification[index].isSeen = false;
            this.newCount++;
          }
        },
      });
    } else if (this.doctorDetails && this.doctorDetails.id) {
      this.generalService.markNotificationAsSeen(notificationId, 'doctor').subscribe({
        next: (response) => {
          console.log(`Notification ${notificationId} marked as seen successfully.`);
        },
        error: (err: HttpErrorResponse) => {
          console.error(
            `Failed to mark notification ID ${notificationId} as seen on backend:`,
            err
          );
          if (index !== -1) {
            this.notification[index].isSeen = false;
            this.newCount++;
          }
        },
      });
    }
  }
}
