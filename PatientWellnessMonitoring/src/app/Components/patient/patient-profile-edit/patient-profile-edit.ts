import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { PatientService } from '../../../Services/patient-service';
import { Patient } from '../../../Models/Patient';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { GeneralService } from '../../../Services/general-service';
@Component({
  selector: 'app-patient-profile-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './patient-profile-edit.html',
  styleUrls: ['./patient-profile-edit.css'],
})
export class PatientProfileEditComponent implements OnInit {
  router: Router = inject(Router);
  profileForm!: FormGroup;
  isEditMode = false;
  patientDetails: Patient = JSON.parse(localStorage.getItem('currentPatient')!) as Patient;
  msg = '';

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private Patientservice: PatientService,
    private generalService: GeneralService
  ) {
    this.profileForm = this.fb.group({
      fname: ['', Validators.required],
      lname: ['', Validators.required],
      age: ['', Validators.required],
      mobile: ['', [Validators.required, Validators.maxLength(10)]],
      email: ['', [Validators.required, Validators.email]],
      medicalHistory: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.loadPatient();
  }

  loadPatient() {
    this.msg = '';
    this.Patientservice.getPatientById(this.patientDetails.id)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          this.msg = 'Failed to load patient data. Please try again.';
          console.error('API Error:', error);
          return throwError(() => new Error('Failed to load patient data.'));
        })
      )
      .subscribe((data) => {
        this.profileForm.patchValue(data);
        this.profileForm.disable();
      });
  }

  onEdit() {
    this.isEditMode = true;
    this.profileForm.get('mobile')?.enable();
    this.profileForm.get('medicalHistory')?.enable();
  }

  onSubmit() {
    this.msg = '';
    if (this.profileForm.valid) {
      const updatedPatient: Patient = {
        id: this.patientDetails.id,
        ...this.profileForm.value,
      };
      this.generalService.checkNumber(updatedPatient.mobile).then((exists: any) => {
        if (exists) {
          console.log('Mobile already there');

          this.msg = 'Mobile number already exists!';
        } else {
          this.Patientservice.updatePatient(updatedPatient)
            .pipe(
              catchError((error: HttpErrorResponse) => {
                this.msg = 'Failed to update profile. Please try again.';
                console.error('API Error:', error);
                return throwError(() => new Error('Profile update failed.'));
              })
            )

            .subscribe(() => {
              this.msg = 'Profile updated successfully!';
              localStorage.setItem('currentPatient', JSON.stringify(this.patientDetails));
              this.router.navigate(['patient']);
            });
        }
      });
    } else {
      this.msg = 'Form is invalid. Please check the fields.';
    }
  }
}
