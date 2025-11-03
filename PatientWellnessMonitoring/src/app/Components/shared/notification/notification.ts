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
  patientDetails:Patient = JSON.parse(localStorage.getItem('currentPatient')!) || null;
  doctorDetails:Doctor = JSON.parse(localStorage.getItem('currentDoctor')!) || null;
  msg = '';
  newCount = 0;

  constructor(private generalService: GeneralService) {}

  ngOnInit(): void {
    this.getData();
  }

  getData() {
    let id: number | null = null;
    let apiCall: Observable<any> | null = null;
    
    if (!this.patientDetails.id) {
      id = this.patientDetails.id;
      apiCall = this.generalService.getNotificationByPatientId(id);
    } else if (!this.doctorDetails.id) {
      id = this.doctorDetails.id;
      apiCall = this.generalService.getNotificationByDoctorId(id); 
    } else {
      this.msg = 'User not logged in or ID missing.';
      return;
    }
    
    this.msg = 'Loading notifications...';

    apiCall.subscribe({
        next: (response) => {
          if (response.success && response.data) {
            this.notification = response.data || [];
            
            this.newCount = this.notification.filter(n => !n.isSeen).length;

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

  markAsSeen(notificationId: number): void {
    
    const index = this.notification.findIndex(n => n.id === notificationId);
    if (index !== -1 && !this.notification[index].isSeen) {
        this.notification[index].isSeen = true;
        this.newCount--;
    } else if (index === -1) {
        console.warn('Notification not found locally.');
        return;
    }
    
    this.generalService.markNotificationAsSeen(notificationId.toString()).subscribe({
        next: (response) => {
            console.log(`Notification ${notificationId} marked as seen successfully.`);
        },
        error: (err: HttpErrorResponse) => {
          console.error(`Failed to mark notification ID ${notificationId} as seen on backend:`, err);
            
            if (index !== -1) {
                this.notification[index].isSeen = false;
                this.newCount++;
            }
        }
    });
  }
}