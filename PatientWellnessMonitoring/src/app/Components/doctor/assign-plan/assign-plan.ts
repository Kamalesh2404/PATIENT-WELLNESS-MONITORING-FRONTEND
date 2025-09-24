import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { switchMap, catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { DoctorService } from '../../../Services/doctor-service';
import { PatientService } from '../../../Services/patient-service';
import { GeneralService } from '../../../Services/general-service';
import { WellnessPlan } from '../../../Models/WellnessPlan';
import { Doctor } from '../../../Models/Doctor';
import { Patient } from '../../../Models/Patient';
import { Tracker } from '../../../Models/Tracker';
import { Progres } from '../../../Models/Progress';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { NewLinePipe } from '../../../new-line-pipe';

@Component({ 
  selector: 'app-assign-plan',
  standalone: true,
  imports: [FormsModule, CommonModule,NewLinePipe],
  templateUrl: './assign-plan.html',
  styleUrl: './assign-plan.css',
})
export class AssignPlan implements OnInit {
  selectedId: string | null = null;
  docApi = inject(DoctorService);
  patApi = inject(PatientService);
  genApi = inject(GeneralService);
  route = inject(ActivatedRoute);
  router = inject(Router);
  patientDetail: Patient = {} as Patient;
  planType: 'existing' | 'new' = 'existing';
  wellnessPlan: WellnessPlan[] = [];
  doctorId: string | null = null;
  docInfo!: Doctor;
  emptyTask = false;
  msg: string = '';

  newPlan = {
    planName: '',
    tasks: [] as string[][],
  };

  clearForm() {
    this.selectedId = '';
    this.newPlan.planName = '';
  }

  ngOnInit(): void {
    const patientId = this.route.snapshot.paramMap.get('patientId');
    this.doctorId = this.route.snapshot.paramMap.get('doctorId');

    this.docApi
      .getDoctorById(this.doctorId!)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          this.msg = 'Failed to load doctor information. Please check your connection.';
          console.error('API Error:', error);
          return throwError(() => new Error('Failed to load doctor data.'));
        })
      )
      .subscribe((data) => (this.docInfo = data));

    if (patientId) {
      this.patApi
        .getPatientById(patientId)
        .pipe(
          catchError((error: HttpErrorResponse) => {
            this.msg = 'Failed to load patient details. Please try again.';
            console.error('API Error:', error);
            return throwError(() => new Error('Failed to load patient data.'));
          })
        )
        .subscribe((data) => {
          this.patientDetail = data;
        });
    }

    this.genApi
      .getWellnessPlan()
      .pipe(
        catchError((error: HttpErrorResponse) => {
          this.msg = 'Failed to load existing wellness plans. Please try again.';
          console.error('API Error:', error);
          return throwError(() => new Error('Failed to load wellness plans.'));
        })
      )
      .subscribe((data) => {
        this.wellnessPlan = data;
      });
  }

  addDay() {
    this.newPlan.tasks.push(['']);
    this.checkForEmptyTasks();
  }

  removeDay(dayIndex: number) {
    this.newPlan.tasks.splice(dayIndex, 1);
    this.checkForEmptyTasks();
  }

  addTask(dayIndex: number) {
    this.newPlan.tasks[dayIndex].push('');
    this.checkForEmptyTasks();
  }

  checkForEmptyTasks(): void {
    this.emptyTask = this.newPlan.tasks.some((day) =>
      day.some((task) => !task || task.trim() === '')
    );
  }

  removeTask(dayIndex: number, taskIndex: number) {
    this.newPlan.tasks[dayIndex].splice(taskIndex, 1);
  }

  createAndAssignPlan() {
    if (!this.newPlan.planName || this.newPlan.tasks.length === 0) {
      this.msg = 'Plan name and tasks are required.';
      return;
    }

    const formattedTasks = this.newPlan.tasks.map((dayTasks, index) => {
      const dayNumber = (index + 1).toString();
      return [dayNumber, ...dayTasks]; 
    });

    const planToSend = {
      planName: this.newPlan.planName,
      days: formattedTasks.length,
      tasks: formattedTasks,
      
      
    };
    console.log("tasks");

    this.genApi
      .addWellnessPlan(planToSend)
      .pipe(
        switchMap((createdPlan: WellnessPlan) => {
          this.selectedId = createdPlan.id!;
          return this.genApi.getWellnessPlan();
        }),
        catchError((error: HttpErrorResponse) => {
          this.msg = 'Failed to create plan. Please try again.';
          console.error('API Error:', error);
          return throwError(() => new Error('Failed to create plan.'));
        })
      )
      .subscribe({
        next: (plans: WellnessPlan[]) => {
          this.wellnessPlan = plans;
          this.updatePatient();
        },
        error: (err) => {
          this.msg = 'Failed to create and assign plan. Please try again.';
        },
      });
  }

  updatePatient() {
    if (this.planType === 'new' && !this.selectedId) {
      this.msg = 'New plan ID is not set.';
      return;
    }

    const selectedPlan = this.wellnessPlan.find((plan) => plan.id === this.selectedId);

    if (!selectedPlan || !selectedPlan.tasks || !Array.isArray(selectedPlan.tasks)) {
      this.msg = 'Selected wellness plan not found or has invalid task data.';
      return;
    }

    this.patientDetail.doctor = this.doctorId!;
    if (!this.docInfo.patientIds) {
      this.docInfo.patientIds = [];
    }
    this.docInfo.patientIds.push(this.patientDetail.id);

    this.docApi.updateDoctor(this.docInfo.id, this.docInfo).subscribe({
      error: (err: HttpErrorResponse) => {
        this.msg = 'Failed to update doctor. Please try again.';
        console.error('API Error:', err);
      },
    });

    const planDurationInDays = selectedPlan.tasks.length;
    const assignedDate = new Date();
    const endDate = new Date(assignedDate);
    endDate.setDate(assignedDate.getDate() + planDurationInDays);

    const newTrackerId = `tracker_${Date.now()}`;
    const newTracker = {
      id: newTrackerId,
      track: selectedPlan.tasks.map((dayTasks: string[]) => [dayTasks[0], '2', '2']),
    } as Tracker;

    const newProgressId = `progress_${Date.now()}`;
    const newProgress = {
      id: newProgressId,
      assignedDate: this.getFormattedDate(assignedDate),
      endDate: this.getFormattedDate(endDate),
      patientId: this.patientDetail.id,
      planId: selectedPlan.id,
      doctorId: this.doctorId,
      trackerId: newTrackerId,
    } as Progres;

    this.patApi
      .updatePatient(this.patientDetail)
      .pipe(
        switchMap(() => this.genApi.addTracker(newTracker)),
        switchMap(() => this.genApi.addProgress(newProgress)),
        switchMap(() =>
          this.genApi.setNotification(
            this.patientDetail.id,
            this.doctorId!,
            `New Wellness Plan Assigned`
          )
        ),
        catchError((error: HttpErrorResponse) => {
          this.msg = 'An error occurred during assignment. Please try again.';
          console.error('API Error:', error);
          return throwError(() => new Error('Assignment failed.'));
        })
      )
      .subscribe({
        next: () => {
          this.msg = 'Wellness plan assigned successfully!';
          this.router.navigate(['doctor']);
        },
        error: (err) => {
          this.msg = 'An error occurred. Please try again.';
        },
      });
  }

  private getFormattedDate(date: Date): string {
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}
