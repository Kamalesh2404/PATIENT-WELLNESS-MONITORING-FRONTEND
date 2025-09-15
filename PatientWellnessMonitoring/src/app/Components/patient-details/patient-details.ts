import { Component, inject, OnInit } from '@angular/core';

import { ActivatedRoute } from '@angular/router';
import { DoctorService } from '../../Services/doctor-service';
import { PatientService } from '../../Services/patient-service';
import { GeneralService } from '../../Services/general-service';
import { Progres } from '../../Models/Progress';
import { Router } from '@angular/router';

@Component({
  selector: 'app-patient-details',
  imports: [],
  templateUrl: './patient-details.html',
  styleUrl: './patient-details.css',
})
export class PatientDetails implements OnInit {
  patientsDetail: any;
  patientProgress: Progres = {} as Progres;
  wellnessPlanAssigned: any;
  trackerDetails: any;
  router:Router = inject(Router)
  

  docApi = inject(DoctorService);
  patApi = inject(PatientService);
  route = inject(ActivatedRoute);
  wellApi = inject(GeneralService);
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.patApi.getPatient().subscribe((data) => {
        this.patientsDetail = data.filter((p: any) => p.id === id)[0]; //this api will return array of object if i put data[0] then it will filter only one array which is nt unseful
        //error happened & fixed The correct way to filter the patient data is to call .filter() directly on the data array itself. After filtering, the result will still be an array, but with only one item. To get that single item, you can access the first element ([0]).
        //This makes this.patientsDetail a single object, not an array.
        //When you use the filter method, it always returns an array, even if it only finds one matching item.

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
      this.wellnessPlanAssigned = [data]; // Fixed: Wrap the object in an array
      console.log(this.wellnessPlanAssigned);
    });
  }

  getTracker() {
    this.wellApi.getTracker(this.patientProgress.trackerId).subscribe((data: any) => {
      this.trackerDetails = data;
      console.log(this.trackerDetails);
    });
  }

  // This function will fetch the tracker details and then perform the logic
  getStatus(day: any) {
    this.wellApi.getTracker(this.patientProgress.trackerId).subscribe((data: any) => {
      this.trackerDetails = data;
      console.log(`Getting status for day: ${day}`);
      console.log('Full tracker details:', this.trackerDetails);
      // Now you can add your logic to find the status for the given day.
      // For example, you can loop through this.trackerDetails.track to find the matching day.
    });
  }
}
