import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
// Removed HttpClient import
import { HttpErrorResponse } from '@angular/common/http';
import { CommonModule, NgClass } from '@angular/common';
import { PatientService } from '../../../Services/patient-service';
import { Patient } from '../../../Models/Patient';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { GeneralService } from '../../../Services/general-service';

@Component({
  selector: 'app-patient-profile-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NgClass],
  templateUrl: './patient-profile-edit.html',
  styleUrls: ['./patient-profile-edit.css'],
})
export class PatientProfileEditComponent {
  router: Router = inject(Router);
  profileForm: FormGroup;
  isEditing = false;
  patientDetails: Patient = JSON.parse(localStorage.getItem('currentPatient')!) as Patient;
  originalPatientDetails: Patient;
  msg = '';

  constructor(
    private fb: FormBuilder,
    private Patientservice: PatientService,
    private generalService: GeneralService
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
    this.profileForm.reset(this.originalPatientDetails);
    this.profileForm.disable();
    this.msg = '';
    console.log('Editing cancelled.');
  }


  onEdit() {
    this.isEditing = true;
    this.profileForm.get('mobile')?.enable();
    this.profileForm.get('medicalHistory')?.enable();
     this.msg = '';
  }

  onSubmit() {
    this.msg = '';
    if (this.profileForm.valid) {
      const updatedPatient: Patient = {
        id: this.patientDetails.id,
        ...this.profileForm.getRawValue(),
      };
      // NOTE: API call logic is removed as per user's provided code.
      // You would add your Patientservice.updatePatient call here.
      console.log('Form is valid. Updated Patient:', updatedPatient);
      // Example success handling (needs actual API call):
      // this.msg = 'Profile updated successfully!';
      // this.originalPatientDetails = { ...updatedPatient };
      // localStorage.setItem('currentPatient', JSON.stringify(this.originalPatientDetails));
      // this.isEditing = false;
      // this.profileForm.disable();

    } else {
      this.msg = 'Form is invalid. Please check the fields.';
      console.log('Form is Invalid');
    }
  }
}

