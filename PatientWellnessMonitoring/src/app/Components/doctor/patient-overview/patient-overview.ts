import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable, throwError } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { DoctorService } from '../../../Services/doctor-service';
import { PatientService } from '../../../Services/patient-service';
import { GeneralService } from '../../../Services/general-service';
import { Tracker } from '../../../Models/Tracker';
import { Progres } from '../../../Models/Progress';
import { WellnessPlan } from '../../../Models/WellnessPlan';
import { catchError, switchMap, tap } from 'rxjs/operators';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-patient-overview',
  imports: [CommonModule],
  templateUrl: './patient-overview.html',
  styleUrl: './patient-overview.css',
})
export class PatientOverview implements OnInit {
  route: ActivatedRoute = inject(ActivatedRoute);
  patientService = inject(PatientService);
  doctorService = inject(DoctorService);
  generalService = inject(GeneralService);
  selectedPatient = '';
  wellnessPlans: WellnessPlan[] = [];
  progressRecord: Progres = {} as Progres;
  currentPatientWellnessPlan: WellnessPlan = {} as WellnessPlan;
  currentPlanTracker: string[][] | undefined = [];
  noPlanFound = false;
  eachDayTasks: string[] = [];
  eachDayTracker: string[] = [];
  tasks: string[][] | undefined = [];
  progressBarWidth = 'width:0%';
  dayNumber = 0;
  adherenceText = 'Not Yet Started';
  msg = ''; // Unified message variable

  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      this.selectedPatient = params['patient'];
      if (!this.selectedPatient) {
        this.msg = 'No patient selected. Please navigate from the dashboard.';
        return;
      }
      this.getPlanProgress(this.selectedPatient);
    });
  }

  getPlanProgress(patientId: string) {
    this.msg = '';
    this.patientService
      .getProgressByPatientId(patientId)
      .pipe(
        tap((result: Progres[]) => {
          if (!result || result.length === 0) {
            throw new Error('No wellness plan has been assigned to this patient.');
          }
          this.progressRecord = result[0];
          if (this.getDaysDifference(this.progressRecord.endDate) > 0) {
            this.noPlanFound = true;
            this.msg = 'The assigned wellness plan has already expired.';
            throw new Error('Plan expired.');
          }
        }),
        switchMap(() => this.generalService.getWellnessPlanById(this.progressRecord.planId)),
        tap((result: WellnessPlan) => {
          if (!result) {
            throw new Error('Assigned wellness plan not found.');
          }
          this.currentPatientWellnessPlan = result;
          this.tasks = this.currentPatientWellnessPlan.tasks;
          this.dayNumber =
            this.getDaysDifference(this.progressRecord.assignedDate) >
            this.currentPatientWellnessPlan.days
              ? this.currentPatientWellnessPlan.days
              : this.getDaysDifference(this.progressRecord.assignedDate);
          this.progressBarWidth = `width:${
            (this.dayNumber / this.currentPatientWellnessPlan.days) * 100
          }%;`;
        }),
        switchMap(() => this.generalService.getTracker(this.progressRecord.trackerId)),
        tap((result: Tracker) => {
          if (!result) {
            throw new Error('Tracker data not found.');
          }
          this.currentPlanTracker = result.track;
          this.getAdherencePercentage(this.dayNumber);
        }),
        catchError((error: HttpErrorResponse | Error) => {
          this.noPlanFound = true;
          this.msg =
            error instanceof HttpErrorResponse
              ? 'Failed to connect to the server. Please try again later.'
              : error.message;
          console.error('An error occurred:', error);
          return throwError(() => error);
        })
      )
      .subscribe({
        next: () => {
          this.msg = 'Patient data loaded successfully.';
        },
        error: (err) => {
        },
      });
  }

  getAdherencePercentage(dayNumber: number) {
    if (!this.currentPlanTracker) {
      return '0';
    }

    let totalTasks = 0;
    let completedTasks = 0;

    for (let i = 0; i < dayNumber; i++) {
      if (this.currentPlanTracker[i]) {
        totalTasks += this.currentPlanTracker[i].length - 1;
        for (let j = 1; j < this.currentPlanTracker[i].length; j++) {
          if (this.currentPlanTracker[i][j] === '1') {
            completedTasks += 1;
          }
        }
      }
    }

    if (totalTasks === 0) {
      this.adherenceText = 'No tasks recorded yet';
      return '0';
    }

    const adherencePercentage = (completedTasks / totalTasks) * 100;
    this.adherenceText = `${adherencePercentage.toFixed(2)}%`;
    return `${adherencePercentage}`;
  }

  getDaysDifference(dateString: string): number {
    const today = new Date();
    const assignedDate = new Date(dateString);
    today.setHours(0, 0, 0, 0);
    assignedDate.setHours(0, 0, 0, 0);
    const differenceInMilliseconds = today.getTime() - assignedDate.getTime();
    const millisecondsPerDay = 1000 * 60 * 60 * 24;
    return differenceInMilliseconds / millisecondsPerDay;
  }

  setDay(eachDayTasks: string[], i: number) {
    this.eachDayTasks = eachDayTasks;
    this.eachDayTracker = this.currentPlanTracker![i];
  }
}
