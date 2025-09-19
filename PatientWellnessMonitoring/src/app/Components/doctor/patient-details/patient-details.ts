import { Component, inject, OnInit } from '@angular/core';

import { ActivatedRoute } from '@angular/router';
import { DoctorService } from '../../../Services/doctor-service';
import { PatientService } from '../../../Services/patient-service';
import { GeneralService } from '../../../Services/general-service';
import { Progres } from '../../../Models/Progress';
import { Router } from '@angular/router';
import { Patient } from '../../../Models/Patient';
import { WellnessPlan } from '../../../Models/WellnessPlan';
import { Tracker } from '../../../Models/Tracker';

@Component({
  selector: 'app-patient-details',
  imports: [],
  templateUrl: './patient-details.html',
  styleUrl: './patient-details.css',
})
export class PatientDetails implements OnInit {
  patientsDetail: Patient = {} as Patient;
  patientProgress: Progres = {} as Progres;
  wellnessPlanAssigned: WellnessPlan[] = [];
  trackerDetails: Tracker ={} as Tracker;
  router:Router = inject(Router)
  docApi = inject(DoctorService);
  patApi = inject(PatientService);
  route = inject(ActivatedRoute);
  wellApi = inject(GeneralService);
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.patApi.getPatient().subscribe((data) => {
        this.patientsDetail = data.filter((p:Patient) => p.id === id)[0]; 
        console.log(this.patientsDetail);
      });
      this.patApi.getProgressByPatientId(id).subscribe((data) => {
        this.patientProgress = data[0];
        console.log(this.patientProgress);
      });
    }
  }
  showPlan(id: string) {
    this.router.navigateByUrl(`doctor/patient-overview?patient=${this.patientsDetail.id}`)
    this.wellApi.getWellnessPlanById(id).subscribe((data) => {
      this.wellnessPlanAssigned = [data];
    });
  }

  getTracker() {
    this.wellApi.getTracker(this.patientProgress.trackerId).subscribe((data: Tracker) => {
      this.trackerDetails = data;
    });
  }


  getStatus(day: any ) {
    this.wellApi.getTracker(this.patientProgress.trackerId).subscribe((data: Tracker) => {
      this.trackerDetails = data;
      console.log(`Getting status for day: ${day}`);
      console.log('Full tracker details:', this.trackerDetails);
      
    });
  }
}