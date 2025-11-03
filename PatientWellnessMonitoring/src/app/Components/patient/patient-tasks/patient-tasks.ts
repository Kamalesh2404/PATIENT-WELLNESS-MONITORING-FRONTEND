import { Component, inject, OnInit, signal } from '@angular/core';
import { PatientService } from '../../../Services/patient-service';
import { DoctorService } from '../../../Services/doctor-service';
import { GeneralService } from '../../../Services/general-service';
import { CommonModule } from '@angular/common';
import { Observable, EMPTY } from 'rxjs';
import { catchError, switchMap, tap } from 'rxjs/operators';
import { AssignedDoctorInfo } from '../assigned-doctor-info/assigned-doctor-info';
import { TaskSubmitConfirmation } from '../task-submit-confirmation/task-submit-confirmation';
import { WellnessPlanInfo } from '../wellness-plan-info/wellness-plan-info';

import { Patient } from '../../../Models/Patient';
import { ApiResponse } from '../../../Models/ApiResponse';
import { PatientDashboardResponse } from '../../../Models/PatientDashboardResponse';

@Component({
  selector: 'app-patient-tasks',
  imports: [CommonModule, AssignedDoctorInfo, TaskSubmitConfirmation, WellnessPlanInfo],
  standalone: true,
  templateUrl: './patient-tasks.html',
  styleUrl: './patient-tasks.css',
})
export class PatientTasks implements OnInit {
  patientDetails: Patient = {} as Patient;
  patientService = inject(PatientService);
  generalService = inject(GeneralService);
  
  patientId = '';
  loading = true;
  errorMessage = '';
  
  dashboardData: PatientDashboard | null = null;
  todaysTasks: TaskWithTracker[] = [];
  
  hasPlan = false;
  hasDoctor = false;
  hasPendingRequest = false; 
  isRequestingPlan = false;

  today = this.getFormattedDate(new Date());
  dayNumber = 0;
  isShowDoctor = signal<boolean>(false);
  isShowPlan = signal<boolean>(false);
  
  ngOnInit() {
    this.patientDetails = JSON.parse(localStorage.getItem('currentPatient')!) as Patient;
    if (!this.patientDetails || !this.patientDetails.id) {
      this.errorMessage = 'Patient information not found. Please log in again.';
      this.loading = false;
      return;
    }
    this.patientId = this.patientDetails.id.toString(); 
    this.loadDashboardData();
  }

  loadDashboardData() {
    this.loading = true;
    this.errorMessage = '';
    this.hasPlan = false;
    this.hasDoctor = false;
    this.hasPendingRequest = false;
    this.dashboardData = null;
    this.todaysTasks = [];

    this.patientService.getPatientDashboardData(parseInt(this.patientId))
      .pipe(
        tap((response: ApiResponse<PatientDashboardResponse>) => {
          if (response.status) {
            this.dashboardData = response.data;
            this.hasDoctor = !!response.data.doctorDto;
            this.hasPlan = !!response.data.wellnessPlanDto;

            if (this.hasDoctor && this.hasPlan) {
               this.todaysTasks = response.data.todaySTask || [];
               this.errorMessage = '';
            }
          }
        }),
        switchMap((response: ApiResponse<PatientDashboard>) => {
          if (this.hasDoctor) {
            return EMPTY;
          }
          return this.patientService.getUnacceptedRequestByPatientId(parseInt(this.patientId));
        })
      )
      .subscribe({
        next: (response: ApiResponse<any[]>) => {
            if (response.status && response.data) {
                this.hasPendingRequest = true;
                this.errorMessage = 'A plan request is already raised, waiting for doctor to accept.';
            } else if (!this.hasDoctor) {
                this.hasPendingRequest = false;
                this.errorMessage = 'Time to raise a new wellness plan request!';
            } else if (this.hasDoctor && !this.hasPlan) {
                this.errorMessage = 'No wellness plan is currently assigned by your doctor.';
            }
          this.loading = false;
        },
        error: (err) => {
   this.errorMessage = err.message || 'Failed to load dashboard data.';
          this.loading = false;
          console.error(err);

}
      });
  

  markTaskAsDone(task: TaskWithTracker): void {
    if (task.taskStatus === 1) { 
      return; 
    }
    
    this.errorMessage = '';
    this.loading = true;
    
    const newStatus = 1;
    
    this.patientService.updateTaskStatus(task.id, newStatus).subscribe({
      next: (response: ApiResponse<any>) => {
        if (response.success) {
          task.taskStatus = newStatus;
          this.errorMessage = `Task "${task.taskName}" submitted successfully!`;

          this.generalService
            .setNotification(
              this.patientId,
              this.dashboardData!.doctorDto.id.toString(),
              `Patient submitted task: ${task.taskName}`
            )
            .subscribe({
              error: (error) => { console.log('Error sending notification:', error); },
            });
        } else {
          this.errorMessage = response.message || 'Failed to update task status.';
        }
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = 'Submission failed. Please try again.';
        this.loading = false;
        console.error(err);
      },
    });
  }
  
  requestPlan() {
    if (this.hasPendingRequest) return;
    
    this.isRequestingPlan = true;
    this.errorMessage = '';
    
    this.patientService.requestNewPlan(this.patientId).subscribe({
      next: (response: ApiResponse<any>) => {
        if (response.success) {
          this.hasPendingRequest = true;
          this.errorMessage = 'Plan request submitted successfully! Waiting for doctor to accept.';
        } else {
          this.errorMessage = response.message || 'Failed to submit plan request.';
        }
        this.isRequestingPlan = false;
      },
      error: (err) => {
        this.errorMessage = 'Request failed. Please try again.';
        this.isRequestingPlan = false;
        console.error(err);
      },
    });
  }

  showDoctor() {
    this.isShowDoctor.set(!this.isShowDoctor());
    this.isShowPlan.set(false);
  }
  showPlan() {
    this.isShowDoctor.set(false);
    this.isShowPlan.set(!this.isShowPlan());
  }

  private getFormattedDate(date: Date): string {
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  private getDateDifference(date1: string, date2: string): number {
    const d1 = new Date(date1);
    const d2 = new Date(date2);
    const diffTime = Math.abs(d2.getTime() - d1.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }
}
function markTaskAsDone(task: any, TaskWithTracker: any) {
  throw new Error('Function not implemented.');
}

