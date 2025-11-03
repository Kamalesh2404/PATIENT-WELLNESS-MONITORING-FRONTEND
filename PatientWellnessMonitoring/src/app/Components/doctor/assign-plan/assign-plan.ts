import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { catchError, throwError } from 'rxjs';
import { DoctorService } from '../../../Services/doctor-service';
import { PatientService } from '../../../Services/patient-service';
import { GeneralService } from '../../../Services/general-service';
import { WellnessPlan } from '../../../Models/WellnessPlan';
import { Doctor } from '../../../Models/Doctor';
import { Patient } from '../../../Models/Patient';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { NewLinePipe } from '../../../new-line-pipe';
import { ApiResponse } from '../../../Models/ApiResponse';
import { AssignExistingPlanRequest } from '../../../Models/AssignExistingPlanRequest';
import { CreateAndAssignPlanRequest } from '../../../Models/CreateAndAssignPlanRequest';

@Component({
  selector: 'app-assign-plan',
  standalone: true,
  imports: [FormsModule, CommonModule, NewLinePipe],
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
  msg = '';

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
    if (!this.newPlan.planName || this.newPlan.tasks.length === 0 || this.emptyTask) {
      this.msg = 'Plan name, days, and all tasks must be filled out.';
      return;
    }

    const rawTasks = this.newPlan.tasks.map((dayTasks) => dayTasks);

    const planToSend: CreateAndAssignPlanRequest = {
      planName: this.newPlan.planName,
      days: rawTasks.length,
      tasks: rawTasks,
      patientId: this.patientDetail.id 
    };

    this.msg = 'Creating and assigning plan...';
    this.docApi
      .createAndAssignNewPlan(planToSend)
      .subscribe({
        next: (response: ApiResponse<any>) => {
          this.msg = response.message || 'Wellness plan assigned successfully!';
          this.router.navigate(['doctor']);
        },
        error: (err: HttpErrorResponse) => {
          this.msg = 'An error occurred during assignment. Please try again.';
          console.error('API Error:', err);
        },
      });
  }

  updatePatient() {
    if (!this.selectedId) {
      this.msg = 'Please select a wellness plan from the list.';
      return;
    }

    const request: AssignExistingPlanRequest = {
      planId: parseInt(this.selectedId, 10),
      patientId: this.patientDetail.id
    };

    this.msg = 'Assigning selected plan...';
    this.docApi
      .assignExistingPlan(request)
      .subscribe({
        next: (response: ApiResponse<any>) => {
          this.msg = response.message || 'Wellness plan assigned successfully!';
          this.router.navigate(['doctor']);
        },
        error: (err: HttpErrorResponse) => {
          this.msg = 'An error occurred during assignment. Please try again.';
          console.error('API Error:', err);
        },
      });
  }
}