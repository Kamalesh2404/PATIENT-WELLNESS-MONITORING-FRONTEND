import { Component, inject } from '@angular/core';
import { PatientService } from '../../Services/patient-service';
import { Patient } from '../../Models/Patient';
import { Progres } from '../../Models/Progress';
import { DoctorService } from '../../Services/doctor-service';
import { GeneralService } from '../../Services/general-service';

@Component({
  selector: 'app-patient-tasks',
  imports: [],
  templateUrl: './patient-tasks.html',
  styleUrl: './patient-tasks.css',
})
export class PatientTasks {
  patientDetails: Patient = JSON.parse(localStorage.getItem('currentPatient')!);
  patientService = inject(PatientService);
  doctorService = inject(DoctorService);
  generalService = inject(GeneralService);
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
  getProgressByPatientId() {
    this.patientService.getProgressByPatientId(this.patientId).subscribe({
      next: (result) => {
        this.planAssignment = result;
        if (!this.planAssignment) {
          this.errorMessage = 'No wellness plan has been assigned to you.';
          this.loading = false;
          return;
        }
        this.getWellnessPlanById(this.planAssignment[0].planId);
      },
    });
  }
  getWellnessPlanById(planId: string) {
    this.patientService.getwellnessPlanById(planId).subscribe({
      next: (result) => {
        this.wellnessPlan = result;
        if (!this.wellnessPlan) {
          this.errorMessage = 'Assigned wellness plan not found.';
          this.loading = false;
          return;
        }
        if (this.wellnessPlan[0].tasks.length >= this.dayNumber) {
          this.todaysTasks = this.wellnessPlan.tasks[this.dayNumber - 1].slice(1);
        } else {
          this.todaysTasks = [];
        }
      },
    });
  }
  ngOnInit() {
    this.loading = true;
    this.errorMessage = '';
    this.getProgressByPatientId();

    const tracker = this.mockDb.tracker.find((t) => t.id === this.planAssignment.trackerId);

    if (tracker) {
      const dailyTrack = tracker.track.find((t) => t[0] === this.dayNumber.toString());
      if (dailyTrack) {
        this.taskCompletionStatus = dailyTrack.slice(1);
      } else {
        this.taskCompletionStatus = new Array(this.todaysTasks.length).fill('0');
      }
    } else {
      this.errorMessage = 'Tracker record not found.';
    }

    this.loading = false;
  }

  toggleTaskCompletion(index: number, event: Event) {
    const isChecked = (event.target as HTMLInputElement).checked;
    this.taskCompletionStatus[index] = isChecked ? '1' : '0';
  }

  submitTasks() {
    this.isSubmitting = true;
    this.errorMessage = '';

    const planAssignment = this.mockDb.progress.find((p) => p.patientId === this.patientId);
    if (!planAssignment) {
      this.errorMessage = 'No plan assigned.';
      this.isSubmitting = false;
      return;
    }

    const tracker = this.mockDb.tracker.find((t) => t.id === planAssignment.trackerId);
    if (!tracker) {
      this.errorMessage = 'Tracker record not found.';
      this.isSubmitting = false;
      return;
    }

    const today = this.getFormattedDate(new Date());
    const dayNumber = this.getDateDifference(planAssignment.assignedDate, today) + 1;

    const newDailyStatus = [dayNumber.toString(), ...this.taskCompletionStatus];

    const trackIndex = tracker.track.findIndex((t) => t[0] === dayNumber.toString());

    if (trackIndex !== -1) {
      tracker.track[trackIndex] = newDailyStatus;
    } else {
      tracker.track.push(newDailyStatus);
    }

    setTimeout(() => {
      this.isSubmitting = false;
      console.log('Tasks submitted successfully!', tracker.track);
      // In a real app, you would make an HTTP call here.
    }, 1000);
  }
}
