import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { PatientService } from '../../../Services/patient-service';
import { Patient } from '../../../Models/Patient';
import { Router } from '@angular/router';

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

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private Patientservice: PatientService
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
    this.Patientservice.getPatientById(this.patientDetails.id).subscribe((data) => {
      console.log(data);
      this.profileForm.patchValue(data);
      this.profileForm.disable();
    });
  }

  onEdit() {
    // this.profileForm.enable();
    this.isEditMode = true;
    this.profileForm.get('mobile')?.enable();
    this.profileForm.get('medicalHistory')?.enable();
  }
  onSubmit() {
    if (this.profileForm.valid) {
      const updatedPatient: Patient = {
        id: this.patientDetails.id,
        ...this.profileForm.getRawValue(),
      };

      this.Patientservice.updatePatient(updatedPatient).subscribe(() => {
        console.log('Patient profile updated successfully');
        this.router.navigate(['patient']);
        this.loadPatient();
        console.log(this.profileForm.value);
        this.profileForm.disable();
        this.isEditMode = true;
      });
    } else {
      console.log('Form is Invalid');
    }
  }
}
