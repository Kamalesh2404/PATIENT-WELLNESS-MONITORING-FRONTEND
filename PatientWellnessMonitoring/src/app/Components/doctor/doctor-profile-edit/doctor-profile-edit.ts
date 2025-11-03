import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Doctor } from '../../../Models/Doctor';
import { DoctorService } from '../../../Services/doctor-service';
import { Router } from '@angular/router';
import { GeneralService } from '../../../Services/general-service';
import { NgClass } from '@angular/common';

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
    private generalService: GeneralService
  ) {
    this.profileForm = this.fb.group({
      fname: ['', Validators.required],
      lname: ['', Validators.required],
      mobile: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      totalExperience: ['', Validators.required],
    });
    
    this.loadDoctor();
  }
  loadDoctor() {
    this.doctorDetails=JSON.parse(localStorage.getItem('currentDoctor')!) as Doctor;
    this.profileForm.patchValue(this.doctorDetails);
    // this.doctorService.getDoctorById(this.doctorDetails.id).subscribe((data) => {
    //   console.log(data);

    //   this.profileForm.patchValue(this.doctorDetails);
    //   console.log(this.profileForm.value);
    //   this.profileForm.disable();
    // });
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
      // this.generalService.checkNumber(updatedDoctor.mobile).then((exists) => {
      //   if (exists) {
      //     console.log('Mobile already there');

      //     this.msg = 'Mobile number already exists!';
      //   } else {
      //     this.doctorService.updateDoctor(this.doctorDetails.id, updatedDoctor).subscribe(() => {
      //       console.log('Doctor profile updated successfully');
      //       console.log(updatedDoctor);
      //       localStorage.setItem('currentDoctor', JSON.stringify(this.doctorDetails));
      //       this.router.navigate(['doctor']);
      //       this.loadDoctor();
      //       console.log(this.profileForm.value);
      //       this.profileForm.disable();
      //       this.isEditing = false;
      //     });
      //   }
      // });
    } else {
      console.log('Form is Invalid');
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
