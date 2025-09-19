import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, NgFor } from '@angular/common';
import { Observable } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { DoctorService } from '../../../Services/doctor-service';
import { PatientService } from '../../../Services/patient-service';
import { GeneralService } from '../../../Services/general-service';
import { Tracker } from '../../../Models/Tracker';
import { Progres } from '../../../Models/Progress';
import { WellnessPlan } from '../../../Models/WellnessPlan';
import { Patient } from '../../../Models/Patient';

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

  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      this.selectedPatient = params['patient'];
      this.getPlanProgress(this.selectedPatient);
    });
  }

  getPlanProgress(patientId: string) {
    this.patientService.getProgressByPatientId(patientId).subscribe({
      next: (result: Progres[]) => {
        this.progressRecord = result[0];
        console.log(this.progressRecord);

        if (this.getDaysDifference(this.progressRecord.endDate) > 0) {
          this.noPlanFound = true;
        } else {
          this.generalService.getTracker(this.progressRecord.trackerId).subscribe({
            next: (result: Tracker) => {
              this.currentPlanTracker = result.track;
            },
          });
          this.generalService.getWellnessPlanById(this.progressRecord.planId).subscribe({
            next: (result: WellnessPlan) => {
              this.currentPatientWellnessPlan = result;

              this.tasks = this.currentPatientWellnessPlan.tasks;

              this.dayNumber =
                this.getDaysDifference(this.progressRecord.assignedDate) >
                this.currentPatientWellnessPlan.days
                  ? this.currentPatientWellnessPlan.days
                  : this.getDaysDifference(this.progressRecord.assignedDate);
              this.getAdherencePercentage(this.dayNumber);
              this.progressBarWidth = `width:${
                (this.dayNumber / this.currentPatientWellnessPlan.days) * 100
              }%;`;
            },
          });
        }
      },
    });
  }

  getAdherencePercentage(dayNumber: number) {
    let totalTasks = 0,
      completedTasks = 0;
    for (let i = 0; i < dayNumber; i++) {
      totalTasks += this.currentPlanTracker![i].length - 1;
      for (let j = 1; j < this.currentPlanTracker![i].length; j++) {
        if (this.currentPlanTracker![i][j] == '1' || this.currentPlanTracker![i][j] == '2') {
          completedTasks += 1;
        }
      }
    }
    if (!isNaN((completedTasks / totalTasks) * 100)) {
      this.adherenceText = `${((completedTasks / totalTasks) * 100).toFixed(2)}%`;
    }
    return `${(completedTasks / totalTasks) * 100}`;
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
