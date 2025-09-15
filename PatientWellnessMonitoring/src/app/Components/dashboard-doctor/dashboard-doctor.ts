// dashboard-doctor.ts
import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';

import { ActivatedRoute, Router } from '@angular/router';
import { DoctorService } from '../../Services/doctor-service';
import { PatientDetails } from '../patient-details/patient-details';
import { PatientService } from '../../Services/patient-service';
import { Doctor } from '../../Models/Doctor';
import { Patient } from '../../Models/Patient';

@Component({
  selector: 'app-dashboard-doctor',
  imports: [],
  templateUrl: './dashboard-doctor.html',
  styleUrl: './dashboard-doctor.css',
})
export class DashboardDoctor implements OnInit {
  doctorInfo!: Doctor;
  patientDetails: Patient[] = [];
  unassigned: Patient[] = [];
  http = inject(HttpClient);
  docApi = inject(DoctorService);
  patApi = inject(PatientService);
  doctorDetails: Patient = JSON.parse(localStorage.getItem('currentDoctor')!);
  router = inject(ActivatedRoute);
  route = inject(Router);
  docId: string | null = null;

  ngOnInit(): void {
    this.docApi.getDoctorById(this.doctorDetails.id).subscribe((data) => {
      // The `data` is the object itself, so assign it directly
      this.doctorInfo = data;
      console.log(this.doctorInfo);
      this.docId = this.doctorInfo.id;
    });

    this.patApi.getPatient().subscribe((data) => {
      this.patientDetails = data.filter((p: Patient) => p.doctor === this.doctorDetails.id);
      this.unassigned = data.filter((an: Patient) => an.doctor === '0');
      console.log(this.unassigned);
      console.log(this.patientDetails);
    });
  }

  viewInfo(patientId: string) {
    this.route.navigate(['patientinfo', patientId]);
  }

  assignPlan(patientId: string) {
    console.log(this.doctorDetails);
    
    this.route.navigate(['doctor', patientId, this.doctorDetails.id]);
  }
}
