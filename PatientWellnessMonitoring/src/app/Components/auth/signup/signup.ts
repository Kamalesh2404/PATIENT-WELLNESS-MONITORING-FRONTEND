import { Component, inject } from '@angular/core';
import {
  FormsModule,
  FormGroup,
  FormControl,
  Validators,
  ReactiveFormsModule,
  ValidationErrors,
  AbstractControl,
} from '@angular/forms';
import { Router } from '@angular/router';
import { Authentication } from '../../../Services/authentication';
import { GeneralService } from '../../../Services/general-service';
import { CommonModule } from '@angular/common';
import { DoctorSignupRequest } from '../../../Models/DoctorSignupRequest';
import { PatientSignupRequest } from '../../../Models/PatientSignupRequest';
import { ApiResponse } from '../../../Models/ApiResponse';
import { Category } from '../../../Models/Category';
import { DoctorSignupResponse } from '../../../Models/DoctorSignupResponse';
import { PatientSignupResponse } from '../../../Models/PatientSignupResponse';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  selectedForm: 'form1' | 'form2' = 'form1';
  authService = inject(Authentication);
  generalService = inject(GeneralService);
  constructor(private router: Router) {}

  departments: string[] = Object.keys(Category).filter(key => isNaN(Number(key))); 

  doctorSignUpForm = new FormGroup(
    {
      fname: new FormControl('', [Validators.required, Validators.pattern(/^[A-Za-z]+$/)]),
      lname: new FormControl('', [Validators.pattern(/^[A-Za-z]+$/)]),
      department: new FormControl('', [Validators.required]), 
      totalExperience: new FormControl(0, [
        Validators.required,
        Validators.min(0),
        Validators.max(100),
      ]),
      mobile: new FormControl('', [Validators.required, Validators.pattern(/^\d{10}$/)]),
      password: new FormControl('', [
        Validators.required,
        Validators.pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%&]).{6,}$/),
      ]),
      cpassword: new FormControl('', [Validators.required]),
    },
    { validators: this.matchPasswords }
  );

  patientSignUpForm = new FormGroup(
    {
      fname: new FormControl('', [Validators.required, Validators.pattern(/^[A-Za-z]+$/)]),
      lname: new FormControl('', [Validators.pattern(/^[A-Za-z]+$/)]),
      age: new FormControl(0, [Validators.required, Validators.min(1), Validators.max(100)]),
      mobile: new FormControl('', [Validators.required, Validators.pattern(/^\d{10}$/)]),
      password: new FormControl('', [
        Validators.required,
        Validators.pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%&]).{6,}$/),
      ]),
      cpassword: new FormControl('', [Validators.required]),
      medicalHistory: new FormControl(''),
    },
    { validators: this.matchPasswords }
  );

  matchPasswords(form: AbstractControl): ValidationErrors | null {
    const password = form.get('password')?.value;
    const cpassword = form.get('cpassword')?.value;
    if (password && cpassword && password !== cpassword) return { passwordsMismatch: true };
    return null;
  }

  msg = '';

  onDoctorSubmit() {
    if (this.doctorSignUpForm.invalid) {
      this.msg = 'Please fill out the form correctly.';
      return;
    } 
    

    const formValue = this.doctorSignUpForm.value;
    const signupRequest: DoctorSignupRequest = {
        fname: formValue.fname!,
        lname: formValue.lname!,
        totalExperience: formValue.totalExperience!,
        mobile: parseInt(formValue.mobile!),
        password: formValue.password!,
        department: formValue.department as unknown as Category
    };
    
    this.msg = 'Registering doctor...';

    this.authService.registerDoctor(signupRequest).subscribe((response: ApiResponse<DoctorSignupResponse>) => {
        this.msg = response.message;
        if (response.status) { 
            this.doctorSignUpForm.reset();
            setTimeout(() => {
                this.router.navigate(['auth/login']);
            }, 700);
        }
    });
  }

  onPatientSubmit() {
    if (this.patientSignUpForm.invalid) {
      this.msg = 'Please fill out the form correctly.';
      return;
    } 
    

    const formValue = this.patientSignUpForm.value;
    const signupRequest: PatientSignupRequest = {
        fname: formValue.fname!,
        lname: formValue.lname!,
        age: formValue.age!,
        mobile: parseInt(formValue.mobile!),
        password: formValue.password!,
        medicalHistory: formValue.medicalHistory!
    };
    
    this.msg = 'Registering patient...';
    
    this.authService.registerPatient(signupRequest).subscribe((response: ApiResponse<PatientSignupResponse>) => {
        this.msg = response.message;

        if (response.status) {
          this.patientSignUpForm.reset();
          setTimeout(() => {
            this.router.navigate(['auth/login']);
          }, 700);
        }
    });
  }

  toLogInPage() {
    this.router.navigate(['auth/login']);
  }
}