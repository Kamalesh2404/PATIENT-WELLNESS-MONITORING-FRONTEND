import { Component, inject, OnInit, signal, ChangeDetectorRef } from '@angular/core'; // Added ChangeDetectorRef
import { PatientService } from '../../../Services/patient-service';
import { DoctorService } from '../../../Services/doctor-service';
import { GeneralService } from '../../../Services/general-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable, EMPTY } from 'rxjs';
import { catchError, switchMap, tap } from 'rxjs/operators';
import { AssignedDoctorInfo } from '../assigned-doctor-info/assigned-doctor-info';
import { TaskSubmitConfirmation } from '../task-submit-confirmation/task-submit-confirmation'; // Added Import
import { WellnessPlanInfo } from '../wellness-plan-info/wellness-plan-info';

import { Patient } from '../../../Models/Patient';
import { ApiResponse } from '../../../Models/ApiResponse';
import { PatientDashboard } from '../../../Models/PatientDashboard';
import { TaskWithTrackerDto } from '../../../Models/TaskWithTrackerDto';
import { TaskStatus } from '../../../Models/TaskStatus';
import { CreateRequest } from '../../../Models/CreateRequest';
import { Request } from '../../../Models/Request';
import { Category } from '../../../Models/Category';
import { WellnessPlan } from '../../../Models/WellnessPlan';

@Component({
  selector: 'app-patient-tasks',
  imports: [
    CommonModule,
    FormsModule,
    AssignedDoctorInfo,
    WellnessPlanInfo,
    TaskSubmitConfirmation, // Added Component to imports
  ],
  standalone: true,
  templateUrl: './patient-tasks.html',
  styleUrl: './patient-tasks.css',
})
export class PatientTasks implements OnInit {
  patientDetails: Patient = {} as Patient;
  patientService = inject(PatientService);
  generalService = inject(GeneralService);
  changeDetectorRef = inject(ChangeDetectorRef); // Injected ChangeDetectorRef

  patientId = '';
  loading = true;
  errorMessage = '';

  dashboardData: PatientDashboard | null = null;
  todaysTasks: (Omit<TaskWithTrackerDto, 'taskStatus'> & {
    taskStatus: string;
  })[] = [];

  hasPlan = false;
  hasDoctor = false;
  hasPendingRequest = false;
  isRequestingPlan = false;

  today = this.getFormattedDate(new Date());
  dayNumber = 0;
  isShowDoctor = signal<boolean>(false);
  isShowPlan = signal<boolean>(false);

  showRequestForm = signal<boolean>(false);
  newRequest: CreateRequest = {} as CreateRequest;
  categoryEnum = Category;

  assignedPlan: WellnessPlan ={} as WellnessPlan;

  categories: { key: string; value: number }[] = [];
  taskStatusEnum = TaskStatus;

  // --- NEW PROPERTIES FOR CONFIRMATION DIALOG ---
  showConfirmationDialog = signal(false);
  taskToConfirm: (Omit<TaskWithTrackerDto, 'taskStatus'> & { taskStatus: string }) | null = null;
  statusToConfirm: TaskStatus | null = null;
  // ----------------------------------------------

  ngOnInit() {
    this.patientDetails = JSON.parse(localStorage.getItem('currentPatient')!) as Patient;
    if (!this.patientDetails || !this.patientDetails.id) {
      this.errorMessage = 'Patient information not found. Please log in again.';
      this.loading = false;
      return;
    }
    this.patientId = this.patientDetails.id.toString();

    this.categories = Object.keys(this.categoryEnum)
      .filter((v) => isNaN(Number(v)))
      .map((key) => ({
        key: key,
        value: this.categoryEnum[key as keyof typeof Category] as number,
      }));

    this.resetRequestForm();
    this.loadDashboardData();
  }

  resetRequestForm() {
    this.newRequest = {
      patientId: parseInt(this.patientId),
      category: Category.NEUROLOGY,
      requestDescription: '',
    };
  }

  loadDashboardData() {
    this.loading = true;
    this.errorMessage = '';
    this.hasPlan = false;
    this.hasDoctor = false;
    this.hasPendingRequest = false;
    this.dashboardData = null;
    this.todaysTasks = [];

    this.patientService
      .getPatientDashboardData(parseInt(this.patientId))
      .pipe(
        tap((response: ApiResponse<PatientDashboard>) => {
          if (response.status && response.data) {
            this.dashboardData = response.data;
            this.hasDoctor = !!response.data?.assignedDoctor;
            this.hasPlan = !!response.data?.wellnessPlan;

            if (this.hasDoctor && this.hasPlan) {
              this.todaysTasks = (response.data?.todayTasks as any[]) || [];
              this.assignedPlan = response.data.wellnessPlan;
              this.assignedPlan.tasks = this.removeFirstFromSubarrays(this.assignedPlan.tasks);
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
        next: (response) => {
          if (response.status) {
            this.hasPendingRequest = true;
            this.errorMessage = 'A plan request is already raised, waiting for doctor to accept.';
          } else if (!this.hasDoctor) {
            this.hasPendingRequest = false;
            this.errorMessage = 'Time to raise a new wellness plan request!';
          } else if (this.hasDoctor && !this.hasPlan) {
            this.errorMessage = 'No wellness plan is currently assigned by your doctor.';
          }
          this.loading = false;
          this.changeDetectorRef.detectChanges(); // Force UI update
        },
        error: (err) => {
          console.error('Failed to load dashboard data:', err);
          this.errorMessage = 'Failed to load dashboard. Please try again.';
          this.loading = false;
          this.changeDetectorRef.detectChanges(); // Force UI update
        },
        complete: () => {
          this.loading = false;
          this.changeDetectorRef.detectChanges(); // Force UI update
        },
      });
  }

  // --- NEW FUNCTION ---
  // Called by radio buttons to OPEN the dialog
  onTaskChange(
    task: Omit<TaskWithTrackerDto, 'taskStatus'> & { taskStatus: string },
    newStatus: TaskStatus
  ): void {
    if (this.loading) return;

    this.taskToConfirm = task;
    this.statusToConfirm = newStatus;
    this.showConfirmationDialog.set(true);
  }
  removeFirstFromSubarrays(originalArray: string[][]): string[][] {
    const newArray = originalArray.map((subarray) => {
      return subarray.slice(1);
    });
    return newArray;
  }

  // --- NEW FUNCTION ---
  // Called by the (onCancel) event from the dialog
  cancelTaskUpdate(): void {
    this.showConfirmationDialog.set(false);
    this.taskToConfirm = null;
    this.statusToConfirm = null;
    // Reload data to reset the radio button's visual state
    this.loadDashboardData();
  }

  handleConfirmation(didConfirm: boolean) {
    if (didConfirm) {
      this.confirmTaskUpdate();
    } else {
      this.cancelTaskUpdate();
    }
  }
  confirmTaskUpdate(): void {
    if (!this.taskToConfirm || this.statusToConfirm === null) return;

    const task = this.taskToConfirm;
    const newStatus = this.statusToConfirm;

    this.errorMessage = '';
    this.loading = true;
    this.showConfirmationDialog.set(false); // Close dialog

    this.patientService.updateTaskStatus(task.id, newStatus).subscribe({
      next: (response: ApiResponse<any>) => {
        if (response.status) {
          // Manually update the local task's status
          if (newStatus === TaskStatus.Completed) {
            task.taskStatus = 'Completed';
            this.errorMessage = `Task "${task.taskName}" submitted successfully!`;
          } else if (newStatus === TaskStatus.Not_Completed) {
            task.taskStatus = 'Not_Completed';
            this.errorMessage = `Task "${task.taskName}" status updated.`;
          }
        } else {
          this.errorMessage = response.message || 'Failed to update task status.';
          // If it failed, reload to reset radio buttons
          this.loadDashboardData();
        }
        this.loading = false;
        this.taskToConfirm = null;
        this.statusToConfirm = null;
      },
      error: (err) => {
        console.error('Failed to update task status:', err);
        this.errorMessage = 'Failed to update task. Please try again.';
        this.loading = false;
        this.taskToConfirm = null;
        this.statusToConfirm = null;
        // Reload to reset radio buttons
        this.loadDashboardData();
      },
    });
  }

  public get allTasksCompleted(): boolean {
    if (!this.todaysTasks || this.todaysTasks.length === 0) {
      return false;
    }
    return this.todaysTasks.every((t) => t.taskStatus === 'Completed');
  }

  requestPlan() {
    if (
      this.hasPendingRequest ||
      !this.newRequest.requestDescription ||
      this.newRequest.category === null
    )
      return;

    this.isRequestingPlan = true;
    this.errorMessage = '';

    this.patientService.requestNewPlan(this.newRequest).subscribe({
      next: (response: ApiResponse<Request>) => {
        if (response.status) {
          this.hasPendingRequest = true;
          this.errorMessage = 'Plan request submitted successfully! Waiting for doctor to accept.';
          this.showRequestForm.set(false);
          this.resetRequestForm();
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

  cancelRequest() {
    this.showRequestForm.set(false);
    this.resetRequestForm();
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
    d1.setHours(0, 0, 0, 0);
    d2.setHours(0, 0, 0, 0);
    const diffTime = Math.abs(d2.getTime() - d1.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }
}
