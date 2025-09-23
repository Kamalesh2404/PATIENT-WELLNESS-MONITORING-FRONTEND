import { Component, inject, OnInit, signal } from '@angular/core';
import { PatientService } from '../../../Services/patient-service';
import { Patient } from '../../../Models/Patient';
import { Progres } from '../../../Models/Progress';
import { DoctorService } from '../../../Services/doctor-service';
import { GeneralService } from '../../../Services/general-service';
import { Tracker } from '../../../Models/Tracker';
import { CommonModule } from '@angular/common';
import { Observable, of, throwError } from 'rxjs';
import { catchError, switchMap, tap } from 'rxjs/operators';
import { WellnessPlan } from '../../../Models/WellnessPlan';
import { AssignedDoctorInfo } from '../assigned-doctor-info/assigned-doctor-info';
import { TaskSubmitConfirmation } from '../task-submit-confirmation/task-submit-confirmation';
import { WellnessPlanInfo } from '../wellness-plan-info/wellness-plan-info';

@Component({
  selector: 'app-patient-tasks',
  imports: [CommonModule, AssignedDoctorInfo, TaskSubmitConfirmation, WellnessPlanInfo],
  templateUrl: './patient-tasks.html',
  styleUrl: './patient-tasks.css',
})
export class PatientTasks implements OnInit {
  patientDetails: Patient = {} as Patient;
  patientService = inject(PatientService);
  doctorService = inject(DoctorService);
  generalService = inject(GeneralService);
  isSubmitted = false;
  tracker: Tracker = {} as Tracker;
  patientId = '';
  loading = true;
  isSubmitting = false;
  errorMessage = '';
  planAssignment: Progres = {} as Progres;
  wellnessPlan: WellnessPlan = {} as WellnessPlan;
  todaysTasks: string[] = [];
  taskCompletionStatus: string[] = [];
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
    this.patientId = this.patientDetails.id;
    this.getProgressByPatientId();
  }

  getProgressByPatientId() {
    this.patientService
      .getProgressByPatientId(this.patientId)
      .pipe(
        tap((result: Progres[]) => {
          this.planAssignment = result[0];

          if (!this.planAssignment) {
            throw new Error('No wellness plan has been assigned to you.');
          }
          this.dayNumber = this.getDateDifference(this.planAssignment.assignedDate, this.today) + 1;
        }),
        switchMap(() => this.generalService.getWellnessPlanById(this.planAssignment.planId)),
        tap((result: WellnessPlan) => {
          this.wellnessPlan = result;
          if (!this.wellnessPlan) {
            throw new Error('Assigned wellness plan not found.');
          }
          if (this.wellnessPlan.tasks.length >= this.dayNumber) {
            this.todaysTasks = this.wellnessPlan.tasks[this.dayNumber - 1].slice(1);
            console.log(this.todaysTasks);
          } else {
            this.todaysTasks = [];
          }
        }),
        switchMap(() => this.generalService.getTracker(this.planAssignment.trackerId))
      )
      .subscribe({
        next: (result: Tracker) => {
          this.tracker = result;
          if (this.tracker && this.tracker.track) {
            const dailyTrack = this.tracker.track.find(
              (t: string[]) => t[0] === this.dayNumber.toString()
            );
            if (dailyTrack) {
              this.taskCompletionStatus = dailyTrack.slice(1).map(String);
            } else {
              this.taskCompletionStatus = new Array(this.todaysTasks.length).fill('0');
            }
          } else {
            this.tracker = { id: this.planAssignment.trackerId, track: [] };
            this.taskCompletionStatus = new Array(this.todaysTasks.length).fill('0');
          }

          this.todaysTasks = this.todaysTasks.filter(
            (_, index) => this.taskCompletionStatus[index] === '2'
          );
          this.taskCompletionStatus = this.taskCompletionStatus.filter((status) => status === '2');

          const allTasksCompleted = this.taskCompletionStatus.every((status) => status === '1');
          this.isSubmitted = allTasksCompleted;
          this.loading = false;
        },
        error: (err) => {
          this.errorMessage = err.message || 'Failed to load data.';
          this.loading = false;
          console.error(err);
        },
      });
  }

  toggleTaskCompletion(index: number, event: Event) {
    const isChecked = (event.target as HTMLInputElement).checked;
    this.taskCompletionStatus[index] = isChecked ? '1' : '0';
  }

  showDoctor() {
    this.isShowDoctor.set(!this.isShowDoctor());
    this.isShowPlan.set(false);
    console.log("Doctor");
    
  }
  showPlan() {
    this.isShowDoctor.set(false);
    this.isShowPlan.set(!this.isShowPlan());
    console.log("Plan");
    
  }
  submitTasks() {
    this.isSubmitting = true;
    this.errorMessage = '';
    this.taskCompletionStatus = this.taskCompletionStatus.map((element) =>
      element == '2' ? '0' : '1'
    );
    const newDailyStatus = [this.dayNumber.toString(), ...this.taskCompletionStatus];
    const trackIndex = this.tracker.track.findIndex(
      (t: string[]) => t[0] === this.dayNumber.toString()
    );
    if (trackIndex !== -1) {
      this.tracker.track[trackIndex] = newDailyStatus;
    } else {
      this.tracker.track.push(newDailyStatus);
    }
    this.generalService.updateTracker(this.tracker.id, this.tracker.track).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.isSubmitted = true;
        this.errorMessage = 'Tasks submitted successfully! No tasks left for today.';
        console.log(this.patientDetails);

        this.generalService
          .setNotification(
            this.patientDetails!.id,
            this.patientDetails!.doctor,
            `Task submitted for ${this.today}`
          )
          .subscribe({
            next: (element) => {},
            error: (error) => {
              console.log('Error saving a notification');
            },
          });
      },
      error: (err) => {
        this.isSubmitting = false;
        this.errorMessage = 'Submission failed. Please try again.';
        console.error(err);
      },
    });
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
  messageToShow: string ="You can only submit you day progress once in a day. Are you sure that you want to submit ?";
  showDialog = false;
  onSubmitButtonClick() {
    this.showDialog = true;
  }
  onConfirmation(confirmed: boolean) {
    this.showDialog = false;
    if (confirmed) {
      this.submitTasks();
    } else {
      console.log('Action canceled.');
    }
  }
}
