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
  patientProgress: Progres = {} as Progres;
  wellnessPlanAssigned: WellnessPlan[] = [];
  trackerDetails: Tracker = {} as Tracker;
  router: Router = inject(Router);
  docApi = inject(DoctorService);
  patApi = inject(PatientService);
  route = inject(ActivatedRoute);
  wellApi = inject(GeneralService);
  msg: string = '';

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.msg = 'No patient ID provided in the URL.';
      return;
    }

    this.patApi
      .getPatient()
      .pipe(
        catchError((error: HttpErrorResponse) => {
          this.msg = 'Failed to load patient data. Please try again.';
          console.error('API Error:', error);
          return throwError(() => new Error('Failed to load patient data.'));
        })
      )
      .subscribe((data: Patient[]) => {
        const patient = data.find((p: Patient) => p.id === id);
        if (patient) {
          this.patientsDetail = patient;
        } else {
          this.msg = 'Patient not found.';
        }
      });

    this.patApi
      .getProgressByPatientId(id)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          this.msg = 'Failed to load patient progress. Please try again.';
          console.error('API Error:', error);
          return throwError(() => new Error('Failed to load patient progress.'));
        })
      )
      .subscribe((data: Progres[]) => {
        if (data && data.length > 0) {
          this.patientProgress = data[0];
        } else {
          this.msg = 'No progress record found for this patient.';
        }
      });
  }

  showPlan(id: string) {
    this.router.navigateByUrl(`doctor/patient-overview?patient=${this.patientsDetail.id}`);
    
  }

  

  
}
