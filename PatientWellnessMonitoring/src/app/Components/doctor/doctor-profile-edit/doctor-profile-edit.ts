import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Doctor } from '../../../Models/Doctor';
import { DoctorService } from '../../../Services/doctor-service';
import { Router } from '@angular/router';
import { GeneralService } from '../../../Services/general-service';
import { NgClass } from '@angular/common';
import { Authentication } from '../../../Services/authentication';

@Component({
  selector: 'app-doctor-profile-edit',
  standalone: true,
  imports: [ReactiveFormsModule, NgClass],
  templateUrl: './doctor-profile-edit.html',
  styleUrls: ['./doctor-profile-edit.css'],
})
export class DoctorProfileEdit {
  profileForm: FormGroup;
  isEditing = false;
  msg = '';
  doctorDetails: Doctor = JSON.parse(localStorage.getItem('currentDoctor')!) as Doctor;
  router: Router = inject(Router);

  constructor(
    private fb: FormBuilder,
    private doctorService: DoctorService,
    private authService: Authentication
  ) {
    this.profileForm = this.fb.group({
      fname: ['', Validators.required],
      lname: ['', Validators.required],
      mobile: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      totalExperience: ['', Validators.required],
      department: [''],
    });

    this.loadDoctor();
  }
  loadDoctor() {
    this.doctorDetails = JSON.parse(localStorage.getItem('currentDoctor')!) as Doctor;
    this.profileForm.patchValue({
      fname: this.doctorDetails.fname,
      lname: this.doctorDetails.lname,
      mobile: this.doctorDetails.mobile,
      department: this.doctorDetails.department.toString(),
      totalExperience: this.doctorDetails.totalExperience,
    });
    this.profileForm.disable();
  }
  onEdit() {
    this.isEditing = true;
    this.profileForm.get('mobile')?.enable();
  }
  onSubmit() {
    if (this.profileForm.valid) {
      const updatedDoctor: Doctor = {
        id: this.doctorDetails.id,
        ...this.profileForm.getRawValue(),
      };
      this.doctorService
        .updateProfile(updatedDoctor.id, updatedDoctor.mobile)
        .subscribe((reponse) => {
          this.msg = reponse.message;
          if (reponse.status) {
            this.authService.setToken(' ');
            localStorage.removeItem('currentDoctor');
            localStorage.removeItem('currentPatient');
            this.router.navigateByUrl("auth/login");
          }
        });
    }
  }

  onCancel() {
    this.isEditing = false;
    this.profileForm.reset(this.doctorDetails);
    this.profileForm.disable();
    this.msg = '';
    console.log('Editing cancelled.');
  }
}
