import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DoctorService } from '../../../Services/doctor-service';
import { PatientService } from '../../../Services/patient-service';
import { GeneralService } from '../../../Services/general-service';
import { Doctor } from '../../../Models/Doctor';
import { Patient } from '../../../Models/Patient';
import { ActivatedRoute, Router } from '@angular/router';
import { NewLinePipe } from '../../../new-line-pipe';
import { AssignExistingPlanRequest } from '../../../Models/AssignExistingPlanRequest';
import { CreateAndAssignPlanRequest } from '../../../Models/CreateAndAssignPlanRequest';
import { GetWellnessPlanResponse } from '../../../Models/GetWellnessPlanResponse';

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
  wellnessPlans: GetWellnessPlanResponse[] = [];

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
    if (!patientId) {
      this.msg = 'No patient ID provided in the URL.';
      return;
    }
    if (!this.doctorId) {
      this.msg = 'No doctor ID provided in the URL.';
      return;
    }
    this.docApi.getPatientDetailsWithAssign(parseInt(patientId)).subscribe((response) => {
      this.msg = response.message;
      if (response.status) {
        this.patientDetail = response.data?.patient!;
      }
    });

    this.docApi.getAllWellnessPlans().subscribe((response) => {
      this.msg = response.message;
      if (response.status) {
        this.wellnessPlans = response.data!;
      }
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
    this.checkForEmptyTasks();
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
      patientId: this.patientDetail.id,
    };

    this.msg = 'Creating and assigning plan...';
    this.docApi.createAndAssignNewPlan(planToSend).subscribe((response) => {
      this.msg = response.message;
      if (response.status) {
        this.router.navigate(['doctor']);
      }else{
      }
    });
  }
  assignPlan() {
    if (!this.selectedId) {
      this.msg = 'Please select a wellness plan from the list.';
      return;
    }

    const request: AssignExistingPlanRequest = {
      planId: parseInt(this.selectedId, 10),
      patientId: this.patientDetail.id,
    };

    this.msg = 'Assigning selected plan...';
    this.docApi.assignExistingPlan(request).subscribe((response) => {
      this.msg = response.message;
      if (response.status) {
        this.router.navigate(['doctor']);
      }
    });
  }
}
