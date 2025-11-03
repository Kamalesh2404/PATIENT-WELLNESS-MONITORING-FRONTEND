import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { DoctorService } from '../../../Services/doctor-service';
import { PatientService } from '../../../Services/patient-service';
import { GeneralService } from '../../../Services/general-service';
import { Progres } from '../../../Models/Progress';
import { Patient } from '../../../Models/Patient';
import { WellnessPlan } from '../../../Models/WellnessPlan';
import { Tracker } from '../../../Models/Tracker';
import { catchError, throwError } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-patient-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './patient-details.html',
  styleUrl: './patient-details.css',
})
export class PatientDetails implements OnInit {
  patientsDetail: Patient = {} as Patient;
  assignedDate: Date = new Date();
  router: Router = inject(Router);
  docApi = inject(DoctorService);
  patApi = inject(PatientService);
  route = inject(ActivatedRoute);
  wellApi = inject(GeneralService);
  msg = '';

  ngOnInit(): void {
    const patientId = this.route.snapshot.paramMap.get('id');
    if (!patientId) {
      this.msg = 'No patient ID provided in the URL.';
      return;
    }

    this.docApi
      .getPatientDetails(parseInt(patientId)).subscribe((response) => {
        this.msg=response.message;
        if (response.status) {
          this.patientsDetail = response.data?.patient!;
          this.assignedDate = response.data?.assignDate!;
        }
      });
  }

  showPlan(id: string) {
    this.router.navigateByUrl(`doctor/patient-overview?patient=${this.patientsDetail.id}`);
  }
}
