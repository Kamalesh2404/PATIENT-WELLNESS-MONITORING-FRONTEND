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
import { Router, RouterLink } from '@angular/router';
import { Authentication } from '../../../Services/authentication';
import { GeneralService } from '../../../Services/general-service';
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { SignUpDoctorModel } from '../../../Models/SignUpDoctorModel';
import { SignUpPatientModel } from '../../../Models/SignUpPatientModel';

@Component({
  selector: 'app-signup',
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  selectedForm: 'form1' | 'form2' = 'form1';
  userService = inject(Authentication);
  generalService = inject(GeneralService);
  constructor(private router: Router) {}

  doctorSignUpForm = new FormGroup(
    {
      fname: new FormControl('', [Validators.required, Validators.pattern(/^[A-Za-z]+$/)]),
      lname: new FormControl('', [Validators.pattern(/^[A-Za-z]+$/)]),
      totalExperience: new FormControl(0, [Validators.required, Validators.min(0), Validators.max(100)]),
      mobile: new FormControl('', [Validators.required, Validators.pattern(/^\d{10}$/)]),
      password: new FormControl('', [Validators.required, Validators.pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%&]).{6,}$/)]),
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
      password: new FormControl('', [Validators.required, Validators.pattern( /^ (?=.*[A-Z]) (?=.*[a-z]) (?=.*\d) (?=.*[!@#$%&]) .{6,} $/ )]),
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
    if (!this.doctorSignUpForm.valid) {
      this.msg = 'Please fill out the form correctly.';
      return;
    }

    const newDoctor = this.doctorSignUpForm.value;
    delete newDoctor.cpassword;

    this.generalService.checkNumber(newDoctor.mobile!).then((exists) => {
      if (exists) {
        this.msg = 'Mobile number already registered!';
      } else {
        const signupRequest = {
          ...this.doctorSignUpForm.value,
          patientIds: [],
        } as SignUpDoctorModel;

        this.userService.addDoctor(signupRequest).subscribe({
          next: () => {
            this.msg = 'Doctor registered successfully!';
            this.doctorSignUpForm.reset();
            setTimeout(() => {
              this.router.navigate(['auth/login'])
            }, 700);
          },
          error: (err: HttpErrorResponse) => {
            this.msg = `Failed to register doctor. Error: ${err.message}`;
            console.error(err);
          },
        });
      }
    });
  }

  onPatientSubmit() {
    if (!this.patientSignUpForm.valid) {
      this.msg = 'Please fill out the form correctly.';
      return;
    }

    const newPatient = this.patientSignUpForm.value;
    delete newPatient.cpassword;

    this.generalService.checkNumber(newPatient.mobile!).then((exists) => {
      if (exists) {
        this.msg = 'Mobile number already registered!';
      } else {
        const signupRequest = {
          ...this.patientSignUpForm.value,
          doctor: '0',
        } as SignUpPatientModel;

        this.userService.addPatient(signupRequest).subscribe({
          next: () => {
            this.msg = 'Patient registered successfully!';
            this.patientSignUpForm.reset();
            setTimeout(() => {
              this.router.navigate(['auth/login'])
            }, 700);
          },
          error: (err: HttpErrorResponse) => {
            this.msg = `Failed to register patient. Error: ${err.message}`;
            console.error(err);
          },
        });
      }
    });
  }

  toLogInPage() {
    this.router.navigate(['auth/login']);
  }
}
