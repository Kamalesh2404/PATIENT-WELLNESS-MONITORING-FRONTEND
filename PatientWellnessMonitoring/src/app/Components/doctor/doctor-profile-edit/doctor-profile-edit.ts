import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import { Doctor } from '../../../Models/Doctor';
import { DoctorService } from '../../../Services/doctor-service';
import { Router } from '@angular/router';



@Component({
  selector: 'app-doctor-profile-edit',
  standalone:true,
  imports: [ReactiveFormsModule,],
  templateUrl: './doctor-profile-edit.html',
  styleUrls: ['./doctor-profile-edit.css']
})
export class DoctorProfileEdit {
  profileForm:FormGroup;
  isEditing=false;
  doctorDetails: Doctor=JSON.parse(localStorage.getItem('currentDoctor')!) as Doctor;
  router:Router = inject(Router);

  constructor(private fb:FormBuilder,private doctorService:DoctorService) {
    this.profileForm=this.fb.group({
      fname:['',Validators.required],
      lname:['',Validators.required],
      mobile:['' ,[Validators.required,Validators.pattern(/^\d{10}$/)]],
      totalExperience:['',Validators.required]

    });
    console.log(this.profileForm.value);
    this.loadDoctor();
    
  }
  loadDoctor() {
    
    this.doctorService.getDoctorById(this.doctorDetails.id).subscribe(data => {
      console.log(data);
      
      this.profileForm.patchValue(data);
      this.profileForm.disable();

    });


  }

  
  
  onEdit(){
    this.isEditing = true;
    this.profileForm.get('mobile')?.enable();
   
    console.log("Edit button clicked");

  }
  onSubmit() {
    if (this.profileForm.valid) {
      const updatedDoctor: Doctor = {
        id: this.doctorDetails.id,
        ...this.profileForm.getRawValue()
      };

      this.doctorService.updateDoctor(this.doctorDetails.id, updatedDoctor).subscribe(() => {
        console.log('Doctor profile updated successfully');
        this.router.navigate(['doctor']);
        this.loadDoctor();
        console.log(this.profileForm.value);
        this.profileForm.disable(); 
        this.isEditing=false;
      });
    } else {
      console.log('Form is Invalid');
    }
   
  }

}

   


