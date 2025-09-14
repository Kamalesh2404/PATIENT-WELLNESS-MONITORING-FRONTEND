import { Component, inject, OnInit } from '@angular/core';

import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { switchMap } from 'rxjs/operators';
import { DoctorService } from '../../Services/doctor-service';
import { PatientService } from '../../Services/patient-service';
import { GeneralService } from '../../Services/general-service';
import { WellnessPlan } from '../../models/wellnessPlan';

@Component({
  selector: 'app-assign-plan',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './assign-plan.html',
  styleUrl: './assign-plan.css'
})
export class AssignPlan implements OnInit {
  selectedId: string | null = null;
  docApi = inject(DoctorService);
  patApi=inject(PatientService);
  genApi=inject(GeneralService)
  route = inject(ActivatedRoute);
  patientDetail: any;
  planType: "existing" | "new" = 'existing';
  wellnessPlan: WellnessPlan | null = null;
  doctorId: string | null = null;

  // Added the newPlan property here to fix the error
  newPlan = {
    planName: '',
    tasks: [] as { day: number, tasks: string[] }[]
  };

  clearForm() { 
    this.selectedId='';
    this.newPlan.planName='';
  }

  ngOnInit(): void {
    const patientId = this.route.snapshot.paramMap.get('patientId');
    this.doctorId = this.route.snapshot.paramMap.get('doctorId');

    if (patientId) {
      this.patApi.getPatientById(patientId).subscribe(data => {
        this.patientDetail = data;
      });
    }

    this.genApi.getWellnessPlan().subscribe(data => {
      this.wellnessPlan = data;
    });
  }

  addDay() {
    this.newPlan.tasks.push({ day: this.newPlan.tasks.length + 1, tasks: ['', ''] });
  }

  removeDay(dayIndex: number) {
    this.newPlan.tasks.splice(dayIndex, 1);
  }

  addTask(dayIndex: number) {
    this.newPlan.tasks[dayIndex].tasks.push('');
  }

  removeTask(dayIndex: number, taskIndex: number) {
    this.newPlan.tasks[dayIndex].tasks.splice(taskIndex, 1);
  }

  createAndAssignPlan() {
    if (!this.newPlan.planName || this.newPlan.tasks.length === 0) {
      alert('Plan name and tasks are required.');
      return;
    }

    this.genApi.addWellnessPlan(this.newPlan).pipe(
      switchMap((createdPlan: any) => {
        this.selectedId = createdPlan.id;
        return this.genApi.getWellnessPlan();
      }),
      switchMap(() => {
        return this.genApi.getWellnessPlan();
      })
    ).subscribe({
      next: (plans: WellnessPlan) => {
        this.wellnessPlan = plans;
        this.updatePatient();
      },
      error: (err) => {
        alert('Failed to create and assign plan. Please try again.');
      }
    });
  }

  updatePatient() {
    if (this.planType === 'new' && !this.selectedId) {
      alert('New plan ID is not set.');
      return;
    }
    if (!this.doctorId) {
      alert('Missing doctor ID.');
      return;
    }
    
    const selectedPlan = this.wellnessPlan.find(plan => plan.id === this.selectedId);

    if (!selectedPlan || !selectedPlan.tasks || !Array.isArray(selectedPlan.tasks)) {
      alert('Selected wellness plan not found or has invalid task data.');
      return;
    }
    
    this.patientDetail.doctor = this.doctorId;
    
    const newTrackerId = `tracker_${Date.now()}`;
    const newTracker = {
      id: newTrackerId,
      track: selectedPlan.tasks.map((_day: any, index: number) => [String(index + 1), "0", "0"])
    };

    const newProgressId = `progress_${Date.now()}`;
    const newProgress = {
      id: newProgressId,
      assignedDate: new Date().toISOString().slice(0, 10),
      endDate: null,
      patientId: this.patientDetail.id,
      planId: selectedPlan.id,
      doctorId: this.doctorId,
      trackerId: newTrackerId
    };

    this.patApi.updatePatient(this.patientDetail).pipe(
      switchMap(() => this.genApi.addTracker(newTracker)),
      switchMap(() => this.genApi.addProgress(newProgress))
    ).subscribe({
      next: () => {
        alert('Wellness plan assigned successfully!');
      },
      error: (err) => {
        alert('An error occurred. Please try again.');
      }
    });
  }
}
