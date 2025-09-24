import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // Import CommonModule for ngIf

import { ActivatedRoute, Router } from '@angular/router';
import { DoctorService } from '../../../Services/doctor-service';
import { PatientService } from '../../../Services/patient-service';
import { Doctor } from '../../../Models/Doctor';
import { Patient } from '../../../Models/Patient';
import { catchError, throwError } from 'rxjs';

@Component({
  selector: 'app-dashboard-doctor',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard-doctor.html',
  styleUrl: './dashboard-doctor.css',
})
export class DashboardDoctor implements OnInit {
  doctorInfo!: Doctor;
  patientDetails: Patient[] = [];
  unassigned: Patient[] = [];
  docApi = inject(DoctorService);
  patApi = inject(PatientService);
  doctorDetails: Doctor = JSON.parse(localStorage.getItem('currentDoctor')!);
  router = inject(Router);
  route = inject(ActivatedRoute);
  docId: string | null = null;
  msg = '';

  ngOnInit(): void {
    // Check if doctorDetails exists in local storage
    if (!this.doctorDetails || !this.doctorDetails.id) {
      this.msg = 'Doctor information not found. Please log in again.';
      return;
    }

    // Fetch doctor information
    this.docApi
      .getDoctorById(this.doctorDetails.id)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          this.msg = 'Failed to load doctor information. Please check your connection.';
          console.error('API Error:', error);
          return throwError(() => new Error('Failed to load doctor data.'));
        })
      )
      .subscribe((data) => {
        this.doctorInfo = data;
        this.docId = this.doctorInfo.id;
      });

    // Fetch and filter patient data
    this.patApi
      .getPatient()
      .pipe(
        catchError((error: HttpErrorResponse) => {
          this.msg = 'Failed to load patient data. Please try again later.';
          console.error('API Error:', error);
          return throwError(() => new Error('Failed to load patient data.'));
        })
      )
      .subscribe((data) => {
        this.patientDetails = data.filter((p: Patient) => p.doctor === this.doctorDetails.id);
        this.unassigned = data.filter((an: Patient) => an.doctor === '0');

        if (this.patientDetails.length === 0) {
          this.msg = 'You have no assigned patients.';
        }
      });
  }

  viewInfo(patientId: string) {
    this.router.navigate(['doctor/patientinfo', patientId]);
  }

  assignPlan(patientId: string) {
    this.router.navigate([`doctor/assign/${patientId}/${this.doctorDetails.id}`]);
  }
}
