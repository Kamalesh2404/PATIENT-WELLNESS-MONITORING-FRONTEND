import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { CommonModule, NgClass } from '@angular/common';
import { PatientService } from '../../../Services/patient-service';
import { Patient } from '../../../Models/Patient';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { GeneralService } from '../../../Services/general-service';
import { Authentication } from '../../../Services/authentication'; // 1. Added Authentication import

@Component({
  selector: 'app-patient-profile-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NgClass],
  templateUrl: './patient-profile-edit.html',
  styleUrls: ['./patient-profile-edit.css'],
})
export class PatientProfileEditComponent {
  profileForm: FormGroup;
  isEditing = false;
  patientDetails: Patient = JSON.parse(localStorage.getItem('currentPatient')!) as Patient;
  originalPatientDetails: Patient;
  msg = '';
  
  // 2. Injected Router and Authentication service
  constructor(
    private fb: FormBuilder,
    private Patientservice: PatientService,
    private generalService: GeneralService,
    private authService: Authentication,
    private router: Router 
  ) {
    this.profileForm = this.fb.group({
      fname: ['', Validators.required],
      lname: ['', Validators.required],
      age: ['', Validators.required],
      mobile: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      medicalHistory: [''],
    });

    this.originalPatientDetails = { ...this.patientDetails };
    this.profileForm.patchValue(this.patientDetails);
    this.profileForm.disable();
  }


  onCancel() {
    this.isEditing = false;
    this.profileForm.reset(this.originalPatientDetails); // Resets to original state
    this.profileForm.disable(); // Disables form again
    this.msg = '';
    console.log('Editing cancelled.');
  }


  onEdit() {
    this.isEditing = true;
    // Enable only the fields the user is allowed to edit
    this.profileForm.get('fname')?.disable();
    this.profileForm.get('lname')?.disable();
    this.profileForm.get('age')?.disable();
    this.profileForm.get('mobile')?.enable();
    this.profileForm.get('medicalHistory')?.enable();
    this.msg = '';
  }

  // 3. Implemented onSubmit logic to match DoctorProfileEdit
  onSubmit() {
    this.msg = '';
    if (this.profileForm.valid) {
      // Get the values from the (now enabled) form controls
      const updatedMobile = this.profileForm.get('mobile')?.value;
      const updatedMedicalHistory = this.profileForm.get('medicalHistory')?.value;

      // Call the patient service to update only the specified fields
      this.Patientservice
        .updateProfile(this.patientDetails.id, updatedMobile, updatedMedicalHistory)
        .subscribe((response) => {
          this.msg = response.message;
          
          if (response.status) {
            this.authService.setToken(' ');
            localStorage.removeItem('currentDoctor');
            localStorage.removeItem('currentPatient');
            this.router.navigateByUrl("auth/login");
          } else {
            // If update fails, stay on page and show message
            this.isEditing = false;
            this.profileForm.disable();
          }
        });
    } else {
      this.msg = 'Form is invalid. Please check the fields.';
      console.log('Form is Invalid');
    }
  }
}
