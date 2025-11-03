import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ActivatedRoute, Router } from '@angular/router';
import { DoctorService } from '../../../Services/doctor-service';
import { PatientService } from '../../../Services/patient-service';
import { Doctor } from '../../../Models/Doctor';
import { Patient } from '../../../Models/Patient';
import { catchError, throwError } from 'rxjs';
import { Request } from '../../../Models/Request';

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
  newPatientRequests: Request[] = [];
  acceptRequest(id: number | undefined) {
    this.docApi.acceptRequest(id!, this.doctorDetails.id).subscribe((response)=>{
      this.msg = response.message;
    })
  }
  ngOnInit(): void {
    if (!this.doctorDetails || !this.doctorDetails.id) {
      this.msg = 'Doctor information not found. Please log in again.';
      return;
    }

    this.docApi.getAssignedPatients(this.doctorDetails.id).subscribe((response) => {
      this.msg = response.message;
      if (response.status) {
        this.patientDetails = response.data!;
      }
    });
    this.docApi.getNewRequests(this.doctorDetails.department).subscribe((response) => {
      this.msg = response.message;
      if (response.status) {
        this.newPatientRequests = response.data!;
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
