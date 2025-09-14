import { Component, inject } from '@angular/core';
import { patient } from '../../models/patient';
import { Doctor } from '../../service/doctor';
import { Patient } from '../../service/patient';
import { CommonModule, NgFor } from '@angular/common';
import { Observable } from 'rxjs';
import { wellnessPlan } from '../../models/wellnessPlan';
import { Progress } from '../../models/progress';

@Component({
  selector: 'app-patient-overview',
  imports: [CommonModule, NgFor],
  templateUrl: './patient-overview.html',
  styleUrl: './patient-overview.css',
})
export class PatientOverview {
  currentProgress: string[][] | undefined = [];
  buttonText: string = 'Select Patient';
  planName: string = '';
  patientService = inject(Patient);
  doctorService = inject(Doctor);
  unAssigned: patient[] = [];
  assigned: patient[] = [];
  patients: patient[] = [];
  data: any;
  selectedPatient: string = '';
  isPatientSelected: boolean = false;
  currentPatientProgress: number = 0;
  progress: string = 'width:0%';
  viewOrAssign: string = 'View Plan';
  isSelected: boolean = true;
  isSelectedBar: boolean = false;
  eachDay: string[] | undefined = [];
  tasks: string[][] | undefined = [];
  tasksProgress: string[][] | undefined = [];
  doctorId: string | null = localStorage.getItem('doctorId');
  day: number = 0;
  daysDone: number = 0;
  wellnessPlans: wellnessPlan[] = [];
  currentPatientWellnessPlans: wellnessPlan[] = [];
  selectedPlan: string = '';
  allProgress: Progress[] = [];
  eachDayProgress: string[] | undefined = [];

  setDay(eachDay: string[], i: number) {
    this.eachDay = eachDay;
    this.eachDayProgress = this.currentProgress![i];
  }
  ngOnInit() {
    this.getPatients(this.doctorId);
    this.getWellnessPlans();
    this.getPlanProgress();
  }
  getWellnessPlans() {
    this.doctorService.getWellnessPlans().subscribe({
      next: (result: any) => {
        this.wellnessPlans = result;
      },
    });
  }
  getPlanProgress() {
    this.doctorService.getPlanProgress().subscribe({
      next: (result: any) => {
        this.allProgress = result;
      },
    });
  }
  getPatients(doctorId: string | null) {
    this.doctorService.getAssignedPatients(this.doctorId).subscribe({
      next: (result: any) => {
        this.assigned = result;
        this.patients.push(...this.assigned);
      },
    });
  }
  setPlan(event: Event) {
    this.selectedPlan = (event.target as HTMLSelectElement).value;
    if (this.selectedPlan == '') {
      this.isPatientSelected = false;
      this.progress = 'width:0%';
      this.isSelected = true;
      this.isSelectedBar = false;
      this.tasks = [];
      this.eachDay = [];
      this.currentProgress = [];
      this.eachDayProgress = [];
      return;
    }

    this.currentProgress = this.allProgress.find(
      (progress) =>
        progress.patientId == this.selectedPatient && progress.planId == this.selectedPlan
    )?.tracker;
    const assignedDate = this.allProgress.find(
      (progress) =>
        progress.patientId == this.selectedPatient && progress.planId == this.selectedPlan
    )?.assignedDate;
    this.daysDone = this.getDaysDifference(assignedDate!);
    this.getPatientReports();
    this.isSelectedBar = true;
    this.isPatientSelected = true;
    this.tasks = this.wellnessPlans.find((plan) => plan.id == this.selectedPlan)?.tasks;
    this.progress = `width:${(this.daysDone / this.tasks!.length) * 100}%`;
  }
  setPatient(event: Event) {
    this.selectedPatient = (event.target as HTMLSelectElement).value;
    this.tasks = [];
    this.eachDay = [];
    this.buttonText = 'Select Patient';
    if (this.selectedPatient == '') {
      this.isPatientSelected = false;

      this.progress = `width:${(this.daysDone / this.tasks!.length) * 100}%`;
      this.isSelected = true;
      this.isSelectedBar = false;
      return;
    }
    this.currentPatientWellnessPlans = this.wellnessPlans.filter((plan) =>
      plan.patientIds.includes(parseInt(this.selectedPatient))
    );
    if (this.currentPatientWellnessPlans.length == 0) {
      this.buttonText = 'Track Plan';
      this.isSelectedBar = false;
      this.progress = 'width:0%';
    } else {
      this.buttonText = 'View Progress';
    }

    this.isSelected = false;
    this.currentPatientProgress = this.patientService.getPatientPlanProgress(1);
  }
  getPatientReports() {
    this.doctorService.getWellnessPlans().subscribe({
      next: (result: any) => {
        this.wellnessPlans = result;
      },
    });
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
}
