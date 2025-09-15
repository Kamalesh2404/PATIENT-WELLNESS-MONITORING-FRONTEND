import { Component, inject } from '@angular/core';
import { PatientService } from '../../Services/patient-service';
import { Patient } from '../../Models/Patient';
import { Progres } from '../../Models/Progress';
import { DoctorService } from '../../Services/doctor-service';
import { GeneralService } from '../../Services/general-service';
import { Tracker } from '../../Models/Tracker';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-patient-tasks',
  imports: [CommonModule],
  templateUrl: './patient-tasks.html',
  styleUrl: './patient-tasks.css',
})
export class PatientTasks {
  patientDetails: Patient = JSON.parse(localStorage.getItem('currentPatient')!);

  patientService = inject(PatientService);
  doctorService = inject(DoctorService);
  generalService = inject(GeneralService);

  tracker: Tracker = {} as Tracker;
  patientId: string = this.patientDetails.id;
  loading: boolean = true;
  isSubmitting: boolean = false;
  errorMessage: string = '';
  planAssignment: Progres = {} as Progres;
  wellnessPlan: any = {};
  todaysTasks: string[] = [];
  taskCompletionStatus: string[] = [];
  today = this.getFormattedDate(new Date());
  dayNumber = this.getDateDifference(this.planAssignment.assignedDate, this.today) + 1;

  getProgressByPatientId() {
    this.patientService.getProgressByPatientId(this.patientId).subscribe({
      next: (result) => {
        this.planAssignment = result[0];
        if (!this.planAssignment) {
          this.errorMessage = 'No wellness plan has been assigned to you.';
          this.loading = false;
          return;
        }
        this.dayNumber = this.getDateDifference(this.planAssignment.assignedDate, this.today) + 1;
        this.getWellnessPlanById(this.planAssignment.planId);
        this.getTrackerById(this.planAssignment.trackerId);
      },
    });
  }
  getWellnessPlanById(planId: string) {
    this.generalService.getWellnessPlanById(planId).subscribe({
      next: (result) => {
        this.wellnessPlan = result;
        if (!this.wellnessPlan) {
          this.errorMessage = 'Assigned wellness plan not found.';
          this.loading = false;
          return;
        }
        if (this.wellnessPlan.tasks.length >= this.dayNumber) {
          this.todaysTasks = this.wellnessPlan.tasks[this.dayNumber - 1].slice(1);
          console.log(this.todaysTasks);
          
        } else {
          this.todaysTasks = [];
        }
      },
    });
  }
  getTrackerById(trackerId: string) {
    this.generalService.getTracker(trackerId).subscribe({
      next: (result: Tracker) => {
        this.tracker = result;
        if (this.tracker.track.length > 0) {
          const dailyTrack = this.tracker.track.find((t) => t[0] === this.dayNumber.toString());
          if (dailyTrack) {
            this.taskCompletionStatus = dailyTrack.slice(1);
          } else {
            this.taskCompletionStatus = new Array(this.todaysTasks.length).fill('0');
          }
        } else {
          this.errorMessage = 'Tracker record not found.';
        }
      },
    });
  }
  ngOnInit() {
    this.loading = true;
    this.errorMessage = '';
    this.getProgressByPatientId();

    this.loading = false;
  }

  toggleTaskCompletion(index: number, event: Event) {
    const isChecked = (event.target as HTMLInputElement).checked;
    this.taskCompletionStatus[index] = isChecked ? '1' : '0';
  }

  submitTasks() {
    this.isSubmitting = true;
    this.errorMessage = '';

    const today = this.getFormattedDate(new Date());
    const dayNumber = this.getDateDifference(this.planAssignment.assignedDate, today) + 1;

    const newDailyStatus = [dayNumber.toString(), ...this.taskCompletionStatus];

    const trackIndex = this.tracker.track.findIndex((t) => t[0] === dayNumber.toString());

    if (trackIndex !== -1) {
      this.tracker.track[trackIndex] = newDailyStatus;
    } else {
      this.tracker.track.push(newDailyStatus);
    }

    setTimeout(() => {
      this.isSubmitting = false;
      this.generalService.updateTracker(this.tracker.id, this.tracker.track);
      console.log('Tasks submitted successfully!', this.tracker.track);
    }, 1000);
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
