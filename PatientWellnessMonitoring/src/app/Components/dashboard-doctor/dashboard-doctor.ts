// dashboard-doctor.ts
import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';

import { ActivatedRoute, Router } from '@angular/router';
import { DoctorService } from '../../Services/doctor-service';
import { PatientDetails } from '../patient-details/patient-details';
import { PatientService } from '../../Services/patient-service';
import { Doctor } from '../../Models/Doctor';
import { Patient } from '../../models/patient';

@Component({
  selector: 'app-dashboard-doctor',
  imports: [],
  templateUrl: './dashboard-doctor.html',
  styleUrl: './dashboard-doctor.css'
})
export class DashboardDoctor implements OnInit {
  doctorInfo!: Doctor;
  patientDetails!: Patient;
  unassigned: Patient|null=null;
  http = inject(HttpClient);
  docApi = inject(DoctorService);
  patApi= inject(PatientService)
  
  router = inject(ActivatedRoute)
  route = inject(Router)
  docId:string | null = null;

  ngOnInit(): void {
    this.docApi.getDoctorById('3148').subscribe(data => {
      // The `data` is the object itself, so assign it directly
      this.doctorInfo = data;
      console.log(this.doctorInfo);
      this.docId=this.doctorInfo.id
    });

    this.patApi.getPatient().subscribe(data => {
      this.patientDetails = data.filter(( p: Patient) => p.doctor === "3148")
      this.unassigned = data.filter((an: Patient) => an.doctor === null)
      console.log(this.unassigned)
      console.log(this.patientDetails)
    })
  }

  viewInfo(patientId:string) {
    this.route.navigate(['patientinfo',patientId])
  }

  assignPlan(patientId:string) {
    console.log(this.docId)
    this.route.navigate(['doctor',patientId,this.docId]) 
  }
}